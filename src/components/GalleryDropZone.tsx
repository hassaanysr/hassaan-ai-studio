import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { compressImageToDataUrl } from '../lib/mediaUtils';

interface GalleryDropZoneProps {
  images: string[];
  onChange: (nextImages: string[]) => void;
}

export function GalleryDropZone({ images, onChange }: GalleryDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = async (fileList: FileList) => {
    setError(null);
    setBusy(true);
    try {
      const added: string[] = [];
      for (const file of Array.from(fileList)) {
        if (!file.type.startsWith('image/')) continue;
        const dataUrl = await compressImageToDataUrl(file);
        added.push(dataUrl);
      }
      if (added.length > 0) {
        onChange([...images, ...added]);
      } else {
        setError('Please drop image files (.jpg, .png, .webp).');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to process gallery images.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      void processFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      void processFiles(e.target.files);
    }
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-[#0B1930]">
        Project Gallery Images ({images.length})
      </label>

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((url, idx) => (
            <div
              key={`${idx}-${url.slice(0, 32)}`}
              className="relative aspect-[4/3] overflow-hidden border border-slate-200 bg-white"
            >
              <img
                src={url}
                alt={`Gallery item ${idx + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onChange(images.filter((_, i) => i !== idx))}
                aria-label={`Remove gallery image ${idx + 1}`}
                className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center bg-[#0B1930]/85 text-white hover:bg-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed p-4 text-center transition-colors ${
          isDragging
            ? 'border-[#2563EB] bg-blue-50/50'
            : 'border-slate-300 bg-white hover:border-[#2563EB]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="sr-only"
        />
        <ImagePlus className="h-5 w-5 text-[#2563EB]" />
        <p className="mt-1.5 text-xs font-semibold text-[#0B1930]">
          {busy
            ? 'Preparing gallery images for live publish...'
            : 'Drag & drop one or more gallery photos here'}
        </p>
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
