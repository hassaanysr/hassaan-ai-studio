import {
  doc,
  getDoc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { auth, firebaseApp } from './workspaceAuth';
import type { SiteContentBundle } from '../context/SiteContentContext';

export const db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(
    error instanceof Error
      ? error.message
      : 'Unable to sync changes with live cloud database.'
  );
}

const SECTION_KEYS: Array<keyof SiteContentBundle> = [
  'profile',
  'projects',
  'services',
  'credentials',
  'partners',
  'siteConfig',
];

const MEDIA_PREFIX = 'media://';
const mediaCache = new Map<string, string>();

function hashString(input: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const combined = 4294967296 * (2097151 & h2) + (h1 >>> 0);
  return `m_${combined.toString(36)}_${input.length.toString(36)}`;
}

function isEmbeddableDataUrl(value: string): boolean {
  return (
    value.startsWith('data:image/jpeg;base64,') ||
    value.startsWith('data:image/jpg;base64,') ||
    value.startsWith('data:image/png;base64,') ||
    value.startsWith('data:image/webp;base64,') ||
    value.startsWith('data:application/pdf;base64,')
  );
}

interface PendingMediaWrite {
  id: string;
  kind: 'image' | 'pdf';
  dataUrl: string;
}

function extractMediaFromValue(
  value: unknown,
  mediaWrites: Map<string, PendingMediaWrite>
): unknown {
  if (typeof value === 'string') {
    if (!isEmbeddableDataUrl(value)) {
      return value;
    }
    if (value.length > 900_000) {
      throw new Error(
        'One uploaded image or PDF is too large for live cloud storage (max ~650 KB PDF or standard photo). Please replace or remove the large file and try again.'
      );
    }
    const id = hashString(value);
    const kind: 'image' | 'pdf' = value.startsWith('data:application/pdf')
      ? 'pdf'
      : 'image';
    mediaCache.set(id, value);
    mediaWrites.set(id, { id, kind, dataUrl: value });
    return `${MEDIA_PREFIX}${id}`;
  }
  if (Array.isArray(value)) {
    return value.map((item) => extractMediaFromValue(item, mediaWrites));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = extractMediaFromValue(v, mediaWrites);
    }
    return out;
  }
  return value;
}

function collectMediaIds(value: unknown, ids: Set<string>): void {
  if (typeof value === 'string') {
    if (value.startsWith(MEDIA_PREFIX)) {
      const id = value.slice(MEDIA_PREFIX.length);
      if (id && !mediaCache.has(id)) {
        ids.add(id);
      }
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectMediaIds(item, ids);
    return;
  }
  if (value && typeof value === 'object') {
    for (const v of Object.values(value)) collectMediaIds(v, ids);
  }
}

function replaceMediaRefs(value: unknown): unknown {
  if (typeof value === 'string') {
    if (value.startsWith(MEDIA_PREFIX)) {
      const id = value.slice(MEDIA_PREFIX.length);
      return mediaCache.get(id) ?? '';
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(replaceMediaRefs);
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = replaceMediaRefs(v);
    }
    return out;
  }
  return value;
}

async function hydrateSectionMedia<T>(rawData: T): Promise<T> {
  const missingIds = new Set<string>();
  collectMediaIds(rawData, missingIds);
  if (missingIds.size > 0) {
    await Promise.all(
      Array.from(missingIds).map(async (id) => {
        try {
          const snap = await getDoc(doc(db, 'site_media', id));
          if (snap.exists()) {
            const payload = snap.data() as { dataUrl?: string };
            if (typeof payload?.dataUrl === 'string') {
              mediaCache.set(id, payload.dataUrl);
            }
          }
        } catch (err) {
          console.warn(`Could not load media asset ${id}:`, err);
        }
      })
    );
  }
  return replaceMediaRefs(rawData) as T;
}

export async function loadSiteContentFromFirestore(): Promise<
  Partial<SiteContentBundle>
> {
  const result: Partial<SiteContentBundle> = {};
  await Promise.all(
    SECTION_KEYS.map(async (section) => {
      const path = `site_content/${section}`;
      try {
        const snap = await getDoc(doc(db, 'site_content', section));
        if (snap.exists()) {
          const docData = snap.data() as { data?: unknown };
          if (docData && docData.data !== undefined) {
            (result as Record<string, unknown>)[section] =
              await hydrateSectionMedia(docData.data);
          }
        }
      } catch (error) {
        if (
          error instanceof Error &&
          !error.message.includes('Missing or insufficient permissions')
        ) {
          handleFirestoreError(error, OperationType.GET, path);
        }
      }
    })
  );
  return result;
}

export function subscribeSiteContentFromFirestore(
  onUpdate: (partial: Partial<SiteContentBundle>) => void
): Unsubscribe {
  const unsubscribes: Unsubscribe[] = [];
  const latestSections: Partial<SiteContentBundle> = {};

  for (const section of SECTION_KEYS) {
    const ref = doc(db, 'site_content', section);
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) return;
        const docData = snap.data() as { data?: unknown };
        if (docData && docData.data !== undefined) {
          void hydrateSectionMedia(docData.data).then((hydrated) => {
            (latestSections as Record<string, unknown>)[section] = hydrated;
            onUpdate({ ...latestSections });
          });
        }
      },
      (error) => {
        if (!error.message.includes('Missing or insufficient permissions')) {
          console.warn(`Realtime sync warning on ${section}:`, error.message);
        }
      }
    );
    unsubscribes.push(unsub);
  }

  return () => {
    for (const unsub of unsubscribes) {
      unsub();
    }
  };
}

export async function saveSiteContentToFirestore(
  bundle: SiteContentBundle
): Promise<void> {
  const mediaWrites = new Map<string, PendingMediaWrite>();
  const cleanSections: Record<string, unknown> = {};

  for (const section of SECTION_KEYS) {
    const processed = extractMediaFromValue(bundle[section], mediaWrites);
    const payloadSize = JSON.stringify(processed).length;
    if (payloadSize > 850_000) {
      throw new Error(
        `Section "${section}" is too large (${Math.round(
          payloadSize / 1024
        )} KB). Please shorten text or remove unused items.`
      );
    }
    cleanSections[section] = processed;
  }

  // Commit media assets in batches (max ~20 ops per batch because each dataUrl can be up to ~800 KB, well under 10 MB total request limit)
  const mediaEntries = Array.from(mediaWrites.values());
  const MEDIA_BATCH_SIZE = 10;
  for (let i = 0; i < mediaEntries.length; i += MEDIA_BATCH_SIZE) {
    const chunk = mediaEntries.slice(i, i + MEDIA_BATCH_SIZE);
    const mediaBatch = writeBatch(db);
    for (const item of chunk) {
      const ref = doc(db, 'site_media', item.id);
      mediaBatch.set(ref, {
        id: item.id,
        kind: item.kind,
        dataUrl: item.dataUrl,
        updatedAt: serverTimestamp(),
      });
    }
    try {
      await mediaBatch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'site_media');
    }
  }

  // Commit all 6 content sections atomically
  const contentBatch = writeBatch(db);
  for (const section of SECTION_KEYS) {
    const ref = doc(db, 'site_content', section);
    contentBatch.set(ref, {
      section,
      data: cleanSections[section],
      updatedAt: serverTimestamp(),
    });
  }
  try {
    await contentBatch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_content');
  }
}
