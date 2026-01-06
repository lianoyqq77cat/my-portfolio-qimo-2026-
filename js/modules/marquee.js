export function initMarquee() {
    const track = document.querySelector('.marquee-track');
    if (!track) return;
    
    // 复制内容填满屏幕
    const content = track.innerHTML;
    track.innerHTML = content.repeat(4);

    let pos = 0;
    let speed = 2;
    
    document.addEventListener('mousemove', e => {
        const center = window.innerWidth / 2;
        // 鼠标在左侧加速向左，在右侧加速向右
        speed = (e.clientX - center) * 0.05; 
    });

    const animate = () => {
        pos -= speed;
        // 循环逻辑
        if (pos <= -track.offsetWidth / 4) pos = 0;
        if (pos > 0) pos = -track.offsetWidth / 4;
        
        track.style.transform = `translateX(${pos}px)`;
        requestAnimationFrame(animate);
    };
    animate();
}