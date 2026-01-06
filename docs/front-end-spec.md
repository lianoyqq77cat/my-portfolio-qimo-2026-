# 📄 Front-End Design Specification (前端设计规范)

| 文档元数据 | 详情 |
| --- | --- |
| **项目名称** | “先锋” (PIONEER) 买手店官网 - 数字化改造 |
| **文档类型** | UI/UX Specification |
| **版本** | v1.0 (Final) |
| **状态** | **Approved for Development** |
| **最后更新** | 2026-01-06 |
| **基于文档** | Project Brief v2.0, PRD v2.0 |

---

## 1. Introduction (引言)

本文档定义了 **“先锋” (PIONEER) 买手店官网** 的用户体验目标、信息架构、用户流程和视觉设计规范。它作为视觉设计和前端开发的基础，确保在追求“数字粗野主义 (Digital Brutalism)”和“酸性美学 (Acid Graphics)”的同时，依然维持核心功能的可用性和技术可行性。

本文档旨在指导开发人员在 **纯 HTML/CSS/Vanilla JS** 的严格约束下实现高保真交互。

---

## 2. Overall UX Goals & Principles (总体 UX 目标与原则)

### 2.1 Target User Personas (目标用户画像)

* **核心受众：Z 世代潮流猎手 (The Trend Hunter)**
* **需求：** 寻找身份认同和社交货币，厌恶平庸的商业设计。
* **行为特征：** 对新奇的交互体验（如故障、错位）有极高的接受度，习惯非线性浏览。


* **次要受众：视觉先锋 (The Visual Professional)**
* **需求：** 欣赏独特的 UI/UX 实验，通过网站审美判断品牌段位。



### 2.2 Key Usability Goals (关键可用性目标)

1. **沉浸式探索 (Exploratory Immersion):** 用户应感觉到是在“探索”一个数字展览，而非使用工具。
2. **直觉化反馈 (Visceral Feedback):** 每一个微小的操作（移动、点击）都必须有即时的、夸张的视觉反馈（光标变化、文字抖动）。
3. **极速加载 (Performance as Aesthetic):** 得益于零依赖架构，页面切换和加载必须瞬间完成，保持流畅的“混乱感”。

### 2.3 Core Design Principles (核心设计原则)

1. **有序的混乱 (Ordered Chaos):** 视觉上打破网格、层叠错位，但 DOM 结构和交互逻辑必须清晰。
2. **原始暴露 (Raw Exposure):** 拥抱浏览器的原始质感（默认字体、无修饰边框），暴露代码感。
3. **反直觉交互 (Anti-Pattern is the Pattern):** 故意挑战传统的 UX 惯例（如巨大的光标、溢出的文字），将“不便”转化为“风格”。

---

## 3. Information Architecture (信息架构)

### 3.1 Site Map (网站地图)

采用扁平化层级，四个核心页面通过非传统导航连接。

```mermaid
graph TD
    A[首页 / HOME<br>(The Face)] -->|Marquee Nav| B[关于 / ABOUT<br>(The Concept)]
    A -->|Marquee Nav| C[当季目录 / COLLECTION<br>(The Goods)]
    A -->|Marquee Nav| D[造型 / LOOKBOOK<br>(The Vibe)]

    subgraph Collection Page
    C --> C1[区域 A: 鱼眼类<br>(Fish Eye)]
    C --> C2[区域 B: 动势模糊类<br>(Motion Blur)]
    end

    B --> E[联系我们 / Contact<br>(Huge Email Link)]

```

### 3.2 Navigation Structure (导航结构)

* **Primary Navigation (一级导航):**
* **形式:** **四角导航 (Corner Nav)** 或 **侧边悬浮文本**。
* **定位:** 悬浮或固定在屏幕角落，打破顶部导航栏的传统。
* **交互:** 始终可见，移动端折叠为浮动图标。


* **Secondary Navigation (二级导航 - Collection):**
* **形式:** 视觉分割线。
* **交互:** 鼠标左右移动触发区域切换（A区 vs B区）。


* **Breadcrumbs (面包屑):** **无 (None)**。为了保持视觉纯粹性，不使用面包屑。

---

## 4. User Flows (关键用户流程)

### 4.1 Flow: Browsing The Collection (浏览当季目录)

此流程包含核心技术难点（WebGL 与 CSS 特效）的触发逻辑。

```mermaid
graph TD
    Start[进入 Collection 页面] --> Detect{设备检测}
    Detect -->|Mobile| StaticView[显示静态双列布局]
    Detect -->|Desktop| SplitView[显示 A/B 区域分屏]
    
    SplitView --> HoverA[鼠标悬停区域 A (鱼眼)]
    HoverA --> EffectA[触发 WebGL 液化扭曲<br>(Liquid Distortion)]
    
    SplitView --> HoverB[鼠标悬停区域 B (动态模糊)]
    HoverB --> EffectB[触发 CSS 反色 + 色散<br>(Invert + Chromatic Aberration)]
    
    EffectA --> ClickItem[点击商品]
    EffectB --> ClickItem
    ClickItem --> ProductDetail[进入商品详情]

```

*(逻辑依据:)*

### 4.2 Flow: Interactive Lookbook (造型策展)

