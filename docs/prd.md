# 📁 Product Requirements Document (PRD) - Extended Execution Version

| Document Metadata | Details |
| --- | --- |
| **Project Name** | “先锋” (PIONEER) 买手店官网 - 数字化改造 |
| **Version** | **2.0 (Detailed Specification)** |
| **Status** | **Ready for Architecture** |
| **Target Stack** | Native HTML5, CSS3, Vanilla JS (ES6+) |
| **Date** | 2026-01-06 |

---

## 1. 核心目标与成功指标 (Core Goals & Success Metrics)

### 1.1 项目目标

* **极致风格化**：构建一个完全遵循“数字粗野主义”和“酸性美学”的网站，视觉上必须包含：高对比度撞色、原始代码暴露、故意错位排版。
* **零依赖开发**：代码库必须是“纯净”的，不包含 `node_modules` 依赖地狱，没有任何构建步骤（No Build Step），打开 `index.html` 即可运行。
* **沉浸式交互**：用户在网站上的每一次鼠标移动、点击和滚动都必须得到即时的、非传统的视觉反馈。

### 1.2 成功指标 (Success Criteria)

1. **性能指标**：Google Lighthouse Performance 评分在 PC 端 > 90，移动端 > 85（得益于无框架开销）。
2. **兼容性**：在 Chrome, Safari, Firefox, Edge 最新版上表现一致；移动端 iOS/Android 布局无崩坏。
3. **还原度**：视觉效果需 100% 还原设计稿的“混乱感”，而非浏览器的默认对齐。

---

## 2. 详细功能需求 (Detailed Functional Requirements)

### 2.1 全局交互系统 (Global Interaction System)

#### **FR1: 自定义光标系统 (Custom Cursor System)**

* **逻辑定义**：
* 隐藏系统默认光标 (`cursor: none`)。
* 创建一个 `div` (id: `cursor-dot`) 跟随鼠标 `mousemove` 事件更新 `transform: translate(x, y)`。
* **延迟跟随**：增加第二个光标层 `div` (id: `cursor-outline`)，使用 `requestAnimationFrame` 实现带惯性的跟随效果 (Lerp 插值算法，系数约 0.1)。


* **状态变化**：
* **Default**：实心圆点 (或十字准星)，颜色 `#CCFF00`。
* **Hover (可交互元素)**：当鼠标悬停在 `<a>`、`<button>` 或可拖拽图片上时，光标放大 2 倍，混合模式设为 `mix-blend-mode: difference` (反色)。
* **Active (点击)**：鼠标按下 (`mousedown`) 时，光标瞬间缩小至 0.8 倍，释放时回弹。



#### **FR2: 动态跑马灯 (Interactive Marquee)**

* **逻辑定义**：
* 文本内容无限循环滚动 (通过复制 DOM 节点实现无缝衔接)。
* **速度控制**：监听 `mousemove` 事件获取 `e.clientX`。
* 屏幕中心为基准点 (速度 0 或 1x)。
* 鼠标越向左，滚动向左加速；鼠标越向右，滚动向右加速。


* **数学公式**：`speed = (window.innerWidth / 2 - e.clientX) * 0.1`。

### 2.2 页面级详细需求

#### **Page 1: 首页 (The Face)**

* **FR3: 溢出式排版 (Overflow Typography)**
* 标题文字大小设置为 `15vw` (视口宽度的 15%)，强制 `white-space: nowrap`，允许文字溢出屏幕边界，通过水平滚动或自动动画展示全貌。


* **FR4: 故障轮播 (Glitch Slider)**
* **切换逻辑**：每隔 3 秒自动切换图片。
* **转场效果**：不使用淡入淡出。在切换瞬间 (0.2s 内)，应用 CSS `clip-path: polygon(...)` 随机裁切图片 3-5 次，同时随机偏移 `transform: translate(...)`，模拟信号丢失效果。



#### **Page 2: 关于 (The Concept)**

