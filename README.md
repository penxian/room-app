# room-app · Supabase 后台管理系统

基于 **Next.js 14（App Router）+ Supabase** 的后台管理示例：邮箱注册 / 登录 / 退出、
忘记密码与重置、用户管理（列表 / 编辑 / 删除），自带一套简洁的管理后台界面。
使用 `@supabase/ssr` 在服务端、客户端与中间件中安全地读写登录态。

## 功能

- 邮箱密码**注册 / 登录 / 退出**（`/api/signup`、`/api/login`、`/api/signout`）
- **忘记密码**：发送重置邮件（`/api/forgot`），通过 `/auth/reset` 页面重置
- **后台首页** `/admin/home`：数据卡片仪表盘
- **用户管理** `/admin/users`：列出用户、编辑邮箱、删除用户（`/api/users`）
- 基于 `middleware` 的路由鉴权与 Supabase 会话刷新

## 技术栈

Next.js 14 · React 18 · TypeScript · Tailwind CSS · shadcn/ui 风格组件 ·
Supabase（`@supabase/ssr`、`@supabase/supabase-js`）· Edge Runtime

## 快速开始

1. 安装依赖：

   ```bash
   npm install
   ```

2. 配置环境变量（复制 `.env.example` 为 `.env.local` 并填写）：

   ```bash
   cp .env.example .env.local
   ```

   | 变量 | 说明 |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase 项目 URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase 匿名公钥 |
   | `SUPABASE_SERVICE_ROLE_KEY` | 服务端管理密钥（仅服务端，勿泄露） |
   | `NEXT_PUBLIC_SITE_URL` | 站点地址，用于密码重置回调 |

3. 在 Supabase 的 **SQL Editor** 中执行 [`supabase/schema.sql`](supabase/schema.sql)，
   创建 `profiles`、`notes` 表及 RLS 策略。

4. 启动开发服务器：

   ```bash
   npm run dev
   # 打开 http://localhost:3000
   ```

## 目录结构

```
room-app/
├─ app/
│  ├─ page.tsx                 # 首页：已登录跳 /admin/home，未登录跳 /login
│  ├─ login/ signup/           # 登录、注册
│  ├─ auth/forgot/ auth/reset/ # 忘记密码、重置密码
│  ├─ admin/                   # 后台布局 + home 首页 + users 用户管理
│  └─ api/                     # login / signup / signout / forgot / users 接口
├─ components/ui/              # Button / Input / Card / Label 等基础组件
├─ utils/supabase/
│  ├─ client.ts                # 浏览器端客户端
│  ├─ server.ts                # 服务端（cookies）客户端
│  ├─ middleware.ts            # 会话刷新与鉴权
│  └─ admin.ts                 # 服务端管理客户端（Service Role）
├─ middleware.ts               # 路由匹配与鉴权入口
├─ supabase/schema.sql         # 数据库结构与 RLS
└─ .env.example
```

## 部署

项目已配置为可部署到 **Cloudflare Pages**（`@cloudflare/next-on-pages` + `wrangler.toml`）：

```bash
npm run preview   # 本地预览 Pages 构建
npm run deploy    # 构建并部署到 Cloudflare Pages
```

也可直接部署到 **Vercel**。请在部署平台的「环境变量」中配置上面的四个变量，
并把 `NEXT_PUBLIC_SITE_URL` 设为线上域名。

> 本项目依赖 Supabase 服务端鉴权与动态渲染（middleware + Edge），**不适合**部署到
> GitHub Pages 这类纯静态托管。

## 说明

- 用户管理接口 `/api/users` 使用 **Service Role** 客户端调用 `auth.admin.*`，
  因此需要 `SUPABASE_SERVICE_ROLE_KEY`；该密钥只可在服务端使用。
- 若开启 Supabase 邮箱确认，注册后需先到邮箱激活再登录。
