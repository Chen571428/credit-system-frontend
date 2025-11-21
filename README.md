# 团校学分管理系统 - 前端

基于 React + TypeScript + Vite 的现代化学分管理系统前端应用。

## 📋 目录

- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [功能特性](#功能特性)
- [开发指南](#开发指南)
- [API 集成](#api-集成)
- [构建和部署](#构建和部署)
- [常见问题](#常见问题)

## 🛠 技术栈

### 核心框架
- **React 19.2** - UI 框架
- **TypeScript 5.9** - 类型安全
- **Vite 7.2** - 构建工具
- **React Router DOM 7.9** - 路由管理

### UI 组件库
- **Tailwind CSS 4.1** - 样式框架
- **shadcn/ui** - 高质量 React 组件
- **Lucide React** - 图标库
- **next-themes** - 暗色模式支持
- **Sonner** - Toast 通知

### 工具库
- **Axios 1.13** - HTTP 客户端
- **Bun** - 包管理器和运行时

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- Bun >= 1.0 (推荐) 或 npm/yarn/pnpm
- 后端服务运行在 `http://localhost:8000`

### 安装依赖

```bash
# 使用 bun（推荐）
bun install

# 或使用 npm
npm install
```

### 启动开发服务器

```bash
# 使用 bun
bun run dev

# 或使用 npm
npm run dev
```

应用将在 `http://localhost:5173` 运行。

### 构建生产版本

```bash
# 使用 bun
bun run build

# 或使用 npm
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产构建

```bash
bun run preview
```

## 📁 项目结构

```
frontend/
├── src/
│   ├── components/          # 公共组件
│   │   └── ui/             # shadcn/ui 组件
│   │       ├── dialog.tsx
│   │       ├── table.tsx
│   │       ├── tabs.tsx
│   │       ├── select.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       └── button.tsx
│   ├── pages/              # 页面组件
│   │   ├── auth/           # 认证相关页面
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── student/        # 学生页面
│   │   │   └── StudentDashboard.tsx
│   │   └── admin/          # 管理员页面
│   │       └── AdminDashboard.tsx
│   ├── services/           # API 服务
│   │   └── api.service.ts  # API 接口封装
│   ├── lib/                # 工具函数
│   │   └── utils.ts
│   ├── api.ts              # Axios 配置
│   ├── router.tsx          # 路由配置
│   ├── App.tsx             # 主应用组件
│   ├── main.tsx            # 入口文件
│   └── index.css           # 全局样式
├── public/                 # 静态资源
├── components.json         # shadcn/ui 配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
├── tailwind.config.ts      # Tailwind 配置
└── package.json            # 项目配置
```

## ✨ 功能特性

### 用户认证
- ✅ 学号 + 密码登录
- ✅ 用户注册（学号、姓名、密码）
- ✅ JWT Token 认证
- ✅ 自动跳转（基于用户角色）
- ✅ 401 错误自动登出

### 学生功能
- ✅ 学分摘要查看
  - 总学分显示
  - 合格状态判断
  - 分类学分统计
- ✅ 最近学分记录列表
- ✅ 响应式仪表盘

### 管理员功能

#### 用户管理
- ✅ 用户搜索（按学号/姓名）
- ✅ 重置用户密码
- ✅ 删除用户
- ✅ 创建管理员（超级管理员专属）

#### 活动管理
- ✅ 活动列表展示
- ✅ 创建/编辑/删除活动
- ✅ 5种学分分类支持
  - 学生工作
  - 个人发展
  - 志愿服务
  - 实践参访
  - 共同生活
- ✅ 活动搜索

#### 学分管理
- ✅ 批量分配学分
- ✅ 手动分配学分
- ✅ 查看学生学分记录
- ✅ 删除学分记录
- ✅ 导出 Excel 数据

### UI/UX 特性
- ✅ 响应式设计（桌面/平板/移动端）
- ✅ 暗色模式支持
- ✅ Toast 通知提示
- ✅ 加载状态显示
- ✅ 表单验证
- ✅ 确认对话框

## 💻 开发指南

### 添加新页面

1. 在 `src/pages/` 创建页面组件
2. 在 `src/router.tsx` 添加路由

```tsx
// src/pages/NewPage.tsx
export default function NewPage() {
  return <div>新页面</div>;
}

// src/router.tsx
import NewPage from '@/pages/NewPage';

// 在 Routes 中添加
<Route path="/new-page" element={<NewPage />} />
```

### 添加 API 接口

在 `src/services/api.service.ts` 中添加新的 API 函数：

```typescript
export const newApiFunction = async (params: any) => {
  const response = await api.get('/endpoint', { params });
  return response.data;
};
```

### 添加 shadcn/ui 组件

```bash
bunx --bun shadcn@latest add [component-name]
```

例如：
```bash
bunx --bun shadcn@latest add card
bunx --bun shadcn@latest add badge
```

### 样式规范

使用 Tailwind CSS 工具类：

```tsx
<div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
    标题
  </h2>
</div>
```

### 状态管理

使用 React Hooks：

```tsx
import { useState, useEffect } from 'react';

function MyComponent() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 获取数据
  }, []);

  return <div>{/* UI */}</div>;
}
```

## 🔌 API 集成

### Axios 配置

在 `src/api.ts` 中配置了全局 Axios 实例：

- **baseURL**: `http://localhost:8000`
- **请求拦截器**: 自动添加 JWT Token
- **响应拦截器**: 处理 401 错误

### 使用示例

```typescript
import { login, getCurrentUser } from '@/services/api.service';

// 登录
const handleLogin = async () => {
  try {
    const response = await login(studentId, password);
    localStorage.setItem('token', response.access_token);
    
    const userInfo = await getCurrentUser();
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    
    toast.success('登录成功');
  } catch (error) {
    toast.error('登录失败');
  }
};
```

### 可用 API 接口

详见 `src/services/api.service.ts`：

**认证**
- `login(studentId, password)` - 用户登录
- `register(data)` - 用户注册
- `getCurrentUser()` - 获取当前用户信息

**学生**
- `getMySummary()` - 获取我的学分摘要

**活动（管理员）**
- `getActivities(params)` - 获取活动列表
- `createActivity(data)` - 创建活动
- `updateActivity(id, data)` - 更新活动
- `deleteActivity(id)` - 删除活动

**学分（管理员）**
- `batchAssignCredits(data)` - 批量分配学分
- `manualAssignCredit(data)` - 手动分配学分
- `getStudentRecords(studentId)` - 获取学生记录
- `deleteRecord(id)` - 删除记录
- `exportCredits()` - 导出数据

**用户（管理员）**
- `searchUsers(query)` - 搜索用户
- `updateUserPassword(uid, data)` - 重置密码
- `deleteUser(uid)` - 删除用户
- `createAdmin(data)` - 创建管理员（超级管理员）

## 📦 构建和部署

### 生产构建

```bash
# 构建
bun run build

# 预览构建结果
bun run preview
```

### 环境变量

创建 `.env` 文件配置环境变量：

```env
VITE_API_BASE_URL=http://localhost:8000
```

在代码中使用：

```typescript
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
```

### 部署到生产环境

#### 使用 Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API 代理（可选）
    location /api {
        proxy_pass http://backend-server:8000;
    }
}
```

#### 使用 Vercel

1. 安装 Vercel CLI：`npm i -g vercel`
2. 运行：`vercel`
3. 按提示完成部署

#### 使用 Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔧 配置文件说明

### `vite.config.ts`

Vite 配置文件，包含路径别名和插件配置：

```typescript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

### `tsconfig.json`

TypeScript 配置，启用严格模式和路径映射。

### `components.json`

shadcn/ui 组件配置，定义样式和别名。

### `tailwind.config.ts`

Tailwind CSS 配置，自定义主题和暗色模式。

## ❓ 常见问题

### Q1: 如何解决 CORS 错误？

**A**: 确保后端已配置 CORS 中间件。参考 `backend/CORS_FIX.md`。

### Q2: 登录后跳转到空白页？

**A**: 检查：
1. 浏览器控制台是否有错误
2. localStorage 是否保存了 token 和 userInfo
3. 后端 API 是否正常运行

### Q3: 如何切换暗色模式？

**A**: 系统会自动跟随浏览器/操作系统设置。要手动切换，可以添加主题切换按钮（使用 `next-themes`）。

### Q4: 如何修改后端 API 地址？

**A**: 编辑 `src/api.ts` 中的 `baseURL`：

```typescript
const api = axios.create({
  baseURL: 'http://your-backend-url:8000',
  // ...
});
```

### Q5: Toast 通知不显示？

**A**: 确保在 `App.tsx` 中已添加 `<Toaster />` 组件。

### Q6: 如何添加新的学分分类？

**A**: 
1. 在 `src/services/api.service.ts` 中更新 `CreditCategory` 类型
2. 在管理员页面的 `categories` 数组中添加新分类
3. （注意）后端也需要同步更新

### Q7: 如何自定义主题颜色？

**A**: 编辑 `src/index.css` 中的 CSS 变量：

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... */
}
```

### Q8: 构建时出现类型错误？

**A**: 运行类型检查：

```bash
bun run build
```

查看具体错误信息并修复。

### Q9: 如何调试 API 请求？

**A**: 
1. 打开浏览器开发者工具
2. 切换到 Network 标签
3. 查看 XHR/Fetch 请求
4. 检查请求/响应内容

### Q10: 如何测试管理员功能？

**A**: 
1. 确保有管理员账号（可通过后端直接创建超级管理员）
2. 使用管理员账号登录
3. 系统会自动跳转到管理员后台

## 📚 相关文档

- [后端 API 文档](../backend/README.md)
- [CORS 修复说明](./CORS_FIX.md)
- [前端配置说明](./SETUP.md)
- [shadcn/ui 文档](https://ui.shadcn.com/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [React Router 文档](https://reactrouter.com/)
- [Axios 文档](https://axios-http.com/)

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 代码规范

- 使用 ESLint 进行代码检查
- 使用 TypeScript 确保类型安全
- 遵循 React Hooks 规则
- 组件名使用 PascalCase
- 文件名与组件名保持一致
- 使用有意义的变量和函数名

## 🎯 待优化项

- [ ] 添加单元测试（Vitest）
- [ ] 添加 E2E 测试（Playwright）
- [ ] 实现分页功能
- [ ] 添加搜索防抖
- [ ] 优化大数据列表性能
- [ ] 添加数据缓存（React Query）
- [ ] PWA 支持
- [ ] 国际化（i18n）

## 📄 许可证

MIT License

---

**开发者**: 团校学分管理系统团队  
**最后更新**: 2024-12-20
