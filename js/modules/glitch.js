export function initGlitchText() {
    const chars = '!<>-_\\/[]{}—=+*^?#';
    const elements = document.querySelectorAll('.scramble-text');

    elements.forEach(el => {
        const originalText = el.innerText;
        el.addEventListener('mouseenter', () => {
            let interval = setInterval(() => {
                el.innerText = originalText.split('')
                    .map((char, index) => {
                        if(char === ' ') return ' ';
                        return Math.random() > 0.5 ? chars[Math.floor(Math.random() * chars.length)] : char;
                    }).join('');
            }, 50);
            
            el.addEventListener('mouseleave', () => {
                clearInterval(interval);
                el.innerText = originalText;
            }, { once: true });
        });
    });
}