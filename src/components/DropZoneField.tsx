import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { FileText, Image as ImageIcon, Trash2 } from 'lucide-react';
import {
  compressImageToDataUrl,
  readPdfAsDataUrl,
} from '../lib/mediaUtils';

interface DropZoneFieldProps {
  label: string;
  helperText: string;
  accept: 'image' | 'pdf';
  value: string;
  onChange: (newValue: string) => void;
}

export function DropZoneField({
  label,
  helperText,
  accept,
  value,
  onChange,
}: DropZoneFieldProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File) => {
    setError(null);
    setBusy(true);
    try {
      const isImage = file.type.startsWith('image/');
      const isPdf =
        file.type === 'application/pdf' ||
        file.name.toLowerCase().endsWith('.pdf');

      if (accept === 'image' && !isImage) {
        throw new Error('Please drop an image file (.jpg, .png, or .webp).');
      }
      if (accept === 'pdf' && !isPdf) {
        throw new Error('Please drop a PDF document (.pdf).');
      }

      if (accept === 'image') {
        const dataUrl = await compressImageToDataUrl(file);
        onChange(dataUrl);
      } else {
        const dataUrl = await readPdfAsDataUrl(file);
        onChange(dataUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process file.');
    } finally {
      setBusy(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void processFile(file);
    }
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const hasValue = Boolean(value && value.trim().length > 0);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-[#0B1930]">
          {label}
        </label>
        {hasValue && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove</span>
          </button>
        )}
      </div>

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
        className={`flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed p-5 text-center transition-colors ${
          isDragging
            ? 'border-[#2563EB] bg-blue-50/50'
            : 'border-slate-300 bg-[#F8FAFC] hover:border-[#2563EB]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept === 'image' ? 'image/*' : 'application/pdf,.pdf'}
          onChange={handleFileInput}
          className="sr-only"
        />

        {accept === 'image' && hasValue ? (
          <img
            src={value}
            alt={label}
            className="mb-3 max-h-36 w-auto border border-slate-200 object-contain"
          />
        ) : (
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white text-[#2563EB]">
            {accept === 'image' ? (
              <ImageIcon className="h-5 w-5" />
            ) : (
              <FileText className="h-5 w-5" />
            )}
          </div>
        )}

        <p className="text-xs font-semibold text-[#0B1930]">
          {busy
            ? 'Preparing file for live publish...'
            : hasValue
              ? accept === 'pdf'
                ? 'PDF attached — drop a new PDF to replace'
                : 'Drop a new image to replace or click to browse'
              : `Drag & drop ${accept === 'image' ? 'an image' : 'a PDF'} here, or click to browse`}
        </p>
        <p className="mt-1 text-[11px] text-slate-500">{helperText}</p>
      </div>

      <input
        type="text"
        value={value.startsWith('data:') ? '' : value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          value.startsWith('data:')
            ? 'Cloud-ready embedded file (click Save Changes to publish live)'
            : 'Or paste an external image/PDF URL'
        }
        aria-label={`${label} URL or file path`}
        className="h-9 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
      />

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
