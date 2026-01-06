export function initDrag() {
    let zIndex = 10;
    document.querySelectorAll('.drag-item').forEach(el => {
        // 随机布局
        el.style.left = Math.random() * (window.innerWidth - 300) + 'px';
        el.style.top = Math.random() * (window.innerHeight - 400) + 'px';
        el.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;

        let isDown = false, startX, startY, initialLeft, initialTop;

        const start = (e) => {
            isDown = true;
            el.style.zIndex = ++zIndex;
            startX = e.pageX || e.touches[0].pageX;
            startY = e.pageY || e.touches[0].pageY;
            initialLeft = el.offsetLeft;
            initialTop = el.offsetTop;
            document.body.classList.add('hovering');
        };

        const move = (e) => {
            if(!isDown) return;
            e.preventDefault();
            const x = e.pageX || e.touches[0].pageX;
            const y = e.pageY || e.touches[0].pageY;
            el.style.left = (initialLeft + (x - startX)) + 'px';
            el.style.top = (initialTop + (y - startY)) + 'px';
        };

        const end = () => { isDown = false; document.body.classList.remove('hovering'); };

        el.addEventListener('mousedown', start);
        el.addEventListener('touchstart', start);
        window.addEventListener('mousemove', move);
        window.addEventListener('touchmove', move);
        window.addEventListener('mouseup', end);
        window.addEventListener('touchend', end);
    });
}