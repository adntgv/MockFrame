'use client';

import { devices, deviceIcons } from '@/lib/devices';

interface DevicePickerProps {
  selected: string;
  onChange: (deviceId: string) => void;
}

export default function DevicePicker({ selected, onChange }: DevicePickerProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-400 font-medium">Device</label>
      <div className="grid grid-cols-3 gap-2">
        {devices.map((device) => (
          <button
            key={device.id}
            onClick={() => onChange(device.id)}
            className={`p-3 rounded-xl text-center transition-all text-sm ${
              selected === device.id
                ? 'bg-brand-600/30 border border-brand-500/50 text-brand-300'
                : 'glass glass-hover text-gray-400'
            }`}
          >
            <div className="text-xl mb-1">{deviceIcons[device.id]}</div>
            <div className="truncate">{device.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
