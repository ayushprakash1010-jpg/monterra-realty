import { useEffect } from 'react';
import { ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom';

export default function ScrollToTop() {
  const { hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!hash || navigationType === 'POP') return;
    const id = hash.replace('#', '');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const raf = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [hash, navigationType]);

  // Default location.key restoration: nav links open at top, Back/Forward restores exact scroll
  return <ScrollRestoration />;
}
