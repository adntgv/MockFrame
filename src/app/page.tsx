'use client';

import { useState, useCallback } from 'react';
import { MockupSettings, BatchItem } from '@/types';
import DropZone from '@/components/DropZone';
import DevicePicker from '@/components/DevicePicker';
import BackgroundPicker from '@/components/BackgroundPicker';
import SettingsPanel from '@/components/SettingsPanel';
import Preview from '@/components/Preview';
import BatchPanel from '@/components/BatchPanel';

const defaultSettings: MockupSettings = {
  device: 'iphone-15',
  backgroundColor: '#1e293b',
  backgroundGradient: null,
  shadow: true,
  shadowIntensity: 60,
  rotation: 0,
  scale: 1,
  padding: 80,
};

export default function Home() {
  const [settings, setSettings] = useState<MockupSettings>(defaultSettings);
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [batchItems, setBatchItems] = useState<BatchItem[]>([]);
  const [batchMode, setBatchMode] = useState(false);

  const handleSettingsChange = useCallback((partial: Partial<MockupSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleFilesAdded = useCallback(
    (items: BatchItem[]) => {
      if (batchMode) {
        setBatchItems((prev) => [...prev, ...items].slice(0, 20));
      } else if (items.length > 0) {
        setScreenshotUrl(items[0].previewUrl);
      }
    },
    [batchMode]
  );

  const handleRemoveBatchItem = useCallback((id: string) => {
    setBatchItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearBatch = useCallback(() => {
    setBatchItems([]);
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
            MockFrame
          </h1>
          <p className="text-gray-400 mt-2">
            Beautiful device mockups in seconds. All client-side.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel: Controls */}
          <div className="space-y-4">
            {/* Batch toggle */}
            <div className="flex items-center justify-between glass rounded-xl p-3">
              <span className="text-sm text-gray-400">Batch mode</span>
              <button
                onClick={() => setBatchMode(!batchMode)}
                className={`w-10 h-5 rounded-full transition-all ${
                  batchMode ? 'bg-brand-500' : 'bg-gray-600'
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    batchMode ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <DropZone onFilesAdded={handleFilesAdded} batch={batchMode} />

            <BatchPanel
              items={batchItems}
              settings={settings}
              onRemove={handleRemoveBatchItem}
              onClear={handleClearBatch}
            />

            <div className="glass rounded-xl p-4 space-y-4">
              <DevicePicker
                selected={settings.device}
                onChange={(device) => handleSettingsChange({ device })}
              />
              <BackgroundPicker
                selectedColor={settings.backgroundColor}
                selectedGradient={settings.backgroundGradient}
                onColorChange={(color) => handleSettingsChange({ backgroundColor: color })}
                onGradientChange={(gradient) =>
                  handleSettingsChange({ backgroundGradient: gradient })
                }
              />
              <SettingsPanel settings={settings} onChange={handleSettingsChange} />
            </div>
          </div>

          {/* Right Panel: Preview */}
          <div className="lg:col-span-2">
            <Preview screenshotUrl={screenshotUrl} settings={settings} />
          </div>
        </div>
      </div>
    </main>
  );
}
