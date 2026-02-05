'use client';

import { useEffect, useRef, useCallback } from 'react';
import { MockupSettings, ExportScale } from '@/types';
import { renderMockup, downloadCanvas } from '@/lib/renderer';

interface PreviewProps {
  screenshotUrl: string | null;
  settings: MockupSettings;
}

export default function Preview({ screenshotUrl, settings }: PreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const exportCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!screenshotUrl || !canvasRef.current) return;
    renderMockup(canvasRef.current, screenshotUrl, settings, 1);
  }, [screenshotUrl, settings]);

  const handleExport = useCallback(
    async (scale: ExportScale) => {
      if (!screenshotUrl) return;
      const exportCanvas = exportCanvasRef.current || document.createElement('canvas');
      await renderMockup(exportCanvas, screenshotUrl, settings, scale);
      downloadCanvas(exportCanvas, `mockframe-${settings.device}-${scale}x.png`);
    },
    [screenshotUrl, settings]
  );

  if (!screenshotUrl) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <div className="text-6xl mb-4 opacity-50">🖥️</div>
        <p className="text-gray-500">Upload a screenshot to see the preview</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4 flex items-center justify-center overflow-hidden"
           style={{ minHeight: '400px' }}>
        <canvas
          ref={canvasRef}
          className="max-w-full max-h-[600px] object-contain"
        />
      </div>
      <canvas ref={exportCanvasRef} className="hidden" />

      <div className="flex gap-2">
        {([1, 2, 3] as ExportScale[]).map((scale) => (
          <button
            key={scale}
            onClick={() => handleExport(scale)}
            className="flex-1 py-3 glass glass-hover rounded-xl text-sm font-medium text-gray-300 hover:text-white transition-all"
          >
            ⬇️ {scale}x PNG
          </button>
        ))}
      </div>
    </div>
  );
}
