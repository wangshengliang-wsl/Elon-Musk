# Elon Musk 简历网站

这是一个使用 Next.js 开发的暗黑主题简历网站，展示了 Elon Musk 的生平信息、职业经历和成就。

## 功能特点

- 🌑 现代暗黑主题设计
- ⚡ 使用 Next.js 14 + React 18
- 🌍 **国际化支持** - 支持英语、中文、日语三种语言
- 🔄 **智能路由** - 自动语言检测和重定向
- 📱 完全响应式布局
- 🎨 精美的动画效果和交互
- 📊 展示详细的个人信息、教育背景、职业经历等

## 安装与运行

1. 安装依赖：

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

2. 运行开发服务器：

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

3. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)

## 国际化支持

网站支持以下三种语言：

- **英语 (English)** - 默认语言，访问路径：`/` 或 `/en`
- **中文** - 访问路径：`/zh`
- **日语 (日本語)** - 访问路径：`/ja`

### 语言切换

在网站右上角有一个语言切换器，点击即可切换语言。切换后：
- URL 会自动更新为对应的语言路径
- 页面内容会立即更新为选择的语言
- 支持浏览器前进/后退按钮

### 技术实现

- 使用 `next-intl` 库实现国际化
- 基于 Next.js App Router 的路由系统
- 翻译文件位于 `messages/` 目录
- 支持服务端和客户端渲染

## 构建生产版本

```bash
npm run build
npm start
```

## 技术栈

- **框架**: Next.js 14
- **UI**: React 18
- **国际化**: next-intl
- **样式**: CSS Modules
- **语言**: TypeScript

## 项目结构

```
Elon-Musk/
├── app/
│   ├── [locale]/         # 国际化路由目录
│   │   ├── layout.tsx    # 语言布局
│   │   └── page.tsx      # 主页
│   ├── components/       # React 组件
│   │   ├── Header              # 顶部标题区
│   │   ├── LanguageSwitcher    # 语言切换器
│   │   ├── BasicInfo           # 基本信息
│   │   ├── Education           # 教育背景
│   │   ├── Career              # 职业经历
│   │   ├── Achievements        # 成就里程碑
│   │   ├── Skills              # 技能专长
│   │   ├── RecentNews          # 近期动态
│   │   └── Footer              # 页脚
│   └── globals.css       # 全局样式
├── i18n/                 # 国际化配置
│   ├── routing.ts        # 路由配置
│   └── request.ts        # 请求配置
├── messages/             # 翻译文件
│   ├── en.json           # 英文翻译
│   ├── zh.json           # 中文翻译
│   └── ja.json           # 日语翻译
├── middleware.ts         # Next.js 中间件（处理语言重定向）
├── public/               # 静态资源
├── package.json
└── README.md
```

## 特色功能

### 响应式设计
- 完美适配桌面、平板和手机设备
- 流畅的动画和过渡效果

### 模块化组件
- 清晰的组件结构
- 易于维护和扩展

### 视觉效果
- 渐变背景和悬停效果
- 时间线展示
- 卡片式布局
- 流畅的动画

## License

仅供学习和展示使用。

