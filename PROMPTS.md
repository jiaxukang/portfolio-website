# 作品集网站重写提示词（6 阶段）

> 用途：逐条喂给编码型 AI（Claude Code / Cursor），在现有 React 代码库上重写为「未来主义 / 太空感」炫酷版本。
> 语言约定：中文描述 + 英文技术术语/代码/类名。
> 内容不变：所有文案、图片、CV、EmailJS 表单、板块顺序全保留，只换皮。

## 全局约束（每阶段都适用，AI 需始终遵守）

- 技术栈：**Vite + React 18**，样式用 **Tailwind CSS**，动效用 **Framer Motion**，WebGL 用 **React Three Fiber + @react-three/drei**。
- 视觉方向：未来主义 / 太空感，参考 Bruno Simon、Active Theory 那类深空粒子质感。
- 配色：deep space black 底（`#0a0a12`），强调色 electric blue/cyan → violet 渐变，nebula 紫辉光晕。
- 只做 **dark mode**，不做亮色切换。
- 字体：标题 **Space Grotesk**（或 Sora），正文 **Inter**，均走 Google Fonts。
- 内容零改动：不改文案、图片、板块顺序、EmailJS 配置（`service_gtjxhqa` / `template_7nij3ah`）。
- 现有板块：Header / Nav / About / Experience / Service / Portfolio / Contact / Footer（Testimonials 现已注释禁用，保持禁用）。
- 移动端 / 低性能设备 / `prefers-reduced-motion` 时，重度效果自动降级。
- 每阶段结束后 `npm run dev` 必须能跑通、无报错、无 console error。

---

## 阶段 1 — 脚手架迁移（Vite + Tailwind + 依赖）

```
把这个 Create React App 项目迁移到 Vite + React 18，保持所有现有组件功能与内容不变。

要求：
1. 引入 Vite 作为构建工具，移除 react-scripts。更新 package.json 的 scripts：dev / build / preview。
2. 把入口从 src/index.js 调整为 Vite 约定（index.html 放到项目根目录，引用 /src/main.jsx）。保留现有 src/App.jsx 的板块结构不变。
3. 安装并配置 Tailwind CSS（含 postcss、autoprefixer），生成 tailwind.config.js 与全局 CSS 入口，引入 @tailwind base/components/utilities。暂不删除现有 component 级 .css 文件，后续阶段逐个替换。
4. 安装依赖：framer-motion、three、@react-three/fiber、@react-three/drei。
5. 在 index.html 里通过 Google Fonts 引入 Space Grotesk 与 Inter，在 tailwind.config.js 的 theme.fontFamily 里注册 display(Space Grotesk) 与 sans(Inter)。
6. 保留 @emailjs/browser、react-icons 及所有静态资源（src/assets 下的图片、CV pdf）。
7. 确认 npm run dev 能启动、页面与迁移前视觉一致、无 console error。

先不做任何视觉改造，本阶段只做构建层迁移，保证「一模一样但跑在 Vite 上」。完成后列出改动的文件清单。
```

**验收**：`npm run dev` 起得来，页面外观与旧站一致，无报错。

---

## 阶段 2 — 设计系统（色板 / 字体 / tokens / 全局氛围）

```
建立太空感设计系统，作为后续所有板块换皮的基础。

要求：
1. 在 tailwind.config.js 的 theme.extend 里定义 design tokens：
   - colors：space（背景层，如 base #0a0a12、raised #12121c）、cyan/electric-blue 强调、violet/nebula 紫，以及文本层级(primary/secondary/muted)。
   - 渐变工具：cyan → violet 的品牌渐变（用于标题高亮、按钮、边框 glow）。
   - boxShadow：定义 glow / neon 阴影（青色与紫色发光）。
   - 圆角、间距按需扩展。
2. 全局样式：body 用 deep space black 背景，叠加一层极淡的 nebula 径向渐变 + 细微星点噪声（纯 CSS，不用 WebGL），营造深空底。
3. 建立可复用的排版规则：display 字体用于大标题，正文用 Inter；标题支持渐变文字（cyan→violet）作为高亮。
4. 抽出一套通用 UI 原子（Tailwind class 组合或小组件）：glassmorphism 卡片（半透明 + backdrop-blur + 发光描边）、neon 按钮、section 容器与统一的 section 标题样式。
5. 定义统一的滚动入场动效规范（后续用 Framer Motion 实现）：淡入 + 上移 + 交错(stagger)。此阶段先把规范和可复用 variants 常量写好。
6. 确保所有 token 后续板块直接复用，不要在各板块里硬编码颜色。

完成后给我看更新后的 tailwind.config.js 和全局 CSS，以及新增的通用 UI 原子。
```

**验收**：全站底色变深空黑，tokens 可用，通用卡片/按钮样式就绪。

---

## 阶段 3 — Hero WebGL 背景（重头戏）

