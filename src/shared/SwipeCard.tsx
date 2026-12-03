import { forwardRef, useImperativeHandle, useRef, useState, type ReactNode } from 'react';

export type Dir = 'left' | 'right';

export interface SwipeHandle {
  swipe: (dir: Dir) => void;
}

interface Props {
  onSwipe: (dir: Dir) => void;
  children: ReactNode;
  className?: string;
  leftLabel?: string;
  rightLabel?: string;
}

const THRESHOLD = 90;

/**
 * Draggable card. Drag (touch or mouse) past the threshold, or call
 * ref.swipe('left' | 'right') from a button, and it flies off screen
 * and then reports the direction.
 */
export const SwipeCard = forwardRef<SwipeHandle, Props>(function SwipeCard(
  { onSwipe, children, className = '', leftLabel = 'PASS', rightLabel = 'YES' },
  ref,
) {
  const [dx, setDx] = useState(0);
  const [dy, setDy] = useState(0);
  const [leaving, setLeaving] = useState<Dir | null>(null);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const done = useRef(false);

  const fly = (dir: Dir) => {
    if (done.current) return;
    done.current = true;
    setLeaving(dir);
    setDx(dir === 'right' ? window.innerWidth : -window.innerWidth);
    setTimeout(() => onSwipe(dir), 220);
  };

  useImperativeHandle(ref, () => ({ swipe: fly }));

  const onDown = (e: React.PointerEvent) => {
    if (done.current) return;
    start.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current) return;
    setDx(e.clientX - start.current.x);
    setDy((e.clientY - start.current.y) * 0.3);
  };
  const onUp = () => {
    if (!start.current) return;
    start.current = null;
    setDragging(false);
    if (dx > THRESHOLD) fly('right');
    else if (dx < -THRESHOLD) fly('left');
    else {
      setDx(0);
      setDy(0);
    }
  };

  const hint = Math.min(1, Math.abs(dx) / THRESHOLD);
  return (
    <div
      className={`swipe-card ${className}`}
      style={{
        transform: `translate(${dx}px, ${dy}px) rotate(${dx / 18}deg)`,
        transition: dragging ? 'none' : 'transform .25s ease',
        opacity: leaving ? 0.6 : 1,
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {children}
      <span className="swipe-stamp swipe-stamp--right" style={{ opacity: dx > 0 ? hint : 0 }}>
        {rightLabel}
      </span>
      <span className="swipe-stamp swipe-stamp--left" style={{ opacity: dx < 0 ? hint : 0 }}>
        {leftLabel}
      </span>
    </div>
  );
});
