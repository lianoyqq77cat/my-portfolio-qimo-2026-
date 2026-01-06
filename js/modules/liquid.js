// 这是一个简化的 WebGL 模拟，使用 Canvas 2D 实现“放大镜/鱼眼”效果
// 真正的 WebGL 液体对于单文件来说太长了，这个能达到类似视觉目的
export function initLiquid() {
    const canvas = document.getElementById('liquid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // 设置画布大小
    const resize = () => {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // 加载图片
    const img = new Image();
    img.src = canvas.dataset.src;
    
    let mx = -1000, my = -1000;
    document.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        mx = e.clientX - rect.left;
        my = e.clientY - rect.top;
    });

    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 1. 绘制原图
        // 这里的 object-cover 逻辑简化处理
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2;
        
        ctx.drawImage(img, x, y, w, h);

        // 2. 绘制扭曲 (鱼眼效果)
        // 在鼠标位置切出一个圆形区域并放大绘制
        if (img.complete) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(mx, my, 150, 0, Math.PI * 2);
            ctx.clip();
            // 放大绘制
            const zoom = 1.5;
            ctx.drawImage(img, x - (mx - x) * (zoom - 1), y - (my - y) * (zoom - 1), w * zoom, h * zoom);
            ctx.restore();
            
            // 3. 添加酸性边缘
            ctx.beginPath();
            ctx.arc(mx, my, 150, 0, Math.PI * 2);
            ctx.strokeStyle = '#CCFF00';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        requestAnimationFrame(draw);
    };
    img.onload = draw;
}