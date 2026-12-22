import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'src', 'data');
const UPLOADS_DIR = path.resolve(__dirname, 'public', 'assets', 'uploads');
const DIST_DIR = path.resolve(__dirname, 'dist');
const DIST_UPLOADS_DIR = path.resolve(DIST_DIR, 'assets', 'uploads');

const INITIAL_ADMIN_EMAIL = (
  process.env.ADMIN_EMAIL || 'hassaan.ysr@gmail.com'
).toLowerCase();

const ALLOWED_CONTENT_FILES: Record<string, string> = {
  profile: 'profile.json',
  projects: 'projects.json',
  services: 'services.json',
  credentials: 'credentials.json',
  partners: 'partners.json',
  siteConfig: 'siteConfig.json',
};

const ALLOWED_UPLOAD_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

function ensureDir(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function resolveConfinedPath(baseDir: string, fileName: string): string {
  const resolved = path.resolve(baseDir, fileName);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid file path.');
  }
  return resolved;
}

const FIREBASE_CONFIG_PATH = path.resolve(
  __dirname,
  'firebase-applet-config.json'
);

function getFirebaseApiKey(): string {
  try {
    const raw = fs.readFileSync(FIREBASE_CONFIG_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as { apiKey?: string };
    return parsed.apiKey || '';
  } catch {
    return '';
  }
}

async function verifyOwnerToken(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error: 'Authentication required. Please sign in with your Google owner account.',
    });
    return;
  }

  const tokenValue = authHeader.slice('Bearer '.length).trim();
  if (!tokenValue) {
    res.status(401).json({ error: 'Missing authentication token.' });
    return;
  }

  try {
    // Firebase ID tokens are JWTs (3 dot-separated segments); Workspace access tokens are opaque
    const isJwt = tokenValue.split('.').length === 3;

    if (isJwt) {
      const apiKey = getFirebaseApiKey();
      if (!apiKey) {
        res.status(500).json({ error: 'Firebase configuration missing on server.' });
        return;
      }
      const idRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken: tokenValue }),
        }
      );
      if (!idRes.ok) {
        res.status(401).json({
          error: 'Owner session expired or invalid. Please sign in again.',
        });
        return;
      }
      const idPayload = (await idRes.json()) as {
        users?: Array<{ email?: string; emailVerified?: boolean }>;
      };
      const account = idPayload.users?.[0];
      if (
        !account?.email ||
        !account.emailVerified ||
        account.email.toLowerCase() !== INITIAL_ADMIN_EMAIL
      ) {
        res.status(403).json({
          error: 'Forbidden: signed-in account does not match the site owner.',
        });
        return;
      }
      next();
      return;
    }

    const googleRes = await fetch(
      'https://www.googleapis.com/oauth2/v3/userinfo',
      {
        headers: { Authorization: `Bearer ${tokenValue}` },
      }
    );

    if (!googleRes.ok) {
      res.status(401).json({
        error: 'Google session expired or invalid. Please sign in again.',
      });
      return;
    }

    const userInfo = (await googleRes.json()) as {
      email?: string;
      email_verified?: boolean;
    };

    if (
      !userInfo.email ||
      !userInfo.email_verified ||
      userInfo.email.toLowerCase() !== INITIAL_ADMIN_EMAIL
    ) {
      res.status(403).json({
        error: 'Forbidden: signed-in account does not match the site owner.',
      });
      return;
    }

    next();
  } catch {
    res.status(502).json({
      error: 'Unable to verify Google identity right now.',
    });
  }
}

