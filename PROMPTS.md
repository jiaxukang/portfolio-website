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

---
---

# 第二轮：结构与内容重构（阶段 7~12）

> 背景：第一轮只换了样式，板块结构没动，页面出现「同一节拍重复 5 次」的模板感，且内容落后于最新 CV。
> 本轮解决两件事：**页面节奏差异化** + **内容全面对齐 CV**。

## 定位变更（覆盖第一轮的全局约束）

- 站点定位从「求职转化」改为 **纯个人展示 / 追求 wow 与高级感**。
- **内容唯一真相源：`src/assets/cv.pdf`**。第一轮「内容主体不变」的约束作废，内容以 CV 为准更新。
- 结构策略：**保留板块制**，不做全站叙事式重构；靠「每个板块一种版式」消灭模板感。
- WebGL 范围**不扩大**，仍只有 Hero 一处；其余靠版式 + CSS/Framer Motion 微动效。
- 仍只做 dark mode，配色/字体/tokens 沿用第一轮（`tailwind.config.js` 已就绪，勿重复造）。
- 不公开手机号。

## 板块变更总览

- **删除**：`Service`（内容与 Experience 100% 重复，且含通用软技能套话）
- **新增**：`Work Experience`（时间线）、`Education & Certification`
- **新顺序**：`Hero → About → Work Experience → Portfolio → Skills → Education & Cert → Contact → Footer`

## CV 权威内容（照抄，勿臆造）

**身份**
- 姓名：Felix Ken
- 头衔（网站用）：`Senior Full Stack Developer & Data Engineer`
- 地点行：`Melbourne, VIC · Full Work Rights (485 Visa)`（不写签证到期时间）
- LinkedIn：`https://www.linkedin.com/in/felix-ken/`
- GitHub：`https://github.com/jiaxukang`
- Email：`kangjiaxu0605@gmail.com`，WeChat：`5445101`
- 手机号 `0490074020` **不上站**

**Professional Summary（About 正文用）**
> Full Stack Developer and Data Engineer with 3+ years of professional experience delivering scalable, cloud-based software and data solutions. Strong background in modern backend development using .NET and Python, with hands-on exposure to APIs, data integration pipelines, and analytics platforms. Experienced working across application builds, data pipelines, and cloud-native environments, with a strong focus on maintainability, performance, and long-term scalability. Collaborative and client-focused, with a passion for using data to demonstrate real business value and improve decision-making.

**Work Experience（3 段，公司名公开写）**
1. `Senior Software Engineer & Data Engineer` | **Websilk (DPTR)** | Melbourne, VIC | `Feb 2026 – Present`
   - Deliver and maintain enterprise CMS and web platform solutions using Sitefinity, .NET Framework/.NET Core across multiple client projects.
   - Own full delivery lifecycle: production troubleshooting, technical documentation, code reviews, deployment pipelines via Azure DevOps.
   - Expanding data engineering capability through Snowflake, ETL workflows and cloud-native data platform technologies.
2. `Software Engineer` | **Open Law** | Sydney, NSW (Remote) | `Nov 2023 – Nov 2025`
   - **Promoted to Lead Contributor within one month**; shortened release cycles by ~15% and improved cross-team collaboration.
   - Designed enterprise-grade backend services and RESTful APIs following clean architecture, enabling cross-stack adoption across Java and .NET.
   - Enhanced reliability of a **20-year legacy Java platform** via JaCoCo coverage, automated testing and CI/CD pipelines.
3. `Software Engineer` | **ItemTube** | Melbourne, VIC | `Dec 2022 – Nov 2023`
   - **Promoted to Main Developer within 6 months**; recognised with outstanding performance evaluation (**Top 10%, 2023**).
   - Led backend development with Python, FastAPI and PostgreSQL supporting **~6,000 active users**.
   - Collaborated with PMs and frontend devs to ship features and integrations, enabling **~30% faster release cycles**.

