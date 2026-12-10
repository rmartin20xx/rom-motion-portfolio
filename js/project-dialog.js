'use strict';
// Project briefs derive exclusively from existing portfolio data.
(() => {
    const dialog = document.querySelector('#case-dialog'), content = document.querySelector('#case-content');
    let source;
    document.addEventListener('click', e => {
        const button = e.target.closest('[data-case]');
        if (!button)
            return;
        const p = projects[Number(button.dataset.case)];
        if (!p)
            return;
        source = button;
        const [name, cat, art, desc, url, img, tone] = p;
        content.replaceChildren(el('span', 'category', cat));
        const heading = el('h2', '', name);
        heading.id = 'case-title';
        content.append(heading);
        const visual = el('div', 'visual');
        visual.style.setProperty('--tone', tone);
        visual.append(el('div', 'arttext', art));
        if (img) {
            const image = el('img');
            image.alt = name + ' screenshot';
            image.addEventListener('load', () => image.classList.add('loaded'));
            image.addEventListener('error', () => image.remove());
            image.src = base + 'assets/' + img;
            visual.append(image);
        }
        content.append(visual, el('span', 'overline', 'PROJECT OVERVIEW'), el('p', '', desc));
        const details = el('div', 'case-details');
        for (const [label, value] of [['CATEGORY', cat], ['DEMO STATUS', url ? 'Demo link available' : 'Public demo coming soon']]) {
            const d = el('div');
            d.append(el('small', '', label), el('strong', '', value));
            details.append(d);
        }
        content.append(details);
        if (url) {
            const a = el('a', 'round-link', 'Explore demo ↗');
            a.href = new URL(url, base).href;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            content.append(a);
        }
        dialog.showModal();
    });
    document.querySelector('#case-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
        if (e.target === dialog)
            dialog.close();
    });
    dialog.addEventListener('close', () => source?.focus({ preventScroll: true }));
})();
