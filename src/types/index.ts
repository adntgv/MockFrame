export interface DeviceFrame {
  id: string;
  name: string;
  category: 'phone' | 'tablet' | 'laptop' | 'watch' | 'browser';
  width: number;
  height: number;
  screenX: number;
  screenY: number;
  screenWidth: number;
  screenHeight: number;
  borderRadius: number;
  bezelColor: string;
  frameColor: string;
}

export interface MockupSettings {
  device: string;
  backgroundColor: string;
  backgroundGradient: string | null;
  shadow: boolean;
  shadowIntensity: number;
  rotation: number;
  scale: number;
  padding: number;
}

export interface BatchItem {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
}

export type ExportScale = 1 | 2 | 3;
