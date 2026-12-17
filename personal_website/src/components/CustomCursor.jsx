import { useEffect, useRef } from 'react';

export default function CustomCursor({ src = '/ba-cursor.png', size = 20 }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const el = cursorRef.current;
    if (!el) return;

    let rafId = null;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHoveringInteractive = false;
    let isVisible = false;

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, label[for], summary, .clickable';

    const updateTransform = () => {
      currentX += (targetX - currentX) * 0.65;
      currentY += (targetY - currentY) * 0.65;

      const scale = isHoveringInteractive ? 1.12 : 1;
      const rotation = isHoveringInteractive ? -3 : 0;

      el.style.opacity = isVisible ? '1' : '0';
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${scale}) rotate(${rotation}deg)`;

      rafId = requestAnimationFrame(updateTransform);
    };

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isVisible = true;
      isHoveringInteractive = Boolean(e.target?.closest?.(interactiveSelector));
    };

    const handlePointerLeave = () => {
      isVisible = false;
    };

    const handlePointerEnter = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isVisible = true;
    };

    rafId = requestAnimationFrame(updateTransform);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('pointerenter', handlePointerEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('pointerenter', handlePointerEnter);
    };
  }, []);

  const tipOffsetX = -(size * 0.12);
  const tipOffsetY = -(size * 0.09);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${size}px`,
        height: `${size}px`,
        pointerEvents: 'none',
        zIndex: 10000,
        opacity: 0,
        transformOrigin: '3px 3px',
        willChange: 'transform, opacity',
        filter: 'drop-shadow(0 2px 4px rgba(15, 23, 42, 0.22))',
        transition: 'opacity 120ms ease-out',
      }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          transform: `translate(${tipOffsetX.toFixed(1)}px, ${tipOffsetY.toFixed(1)}px)`,
        }}
      />
    </div>
  );
}