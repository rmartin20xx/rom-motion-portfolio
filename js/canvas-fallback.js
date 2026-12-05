'use strict';
// Canvas 2D fallback when WebGL is disabled, unavailable, or lost.
(() => {
    const root = document.documentElement, host = document.querySelector('.hero-art');
    let canvas, ctx, raf = 0, seen = true, last = 0, phase = 0, px = 0, py = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const dots = Array.from({ length: 420 }, (_, i) => {
        const v = Math.acos(1 - 2 * (i + .5) / 420), u = i * 2.399963;
        return [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)];
    });
    function paused() {
        return root.classList.contains('motion-paused') || reduced.matches;
    }
    function paint() {
        if (!ctx)
            return;
        const w = canvas.width, h = canvas.height, r = Math.min(w, h) * .37, rot = phase + px * .24;
        ctx.clearRect(0, 0, w, h);
        for (const [x, y, z] of dots) {
            const xx = x * Math.cos(rot) + z * Math.sin(rot), zz = z * Math.cos(rot) - x * Math.sin(rot), scale = 2.8 / (3.5 - zz), depth = (zz + 1) / 2;
            ctx.beginPath();
            ctx.arc(w / 2 + xx * r * scale, h / 2 + (y + py * .08) * r * scale, 1 + depth * 1.4, 0, Math.PI * 2);
            ctx.fillStyle = depth > .7 ? `rgba(255,218,99,${.35 + depth * .5})` : `rgba(104,150,255,${.3 + depth * .4})`;
            ctx.fill();
        }
    }
    function resize() {
        if (!canvas)
            return;
        const box = host.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
        canvas.width = Math.max(1, Math.round(box.width * d));
        canvas.height = Math.max(1, Math.round(box.height * d));
        paint();
    }
    function loop(now) {
        raf = 0;
        if (!seen || document.hidden || paused() || root.classList.contains('webgl-ready')) {
            last = 0;
            return;
        }
        phase += last ? Math.min(.05, (now - last) / 1000) * .24 : 0;
        last = now;
        paint();
        raf = requestAnimationFrame(loop);
    }
    function start() {
        if (!root.classList.contains('webgl-ready') && !canvas) {
            canvas = document.createElement('canvas');
            canvas.className = 'fallback-particles';
            host.prepend(canvas);
            ctx = canvas.getContext('2d');
            if (!ctx) {
                canvas.remove();
                return;
            }
            root.classList.add('canvas-ready');
            new ResizeObserver(resize).observe(host);
            new IntersectionObserver(e => {
                seen = e[0].isIntersecting;
                start();
            }).observe(host);
            resize();
        }
        if (ctx && !raf && seen && !document.hidden && !paused() && !root.classList.contains('webgl-ready'))
            raf = requestAnimationFrame(loop);
        else if (ctx && paused()) {
            px = py = 0;
            paint();
        }
    }
    host.closest('.hero-body').addEventListener('pointermove', e => {
        if (paused())
            return;
        const r = host.getBoundingClientRect();
        px = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1));
        py = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1));
    }, { passive: true });
    new MutationObserver(start).observe(root, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', start);
    start();
})();
