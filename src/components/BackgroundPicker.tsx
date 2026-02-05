'use client';

import { backgroundPresets } from '@/lib/presets';

interface BackgroundPickerProps {
  selectedColor: string;
  selectedGradient: string | null;
  onColorChange: (color: string) => void;
  onGradientChange: (gradient: string | null) => void;
}

export default function BackgroundPicker({
  selectedColor,
  selectedGradient,
  onColorChange,
  onGradientChange,
}: BackgroundPickerProps) {
  const handlePreset = (preset: typeof backgroundPresets[0]) => {
    if (preset.gradient) {
      onGradientChange(preset.gradient);
      onColorChange(preset.value);
    } else {
      onGradientChange(null);
      onColorChange(preset.value);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-400 font-medium">Background</label>
      <div className="grid grid-cols-6 gap-2">
        {backgroundPresets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => handlePreset(preset)}
            className={`w-full aspect-square rounded-lg border-2 transition-all ${
              (selectedGradient === preset.gradient && preset.gradient) ||
              (!selectedGradient && !preset.gradient && selectedColor === preset.value)
                ? 'border-brand-400 scale-110'
                : 'border-transparent hover:border-gray-500'
            }`}
            style={{
              background: preset.gradient
                ? `linear-gradient(135deg, ${preset.gradient})`
                : preset.value === 'transparent'
                ? 'repeating-conic-gradient(#333 0% 25%, #555 0% 50%) 50% / 12px 12px'
                : preset.value,
            }}
            title={preset.name}
          />
        ))}
      </div>
      <div className="flex gap-2 items-center mt-2">
        <label className="text-xs text-gray-500">Custom:</label>
        <input
          type="color"
          value={selectedColor === 'transparent' ? '#000000' : selectedColor}
          onChange={(e) => {
            onColorChange(e.target.value);
            onGradientChange(null);
          }}
          className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
        />
      </div>
    </div>
  );
}
