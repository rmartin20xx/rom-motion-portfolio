'use strict';
// Search, filtering, safe DOM creation, project card rendering and visibility observers.
let category = 'All';
const grid = document.querySelector('#projects'), search = document.querySelector('#search'), count = document.querySelector('#result-count');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let observer;
if (!reduce.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion');
    observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    }), { threshold: .07 });
}
function watch(root = document) {
    if (observer)
        root.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}
function el(tag, cls, txt) {
    const x = document.createElement(tag);
    if (cls)
        x.className = cls;
    if (txt)
        x.textContent = txt;
    return x;
}
function render() {
    const q = search.value.trim().toLowerCase();
    grid.replaceChildren();
    let n = 0;
    projects.forEach((p, i) => {
        const [name, cat, art, desc, url, img, tone] = p;
        if (category !== 'All' && category !== cat)
            return;
        if (q && !p.slice(0, 4).join(' ').toLowerCase().includes(q))
            return;
        n++;
        const card = el('article', 'project reveal');
        const visual = el('div', 'visual');
        visual.style.setProperty('--tone', tone);
        visual.append(el('div', 'arttext', art), el('span', 'index', String(i + 1).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0')), el('span', 'corner', cat.toUpperCase()));
        if (img) {
            const image = el('img');
            image.alt = name + ' screenshot';
            image.loading = 'lazy';
            image.decoding = 'async';
            image.addEventListener('load', () => image.classList.add('loaded'));
            image.addEventListener('error', () => image.remove());
            image.src = base + 'assets/' + img;
            visual.append(image);
        }
        const meta = el('div', 'project-meta'), body = el('div');
        body.append(el('span', 'category', cat), el('h3', '', name), el('p', '', desc));
        const brief = el('button', 'case-trigger', 'Project brief ↗');
        brief.type = 'button';
        brief.dataset.case = String(i);
        body.append(brief);
        if (url) {
            const link = el('a', 'project-action', '↗');
            link.href = new URL(url, base).href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.setAttribute('aria-label', 'Open ' + name + ' demo');
            meta.append(body, link);
        }
        else {
            body.append(el('span', 'pending', 'PUBLIC DEMO COMING SOON'));
            meta.append(body);
        }
        card.append(visual, meta);
        grid.append(card);
    });
    if (!n)
        grid.append(el('p', 'empty', 'No matching projects. Try another search.'));
    count.textContent = n + ' projects';
    watch(grid);
}
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    category = b.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
}));
search.addEventListener('input', render);
render();
watch();