async function startServer() {
  ensureDir(DATA_DIR);
  ensureDir(UPLOADS_DIR);

  const app = express();
  app.use(express.json({ limit: '12mb' }));

  // Read live content JSON files from disk
  app.get('/api/content', (_req, res) => {
    try {
      res.setHeader('Cache-Control', 'no-store');
      const bundle: Record<string, unknown> = {};
      for (const [key, filename] of Object.entries(ALLOWED_CONTENT_FILES)) {
        const filePath = resolveConfinedPath(DATA_DIR, filename);
        const raw = fs.readFileSync(filePath, 'utf-8');
        bundle[key] = JSON.parse(raw);
      }
      res.json(bundle);
    } catch (err) {
      console.error('Failed to read site content:', err);
      res.status(500).json({ error: 'Unable to load website content.' });
    }
  });

  // Save updated content JSON files to src/data/*.json (owner-only)
  app.post('/api/content', verifyOwnerToken, (req, res) => {
    try {
      const payload = req.body as Record<string, unknown>;
      if (!payload || typeof payload !== 'object') {
        res.status(400).json({ error: 'Invalid content payload.' });
        return;
      }

      const requiredKeys = Object.keys(ALLOWED_CONTENT_FILES);
      for (const key of requiredKeys) {
        if (!(key in payload)) {
          res.status(400).json({ error: `Missing content section: ${key}` });
          return;
        }
      }

      for (const [key, filename] of Object.entries(ALLOWED_CONTENT_FILES)) {
        const filePath = resolveConfinedPath(DATA_DIR, filename);
        fs.writeFileSync(
          filePath,
          JSON.stringify(payload[key], null, 2) + '\n',
          'utf-8'
        );
      }

      res.json({
        saved: true,
        savedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Failed to write site content:', err);
      res.status(500).json({ error: 'Unable to save website content.' });
    }
  });

  // Upload image or PDF asset to public/assets/uploads (owner-only)
  app.post('/api/upload', verifyOwnerToken, (req, res) => {
    try {
      const { filename, mimeType, dataBase64 } = req.body as {
        filename?: string;
        mimeType?: string;
        dataBase64?: string;
      };

      if (!filename || !mimeType || !dataBase64) {
        res.status(400).json({ error: 'Missing file upload fields.' });
        return;
      }

      const ext = ALLOWED_UPLOAD_MIME_TO_EXT[mimeType.toLowerCase()];
      if (!ext) {
        res.status(400).json({
          error: 'Unsupported file type. Allowed: JPG, PNG, WebP, or PDF.',
        });
        return;
      }

      const baseRaw = path.basename(filename, path.extname(filename));
      const safeBase =
        baseRaw
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 48) || 'asset';

      const finalName = `${safeBase}-${Date.now()}.${ext}`;
      const buffer = Buffer.from(dataBase64, 'base64');

      if (buffer.length === 0 || buffer.length > 8 * 1024 * 1024) {
        res.status(400).json({
          error: 'File must be non-empty and under 8 MB.',
        });
        return;
      }

      ensureDir(UPLOADS_DIR);
      const targetPath = resolveConfinedPath(UPLOADS_DIR, finalName);
      fs.writeFileSync(targetPath, buffer);

      // Mirror to dist/assets/uploads if dist exists so production serving works immediately too
      if (fs.existsSync(DIST_DIR)) {
        ensureDir(DIST_UPLOADS_DIR);
        const distTargetPath = resolveConfinedPath(DIST_UPLOADS_DIR, finalName);
        fs.writeFileSync(distTargetPath, buffer);
      }

      res.json({
        url: `/assets/uploads/${finalName}`,
      });
    } catch (err) {
      console.error('Failed to upload asset:', err);
      res.status(500).json({ error: 'Unable to save uploaded file.' });
    }
  });

  // Always serve uploaded assets directly
  app.use('/assets/uploads', express.static(UPLOADS_DIR));

  const httpServer = http.createServer(app);
  const distIndexPath = path.join(DIST_DIR, 'index.html');
  const hasDistBuild = fs.existsSync(distIndexPath);
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (process.env.NODE_ENV !== 'development' && Boolean(process.env.K_SERVICE));

  if (isProduction && hasDistBuild) {
    for (const route of ['/about', '/qs-minds']) {
      app.get(route, (_req, res, next) => {
        const file = path.join(DIST_DIR, route.slice(1), 'index.html');
        if (fs.existsSync(file)) res.sendFile(file);
        else next();
      });
    }
    app.use(express.static(DIST_DIR));
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.sendFile(distIndexPath);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
        hmr: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});

