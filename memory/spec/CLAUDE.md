# HookHub 项目规范

## 项目概述

HookHub 是一个展示 Claude Code Hooks 的目录网站。用户可以浏览各种 Hook，每个 Hook 都包含名称、分类、描述和 GitHub 仓库地址。

## 技术栈

- **框架**: Next.js 16.2 + React 19 + TypeScript
- **样式**: Tailwind CSS v4
- **图标**: Lucide React

## 数据模型

### Hook

```typescript
interface Hook {
  id: string;              // 唯一标识
  name: string;            // Hook 名称
  category: Category;      // 分类
  description: string;     // 简短描述（50字以内）
  githubUrl: string;       // GitHub 仓库地址
  author: string;          // 作者名
  tags: string[];          // 标签数组
}

type Category =
  | "Notification"   // 通知类
  | "Tool"           // 工具类
  | "Workflow"       // 工作流类
  | "Integration"    // 集成类
  | "Other";         // 其他
```

### 静态数据文件

数据存储在 `lib/data/hooks.ts`：

```typescript
export const hooks: Hook[] = [
  {
    id: "slack-notifier",
    name: "Slack Notifier",
    category: "Notification",
    description: "发送构建状态通知到 Slack 频道",
    githubUrl: "https://github.com/example/slack-notifier",
    author: "@alice",
    tags: ["slack", "notification"],
  },
  // ...
];
```

## 页面设计

### 主页 (`/`)

#### 布局结构

```
┌─────────────────────────────────────────────┐
│  Header                                     │
│  ┌─────────────────────────────────────┐   │
│  │  🔱 HookHub                    [GitHub]│ │
│  └─────────────────────────────────────┘   │
├─────────────────────────────────────────────┤
│  Hero                                       │
│  ┌─────────────────────────────────────┐   │
│  │  发现实用的 Claude Code Hooks       │   │
│  │  浏览社区精选的自动化工具和工作流    │   │
│  └─────────────────────────────────────┘   │
├─────────────────────────────────────────────┤
│  Filter Bar                                 │
│  ┌─────────────────────────────────────┐   │
│  │  [全部] [Notification] [Tool] ...   │   │
│  └─────────────────────────────────────┘   │
├─────────────────────────────────────────────┤
│  Hook Grid                                  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ HookCard │ │ HookCard │ │ HookCard │   │
│  └──────────┘ └──────────┘ └──────────┘   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ HookCard │ │ HookCard │ │ HookCard │   │
│  └──────────┘ └──────────┘ └──────────┘   │
├─────────────────────────────────────────────┤
│  Footer                                     │
│  ┌─────────────────────────────────────┐   │
│  │  © 2026 HookHub                     │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

#### 组件规格

**Header**
- 固定高度: 64px
- 背景: 白色/深色适配
- 内容: Logo (🔱 HookHub) + GitHub 链接图标

**Hero**
- 背景: 渐变或纯色
- 标题: "发现实用的 Claude Code Hooks"
- 副标题: "浏览社区精选的自动化工具和工作流"

**Filter Bar**
- 分类标签: 全部、Notification、Tool、Workflow、Integration、Other
- 当前选中状态: 高亮显示
- 点击切换筛选

**HookCard**
- 圆角: 12px
- 阴影: 轻微阴影，hover 时加深
- 内容:
  - 顶部: 分类标签（彩色小标签）
  - 中间: Hook 名称（标题样式）+ 描述
  - 底部: 作者 + GitHub 链接图标
- 点击卡片打开 GitHub 仓库

**响应式布局**
- 桌面 (≥1024px): 3 列网格
- 平板 (≥768px): 2 列网格
- 手机 (<768px): 1 列网格

## 文件结构

```
app/
├── layout.tsx          # 根布局（更新 metadata）
├── page.tsx            # 主页
├── globals.css         # 全局样式
└── components/
    ├── Header.tsx      # 顶部导航
    ├── Hero.tsx        # 首页横幅
    ├── FilterBar.tsx   # 分类筛选
    ├── HookCard.tsx    # Hook 卡片
    └── HookGrid.tsx    # Hook 网格容器
lib/
├── data/
│   └── hooks.ts        # 静态 Hook 数据
└── types/
    └── hook.ts         # TypeScript 类型定义
public/
└── (静态资源)
```

## MVP 范围

### 包含功能

1. ✅ 网格卡片展示所有 Hook
2. ✅ 按分类筛选
3. ✅ 点击卡片跳转到 GitHub
4. ✅ 响应式布局

### 不包含功能（未来版本）

1. ❌ 用户提交 Hook
2. ❌ 用户编辑 Hook
3. ❌ 搜索功能
4. ❌ 排序功能
5. ❌ Hook 详情页
6. ❌ 后端 API / 数据库

## 样式规范

### 颜色

```css
/* 分类标签颜色 */
--category-notification: #3b82f6;  /* blue-500 */
--category-tool: #8b5cf6;          /* violet-500 */
--category-workflow: #10b981;      /* emerald-500 */
--category-integration: #f59e0b;   /* amber-500 */
--category-other: #6b7280;         /* gray-500 */
```

### 字体

- 标题: Geist Sans（项目默认）
- 代码: Geist Mono（项目默认）

## 示例数据

至少包含 6 个示例 Hook：

1. Slack Notifier - Notification
2. Discord Webhook - Notification
3. GitLab MR Helper - Tool
4. Jira Ticket Creator - Workflow
5. Notion Integration - Integration
6. File Watcher - Tool
