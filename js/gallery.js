'use strict';
// Featured gallery with native scrolling, buttons and progress.
// V2: featured horizontal project gallery; native scrolling works on touch and keyboard.
const track = document.querySelector('#show-track'), prev = document.querySelector('#show-prev'), next = document.querySelector('#show-next'), showIndex = document.querySelector('#show-index'), showProgress = document.querySelector('.show-progress i');
const featured = [projects[0], projects[2], projects[3], projects[4]];
featured.forEach((p, i) => {
    const [name, cat, art, desc, url, img, tone] = p;
    const slide = el('article', 'show-slide'), visual = el('div', 'visual');
    visual.style.setProperty('--tone', tone);
    visual.append(el('div', 'arttext', art), el('span', 'index', String(i + 1).padStart(2, '0') + ' / ' + String(featured.length).padStart(2, '0')), el('span', 'corner', cat.toUpperCase()));
    if (img) {
        const image = el('img');
        image.alt = name + ' screenshot';
        image.loading = 'lazy';
        image.addEventListener('load', () => image.classList.add('loaded'));
        image.addEventListener('error', () => image.remove());
        image.src = base + 'assets/' + img;
        visual.append(image);
    }
    const meta = el('div', 'show-meta'), body = el('div');
    body.append(el('span', 'category', cat), el('h3', '', name));
    const brief = el('button', 'case-trigger', 'Project brief ↗');
    brief.type = 'button';
    brief.dataset.case = String(projects.indexOf(p));
    body.append(brief);
    const link = el('a', 'project-action', '↗');
    link.href = new URL(url, base).href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Open ' + name + ' demo');
    meta.append(body, link);
    slide.append(visual, meta);
    track.append(slide);
});
let activeSlide = 0;
const slides = [...track.children];
const formatIndex = value => String(value).padStart(2, '0');
function galleryStops() {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const origin = slides[0].getBoundingClientRect().left;
    const stops = slides.map(slide => Math.min(max, slide.getBoundingClientRect().left - origin));
    return stops.filter((stop, i) => i === 0 || stop - stops[i - 1] > 1);
}
function syncShow() {
    const stops = galleryStops();
    activeSlide = stops.reduce((best, stop, i) => Math.abs(stop - track.scrollLeft) < Math.abs(stops[best] - track.scrollLeft) ? i : best, 0);
    const viewport = track.getBoundingClientRect();
    const visible = slides.map((slide, i) => ({ i, rect: slide.getBoundingClientRect() }))
        .filter(({rect}) => Math.min(rect.right, viewport.right) - Math.max(rect.left, viewport.left) >= rect.width / 2);
    const first = visible[0]?.i ?? activeSlide;
    const last = visible[visible.length - 1]?.i ?? first;
    showIndex.textContent = formatIndex(first + 1) + (last > first ? '–' + formatIndex(last + 1) : '') + ' / ' + formatIndex(slides.length);
    showProgress.style.width = ((last + 1) / slides.length * 100) + '%';
    prev.disabled = activeSlide === 0;
    next.disabled = activeSlide === stops.length - 1;
}
function goSlide(i) {
    const stops = galleryStops();
    track.scrollTo({ left: stops[Math.max(0, Math.min(i, stops.length - 1))], behavior: reduce.matches || document.documentElement.classList.contains('motion-paused') ? 'auto' : 'smooth' });
}
// Pointer activation must not focus-scroll the outer document.
for (const button of [prev, next]) {
    button.addEventListener('pointerdown', event => {
        if (event.isPrimary && event.button === 0) event.preventDefault();
    });
}
prev.addEventListener('click', () => goSlide(activeSlide - 1));
next.addEventListener('click', () => goSlide(activeSlide + 1));
// Handle a deliberate single-finger swipe without native vertical scroll chaining.
let gesture = null;
track.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) { gesture = null; return; }
    const point = event.touches[0];
    gesture = { x: point.clientX, y: point.clientY, moved: false };
}, { passive: true });
track.addEventListener('touchmove', event => {
    if (!gesture || event.touches.length !== 1) { gesture = null; return; }
    const point = event.touches[0];
    if (Math.abs(point.clientX - gesture.x) > 8 || Math.abs(point.clientY - gesture.y) > 8) {
        gesture.moved = true;
        if (event.cancelable) event.preventDefault();
    }
}, { passive: false });
track.addEventListener('touchend', event => {
    if (!gesture || event.touches.length) { gesture = null; return; }
    const point = event.changedTouches[0], dx = point.clientX - gesture.x, dy = point.clientY - gesture.y;
    if (gesture.moved && event.cancelable) event.preventDefault();
    if (Math.abs(dx) >= 35 && Math.abs(dx) > Math.abs(dy)) goSlide(activeSlide + (dx < 0 ? 1 : -1));
    gesture = null;
}, { passive: false });
track.addEventListener('touchcancel', () => { gesture = null; }, { passive: true });
track.addEventListener('scroll', syncShow, { passive: true });
addEventListener('resize', syncShow);
if ('ResizeObserver' in window) new ResizeObserver(syncShow).observe(track);
syncShow();
track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    const targets = { ArrowLeft: activeSlide - 1, ArrowRight: activeSlide + 1, Home: 0, End: galleryStops().length - 1 };
    if (Object.hasOwn(targets, event.key)) {
        event.preventDefault();
        goSlide(targets[event.key]);
    }
});
