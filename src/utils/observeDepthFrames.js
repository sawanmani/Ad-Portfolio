// Observe the untransformed section. Its surface can rise without changing
// the trigger bounds, even when the section spans several viewports.
export function observeDepthFrames() {
  if (!('IntersectionObserver' in window)) return;
  const sections = Array.from(document.querySelectorAll('main > .section'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let panelObserver;
  let cardObserver;

  function clear() {
    panelObserver?.disconnect();
    cardObserver?.disconnect();
    sections.forEach(section => section.removeAttribute('data-panel-state'));
    document.querySelectorAll('.depth-enter').forEach(el => el.classList.remove('depth-enter'));
  }

  function configure() {
    clear();
    if (motion.matches) return;
    panelObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const section = entry.target;
        if (entry.isIntersecting) {
          section.dataset.panelState = 'open';
        } else if (entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? innerHeight)) {
          section.dataset.panelState = 'ready';
        } else {
          section.dataset.panelState = 'read';
        }
      }
    }, { rootMargin: '0px 0px -20% 0px' });
    sections.forEach(section => panelObserver.observe(section));

    if (!CSS.supports('animation-timeline: view()')) {
      cardObserver = new IntersectionObserver(entries => {
        for (const entry of entries) entry.target.classList.toggle('depth-enter', entry.isIntersecting);
      });
      document.querySelectorAll('.depth-frame').forEach(el => cardObserver.observe(el));
    }
  }

  configure();
  motion.addEventListener('change', configure);
  return () => { clear(); motion.removeEventListener('change', configure); };
}
