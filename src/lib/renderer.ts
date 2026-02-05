import { DeviceFrame, MockupSettings, ExportScale } from '@/types';
import { getDevice } from './devices';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawiPhoneFrame(ctx: CanvasRenderingContext2D, device: DeviceFrame, ox: number, oy: number) {
  // Outer body
  ctx.fillStyle = device.bezelColor;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.fill();

  // Subtle border
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.stroke();

  // Dynamic island / notch
  ctx.fillStyle = '#000';
  const notchW = 120;
  const notchH = 30;
  drawRoundedRect(ctx, ox + device.width / 2 - notchW / 2, oy + device.screenY - 2, notchW, notchH, 15);
  ctx.fill();

  // Side buttons (power)
  ctx.fillStyle = '#444';
  ctx.fillRect(ox + device.width, oy + 180, 3, 60);
  // Volume
  ctx.fillRect(ox - 3, oy + 160, 3, 40);
  ctx.fillRect(ox - 3, oy + 210, 3, 40);
}

function drawPixelFrame(ctx: CanvasRenderingContext2D, device: DeviceFrame, ox: number, oy: number) {
  ctx.fillStyle = device.bezelColor;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.fill();

  ctx.strokeStyle = '#555';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.stroke();

  // Camera punch hole
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(ox + device.width / 2, oy + device.screenY + 16, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawMacBookFrame(ctx: CanvasRenderingContext2D, device: DeviceFrame, ox: number, oy: number) {
  // Screen bezel
  ctx.fillStyle = device.bezelColor;
  drawRoundedRect(ctx, ox + 80, oy, device.width - 160, device.height - 100, 14);
  ctx.fill();

  // Notch
  ctx.fillStyle = '#1a1a1a';
  const notchW = 80;
  drawRoundedRect(ctx, ox + device.width / 2 - notchW / 2, oy, notchW, 22, 0);
  ctx.fill();

  // Camera dot in notch
  ctx.fillStyle = '#333';
  ctx.beginPath();
  ctx.arc(ox + device.width / 2, oy + 12, 3, 0, Math.PI * 2);
  ctx.fill();

  // Bottom base
  ctx.fillStyle = device.frameColor;
  const baseY = oy + device.height - 100;
  ctx.beginPath();
  ctx.moveTo(ox + 40, baseY);
  ctx.lineTo(ox + device.width - 40, baseY);
  ctx.lineTo(ox + device.width, baseY + 20);
  ctx.quadraticCurveTo(ox + device.width, baseY + 25, ox + device.width - 5, baseY + 25);
  ctx.lineTo(ox + 5, baseY + 25);
  ctx.quadraticCurveTo(ox, baseY + 25, ox, baseY + 20);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#999';
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawIPadFrame(ctx: CanvasRenderingContext2D, device: DeviceFrame, ox: number, oy: number) {
  ctx.fillStyle = device.bezelColor;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.fill();

  ctx.strokeStyle = '#444';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.stroke();

  // Front camera
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(ox + device.width / 2, oy + 22, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawBrowserFrame(ctx: CanvasRenderingContext2D, device: DeviceFrame, ox: number, oy: number) {
  // Window
  ctx.fillStyle = device.frameColor;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.fill();

  ctx.strokeStyle = '#555';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.stroke();

  // Title bar
  ctx.fillStyle = '#2a2a2a';
  drawRoundedRect(ctx, ox, oy, device.width, 40, device.borderRadius);
  ctx.fill();
  // Cover bottom corners of title bar
  ctx.fillRect(ox, oy + 20, device.width, 22);

  // Traffic lights
  const dotY = oy + 20;
  const colors = ['#ff5f57', '#febc2e', '#28c840'];
  colors.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(ox + 20 + i * 22, dotY, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // URL bar
  ctx.fillStyle = '#1a1a1a';
  drawRoundedRect(ctx, ox + 100, oy + 10, device.width - 200, 22, 6);
  ctx.fill();
  ctx.fillStyle = '#666';
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('mockframe.app', ox + 115, oy + 25);
}

function drawAppleWatchFrame(ctx: CanvasRenderingContext2D, device: DeviceFrame, ox: number, oy: number) {
  // Watch bands (top and bottom)
  ctx.fillStyle = '#333';
  drawRoundedRect(ctx, ox + device.width / 2 - 40, oy - 20, 80, 50, 10);
  ctx.fill();
  drawRoundedRect(ctx, ox + device.width / 2 - 40, oy + device.height - 30, 80, 50, 10);
  ctx.fill();

  // Watch body
  ctx.fillStyle = device.frameColor;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.fill();

  ctx.strokeStyle = '#777';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, ox, oy, device.width, device.height, device.borderRadius);
  ctx.stroke();

  // Digital crown
  ctx.fillStyle = '#666';
  drawRoundedRect(ctx, ox + device.width - 2, oy + 90, 8, 40, 4);
  ctx.fill();

  // Side button
  ctx.fillStyle = '#555';
  drawRoundedRect(ctx, ox + device.width - 2, oy + 145, 6, 25, 3);
  ctx.fill();
}

export async function renderMockup(
  canvas: HTMLCanvasElement,
  screenshotSrc: string,
  settings: MockupSettings,
  scale: ExportScale = 1
): Promise<void> {
  const device = getDevice(settings.device);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const s = scale;
  const padding = settings.padding * s;
  const totalW = (device.width * settings.scale + padding * 2) * s;
  const totalH = (device.height * settings.scale + padding * 2) * s;

  canvas.width = totalW;
  canvas.height = totalH;

  // Background
  if (settings.backgroundGradient) {
    const colors = settings.backgroundGradient.split(',').map(c => c.trim());
    const grad = ctx.createLinearGradient(0, 0, totalW, totalH);
    grad.addColorStop(0, colors[0] || '#667eea');
    grad.addColorStop(1, colors[1] || '#764ba2');
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = settings.backgroundColor;
  }
  ctx.fillRect(0, 0, totalW, totalH);

  ctx.save();
  ctx.translate(totalW / 2, totalH / 2);
  ctx.rotate((settings.rotation * Math.PI) / 180);
  ctx.scale(settings.scale, settings.scale);

  const ox = -device.width * s / 2;
  const oy = -device.height * s / 2;

  // Shadow
  if (settings.shadow) {
    ctx.shadowColor = `rgba(0, 0, 0, ${settings.shadowIntensity / 100})`;
    ctx.shadowBlur = 40 * s;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 15 * s;
  }

  // Scale context for device rendering
  ctx.scale(s, s);
  const dox = -device.width / 2;
  const doy = -device.height / 2;

  // Draw device frame
  switch (device.id) {
    case 'iphone-15':
      drawiPhoneFrame(ctx, device, dox, doy);
      break;
    case 'pixel-8':
      drawPixelFrame(ctx, device, dox, doy);
      break;
    case 'macbook-pro':
      drawMacBookFrame(ctx, device, dox, doy);
      break;
    case 'ipad':
      drawIPadFrame(ctx, device, dox, doy);
      break;
    case 'browser':
      drawBrowserFrame(ctx, device, dox, doy);
      break;
    case 'apple-watch':
      drawAppleWatchFrame(ctx, device, dox, doy);
      break;
  }

  // Reset shadow for screen
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  // Draw screen area (black background)
  ctx.fillStyle = '#000';
  const scrX = dox + device.screenX;
  const scrY = doy + device.screenY;
  const screenR = Math.max(device.borderRadius - 8, 4);
  drawRoundedRect(ctx, scrX, scrY, device.screenWidth, device.screenHeight, screenR);
  ctx.fill();

  // Draw screenshot
  const img = await loadImage(screenshotSrc);
  ctx.save();
  drawRoundedRect(ctx, scrX, scrY, device.screenWidth, device.screenHeight, screenR);
  ctx.clip();
  // Fill screen while maintaining aspect ratio (cover)
  const imgAspect = img.width / img.height;
  const scrAspect = device.screenWidth / device.screenHeight;
  let drawW: number, drawH: number, drawX: number, drawY: number;
  if (imgAspect > scrAspect) {
    drawH = device.screenHeight;
    drawW = drawH * imgAspect;
    drawX = scrX - (drawW - device.screenWidth) / 2;
    drawY = scrY;
  } else {
    drawW = device.screenWidth;
    drawH = drawW / imgAspect;
    drawX = scrX;
    drawY = scrY;
  }
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();

  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function downloadCanvas(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
