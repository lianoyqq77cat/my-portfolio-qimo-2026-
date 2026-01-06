import { initCursor } from './modules/cursor.js';
import { initMarquee } from './modules/marquee.js';
import { initGlitchText } from './modules/glitch.js';
import { initDrag } from './modules/drag.js';
import { initLiquid } from './modules/liquid.js';

document.addEventListener('DOMContentLoaded', () => {
    initCursor();

    const path = window.location.pathname;

    // 简单路由逻辑
    if (path.includes('index.html') || path.endsWith('/')) {
        initMarquee();
    }
    if (path.includes('about.html')) {
        initGlitchText();
    }
    if (path.includes('collection.html')) {
        initLiquid();
    }
    if (path.includes('lookbook.html')) {
        initDrag();
    }
});