```mermaid
graph TD
    Start[进入 Lookbook 页面] --> Init[JS 计算随机坐标<br>(Random Scatter)]
    Init --> Render[图片散落在屏幕各处]
    
    Render --> Action{用户动作}
    Action -->|MouseMove| Cursor[光标变为 '十字准星']
    Action -->|MouseDown| DragStart[抓取图片<br>(Z-Index 提升至顶层)]
    
    DragStart --> Dragging[拖拽移动 (Mouse/Touch)]
    Dragging -->|Release| Drop[放置图片]
    
    Drop --> Result[形成用户自定义布局]

```

*(逻辑依据:)*

---

## 5. Component Library (组件库规范)

鉴于禁止使用框架，所有组件均为原生 HTML/CSS/JS 模式。

### 5.1 Global Components (全局组件)

| 组件名 | 视觉描述 | 交互行为 (Interaction) | 技术备注 |
| --- | --- | --- | --- |
| **Custom Cursor** | 双层结构：实心点 (Dot) + 延迟跟随圈 (Outline) | **Hover:** 放大 2 倍，混合模式 `difference` (反色)。<br>

<br>**Click:** 瞬间缩小回弹。 | 使用 `requestAnimationFrame` 实现平滑跟随。 |
| **Interactive Marquee** | 无限滚动的巨大文本条 | **Scroll:** 速度随鼠标 X 轴位置动态变化（左/右加速）。 | 纯 JS 复制 DOM 节点实现无缝循环。 |
| **Magnetic Button** | 原始边框按钮 | **Hover:** 按钮随鼠标轻微吸附移动，文字可能出现故障震颤。 | / |

### 5.2 Page-Specific Components (页面特定组件)

| 组件名 | 所属页面 | 描述 | 状态 |
| --- | --- | --- | --- |
| **Glitch Image** | Home | 带随机裁切效果的图片容器 | **Active:** 每 3s 触发 CSS `clip-path` 动画。 |
| **Scramble Text** | About | 看起来像乱码的文本段落 | **Hover:** 字符在 `!<>-_` 中随机跳变，最后还原为可读文字。 |
| **Giant Link** | About | 占据屏幕的超大 Email 链接 | **Hover:** 字体激增至 20rem，背景填满，层级覆盖全屏。 |

---

## 6. Branding & Style Guide (品牌与风格指南)

### 6.1 Color Palette (色彩规范)

使用高饱和度“酸性”色彩与深黑背景撞色。

| 颜色名称 | Hex / Value | 用途 |
| --- | --- | --- |
| **Void Black** | `#000000` 或 `#111111` | 背景色 |
| **Acid Green** | `#CCFF00` | **主色调**：高亮、光标、选中态 |
| **Glitch Purple** | `#FF00FF` | 辅助色：故障效果、RGB 色散 |
| **Raw White** | `#F0F0F0` | 正文文字（保持可读性） |
| **Holographic** | `linear-gradient(...)` | 银色金属/全息反光质感 |

### 6.2 Typography (排版规范)

* **Display (标题):**
* **Font:** `Impact`, `Archivo Black` (若加载失败则回退至粗体无衬线)。
* **Size:** `15vw` (视口宽度的 15%)，允许溢出。
* **Attributes:** Uppercase, Tight tracking (-0.05em).


* **Body (正文):**
* **Font:** `Courier New`, `Space Mono`, Monospace (等宽字体)。
* **Size:** `1rem` - `1.2rem`。
* **Attributes:** 模拟代码编辑器风格。



---

## 7. Responsiveness Strategy (响应式策略)

### 7.1 Breakpoints & Layout (断点与布局)

| 断点 | 设备类型 | 布局策略 | 特效降级 (Degradation) |
| --- | --- | --- | --- |
| **< 768px** | **Mobile** | **单列流式 (Single Column)**<br>

<br>内容垂直堆叠，导航折叠。 | **禁用 WebGL** (替换为静态图)<br>

<br>**禁用 Hover** (替换为 Click/Scroll)<br>

<br>**禁用 Custom Cursor**。 |
| **768px - 1024px** | **Tablet** | **双列/网格 (Grid)**<br>

<br>保留部分错位感。 | **禁用高耗能 WebGL**<br>

<br>保留 CSS 故障动画。 |
| **> 1024px** | **Desktop** | **自由布局 (Free Flow)**<br>

<br>完全还原设计稿。 | **全特效开启** (WebGL, Physics, etc.) |

---

## 8. Accessibility & Performance (可访问性与性能)

### 8.1 Accessibility Requirements

* **语义化标签:** 尽管视觉混乱，HTML 结构必须清晰 (`<main>`, `<nav>`, `<h1>`)。
* **键盘导航:** 所有自定义交互元素必须支持 `Tab` 聚焦，且聚焦态需有明显视觉提示（如 Acid Green 边框）。
* **减弱动态:** CSS 需包含 `@media (prefers-reduced-motion: reduce)`，在用户开启此设置时关闭故障闪烁和 WebGL 动画。

### 8.2 Performance Goals

* **Google Lighthouse:** PC > 90, Mobile > 85。
* **资源优化:** 图片必须提供 WebP 格式；Canvas 动画必须在页面不可见时暂停渲染以节省电量。