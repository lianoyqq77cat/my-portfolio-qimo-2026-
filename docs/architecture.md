# 📘 “先锋” (PIONEER) 官网 - 完整技术架构文档 (V1.0)

| 文档信息 | 内容 |
| --- | --- |
| **项目名称** | “先锋” (PIONEER) 买手店官网 |
| **文档类型** | 技术架构与实施规范 (Technical Architecture & Implementation Guide) |
| **版本号** | v1.0 (Execution Ready) |
| **最后更新** | 2026-01-07 |
| **适用对象** | 前端开发团队 (初学者友好) |
| **核心约束** | **NO Frameworks (无框架), NO Build Step (无构建), Native Only (纯原生)** |

---

## 1. 架构总览 (Architecture Overview)

### 1.1 设计理念

本项目采用 **“分布式静态多页应用 (Distributed Static MPA)”** 架构。
鉴于项目追求“数字粗野主义”风格且开发团队为初学者，我们将摒弃现代前端复杂的工程化流程（如 Webpack, React, Vue），回归 Web 开发的本质。

* **所见即所得：** 代码编辑器里的文件结构就是服务器上的文件结构。
* **浏览器即编译器：** 利用浏览器原生的 ES6 Modules 和 CSS3 特性，无需预编译。
* **性能优先：** 极简的代码体积，追求 Lighthouse 90+ 分数。

### 1.2 系统逻辑图

```mermaid
graph TD
    subgraph "浏览器运行时 (Browser Runtime)"
        DOM[DOM 树]
        CSSOM[CSSOM 树]
        JS[JS 引擎]
    end

    subgraph "核心模块 (Core Modules)"
        App[app.js (入口)]
        Cursor[cursor.js (光标)]
        Marquee[marquee.js (跑马灯)]
        Liquid[webgl-liquid.js (液化)]
    end

    subgraph "静态资源 (Static Assets)"
        HTML[HTML Pages]
        Styles[CSS Variables & Rules]
        Media[Images & Fonts]
    end

    HTML -->|构建| DOM
    Styles -->|构建| CSSOM
    HTML -->|加载| App
    App -->|导入| Cursor
    App -->|导入| Marquee
    App -->|导入| Liquid
    DOM -->|交互/渲染| JS

```

---

## 2. 技术栈详细规范 (Technology Stack)

所有技术选型均锁定为**原生标准**，严禁引入 `npm` 包或第三方庞大库（如 jQuery, Three.js 完整版）。

| 维度 | 技术选型 | 具体规范与限制 |
| --- | --- | --- |
| **结构** | **HTML5** | 语义化标签 (`<nav>`, `<main>`) 结合粗野主义的 `<div>` 嵌套。**禁止**使用模板引擎。 |
| **样式** | **CSS3** | 使用原生 CSS Variables (`var(--name)`) 做主题管理。使用 Flex/Grid 布局。**禁止**使用 SCSS/LESS/Tailwind。 |
| **脚本** | **JavaScript (ES6+)** | 使用原生 ES Modules (`import/export`)。**禁止**使用 Babel 转译，**禁止**使用 TypeScript。 |
| **3D 图形** | **原生 WebGL API** | 手写轻量级 Shader 实现液化效果，或引入极小的辅助库（如 `ogl` 的微缩版，需直接下载 JS 文件）。 |
| **字体** | **WOFF2** | 必须本地托管 (`/assets/fonts/`)，禁止引用 Google Fonts 等外部 CDN。 |
| **开发工具** | **VS Code + Live Server** | 利用 Live Server 插件进行本地预览，保存即刷新。 |

---

## 3. 项目目录结构 (Directory Structure)

这是一个标准化的、可扩展的静态网站结构。请严格遵守文件命名（全小写，连字符分隔）。

