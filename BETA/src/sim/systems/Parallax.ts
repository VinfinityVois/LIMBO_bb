/**
 * Single stock plate + mouse parallax (scale > 1, shift layers)
 * Optional near fog layer for depth feel — not multi-cutout art.
 */

export class ParallaxRenderer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  img: HTMLImageElement | null = null;
  fog = 0.15;
  w = 0;
  h = 0;
  mx = 0;
  my = 0;
  tx = 0;
  ty = 0;
  running = false;
  filter = '';
  private raf = 0;
  private imageLoadToken = 0;
  rainEnabled = false;
  private rainDrops: Array<{ x:number; y:number; speed:number; length:number; alpha:number; width:number; drift:number }> = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  setMouse(nx: number, ny: number) {
    this.tx = Math.max(-1, Math.min(1, nx));
    this.ty = Math.max(-1, Math.min(1, ny));
  }

  resize(w: number, h: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = w;
    this.h = h;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.resetRain();
  }

  setWeather(rain: boolean) {
    this.rainEnabled = rain;
    if (rain && !this.rainDrops.length) this.resetRain();
  }

  private resetRain() {
    const count = Math.max(72, Math.min(150, Math.floor((this.w * this.h) / 11000)));
    this.rainDrops = Array.from({ length: count }, () => ({
      x: Math.random() * (this.w + 100) - 50,
      y: Math.random() * (this.h + 100) - 50,
      speed: 7 + Math.random() * 12,
      length: 9 + Math.random() * 23,
      alpha: 0.08 + Math.random() * 0.22,
      width: 0.45 + Math.random() * 0.8,
      drift: 1.8 + Math.random() * 3.8,
    }));
  }

  async loadImage(src: string, filter = ''): Promise<boolean> {
    const token = ++this.imageLoadToken;
    this.filter = filter;
    return new Promise((resolve) => {
      const im = new Image();
      let settled = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeout);
        resolve(ok);
      };
      // A broken or stalled background must never hold the whole sector boot forever.
      const timeout = window.setTimeout(() => {
        if (token === this.imageLoadToken) this.img = null;
        im.onload = null;
        im.onerror = null;
        finish(false);
      }, 8000);
      im.decoding = 'async';
      im.onload = () => {
        if (token === this.imageLoadToken) this.img = im;
        finish(token === this.imageLoadToken);
      };
      im.onerror = () => {
        if (token === this.imageLoadToken) this.img = null;
        finish(false);
      };
      im.src = src;
    });
  }

  start() {
    if (this.running) return;
    this.running = true;
    let lastDrawAt = 0;
    const frameInterval = 1000 / 30;
    const loop = (now: number) => {
      if (!this.running) return;
      // The scene contains several animated HUD layers; cap canvas work to 30 FPS
      // and skip rendering while the tab is backgrounded to avoid saturating the GPU.
      if (!document.hidden && now - lastDrawAt >= frameInterval) {
        lastDrawAt = now;
        this.mx += (this.tx - this.mx) * 0.045;
        this.my += (this.ty - this.my) * 0.045;
        this.draw();
      }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private draw() {
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#05070e';
    ctx.fillRect(0, 0, w, h);

    if (!this.img) {
      ctx.fillStyle = 'rgba(0,212,232,0.15)';
      ctx.font = '14px monospace';
      ctx.fillText('НЕТ КАДРА · /sim/img/ryokan/', 24, h / 2);
      return;
    }

    // Scale plate larger than viewport so parallax has room
    const scale = 1.14;
    const iw = this.img.naturalWidth;
    const ih = this.img.naturalHeight;
    const cover = Math.max(w / iw, h / ih) * scale;
    const dw = iw * cover;
    const dh = ih * cover;
    const maxShiftX = (dw - w) / 2;
    const maxShiftY = (dh - h) / 2;
    const ox = (w - dw) / 2 - this.mx * maxShiftX * 0.9;
    const oy = (h - dh) / 2 - this.my * maxShiftY * 0.9;

    ctx.save();
    if (this.filter) ctx.filter = this.filter;
    ctx.drawImage(this.img, ox, oy, dw, dh);
    ctx.restore();

    // subtle near fog / grain for depth (not a second art layer)
    const t = performance.now() * 0.0004;
    if (this.rainEnabled) {
      ctx.save();
      for (const drop of this.rainDrops) {
        drop.x -= drop.drift;
        drop.y += drop.speed;
        if (drop.y > h + drop.length || drop.x < -30) {
          drop.x = Math.random() * (w + 100) + 20;
          drop.y = -drop.length - Math.random() * 90;
        }
        ctx.strokeStyle = `rgba(190,218,232,${drop.alpha})`;
        ctx.lineWidth = drop.width;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.drift * 1.8, drop.y + drop.length);
        ctx.stroke();
      }
      ctx.restore();
    }
    const g = ctx.createRadialGradient(
      w * 0.5 + this.mx * 20,
      h * 0.45 + this.my * 12,
      h * 0.1,
      w * 0.5,
      h * 0.5,
      h * 0.85
    );
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(2,4,10,${0.35 + Math.sin(t) * 0.05})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);


  }
}
