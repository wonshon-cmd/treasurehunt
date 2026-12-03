/**
 * "Photos enhanced": crops the shot to a 4:5 product frame, auto-levels it
 * (stretches the brightest/darkest 1% to full range), adds a little warmth
 * and saturation, and compresses it so it's light enough to store and upload.
 */
export async function enhancePhoto(file: File, maxW = 720): Promise<string> {
  const img = await loadImage(file);
  const ratio = 4 / 5;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (sw / sh > ratio) sw = Math.round(sh * ratio);
  else sh = Math.round(sw / ratio);
  const sx = Math.round((img.naturalWidth - sw) / 2);
  const sy = Math.round((img.naturalHeight - sh) / 2);

  const w = Math.min(maxW, sw);
  const h = Math.round(w / ratio);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  const hist = new Uint32Array(256);
  for (let i = 0; i < px.length; i += 4) hist[(px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) | 0]++;
  const total = w * h;
  let lo = 0;
  let hi = 255;
  for (let acc = 0; lo < 255 && (acc += hist[lo]) < total * 0.01; lo++);
  for (let acc = 0; hi > 0 && (acc += hist[hi]) < total * 0.01; hi--);
  const range = Math.max(1, hi - lo);

  for (let i = 0; i < px.length; i += 4) {
    let r = ((px[i] - lo) * 255) / range;
    let g = ((px[i + 1] - lo) * 255) / range;
    let b = ((px[i + 2] - lo) * 255) / range;
    const l = r * 0.299 + g * 0.587 + b * 0.114;
    r = l + (r - l) * 1.12 + 6; // saturation + warmth
    g = l + (g - l) * 1.12 + 2;
    b = l + (b - l) * 1.12 - 4;
    px[i] = clamp(r);
    px[i + 1] = clamp(g);
    px[i + 2] = clamp(b);
  }
  ctx.putImageData(data, 0, 0);
  URL.revokeObjectURL(img.src);
  return canvas.toDataURL('image/jpeg', 0.8);
}

const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