**Skills（7 类，去掉自评等级）**
- Backend: C# (.NET Core), Node.js, REST APIs, Java (Spring Boot), Python (FastAPI, Django), ORM (Hibernate JPA, EF Core)
- Frontend: Angular, React, Next.js, JavaScript/TypeScript, Tailwind CSS, Sass, HTML/CSS
- Architecture & Design: Clean Architecture, Microservices, Event-driven systems (Kafka), Rate Limiting, Idempotency, Automation test
- Databases: PostgreSQL, SQL Server, MySQL, Redis, SQL/NoSQL, Data Modelling, SQL Optimisation, Stored Procedures
- Cloud & DevOps: Azure (Pipelines, Web Services), AWS (EC2, S3, RDS), Git/GitHub, Docker, Kubernetes, Jenkins, Nginx, CI/CD pipelines, ELK Stack, Linux
- Testing & Integration: JUnit, Playwright, Mockito, Selenium, Pytest, Integration Testing, Swagger/OpenAPI, Stripe
- Ways of Working: Agile/Scrum, Jira, End-to-End Ownership, Cross-functional Collaboration, Clear Communication, Problem Solving

**5 个精选项目（Portfolio 一级展示，数据以 CV 为准）**
| 项目 | 成果 | 技术栈 | 链接 |
|---|---|---|---|
| Jade — Legislation Ingestion System | 数据准确率提升 **30x**；Selenium + Docker 化 AWS 管线自动化多州追踪 | Java, Spring, PostgreSQL, Selenium, Docker, AWS | https://jade.io |
| BFSLA — Member Management Platform | 首月处理 **$30K** 会员支付 | Next.js, Supabase, Sanity CMS, Stripe | **https://www.bfsla.org/home** |
| Delambre — Document Processing Engine | 转换耗时 **24h → 1h**，数据一致性 **+95%** | Java Spring Boot, Apache POI, Visitor pattern, Spring Batch, PostgreSQL | https://github.com/jiaxukang （后端引擎，无 UI） |
| Do Job Now — Job Management System | 自动化财务报表，人工对账时间 **-40%** | Python, FastAPI, PostgreSQL, Alembic, Docker, Kubernetes, Angular, TypeScript | https://www.dojobnow.com/ |
| Skinet — E-commerce Platform（Personal） | **100%** 功能完成度、页面加载 **-60%**、DB 调用 **-40%**、**15+** REST APIs | C#, ASP.NET Core, Angular, SQL Server, Azure, Redis, Clean Architecture | repo https://github.com/jiaxukang/ECommerceWebsite / demo https://skinet-felix.azurewebsites.net/ |

**Education & Certification（5 条）**
- Master of Information Technology | University of Melbourne | 2022
- Bachelor of Computer Science | University of Arizona | 2020
- SnowPro Core Certification | Snowflake | 2026
- Next.js 15 & React: The Complete Guide | Udemy | 2025
- Build an E-Commerce App with .NET Core & Angular | Udemy | 2025

**About 数字大字报（4 个）**
`3+` Years Experience · `2` Fast Promotions · `14` Projects Delivered · `Top 10%` Performance 2023

---

## 阶段 7 — 板块骨架重排 + 统一编号标题

```
重排页面板块骨架，并替换全站板块标题样式。本阶段只动结构与标题，不动各板块内部版式。

要求：
1. 删除 Service 板块：移除 src/components/service/ 整个目录及 App.jsx 中的 import 与使用。
2. 新建两个板块组件占位并接入 App.jsx：
   - src/components/experience/WorkExperience.jsx（id="work"）
   - src/components/education/Education.jsx（id="education"）
   先只放板块标题和最简内容，下一阶段填充。
3. App.jsx 板块顺序改为：Header → Nav → About → WorkExperience → Portfolio → Experience(Skills) → Education → Contact → Footer。
4. 把 index.css 里的 .section-heading（居中 h5 + 渐变 h2）替换为编号式标题：
   - 形态：左对齐，`01 /` 编号用 cyan 单色小字，板块名用 display 字体大字，右侧接一条向右延伸、由 cyan 渐隐到透明的 1px 发光横线。
   - 抽成可复用组件 src/components/common/SectionTitle.jsx，props: index（如 "01"）、title、可选 kicker。
   - 移动端：编号与标题堆叠，横线缩短。
5. 各板块编号：01 About / 02 Experience / 03 Work / 04 Skills / 05 Education（注意编号按视觉顺序：About=01, Work Experience=02, Portfolio=03, Skills=04, Education=05, Contact=06）。
6. 所有板块换用 SectionTitle，删除旧的 .section-heading 相关 CSS。

完成后 npm run dev 确认：Service 消失、新板块占位出现、所有标题变为左对齐编号式、无 console error。
```

