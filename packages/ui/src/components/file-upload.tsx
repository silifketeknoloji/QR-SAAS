'use client';

import { useCallback, useState, useRef, type DragEvent } from 'react';
import { cn } from '../utils/cn';

export interface FileUploadProps {
  accept?: string;
  maxSize?: number;
  onFileSelect: (file: File) => void;
  onError?: (message: string) => void;
  preview?: string | null;
  className?: string;
  label?: string;
  hint?: string;
}

export function FileUpload({
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024,
  onFileSelect,
  onError,
  preview,
  className,
  label = 'Dosya yukle',
  hint,
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (maxSize && file.size > maxSize) {
        onError?.(`Dosya boyutu ${(maxSize / 1024 / 1024).toFixed(0)}MB'dan buyuk olamaz`);
        return;
      }
      onFileSelect(file);
    },
    [maxSize, onFileSelect, onError],
  );

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  return (
    <div className="w-full">
      {label && <p className="mb-1.5 text-sm font-medium text-gray-700">{label}</p>}
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'relative flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors',
          isDragOver
            ? 'border-primary bg-primary/5'
            : 'border-gray-300 hover:border-gray-400 bg-gray-50',
          className,
        )}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="h-24 w-24 rounded-lg object-cover" />
        ) : (
          <>
            <svg className="mb-2 h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16v-8m0 0l-3 3m3-3l3 3M6.75 19.25h10.5c1.105 0 2-.895 2-2v-10.5c0-1.105-.895-2-2-2H6.75c-1.105 0-2 .895-2 2v10.5c0 1.105.895 2 2 2z" />
            </svg>
            <p className="text-sm text-gray-500">Surukleyip birakin veya tiklayin</p>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
          className="hidden"
        />
      </div>
      {hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}
    </div>
  );
}
