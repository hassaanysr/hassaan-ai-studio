const bundledImages = import.meta.glob('/src/assets/images/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export function resolveAssetUrl(rawPath: string | undefined | null): string {
  const trimmed = (rawPath || '').trim();
  if (!trimmed) return '';
  if (bundledImages[trimmed]) {
    return bundledImages[trimmed];
  }
  return trimmed;
}

export async function compressImageToDataUrl(
  file: File,
  maxWidth = 1120,
  quality = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const resultStr = String(reader.result);
      // Keep crisp small SVGs or small transparent PNGs/WebPs as-is when well below cloud limit
      if (file.type === 'image/svg+xml' && resultStr.length < 250_000) {
        resolve(resultStr);
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const isTransparentType =
          file.type === 'image/png' || file.type === 'image/webp';
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        let width = Math.max(1, Math.round(img.width * scale));
        let height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }

        const render = (
          w: number,
          h: number,
          mime: 'image/jpeg' | 'image/png' | 'image/webp',
          q: number
        ): string => {
          canvas.width = w;
          canvas.height = h;
          ctx.clearRect(0, 0, w, h);
          if (mime === 'image/jpeg') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          return canvas.toDataURL(mime, q);
        };

        if (isTransparentType) {
          let dataUrl = render(width, height, 'image/webp', 0.88);
          if (dataUrl.length > 680_000 && width > 640) {
            const shrink = 640 / width;
            width = Math.round(width * shrink);
            height = Math.round(height * shrink);
            dataUrl = render(width, height, 'image/webp', 0.78);
          }
          if (dataUrl.startsWith('data:image/webp') && dataUrl.length <= 680_000) {
            resolve(dataUrl);
            return;
          }
          const pngData = render(width, height, 'image/png', 1);
          if (pngData.length <= 680_000) {
            resolve(pngData);
            return;
          }
        }

        let q = quality;
        let dataUrl = render(width, height, 'image/jpeg', q);

        // Keep compressed data URL well under the 900 KB cloud media limit
        while (dataUrl.length > 680_000 && q > 0.45) {
          q -= 0.1;
          dataUrl = render(width, height, 'image/jpeg', q);
        }
        if (dataUrl.length > 680_000 && width > 720) {
          const shrink = 720 / width;
          width = Math.round(width * shrink);
          height = Math.round(height * shrink);
          dataUrl = render(width, height, 'image/jpeg', 0.65);
        }

        resolve(dataUrl);
      };
      img.src = resultStr;
    };
    reader.readAsDataURL(file);
  });
}

export async function readPdfAsDataUrl(file: File): Promise<string> {
  const maxBytes = 650 * 1024;
  if (file.size > maxBytes) {
    throw new Error(
      'PDF must be under 650 KB for instant live publishing, or paste a Google Drive / external PDF URL below.'
    );
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read PDF file.'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadAssetToServer(
  file: File,
  token: string
): Promise<string> {
  const maxBytes = 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('File must be under 8 MB.');
  }

  const mimeType =
    file.type ||
    (file.name.toLowerCase().endsWith('.pdf')
      ? 'application/pdf'
      : 'image/jpeg');

  const dataBase64 = await fileToBase64(file);

  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      filename: file.name,
      mimeType,
      dataBase64,
    }),
  });

  const data = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !data.url) {
    const err = new Error(
      data.error || `Upload failed (${res.status}).`
    ) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }

  return data.url;
}

export function sanitizeSafeUrl(
  rawUrl: string | undefined | null,
  options?: { allowPdfDataUrl?: boolean }
): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  if (trimmed.startsWith('data:image/')) return trimmed;
  if (
    options?.allowPdfDataUrl &&
    trimmed.startsWith('data:application/pdf')
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

export function downloadJsonFile(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
