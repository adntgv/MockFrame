'use client';

import { BatchItem, MockupSettings, ExportScale } from '@/types';
import { renderMockup, downloadCanvas } from '@/lib/renderer';

interface BatchPanelProps {
  items: BatchItem[];
  settings: MockupSettings;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function BatchPanel({ items, settings, onRemove, onClear }: BatchPanelProps) {
  const handleExportAll = async (scale: ExportScale) => {
    for (const item of items) {
      const canvas = document.createElement('canvas');
      await renderMockup(canvas, item.previewUrl, settings, scale);
      downloadCanvas(canvas, `mockframe-${item.name.replace(/\.[^.]+$/, '')}-${scale}x.png`);
      // Small delay to prevent browser blocking multiple downloads
      await new Promise((r) => setTimeout(r, 300));
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="glass rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-400">
          Batch: {items.length} screenshot{items.length > 1 ? 's' : ''}
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-red-400 hover:text-red-300 transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {items.map((item) => (
          <div key={item.id} className="relative flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.previewUrl}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg border border-gray-600"
            />
            <button
              onClick={() => onRemove(item.id)}
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {([1, 2, 3] as ExportScale[]).map((scale) => (
          <button
            key={scale}
            onClick={() => handleExportAll(scale)}
            className="flex-1 py-2 bg-brand-600/20 border border-brand-500/30 text-brand-300 rounded-lg text-xs font-medium hover:bg-brand-600/30 transition-all"
          >
            Export all {scale}x
          </button>
        ))}
      </div>
    </div>
  );
}
