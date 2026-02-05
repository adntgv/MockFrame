'use client';

import { useCallback, useRef, useState } from 'react';
import { BatchItem } from '@/types';

interface DropZoneProps {
  onFilesAdded: (items: BatchItem[]) => void;
  batch: boolean;
}

export default function DropZone({ onFilesAdded, batch }: DropZoneProps) {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const fileArray = Array.from(files).slice(0, batch ? 20 : 1);
      const items: BatchItem[] = fileArray.map((file) => ({
        id: `file_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        name: file.name,
      }));
      onFilesAdded(items);
    },
    [onFilesAdded, batch]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles]
  );

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
        dragOver
          ? 'border-brand-400 bg-brand-500/10'
          : 'border-gray-600 hover:border-gray-400'
      }`}
    >
      <div className="text-5xl mb-3">🖼️</div>
      <h3 className="text-lg font-semibold text-white mb-1">
        Drop your screenshot here
      </h3>
      <p className="text-gray-400 text-sm">
        {batch ? 'Drop multiple files for batch mode' : 'or click to browse'}
      </p>
      <p className="text-xs text-gray-500 mt-2">PNG, JPG, WebP</p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple={batch}
        className="hidden"
        onChange={(e) => processFiles(e.target.files)}
      />
    </div>
  );
}
