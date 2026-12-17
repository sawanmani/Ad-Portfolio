import { zipTick } from './zipSound.js';

export function attachZipper(cover, onDone) {
  const pull = cover.querySelector('.zip-pull');
  const avatar = pull.querySelector('.zip-avatar');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const controller = new AbortController();
  const listen = (target, type, handler) =>
    target.addEventListener(type, handler, { signal: controller.signal });
  let progress = 0, lastTick = 0, frame, timeout, drag, finishing = false;

  cover.showModal();
  cover.focus({ preventScroll: true });
  listen(cover, 'keydown', event => {
    if (event.target === cover && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      finish();
    }
  });

  function render(value) {
    progress = Math.min(1, Math.max(0, value));
    cover.style.setProperty('--unzip', progress);
    if (progress - lastTick >= .05) {
      lastTick = progress;
      zipTick();
    }
  }

  function moveTo(target, duration, complete) {
    cancelAnimationFrame(frame);
    const from = progress;
    const start = performance.now();
    function update(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      render(from + (target - from) * (1 - (1 - t) ** 2));
      if (t < 1) frame = requestAnimationFrame(update);
      else complete();
    }
    frame = requestAnimationFrame(update);
  }

  function finish() {
    if (finishing) return;
    if (reduced.matches) return onDone();
    finishing = true;
    drag = null;
    avatar.dataset.pose = 'pull';
    cover.classList.add('is-pulling');
    moveTo(1, 240 + 690 * (1 - progress), () => {
      cover.classList.add('is-open');
      timeout = setTimeout(onDone, 580);
    });
  }

  function reset() {
    drag = null;
    avatar.dataset.pose = 'hang';
    cover.classList.remove('is-pulling');
    moveTo(0, 300, () => { lastTick = 0; });
  }

  listen(pull, 'pointerdown', event => {
    if (finishing || reduced.matches || !event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame);
    pull.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, y: event.clientY, progress, moved: false };
    avatar.dataset.pose = 'pull';
    cover.classList.add('is-pulling');
  });
  listen(pull, 'pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const distance = event.clientY - drag.y;
    if (Math.abs(distance) > 6) drag.moved = true;
    render(drag.progress + distance / cover.clientHeight);
    if (progress >= .85) finish();
  });
  listen(pull, 'pointerup', event => {
    if (event.pointerId !== drag?.id) return;
    if (!drag.moved || progress >= .33) finish();
    else reset();
  });
  listen(pull, 'lostpointercapture', event => {
    if (event.pointerId === drag?.id) reset();
  });
  // Native keyboard and assistive technology clicks have no pointer gesture.
  listen(pull, 'click', event => {
    if (!event.detail || reduced.matches) finish();
  });
  listen(cover.querySelector('.zip-open'), 'click', finish);
  listen(cover.querySelector('.zipintro__skip'), 'click', onDone);
  listen(cover, 'cancel', event => { event.preventDefault(); onDone(); });
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    cover.close();
  };
}
