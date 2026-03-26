# 🏯 小小史学家 — 儿童中国历史互动网站

专为小朋友设计的中国历史科普网站，用有趣的故事、互动问答和精美的视觉设计带领孩子探索五千年中华文明。

---

## ✨ 功能特色

- **🏛️ 朝代时间轴**：可拖动滚动的朝代卡片，覆盖夏朝至清朝共 11 个朝代
- **📖 历史故事**：小红书风格的故事卡片，支持按朝代筛选和关键词搜索
- **👑 历史人物**：点击人物卡片查看详细介绍弹窗
- **📅 大事年表**：重要历史事件纵向时间轴
- **🎯 每日一题**：互动答题，答对触发彩色纸屑动画
- **💡 四大发明**：造纸术、印刷术、指南针、火药专题卡片
- **🔍 全站搜索**：实时过滤故事内容
- **📱 响应式设计**：移动端与桌面端均可流畅浏览

---

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19 | UI 框架 |
| Vite | 8 | 构建工具 |
| CSS Modules | — | 组件级样式隔离 |
| Node.js | 22 | 开发运行环境 |

---

## 📁 项目结构

```
litter-histiry/
├── public/              # 静态资源（favicon、图标）
├── src/
│   ├── assets/          # 图片资源
│   ├── components/      # React 组件（每个组件含 .jsx + .module.css）
│   │   ├── Navbar/      # 顶部导航 + 搜索框
│   │   ├── Hero/        # 首屏大图区域
│   │   ├── DynastyScroll/  # 朝代横向滚动条
│   │   ├── StoryGrid/   # 故事卡片网格 + StoryCard
│   │   ├── FeaturedBanner/ # 本周精选横幅
│   │   ├── Figures/     # 历史人物网格
│   │   ├── Timeline/    # 大事年表
│   │   ├── Quiz/        # 答题模块
│   │   ├── KnowledgeCards/ # 四大发明
│   │   ├── Modal/       # 详情弹窗
│   │   └── Footer/      # 页脚
│   ├── data/            # 静态数据（朝代、故事、人物、题目、弹窗内容）
│   ├── hooks/           # useReveal（滚动入场动画）
│   ├── utils/           # spawnConfetti（彩色纸屑特效）
│   ├── styles/          # 全局 CSS 变量、动画、字体
│   ├── App.jsx          # 根组件（全局状态管理）
│   └── main.jsx         # 入口文件
├── nginx.conf           # 生产部署 Nginx 配置
├── vite.config.js       # Vite 构建配置
└── package.json
```

---

## 🚀 本地开发

### 前置要求

- Node.js >= 18
- npm >= 9

### 启动步骤

```bash
# 1. 克隆仓库
git clone <仓库地址>
cd litter-histiry

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

浏览器访问 [http://localhost:5173](http://localhost:5173) 即可看到效果。

### 其他命令

```bash
npm run build    # 生产构建，输出到 dist/
npm run preview  # 本地预览构建产物
npm run lint     # ESLint 代码检查
```

---

## 📦 生产部署

### 方式一：Nginx 静态部署

```bash
# 构建
npm run build

# 上传 dist/ 到服务器
scp -r dist/* user@your-server:/usr/share/nginx/html/
scp nginx.conf user@your-server:/etc/nginx/conf.d/history-site.conf

# 重载 Nginx
ssh user@your-server "sudo nginx -t && sudo systemctl reload nginx"
```

### 方式二：Docker 部署

创建 `Dockerfile`：

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

```bash
docker build -t history-kids .
docker run -p 80:80 history-kids
```

### 方式三：静态托管平台（推荐）

**Vercel：**
```bash
npm i -g vercel
vercel --prod
```

**Cloudflare Pages / GitHub Pages：**
- 构建命令：`npm run build`
- 输出目录：`dist`

---

## 🗺️ 后续规划

### 近期（内容扩充）
- [ ] 增加更多历史故事卡片，目标 50+ 篇
- [ ] 补充更多历史人物，涵盖文学、科技、军事各领域
- [ ] 扩充题库到 30+ 道题，并支持分类选题

### 中期（功能增强）
- [ ] 添加音频朗读，为低龄用户提供语音讲解
- [ ] 引入用户收藏功能（localStorage 本地存储）
- [ ] 故事详情页：每篇故事独立页面，支持分享链接
- [ ] 添加 PWA 支持，可离线浏览

### 长期（平台化）
- [ ] 后台 CMS：支持内容的在线编辑与发布
- [ ] 用户系统：学习进度记录、答题积分榜
- [ ] 多语言支持：简体中文 / 英语 / 繁体中文
- [ ] 家长端：查看孩子的学习报告

---

## 📄 许可证

本项目仅供学习与个人使用。
