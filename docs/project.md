# Project Structure

## 1. Tech Stack
- **Framework**: React 19, TanStack Start (SSR), TanStack Router
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Server**: tRPC v11 on H3
- **Data**: React Query, Zod v4
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Toast**: Sonner

## 2. Directory Structure
```
src/
├── routes/
│   ├── __root.tsx              # Root layout with providers
│   ├── index.tsx               # Marketing landing page (main entry)
│   ├── app.tsx                 # Dashboard application route
│   └── api/trpc.$.ts           # tRPC API handler
├── client/
│   ├── trpc/                   # tRPC client setup
│   └── views/
│       ├── home.tsx            # Main dashboard view component
│       └── landing.tsx         # Landing page view component
├── server/
│   ├── trpc/
│   │   ├── router.ts           # Main tRPC router
│   │   ├── procedure.ts        # Public/protected procedures
│   │   └── routes/
│   │       └── subscription.ts # Subscription CRUD operations
│   └── loader.ts               # Server-side data loader
├── components/
│   ├── ui/                     # shadcn base components (DO NOT EDIT)
│   ├── subscription-modal.tsx  # Add/Edit subscription modal
│   ├── subscription-table.tsx  # Desktop table view
│   ├── subscription-card.tsx   # Mobile card view
│   ├── metrics-card.tsx        # Dashboard metrics cards
│   └── empty-state.tsx         # Empty state guidance component
├── lib/
│   ├── utils.ts                # Utility functions (cn, etc.)
│   └── subscription-utils.ts   # Subscription-specific helpers
├── types/
│   └── subscription.ts         # TypeScript types and Zod schemas
└── styles/
    └── global.css              # Tailwind v4 config + global styles
```

## 3. Core Modules

### 3.1 Subscription Management (server/trpc/routes/subscription.ts)
处理订阅的 CRUD 操作，包括创建、读取、更新和删除。数据暂存在内存中（MVP 版本）。

### 3.2 Dashboard View (client/views/home.tsx)
主仪表盘页面，整合财务概览指标和订阅列表，负责数据获取和状态管理。

### 3.3 Subscription Modal (components/subscription-modal.tsx)
模态框表单组件，处理新增和编辑订阅的交互逻辑。

### 3.4 Type System (types/subscription.ts)
定义订阅数据结构、Zod 验证模式和 TypeScript 类型。