```
为 Header（Hero）区做一个 WebGL 太空粒子背景，这是全站唯一的重度 WebGL 效果。

要求：
1. 用 React Three Fiber + @react-three/drei 实现，封装成独立组件（如 src/components/header/SpaceBackground.jsx），作为 Header 的绝对定位背景层，内容(名字/标题/CTA/socials)浮在其上，保持现有文案与结构不变。
2. 效果：深空粒子场 / 星云。粒子用 cyan→violet 配色，缓慢漂浮、带景深；鼠标移动时轻微视差/扰动（parallax）。整体氛围参考 Bruno Simon、Active Theory 的太空质感，克制不刺眼。
3. 性能与降级（必须做）：
   - 检测 prefers-reduced-motion、移动端、低性能设备(如低 devicePixelRatio / 无 WebGL)：这些情况下不加载 Three.js 场景，改用纯 CSS 的静态 nebula 渐变作为兜底背景。
   - 桌面端限制 dpr、控制粒子数量，保证 60fps；用 drei 的 <Preload> 或懒加载，避免拖慢首屏。
   - Canvas 用 frameloop 按需渲染或在不可见时暂停。
4. 不改 Header 里的名字、职位、CTA 按钮、社交链接等内容，只替换其视觉包装与背景。
5. Hero 文案加入场动效（Framer Motion 淡入上移），与背景协调。

完成后确认：桌面端有粒子背景且流畅；移动端/reduced-motion 自动降级为静态渐变；无 console error。
```

**验收**：桌面 Hero 有流畅粒子背景，鼠标视差生效；移动端降级为静态渐变。

---

## 阶段 4 — 逐板块换皮（About / Experience / Service / Portfolio / Contact / Footer / Nav）

```
按太空感设计系统，逐个重写以下板块的样式，内容与数据全部保留不变。用阶段 2 建立的 tokens 和通用 UI 原子，逐板块用 Tailwind 替换掉旧的 component 级 .css，替换完成后删除对应旧 css 文件。

逐个处理（一次一个，改完确认无误再下一个）：

1. Nav：固定悬浮导航，改成 glassmorphism 胶囊/竖条，图标发光，active 项高亮为品牌渐变或 neon。保留现有平滑滚动与 active 高亮逻辑。
2. About：玻璃卡片布局，数据卡（经验/项目数等）加发光描边与 hover 微动。头像/图片加渐变边框或光晕。
3. Experience（技能）：技能项改为带 glow 的 glass 卡片网格，图标用强调色，hover 有轻微 3D 倾斜或上浮（CSS，不用 WebGL）。
4. Service：服务卡片玻璃拟态 + 渐变顶边，列表项前的勾选图标用 cyan 强调。
5. Portfolio：项目卡片 grid，图片圆角 + 悬浮时轻微 tilt/scale + 渐变光晕，标题与按钮走品牌样式。保留现有项目数据与链接。
6. Contact：联系方式卡片玻璃化；EmailJS 表单输入框改暗色 + focus 时 neon 边框，提交按钮用品牌渐变。EmailJS 配置(service_gtjxhqa / template_7nij3ah)与逻辑完全不动。
7. Footer：暗色，社交图标 hover 发光，保留现有链接与版权文案。

统一约束：所有板块用一致的 section 容器、标题样式、间距节奏；不改任何文案、图片、链接、表单逻辑。每个板块保证响应式（移动端单列、桌面多列）。
```

**验收**：每个板块换成太空玻璃风，内容/链接/表单逻辑不变，旧 css 清理干净，移动端不塌。

---

## 阶段 5 — 滚动动效与微交互（Framer Motion）

```
用 Framer Motion 给全站加统一的滚动入场动效与微交互，复用阶段 2 定义的动效规范。

要求：
1. 各 section 进入视口时：淡入 + 上移，子元素 stagger 交错出现（用 whileInView + viewport once）。
2. 卡片 hover：轻微上浮/缩放 + 发光增强（Portfolio、Service、Experience、About 数据卡）。
3. 按钮 hover/tap：品牌渐变流动或发光脉冲的 micro-interaction。
4. Nav 切换 active 时的指示器用 layout 动画平滑过渡。
5. 可选：section 标题或分隔处加细微的发光线条/装饰动画。
6. 全部动效尊重 prefers-reduced-motion：开启时禁用位移与缩放，仅保留即时显示或极轻淡入。
7. 动效要克制、高级，不要花哨到干扰阅读；时长/缓动统一（用共享的 transition 常量）。

完成后确认滚动浏览全站时动效连贯、无卡顿、无布局跳动(layout shift)。
```

**验收**：滚动全站入场动效顺滑一致，hover 微交互到位，reduced-motion 生效。

---

## 阶段 6 — 性能优化与降级收尾

```
做最终的性能优化与全设备验证。

要求：
1. WebGL：确认 Three.js 场景按需加载（code-split / 懒加载），首屏不被拖慢；不可见或降级时不占用渲染。
2. 图片：portfolio 与 assets 图片压缩/使用合适尺寸，加 loading="lazy"，避免 CLS。
3. 字体：Google Fonts 用 display=swap，避免 FOIT。
4. 全面校验降级链路：移动端、低性能、prefers-reduced-motion 三种情况下，Hero 走静态渐变、动效退化，页面依然完整可用、快。
5. 跑一遍构建 npm run build 确认产物正常、体积合理；本地 preview 验证。
6. 基础可访问性：颜色对比达标、图片有 alt、表单有 label、交互元素可键盘访问、focus 可见。
7. 清理：删除迁移残留的无用文件/依赖（旧 CRA 配置、已替换的 css、未用 import）。

完成后给我一份收尾报告：改了哪些、构建产物体积、桌面/移动表现、以及仍需人工确认的点。
```

**验收**：`npm run build` 通过，三种降级链路可用，无明显性能/可访问性问题，残留清理干净。

---

## 使用建议

- **一阶段一提交**：每阶段跑完 `npm run dev` 验收 + git commit，出问题好回滚。
- **阶段 4 一板块一确认**：别让 AI 一次全改完，逐个板块看效果。
- 觉得某处不够炫，就在对应阶段提示词里追加一句具体描述（如"粒子换成流体扭曲网格"），再重跑那一阶段。
