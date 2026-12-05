'use strict';
// Featured gallery with native scrolling, buttons and progress.
// V2: featured horizontal project gallery; native scrolling works on touch and keyboard.
const track = document.querySelector('#show-track'), prev = document.querySelector('#show-prev'), next = document.querySelector('#show-next'), showIndex = document.querySelector('#show-index'), showProgress = document.querySelector('.show-progress i');
const featured = [projects[0], projects[2], projects[3], projects[4]];
featured.forEach((p, i) => {
    const [name, cat, art, desc, url, img, tone] = p;
    const slide = el('article', 'show-slide'), visual = el('div', 'visual');
    visual.style.setProperty('--tone', tone);
    visual.append(el('div', 'arttext', art), el('span', 'index', String(i + 1).padStart(2, '0') + ' / 04'), el('span', 'corner', cat.toUpperCase()));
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
function syncShow() {
    const max = track.scrollWidth - track.clientWidth;
    const steps = [...track.children].map(x => Math.min(max, x.offsetLeft - track.firstElementChild.offsetLeft));
    activeSlide = steps.reduce((best, x, i) => Math.abs(x - track.scrollLeft) < Math.abs(steps[best] - track.scrollLeft) ? i : best, 0);
    showIndex.textContent = String(activeSlide + 1).padStart(2, '0') + ' / 04';
    showProgress.style.transform = 'translateX(' + activeSlide * 100 + '%)';
    prev.disabled = activeSlide === 0;
    next.disabled = activeSlide === featured.length - 1;
}
function goSlide(i) {
    const t = track.children[Math.max(0, Math.min(i, featured.length - 1))];
    track.scrollTo({ left: t.offsetLeft - track.firstElementChild.offsetLeft, behavior: reduce.matches || document.documentElement.classList.contains('motion-paused') ? 'auto' : 'smooth' });
}
prev.addEventListener('click', () => goSlide(activeSlide - 1));
next.addEventListener('click', () => goSlide(activeSlide + 1));
track.addEventListener('scroll', syncShow, { passive: true });
addEventListener('resize', syncShow);
syncShow();
// Left/right and Home/End navigate when the gallery itself has focus.
track.addEventListener('keydown', event => {
    if (event.target !== track)
        return;
    const targets = { ArrowLeft: activeSlide - 1, ArrowRight: activeSlide + 1, Home: 0, End: featured.length - 1 };
    if (Object.hasOwn(targets, event.key)) {
        event.preventDefault();
        goSlide(targets[event.key]);
    }
});
