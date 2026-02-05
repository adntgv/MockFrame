'use client';

import { MockupSettings } from '@/types';

interface SettingsPanelProps {
  settings: MockupSettings;
  onChange: (settings: Partial<MockupSettings>) => void;
}

export default function SettingsPanel({ settings, onChange }: SettingsPanelProps) {
  return (
    <div className="space-y-4">
      {/* Shadow */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm text-gray-400 font-medium">Shadow</label>
          <button
            onClick={() => onChange({ shadow: !settings.shadow })}
            className={`w-10 h-5 rounded-full transition-all ${
              settings.shadow ? 'bg-brand-500' : 'bg-gray-600'
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full transition-transform ${
                settings.shadow ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
        {settings.shadow && (
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Intensity</span>
              <span>{settings.shadowIntensity}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={settings.shadowIntensity}
              onChange={(e) => onChange({ shadowIntensity: parseInt(e.target.value) })}
            />
          </div>
        )}
      </div>

      {/* Rotation */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <label className="text-gray-400 font-medium">Rotation</label>
          <span className="text-gray-500">{settings.rotation}°</span>
        </div>
        <input
          type="range"
          min="-30"
          max="30"
          value={settings.rotation}
          onChange={(e) => onChange({ rotation: parseInt(e.target.value) })}
        />
      </div>

      {/* Scale */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <label className="text-gray-400 font-medium">Scale</label>
          <span className="text-gray-500">{(settings.scale * 100).toFixed(0)}%</span>
        </div>
        <input
          type="range"
          min="50"
          max="150"
          value={settings.scale * 100}
          onChange={(e) => onChange({ scale: parseInt(e.target.value) / 100 })}
        />
      </div>

      {/* Padding */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <label className="text-gray-400 font-medium">Padding</label>
          <span className="text-gray-500">{settings.padding}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="200"
          value={settings.padding}
          onChange={(e) => onChange({ padding: parseInt(e.target.value) })}
        />
      </div>
    </div>
  );
}
