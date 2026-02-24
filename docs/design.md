# Design System

## Colors - Notion Inspired

### Clean Professional Palette
- **Background**: oklch(0.9686 0.0039 85.87) - #f6f5f4 - Notion 灰色主背景
- **Card**: oklch(1.0 0 0) - #ffffff - 纯白卡片
- **Foreground**: oklch(0.0 0 0) - #000000 - 深黑色主文本（高对比度）
- **Secondary Background**: oklch(0.9490 0.0078 85.87) - #f0eee6 - 浅中性表面
- **Muted**: oklch(0.9686 0.0039 85.87) - #f6f5f4 - 与背景一致
- **Muted Foreground**: oklch(0.4706 0 0) - rgba(0,0,0,0.5) - 次要文本

### Brand Colors (Notion Blue)
- **Primary**: oklch(0.5373 0.1647 248.05) - #0075de - Notion 蓝色主按钮
- **Primary Foreground**: oklch(1.0 0 0) - #ffffff - 白色文本
- **Border**: oklch(0.8980 0.0039 85.87) - rgba(0,0,0,0.1) - Notion 边框

### Secondary Colors (Light Variations)
- **Info (Light Blue)**: oklch(0.9647 0.0196 248.05) - #f2f9ff - 浅蓝色背景
- **Info Foreground**: oklch(0.5373 0.1647 248.05) - #0075de - 蓝色文本
- **Neutral (Light Gray)**: oklch(0.9333 0.0024 85.87) - #e9e8e6 - 中性灰背景
- **Neutral Foreground**: oklch(0.2353 0 0) - 深灰文本

### Status Colors
- **Success**: oklch(0.6471 0.1373 142.50) - 绿色正向反馈
  - Success Background: oklch(0.6471 0.1373 142.50) / 10% opacity
- **Warning**: oklch(0.9098 0.0784 85.87) - #fff5e0 - 浅黄色警告背景
  - Warning Foreground: oklch(0.3922 0.0784 85.87) - 深黄色文本
- **Destructive**: oklch(0.6196 0.1765 27.33) - #f77463 - 柔和红色

## Typography
- **Main Font**: -apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif
- **Heading Font Weight**: 600 (Semibold) - Notion 风格标题
- **Body Font Weight**: 400 (Regular) - 舒适正文阅读
- **Number Font**: Tabular nums - 数字对齐

## Style Preferences
- **Overall Style**: Notion 风格 - 简洁、专业、高效
- **Border Radius**: 
  - Default: 0.5rem (8px) - Notion 标准圆角
  - Large cards: 0.75rem (12px) - 大卡片圆角
  - Buttons: 0.5rem (8px) - 按钮圆角
- **Shadows**: 微妙的多层阴影系统
  - Level 100 (Subtle): `0px 3px 9px rgba(0,0,0,0.03)` - 卡片基础阴影
  - Level 200 (Hover): `0px 4px 18px rgba(0,0,0,0.04), 0px 2px 7px rgba(0,0,0,0.02)` - 悬停阴影
  - Level 300 (Product): `0px 20px 50px rgba(0,0,0,0.08), 0px 6px 16px rgba(0,0,0,0.04)` - 产品展示
- **Spacing**: 
  - Section gaps: 2.5rem (40px)
  - Card padding: 1.5rem (24px)
  - Component gaps: 0.75rem (12px)
- **Animations**: 简洁过渡
  - Background: 0.2s cubic-bezier(0.645, 0.045, 0.355, 1)
  - Color: 0.15s ease-in-out
- **Border Style**: 
  - Standard: 1px solid rgba(0,0,0,0.1) - 细线边框

## Component Guidelines

### Metrics Cards
- 纯白或浅色次级背景
- 大号数字突出关键指标 (32px / 2rem)
- 浅色背景区分不同类型（蓝、黄）
- 圆角 (0.5rem) 和微妙阴影 (Level 100)

### Subscription Table (Desktop)
- 纯白背景，细边框 rgba(0,0,0,0.1)
- 清晰的表头与内容区分
- 悬停时显示操作按钮 (opacity transition)
- 使用浅色次级颜色标识状态

### Subscription Cards (Mobile)
- 白色卡片，细边框和 Level 100 阴影
- 悬停时 Level 200 阴影效果
- 大号金额数字 (28px)
- 紧凑但信息完整的布局

### Modal Form
- 纯白模态框背景
- 输入框使用白色背景
- 主按钮使用 Notion 蓝 (#0075de) 配合 0.5rem 圆角
- 次要按钮使用细边框配合 0.5rem 圆角

### Button Styles
- **Primary Actions**: Notion 蓝背景 (#0075de) + 白色文字 + 0.5rem 圆角
- **Secondary Actions**: 透明背景 + 细边框 + 0.5rem 圆角
- **Ghost Buttons**: 悬停时显示浅色背景
- **Icon Buttons**: 0.375rem (6px) 圆角 + 悬停背景

### Badge Components
- **Active**: 浅绿背景 (success/10) + 绿色文本
- **Trial**: 浅黄背景 (warning) + 黄色文本
- **Cancelled**: 浅灰背景 (neutral) + 灰色文本

## Responsive Breakpoints
- Mobile: < 768px (卡片流布局)
- Desktop: ≥ 768px (表格布局)

## Design Philosophy
遵循 Notion 的设计理念：
- 简洁、清晰、高效的视觉语言
- 纯白和浅灰为主色调
- 充足的留白营造呼吸感
- 极其微妙的阴影增强层次
- 快速但不过度的动画
- 内容优先，减少视觉干扰
- 一致的交互模式
- 浅色次级颜色增加信息层次
