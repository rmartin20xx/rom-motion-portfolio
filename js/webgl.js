'use strict';
// V3: procedural GPU particle sculpture, no external JS or model assets.
(() => {
    const canvas = document.querySelector('#particle-field');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl)
        return;
    const vert = `attribute vec3 a; uniform float t; uniform vec2 mouse; uniform vec2 aspect; varying float depth; void main(){float cy=cos(t*.24+mouse.x*.4),sy=sin(t*.24+mouse.x*.4);vec3 p=vec3(a.x*cy+a.z*sy,a.y,-a.x*sy+a.z*cy);float cx=cos(.25+mouse.y*.3),sx=sin(.25+mouse.y*.3);p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);float k=2.8/(3.8-p.z);gl_Position=vec4(p.xy*k*aspect,0.,1.);gl_PointSize=clamp(1.3+2.5*k,1.,5.);depth=(p.z+1.5)/3.;}`;
    const frag = `precision mediump float;varying float depth;void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.07,.5,d);vec3 c=mix(vec3(.20,.42,1.),vec3(.95,.86,.42),clamp(depth,0.,1.));gl_FragColor=vec4(c,a*(.32+depth*.62));}`;
    function shader(type, src) {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
            throw Error(gl.getShaderInfoLog(sh));
        return sh;
    }
    try {
        const prog = gl.createProgram();
        gl.attachShader(prog, shader(gl.VERTEX_SHADER, vert));
        gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, frag));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
            return;
        gl.useProgram(prog);
        const pts = [];
        const n = matchMedia('(max-width:680px)').matches ? 1300 : 2600;
        for (let i = 0; i < n; i++) {
            const u = i * 2.399963, v = Math.acos(1 - 2 * (i + .5) / n);
            const r = 1.17 + .12 * Math.sin(u * 3 + v * 8);
            pts.push(r * Math.sin(v) * Math.cos(u), r * Math.cos(v), r * Math.sin(v) * Math.sin(u));
        }
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, 'a');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
        const time = gl.getUniformLocation(prog, 't'), mouse = gl.getUniformLocation(prog, 'mouse'), aspect = gl.getUniformLocation(prog, 'aspect');
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.clearColor(0, 0, 0, 0);
        let mx = 0, my = 0, visible = true, clock = 0, last = 0, raf = 0, lost = false;
        const hero = canvas.closest('.hero-art');
        function resize() {
            const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
            canvas.width = Math.max(1, Math.round(r.width * d));
            canvas.height = Math.max(1, Math.round(r.height * d));
            gl.viewport(0, 0, canvas.width, canvas.height);
            const ratio = canvas.width / canvas.height;
            gl.uniform2f(aspect, Math.min(1, 1 / ratio) * 1.12, Math.min(1, ratio) * 1.12);
            draw();
        }
        function paused() {
            return document.documentElement.classList.contains('motion-paused') || matchMedia('(prefers-reduced-motion: reduce)').matches;
        }
        function draw() {
            if (lost)
                return;
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform1f(time, clock);
            gl.uniform2f(mouse, paused() ? 0 : mx, paused() ? 0 : my);
            gl.drawArrays(gl.POINTS, 0, n);
        }
        function loop(now) {
            raf = 0;
            if (lost || !visible || document.hidden || paused()) {
                last = 0;
                return;
            }
            clock += last ? Math.min(.05, (now - last) / 1000) : 0;
            last = now;
            draw();
            raf = requestAnimationFrame(loop);
        }
        function start() {
            if (!raf && !lost && visible && !document.hidden && !paused())
                raf = requestAnimationFrame(loop);
            else if (paused())
                draw();
        }
        hero.closest('.hero-body').addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect();
            mx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1));
            my = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1));
        }, { passive: true });
        new ResizeObserver(resize).observe(canvas);
        new IntersectionObserver(e => {
            visible = e[0].isIntersecting;
            start();
        }).observe(canvas);
        new MutationObserver(start).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        document.addEventListener('visibilitychange', start);
        canvas.addEventListener('webglcontextlost', e => {
            e.preventDefault();
            lost = true;
            document.documentElement.classList.remove('webgl-ready');
            cancelAnimationFrame(raf);
        });
        resize();
        document.documentElement.classList.add('webgl-ready');
        start();
    }
    catch (e) {
        document.documentElement.classList.remove('webgl-ready');
    }
})();
