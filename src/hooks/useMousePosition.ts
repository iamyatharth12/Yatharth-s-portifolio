import { useEffect, useState, useRef } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

export function useMousePosition(): MousePosition {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const requestRef = useRef<number | null>(null);
  const latestPos = useRef<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseMouseMoveEvent | MouseEvent) => {
      latestPos.current = { x: event.clientX, y: event.clientY };

      if (requestRef.current === null) {
        requestRef.current = requestAnimationFrame(() => {
          setMousePosition({ x: latestPos.current.x, y: latestPos.current.y });
          requestRef.current = null;
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current !== null) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  return mousePosition;
}

interface MouseMouseMoveEvent {
  clientX: number;
  clientY: number;
}
