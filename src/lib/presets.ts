export interface BackgroundPreset {
  id: string;
  name: string;
  type: 'solid' | 'gradient';
  value: string;
  gradient?: string;
}

export const backgroundPresets: BackgroundPreset[] = [
  { id: 'transparent', name: 'Transparent', type: 'solid', value: 'transparent' },
  { id: 'white', name: 'White', type: 'solid', value: '#ffffff' },
  { id: 'black', name: 'Black', type: 'solid', value: '#000000' },
  { id: 'slate', name: 'Slate', type: 'solid', value: '#1e293b' },
  { id: 'purple-pink', name: 'Purple Dream', type: 'gradient', value: '#667eea', gradient: '#667eea, #764ba2' },
  { id: 'blue-cyan', name: 'Ocean', type: 'gradient', value: '#0072ff', gradient: '#00c6ff, #0072ff' },
  { id: 'orange-red', name: 'Sunset', type: 'gradient', value: '#f12711', gradient: '#f5af19, #f12711' },
  { id: 'green-teal', name: 'Forest', type: 'gradient', value: '#11998e', gradient: '#38ef7d, #11998e' },
  { id: 'pink-orange', name: 'Peach', type: 'gradient', value: '#ee9ca7', gradient: '#ee9ca7, #ffdde1' },
  { id: 'dark-blue', name: 'Midnight', type: 'gradient', value: '#0f0c29', gradient: '#0f0c29, #302b63' },
  { id: 'rose-gold', name: 'Rose Gold', type: 'gradient', value: '#f4c4f3', gradient: '#f4c4f3, #fc67fa' },
  { id: 'minimal', name: 'Minimal', type: 'solid', value: '#f8f9fa' },
];
