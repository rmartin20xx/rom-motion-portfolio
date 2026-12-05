'use strict';
// Scroll-linked story; no scroll hijacking.
(() => {
    const story = document.querySelector('.story'), stage = story.querySelector('.story-stage'), steps = [...story.querySelectorAll('[data-word]')], word = stage.querySelector('.story-word'), num = stage.querySelector('.story-number');
    let frame = 0, current = -1;
    function update() {
        frame = 0;
        const line = innerHeight * .55;
        const index = steps.reduce((best, s, i) => Math.abs(s.getBoundingClientRect().top + s.offsetHeight / 2 - line) < Math.abs(steps[best].getBoundingClientRect().top + steps[best].offsetHeight / 2 - line) ? i : best, 0);
        if (current !== index) {
            current = index;
            word.replaceChildren(document.createTextNode(steps[index].dataset.word), el('span', '', '.'));
            num.textContent = steps[index].dataset.phase;
        }
        const r = story.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .55 - r.top) / Math.max(1, r.height - innerHeight * .35)));
        stage.style.setProperty('--story-progress', p);
        stage.style.setProperty('--story-rot', (p * 180) + 'deg');
    }
    function schedule() {
        if (!frame)
            frame = requestAnimationFrame(update);
    }
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    update();
})();
