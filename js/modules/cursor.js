import { lerp } from '../utils/math.js';

export function initCursor() {
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;

    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    const render = () => {
        rx = lerp(rx, mx, 0.15); ry = lerp(ry, my, 0.15);
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
        ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
        requestAnimationFrame(render);
    };
    render();

    // Hover 交互
    document.querySelectorAll('a, .hover-trigger').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}