```text
/ (Project Root)
├── index.html                  # 首页 (The Face)
├── about.html                  # 关于页 (The Concept)
├── collection.html             # 当季目录页 (The Goods)
├── lookbook.html               # 造型页 (The Vibe)
│
├── css/                        # [样式中心]
│   ├── main.css                # 主入口：包含 Reset, Base Styles
│   ├── variables.css           # 核心：定义颜色、字体、Z-Index
│   ├── typography.css          # 排版：大标题、故障文字样式
│   ├── layout.css              # 布局：Grid 系统、通用容器
│   └── pages/                  # 页面特有样式
│       ├── home.css
│       ├── about.css
│       ├── collection.css
│       └── lookbook.css
│
├── js/                         # [逻辑中心]
│   ├── app.js                  # 全局入口 (每个页面底部引入)
│   ├── modules/                # 功能模块 (按功能拆分)
│   │   ├── cursor.js           # 自定义光标逻辑
│   │   ├── marquee.js          # 跑马灯逻辑
│   │   ├── glitch-text.js      # 文字乱码解密逻辑
│   │   ├── drag-system.js      # 图片拖拽系统
│   │   └── webgl-liquid.js     # 鱼眼扭曲特效
│   └── utils/                  # 工具函数
│       ├── math.js             # 数学工具 (Lerp, Clamp)
│       ├── dom.js              # DOM 辅助 (封装 querySelector)
│       └── device.js           # 设备检测 (Mobile/Desktop)
│
└── assets/                     # [资源中心]
    ├── fonts/                  # Impact, Courier New (WOFF2)
    ├── icons/                  # SVG 图标
    └── images/                 # 图片资源 (按页面分文件夹)
        ├── home/               # 首页轮播图
        ├── collection/         # 目录页产品图
        │   ├── fish-eye/       # A区：鱼眼系列
        │   └── motion/         # B区：动势模糊系列
        └── lookbook/           # 造型页图片

```

---

## 4. 核心系统详细设计 (Core Systems Design)

### 4.1 全局样式系统 (The CSS System)

为了实现“酸性美学”和“粗野主义”，我们需要一套强大的变量系统。请在 `css/variables.css` 中定义：

```css
:root {
    /* 1. 色彩盘 (Acid Palette) */
    --color-void: #000000;       /* 深黑背景 */
    --color-acid: #CCFF00;       /* 酸性绿 (高亮/光标) */
    --color-raw: #F0F0F0;        /* 灰白 (正文) */
    --color-glitch: #FF00FF;     /* 故障紫 (辅助) */

    /* 2. 排版 (Typography) */
    --font-heading: 'Impact', sans-serif;
    --font-body: 'Courier New', monospace; /* 代码感 */
    --size-hero: 15vw;           /* 溢出式标题 */

    /* 3. 层级管理 (Z-Index Layers) - 极其重要 */
    --z-negative: -1;
    --z-background: 0;
    --z-content: 10;
    --z-floating: 50;            /* 拖拽图片 */
    --z-nav: 100;
    --z-cursor: 9999;            /* 永远在最顶层 */
}

```

### 4.2 模块化 JavaScript 系统 (The Module System)

由于没有打包工具，我们使用原生的 `<script type="module">`。

**HTML 引入方式 (所有页面):**

```html
<script type="module" src="./js/app.js"></script>

```

**`js/app.js` (主控逻辑):**

```javascript
import { initCursor } from './modules/cursor.js';
import { initMarquee } from './modules/marquee.js';
// 导入其他模块...

// 1. 初始化全局功能
document.addEventListener('DOMContentLoaded', () => {
    initCursor(); // 启动光标
    
    // 2. 路由检测 (根据当前页面 URL 启动特定功能)
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        initMarquee();
    } else if (path.includes('collection.html')) {
        // 动态导入 WebGL (仅在需要时加载，提升性能)
        import('./modules/webgl-liquid.js').then(module => module.initWebGL());
    }
});

```

---

## 5. 关键功能实现规范 (Key Feature Specs)

### 5.1 自定义光标 (Custom Cursor)

* **需求：** 隐藏系统光标，使用自定义的“点”+“圈”跟随。
* **文件：** `js/modules/cursor.js`
* **实现细节：**
* 使用 `requestAnimationFrame` 更新圆圈位置（实现延迟拖尾）。
* 利用 `Math.lerp(current, target, 0.1)` 实现平滑插值。
* **交互态：** 监听 `mouseover` 事件，当目标是 `<a>` 或 `<button>` 时，添加 class `is-hover` (放大+反色混合模式 `mix-blend-mode: difference`)。



