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

  // Keep scroll position when only query params (e.g. ?listing=...) change; restore exact scroll on Back/Forward
  return <ScrollRestoration getKey={(location) => location.pathname} />;
}