* **FR5: 文本乱码解密 (Text Scramble)**
* **触发**：鼠标悬停在特定段落上。
* **算法**：
1. 保留原始文本字符串。
2. 创建一个字符池：`!<>-_\\/[]{}—=+*^?#`。
3. 每 50ms 随机替换 N 个字符为字符池中的符号。
4. 鼠标移出时，从左至右逐个恢复原始字符。




* **FR6: 巨型链接 (Giant Link)**
* 页面底部的 "CONTACT US" 链接。
* **交互**：Hover 时，字体大小从 `2rem` 激增至 `20rem`，背景变为纯色填充屏幕，文字变为透明镂空 (`-webkit-text-stroke`)，z-index 覆盖所有内容。



#### **Page 3: 当季目录 (The Collection)**

* **FR7: 区域 A - WebGL 液化 (Liquid Distortion)**
* **技术实现**：使用原生 WebGL API 或极轻量库 (如 `ogl` 或手写 shader)。
* **Shader 逻辑**：将鼠标位置作为 `uniform vec2 uMouse` 传入片元着色器。计算当前像素与鼠标的距离，根据距离对纹理坐标 (UV) 进行正弦波 (`sin`) 偏移。
* **降级**：若检测到移动端 (`navigator.userAgent`) 或 WebGL 不支持，回退到静态图片展示。


* **FR8: 区域 B - RGB 色散 (Chromatic Aberration)**
* **技术实现**：利用 CSS `text-shadow` 或 `filter: drop-shadow`。
* **动画关键帧**：
```css
@keyframes glitch-anim {
  0% { text-shadow: -2px 0 red, 2px 0 blue; }
  25% { text-shadow: 2px 0 red, -2px 0 blue; }
  ...
}

```


* Hover 时通过 JS 添加包含该动画的 CSS class。



#### **Page 4: 造型 (The Vibe)**

* **FR9: 随机散落布局 (Random Scatter)**
* 页面加载时，遍历所有图片元素。
* **随机化**：
* `top`: `Math.random() * (viewportHeight - imgHeight)`
* `left`: `Math.random() * (viewportWidth - imgWidth)`
* `rotation`: `Math.random() * 40 - 20` (即 -20deg 到 20deg)




* **FR10: 原生拖拽 (Vanilla Drag & Drop)**
* **事件流**：
1. `mousedown`: 记录鼠标与图片左上角的偏移量 (`offsetX`, `offsetY`)；提升当前图片 `z-index` 至最高（如 9999）。
2. `mousemove` (绑定在 window 上): 更新图片 `top/left` = `e.clientY/X - offset`。
3. `mouseup`: 移除 `mousemove` 监听器。





---

## 3. 非功能需求与技术约束 (NFR & Constraints)

### 3.1 严格的代码规范 (Strict Coding Standards)

* **HTML**: 语义化标签 (`<section>`, `<nav>`, `<article>`)，但在视觉表现需要的 div 嵌套上可以适当放宽（为了实现某些粗野主义的边框或层叠效果）。
* **CSS**:
* 使用 **CSS Variables (Custom Properties)** 管理主题色 (`--color-acid-green: #CCFF00`)。
* 使用 **Flexbox** 和 **Grid** 进行布局。
* **禁止**使用 `!important`，除非用于覆盖第三方嵌入（如果有）。


* **JavaScript**:
* 使用 **ES6 Modules** (`<script type="module">`) 组织代码。
* 禁止使用 jQuery。DOM 操作必须使用 `document.querySelector` 等原生 API。
* 事件监听必须在组件卸载或页面离开时解绑（尽管是静态页，养成好习惯防止内存泄漏）。



### 3.2 资源管理 (Asset Management)

* **图片**：
* 所有大图必须提供 `<picture>` 标签，包含 `.webp` 源和 `.jpg` 回退源。
* Lazy Loading: 非首屏图片必须添加 `loading="lazy"` 属性。


* **字体**：
* 使用 WOFF2 格式。
* CSS 中定义 `font-display: swap` 防止文字隐形 (FOIT)。



### 3.3 移动端适配策略 (Mobile Strategy)

* **断点 (Breakpoints)**：
* Mobile: `< 768px` (单列布局，取消复杂 Canvas 特效)。
* Tablet: `768px - 1024px` (双列布局，保留部分 CSS 特效)。
* Desktop: `> 1024px` (自由布局，全特效)。