**验收**：8 个板块按新顺序排列，标题全部左对齐编号式，Service 彻底移除。

---

## 阶段 8 — Work Experience 时间线板块

```
实现 Work Experience 时间线板块（src/components/experience/WorkExperience.jsx, id="work"）。

内容用本文档「CV 权威内容 → Work Experience」三段，公司名照写，勿臆造。

版式要求（必须与其他板块明显不同，这是打破卡片网格单调的关键）：
1. 竖向发光轨道：一条从上到下的 1px 渐变竖线（cyan → violet → 透明），每段经历在轨道上有一个发光节点（小圆点 + 光晕 + 呼吸动画）。
2. 每段经历：职位（display 字体，较大）、公司名（cyan 强调）、地点、起止时间（右对齐或节点旁的小字），下方 2~3 条成果 bullet。
3. 关键数字与晋升字样要视觉强调：如 "within one month"、"Top 10%"、"~6,000 active users"、"~15%"、"~30%" 用 cyan 或渐变高亮 + 略大字重，让人一眼扫到。
4. 当前职位（Websilk, Feb 2026 – Present）的节点用更强的发光 + "Present" 脉冲标记，区别于历史职位。
5. 滚动入场：每段经历依次 stagger 出现；轨道竖线可做随滚动从上往下"生长"的动画（Framer Motion useScroll + scaleY）。
6. 移动端：轨道靠左，内容单列右移；不出现横向滚动。
7. 尊重 prefers-reduced-motion：关闭生长动画与呼吸效果。

不要用 glass-card 卡片包裹每段经历——那会退回卡片阵。用轨道 + 留白构建层次。
```

**验收**：竖向发光时间线，3 段经历，关键数字高亮，轨道随滚动生长，移动端正常。

---

## 阶段 9 — About 重构（Summary + 数字大字报）

```
重构 About 板块（src/components/about/About.jsx）。

要求：
1. 删除现有 4 张信息卡（experience / Certification / Education / 485 VISA）——学历与证书移交 Education 板块，签证信息移交 Hero。
2. 新版式：左侧头像（保留 src/assets/me-about.jpg，维持渐变边框 + 光晕），右侧为 CV 的 Professional Summary 正文（照抄本文档提供的英文原文），下方保留 "Let's Talk" 按钮。
3. 新增横向数字大字报（stat strip），4 项，横排一行（移动端 2×2）：
   - `3+` Years Experience
   - `2` Fast Promotions
   - `14` Projects Delivered
   - `Top 10%` Performance 2023
   数字用超大 display 字体 + 品牌渐变文字，下方小字标签用 ink-muted。项与项之间用 1px 竖向渐变分隔线，不要用卡片包裹。
4. 数字入场时做 count-up 计数动画（进入视口触发一次）；"Top 10%" 这类非纯数字项做淡入即可。
5. 尊重 prefers-reduced-motion：关闭 count-up，直接显示终值。
6. 移动端：头像与正文单列堆叠，数字条 2×2 网格。

数字条不要用 glass-card。它的视觉语言应该是"排印 + 分隔线"，与时间线、卡片都不同。
```

**验收**：About 为头像 + Summary + 无卡片的数字大字报，count-up 生效，移动端 2×2。

---

## 阶段 10 — Portfolio 分层 + Skills 标签云 + Education 双列

