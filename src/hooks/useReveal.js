import { useEffect, useRef, useState } from 'react';
// Lightweight scroll-reveal (replaces framer-motion): fades/slides in once visible.
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { rootMargin: '-40px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}