### 5.2 首页跑马灯 (Interactive Marquee)

* **需求：** 巨大文字无限滚动，速度随鼠标位置改变。
* **文件：** `js/modules/marquee.js`
* **实现细节：**
* **结构：** 容器内放置两个完全一样的文本 `<span>`。
* **动画：** 使用 JS 每一帧更新 `transform: translateX(currentPos + speed)`。
* **无缝循环：** 当第一个 `span` 完全移出屏幕左侧时，瞬间将整体位置重置。
* **速度控制：** 计算 `(window.innerWidth / 2 - mouseX) * 0.1` 作为速度因子。



### 5.3 Lookbook 随机散落与拖拽 (Scatter & Drag)

* **需求：** 图片随机分布，可自由拖拽堆叠。
* **文件：** `js/modules/drag-system.js`
* **实现细节：**
* **初始化：** 遍历所有图片，设置 `position: absolute`，随机生成 `top` (10%-80%) 和 `left` (10%-80%)。
* **拖拽逻辑：**
* `mousedown`: 记录鼠标 offset，将当前图片 `zIndex` 设为最高。添加 `mousemove` 监听。
* `mousemove`: 更新图片 `top/left`。
* `mouseup`: 移除 `mousemove` 监听。


* **移动端适配：** 必须同时监听 `touchstart`, `touchmove`, `touchend`。



### 5.4 目录页 WebGL 液化 (Liquid Distortion)

* **需求：** 鼠标滑过图片产生水波纹扭曲。
* **文件：** `js/modules/webgl-liquid.js`
* **降级策略：**
* **Step 1:** 检查 `js/utils/device.js` 中的 `isMobile()`。
* **Step 2:** 如果是手机，直接不初始化 WebGL，显示静态 CSS Grid 布局。
* **Step 3:** 如果是 PC，创建一个全屏 Canvas 覆盖在图片区域上方，将 HTML 图片作为纹理 (Texture) 传入 Shader。



---

## 6. 开发与调试流程 (Workflow)

### 6.1 如何开始开发

1. 在 VS Code 中打开项目根目录。
2. 安装插件 **"Live Server"** (Ritwick Dey)。
3. 点击状态栏右下角的 **"Go Live"**。
4. 浏览器会自动打开 `http://127.0.0.1:5500/index.html`。
5. 修改 HTML/CSS/JS 文件，浏览器会自动刷新。

### 6.2 代码规范 (Coding Standards)

* **HTML:** 尽量保持扁平，减少不必要的嵌套。注释主要区块 (``)。
* **CSS:** 不要使用 ID 选择器 (`#header`)，全部使用 Class (`.header`)。
* **JS:**
* 严禁使用 `var`，全部使用 `const` 或 `let`。
* 严禁使用 `onclick="..."` 写在 HTML 里，全部在 JS 中使用 `addEventListener`。
* 严禁修改原生对象原型。



---

## 7. 部署策略 (Deployment)

由于是纯静态网站，部署极其简单且免费。

* **推荐方案：** GitHub Pages
* **步骤：**
1. 将代码推送到 GitHub 仓库。
2. 进入 Repository Settings -> Pages。
3. Source 选择 `main` branch, folder 选择 `/ (root)`。
4. 保存，等待 1 分钟即可访问。


* **其他方案：** Vercel (直接导入 GitHub 仓库，零配置)。

---

## 8. 风险与应对 (Risk Management)

| 风险点 | 应对方案 |
| --- | --- |
| **性能问题** | 图片如果不压缩会导致加载极慢。**必须**在上线前使用工具（如 TinyPNG）压缩所有图片，并提供 `.webp` 格式。 |
| **手机端体验** | 粗野主义在手机上容易显得“破碎”。**必须**在 `layout.css` 中使用 Media Queries (`@media (max-width: 768px)`) 将布局强制改为单列流式布局。 |
| **浏览器兼容性** | 虽然不需支持 IE，但需确保 WebGL 代码包含 `try-catch` 块，防止在旧显卡机器上报错导致白屏。 |