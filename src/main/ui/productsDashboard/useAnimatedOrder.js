import { useLayoutEffect, useRef } from 'react';

const MOVE = { duration: 350, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };

// slides list items from their previous place when the order changes
export function useAnimatedOrder(orderKey) {
  const listRef = useRef(null);
  const previousTops = useRef(new Map());

  useLayoutEffect(() => {
    const tops = new Map();

    for (const item of listRef.current.children) {
      const { id } = item.dataset;
      const top = item.offsetTop;
      const previousTop = previousTops.current.get(id);

      tops.set(id, top);
      if (previousTop !== undefined && previousTop !== top) {
        item.animate([{ transform: `translateY(${previousTop - top}px)` }, { transform: 'none' }], MOVE);
      }
    }

    previousTops.current = tops;
  }, [orderKey]);

  return listRef;
}
