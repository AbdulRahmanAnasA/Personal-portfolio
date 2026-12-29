'use client';

import React, { useEffect, useRef } from 'react';

interface HalftonePortraitProps {
  src?: string;
  alt?: string;
  className?: string;
}

export default function HalftonePortrait({
  src = '/proffession-abdul.jpeg',
  alt = 'Abdul Rahman Anas portrait',
  className = '',
}: HalftonePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const renderHalftone = () => {
      if (cancelled || !img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Offscreen canvas to sample portrait luminance
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      // Cover-fit image centered horizontally, slightly biased upward for head/shoulders
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspect > boxAspect) {
        drawH = height;
        drawW = height * imgAspect;
        offsetX = (width - drawW) / 2;
      } else {
        drawW = width;
        drawH = width / imgAspect;
        offsetY = (height - drawH) * 0.2;
      }

      octx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imageData = octx.getImageData(0, 0, width, height).data;

      // Halftone grid spacing (sharp on both mobile and desktop Retina)
      const spacing = width < 480 ? 5 : 6;
      const maxRadius = spacing * 0.48;

      ctx.fillStyle = '#F3F4F6';

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const px = Math.min(width - 1, Math.floor(x));
          const py = Math.min(height - 1, Math.floor(y));
          const i = (py * width + px) * 4;

          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];

          // Luminance (0 = black, 1 = white)
          const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

          // Ignore bright pure-white studio background so the subject pops on dark bg
          if (lum > 0.92) continue;

          // High-contrast S-curve for editorial monochrome stipple feel
          const contrast = Math.pow(Math.max(0, Math.min(1, (lum - 0.1) / 0.85)), 1.35);

          // Brighter skin/highlights get larger crisp dots on dark background
          const dotRadius = maxRadius * contrast;
          if (dotRadius < 0.45) continue;

          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    img.onload = renderHalftone;
    const ro = new ResizeObserver(renderHalftone);
    ro.observe(container);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none ${className}`}
      style={{
        WebkitMaskImage:
          'linear-gradient(180deg, #000000 0%, #000000 62%, rgba(0,0,0,0.45) 84%, rgba(0,0,0,0) 100%)',
        maskImage:
          'linear-gradient(180deg, #000000 0%, #000000 62%, rgba(0,0,0,0.45) 84%, rgba(0,0,0,0) 100%)',
      }}
      role="img"
      aria-label={alt}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
