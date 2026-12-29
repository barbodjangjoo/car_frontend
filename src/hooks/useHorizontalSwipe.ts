import { type RefObject, useEffect } from "react";

type HorizontalSwipeOptions = {
  enabled?: boolean;
  threshold?: number;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
};

export function useHorizontalSwipe(
  target: RefObject<HTMLElement | null>,
  {
    enabled = true,
    threshold = 56,
    onSwipeLeft,
    onSwipeRight,
  }: HorizontalSwipeOptions,
) {
  useEffect(() => {
    const element = target.current;
    if (!element || !enabled) {
      return;
    }

    let startX = 0;
    let startY = 0;
    let tracking = false;

    function onTouchStart(event: TouchEvent) {
      if (event.touches.length !== 1) {
        return;
      }
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      tracking = true;
    }

    function onTouchEnd(event: TouchEvent) {
      if (!tracking) {
        return;
      }
      tracking = false;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy)) {
        return;
      }
      if (dx > 0) {
        onSwipeRight?.();
      } else {
        onSwipeLeft?.();
      }
    }

    function onTouchCancel() {
      tracking = false;
    }

    element.addEventListener("touchstart", onTouchStart, { passive: true });
    element.addEventListener("touchend", onTouchEnd, { passive: true });
    element.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      element.removeEventListener("touchstart", onTouchStart);
      element.removeEventListener("touchend", onTouchEnd);
      element.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [enabled, onSwipeLeft, onSwipeRight, target, threshold]);
}