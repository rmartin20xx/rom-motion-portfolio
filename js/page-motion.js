'use strict';
// Scroll progress, pointer parallax, motion pause and reduced-motion support.
const progress = document.querySelector('.progress');
let busy = false;
function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    busy = false;
}
addEventListener('scroll', () => {
    if (!busy) {
        busy = true;
        requestAnimationFrame(update);
    }
}, { passive: true });
addEventListener('resize', update);
update();
if (!reduce.matches && matchMedia('(pointer:fine)').matches) {
    const hero = document.querySelector('.hero-body'), core = document.querySelector('.core');
    hero.addEventListener('pointermove', e => {
        if (document.documentElement.classList.contains('motion-paused'))
            return;
        const r = hero.getBoundingClientRect();
        core.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5) * 24 + 'px');
        core.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5) * 24 + 'px');
    });
    hero.addEventListener('pointerleave', () => {
        core.style.setProperty('--mx', '0px');
        core.style.setProperty('--my', '0px');
    });
}
const root = document.documentElement, toggle = document.querySelector('.motion-toggle');
function setPaused(paused) {
    root.classList.toggle('motion-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Resume motion' : 'Pause motion';
}
toggle.addEventListener('click', () => setPaused(!root.classList.contains('motion-paused')));
if (reduce.matches) {
    setPaused(true);
    toggle.disabled = true;
    toggle.textContent = 'Reduced motion enabled';
}
reduce.addEventListener('change', e => {
    setPaused(e.matches);
    toggle.disabled = e.matches;
    if (e.matches)
        toggle.textContent = 'Reduced motion enabled';
});
if (!reduce.matches && matchMedia('(pointer:fine) and (hover:hover)').matches) {
    const scene = document.querySelector('.scene'), hero = document.querySelector('.hero-body'), halo = document.querySelector('.cursor-halo');
    hero.addEventListener('pointermove', e => {
        if (document.documentElement.classList.contains('motion-paused'))
            return;
        const r = hero.getBoundingClientRect();
        scene.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 28 + 'deg');
        scene.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 22 + 'deg');
    });
    hero.addEventListener('pointerleave', () => {
        scene.style.setProperty('--rx', '0deg');
        scene.style.setProperty('--ry', '0deg');
    });
    document.addEventListener('pointermove', e => {
        if (document.documentElement.classList.contains('motion-paused'))
            return;
        if (e.pointerType !== 'mouse')
            return;
        halo.classList.add('on');
        halo.style.setProperty('--cx', e.clientX + 'px');
        halo.style.setProperty('--cy', e.clientY + 'px');
        halo.classList.toggle('hover', !!e.target.closest('a,button,summary'));
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => halo.classList.remove('on'));
    document.querySelectorAll('.round-link,.resume').forEach(a => {
        a.classList.add('magnetic');
        a.addEventListener('pointermove', e => {
            if (document.documentElement.classList.contains('motion-paused'))
                return;
            const r = a.getBoundingClientRect();
            a.style.setProperty('--magx', (e.clientX - r.left - r.width / 2) * .1 + 'px');
            a.style.setProperty('--magy', (e.clientY - r.top - r.height / 2) * .15 + 'px');
        });
        a.addEventListener('pointerleave', () => {
            a.style.setProperty('--magx', '0px');
            a.style.setProperty('--magy', '0px');
        });
    });
}