* **交互降级**：
* FR7 (WebGL 液化) 在移动端直接显示静态图。
* FR10 (拖拽) 在移动端需支持 Touch 事件 (`touchstart`, `touchmove`, `touchend`)，逻辑需兼容 Mouse 和 Touch。



---

## 4. 史诗与用户故事详情 (Detailed Epics & Stories)

为了让开发任务粒度更细，我们将 Epics 拆解为具体的开发任务。

### **Epic 1: 基础设施与视觉基调 (Infrastructure & Visual Core)**

* **Story 1.1: 搭建零依赖开发环境**
* AC1: 创建 `index.html`, `style.css` (或 `/css/main.css`), `/js/app.js`。
* AC2: 配置 VS Code Live Server 即可预览，无需 npm install。


* **Story 1.2: 全局 CSS 变量与重置**
* AC1: 定义颜色 `--bg-black`, `--text-white`, `--acid-green`。
* AC2: 定义字体 `--font-heading` (Impact), `--font-body` (Courier)。
* AC3: 全局设置 `box-sizing: border-box`，去除默认 margin/padding。


* **Story 1.3: 实现平滑滚动与光标系统**
* AC1: 实现自定义光标跟随鼠标。
* AC2: 实现光标 Hover 状态的样式变化。



### **Epic 2: 首页开发 (The Face)**

* **Story 2.1: 构建 Hero 区域布局**
* AC1: 实现全屏高度 (`100vh`) 的 Hero Section。
* AC2: 标题文字在视口改变大小时自动调整 (使用 `clamp()` 函数)。


* **Story 2.2: 实现交互式跑马灯**
* AC1: 文字内容无限循环无卡顿。
* AC2: 鼠标移动能改变滚动速度和方向。



### **Epic 3: 目录页核心特效 (The Goods - Tech Heavy)**

* **Story 3.1: 编写 WebGL 液化 Shader**
* AC1: 编写一个基础的 Vertex 和 Fragment Shader。
* AC2: 在 Canvas 上渲染一张纹理图片。
* AC3: 将鼠标坐标传递给 Shader，实现波纹扭曲。


* **Story 3.2: 移动端特性检测与降级**
* AC1: 编写工具函数 `isMobile()`。
* AC2: 若为真，隐藏 Canvas，显示 `<img>` 标签。



### **Epic 4: 造型页与拖拽 (The Vibe)**

* **Story 4.1: 实现图片随机散落算法**
* AC1: 图片加载完毕后，JS 计算随机位置并赋值 `style.top`, `style.left`。
* AC2: 确保图片不会完全飞出屏幕可视区域 (边界检测)。


* **Story 4.2: 统一拖拽逻辑 (Mouse + Touch)**
* AC1: 封装 `DragController` 类。
* AC2: 同时监听 Mouse 事件和 Touch 事件，实现跨端拖拽。



---

## 5. 项目文件结构规范 (Project Structure)

```text
/ (root)
├── index.html          # 单页应用入口（或多页结构的主页）
├── about.html
├── collection.html
├── lookbook.html
├── /assets
│   ├── /images         # 原始图片及 WebP
│   ├── /fonts          # WOFF2 字体文件
│   └── /icons          # SVG 图标
├── /css
│   ├── main.css        # 全局样式入口
│   ├── variables.css   # CSS 变量定义
│   ├── typography.css  # 排版样式
│   └── pages/          # 页面特定样式
│       ├── home.css
│       └── ...
└── /js
    ├── app.js          # JS 入口
    ├── /modules        # 功能模块
    │   ├── cursor.js   # 光标逻辑
    │   ├── marquee.js  # 跑马灯逻辑
    │   ├── glitch.js   # 故障文字逻辑
    │   ├── drag.js     # 拖拽逻辑
    │   └── webgl/      # WebGL 相关
    │       ├── renderer.js
    │       └── shaders.js
    └── /utils
        ├── math.js     # 数学工具 (Lerp, Clamp)
        └── device.js   # 设备检测