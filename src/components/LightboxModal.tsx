import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  imageUrl: string | null;
  caption?: string;
  onClose: () => void;
}

export function LightboxModal({ imageUrl, caption, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!imageUrl) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [imageUrl, onClose]);

  if (!imageUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'Media preview'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1930]/90 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-5xl bg-white p-2 sm:p-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center bg-[#0B1930] text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={imageUrl}
          alt={caption || 'Enlarged project asset'}
          referrerPolicy="no-referrer"
          className="max-h-[78vh] w-auto object-contain"
        />
        {caption && (
          <p className="mt-2 px-1 text-xs font-medium text-[#334155]">{caption}</p>
        )}
      </div>
    </div>
  );
}