```
重做三个板块的版式，一个一个来，改完一个确认再下一个。

### 10a. Portfolio（src/components/portfolio/Portfolio.jsx, id="portfolio"）
1. 分层展示：本文档「5 个精选项目」升级为大尺寸精选卡（Featured），其余 9 个项目降级为紧凑小卡，收进 "More Projects" 可展开区（默认折叠，用 Framer Motion AnimatePresence 展开）。
2. 精选卡版式：大图（左右交替错位布局，奇偶行反向，形成 zigzag 节奏）、项目名 display 大字、成果句（量化数字用 cyan 高亮）、技术栈 chip 行、website/demo/GitHub 链接按钮。
3. 精选卡内容与链接严格按本文档表格更新，特别注意：
   - BFSLA 链接修正为 https://www.bfsla.org/home（现在错填成 dfvbenchbook 地址，务必修正）
   - Delambre 标注「Backend engine, no UI」
   - Skinet 标为 Personal Project，repo 与 demo 两个链接分开
   - 量化数字用 CV 版本（30x / 24h→1h + 95% / -40% / 60%+40%+15 APIs）
4. 保留现有的 modal/lightbox 交互（如有），确保折叠区内的项目也能正常打开。
5. 移动端：精选卡单列（图上文下），不做 zigzag。

### 10b. Skills（src/components/experience/Experience.jsx, id="skills"）
1. 内容换成本文档「Skills 7 类」，**彻底删除自评等级**（Intermediate/Advanced/Experienced 全部移除）。
2. 版式改为标签云 / chip 流：每类一个分组，类名左侧小标题（violet 或 cyan），右侧是该类技能的 chip 流（圆角 pill、半透明底、细发光描边、hover 时发光加强并轻微上浮）。
3. 分组之间用细发光分隔线；不要用 glass-card 包裹分组（避免卡片阵）。
4. chip 入场做 stagger 淡入放大；数量多，stagger 间隔要小（0.02~0.03s）避免拖沓。
5. 移动端：分组单列，chip 自动换行。

### 10c. Education & Certification（src/components/education/Education.jsx, id="education"）
1. 内容为本文档「Education & Certification」5 条，务必包含 SnowPro Core Certification | Snowflake | 2026。
2. 版式：紧凑双列——左列 Education（2 条学历），右列 Certification（3 条证书）。每条一行：名称（较大）+ 机构（ink-secondary）+ 年份（右对齐，cyan 单色）。条目之间用 1px 渐隐发光分隔线。
3. 低调收尾，不加大图不加卡片，视觉重量明显低于 Portfolio 和时间线。
4. 移动端：双列变单列，Education 在前。
```

**验收**：Portfolio 有 5 大精选（zigzag）+ 折叠更多、BFSLA 链接已修正；Skills 为 7 类 chip 流无自评等级；Education 为紧凑双列。

---

## 阶段 11 — Hero 纯排印化 + Nav/Footer 修复

```
### 11a. Hero（src/components/header/Header.jsx）
1. 删除底部的圆顶头像块（rounded-t-[12rem] 那个 div 及 src/assets/img3.png 的 import）——它与 WebGL 粒子背景视觉语言冲突，且 About 已有头像。
2. 删除旋转 90° 的 "Scroll Down" 文字链接，换成底部居中的极简滚动指示：一条竖向细发光线 + 小箭头，带缓慢上下呼吸动画（reduced-motion 时静止）。
3. 头衔改为 `Senior Full Stack Developer & Data Engineer`。
4. 在头衔下方加一行小字（ink-muted，字号小、字距略宽）：`Melbourne, VIC · Full Work Rights (485 Visa)`。不要写签证到期时间。
5. 名字 "Felix Ken" 字号大幅加大（display 字体，桌面端做到视觉主角级别，配合 clamp 做流式字号），保持品牌渐变。
6. 保留 CTA（Download CV / Let us Talk）与 HeaderSocials（LinkedIn + GitHub，链接已正确）。
7. 保留 WebGL 粒子背景与现有降级逻辑（useWebGLEnabled），不改。
8. 若 img3.png 不再被任何组件引用，从 src/assets/ 删除。

### 11b. Nav（src/components/nav/Nav.jsx）
1. 链接补齐为 7 项，与新板块 id 对应：#header / #about / #work / #portfolio / #skills / #education / #contact，各配合适的 react-icons 图标并设 aria-label。
2. 用 IntersectionObserver 实现 scroll-spy：滚动时自动高亮当前板块（替换现在只认点击的 useState 逻辑）。点击仍可跳转并即时高亮。抽成 src/lib/useActiveSection.js。
3. 保留现有的 layoutId 胶囊滑动动画。
4. 7 个图标后检查移动端宽度，必要时缩小 padding/图标尺寸避免溢出。

### 11c. Footer（src/components/footer/Footer.jsx）
1. permalinks 与新板块对齐：Home / About / Work / Portfolio / Skills / Education / Contact。移除死锚点 #services。
2. 社交链接把 facebook / instagram / twitter 三个占位假链接**全部替换**为真实的 LinkedIn (https://www.linkedin.com/in/felix-ken/) 与 GitHub (https://github.com/jiaxukang)，图标用 BsLinkedin / FaGithub，target="_blank" rel="noreferrer"。
```

**验收**：Hero 无头像 blob、头衔与地点行正确；Nav 7 项且滚动自动高亮；Footer 无死链、社交为真实 LinkedIn+GitHub。

---

## 阶段 12 — 节奏复核、性能与收尾

```
最终复核与收尾。

要求：
1. 节奏复核：从上到下通读一遍，确认相邻板块**没有任何两个使用相同版式语言**。当前应为：
   Hero=全屏排印 / About=头像+正文+数字条 / Work=竖向时间线 / Portfolio=zigzag 大卡 / Skills=chip 流 / Education=紧凑双列 / Contact=卡片+表单。
   若发现重复，调整其中一个。
2. 内容复核：逐条对照 src/assets/cv.pdf，确认无遗漏、无过时数据、无与 CV 冲突的表述。特别检查：头衔含 Senior 与 Data Engineer、SnowPro Core 已出现、Portfolio 量化数字为 CV 版本、BFSLA 链接为 https://www.bfsla.org/home。
3. 清理：删除不再引用的组件目录（service/、testimonials/ 若确认弃用）、不再引用的图片资源、未使用的 import 与 CSS。
4. 图片优化：压缩体积偏大的资源（img3.png 若已删则忽略；g9.jpg ~966KB、g16.png ~545KB、me-about.jpg ~504KB 需压缩），全部加 loading="lazy" 并设定尺寸避免 CLS。
5. 性能：npm run build 通过，检查产物体积；确认 Three.js 仍为懒加载、首屏不被拖慢。
6. 可访问性：新增板块的对比度达标、图片有 alt、chip 与链接可键盘访问、focus 可见；时间线与数字条对屏幕阅读器语义合理（用 <ol>/<dl> 之类合适标签）。
7. 降级验证：移动端 / prefers-reduced-motion 两种情况下，Hero 走静态渐变、时间线生长与 count-up 关闭，页面完整可用。

完成后给一份报告：改了哪些板块、删了哪些文件、构建体积、以及仍需人工确认的点。
```

**验收**：无相邻板块版式重复，内容与 CV 一致，构建通过，降级链路正常，无用文件已清理。

---

## 第二轮阶段清单

| 阶段 | 做什么 |
|---|---|
| 7 | 删 Service、加 Work/Education 骨架、重排顺序、编号式标题 |
| 8 | Work Experience 竖向发光时间线 |
| 9 | About 重构：Summary + 数字大字报 |
| 10 | Portfolio 分层 zigzag / Skills chip 流 / Education 双列 |
| 11 | Hero 纯排印化 + Nav scroll-spy + Footer 修复 |
| 12 | 节奏复核、内容复核、性能与清理 |
