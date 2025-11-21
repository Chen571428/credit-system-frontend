# 前端配置完成说明

## ✅ 已完成的配置

### 1. 依赖安装
已成功安装以下依赖包：
- ✅ **Axios** (v1.13.2) - 用于 HTTP 请求
- ✅ **React Router DOM** (v7.9.6) - 用于路由管理
- ✅ **Lucide React** (v0.554.0) - 用于图标（之前已安装）

### 2. API 配置文件
创建了 [`src/api.ts`](file:///home/chen571428/credit_system_next/frontend/src/api.ts)，包含以下功能：
- ✅ 设置 `baseURL` 为 `http://localhost:8000`
- ✅ 请求拦截器：自动在请求头中添加 JWT Token（从 localStorage 读取）
- ✅ 响应拦截器：捕获 401 错误并自动跳转到登录页

### 3. 路由配置
创建了 [`src/router.tsx`](file:///home/chen571428/credit_system_next/frontend/src/router.tsx)，配置了以下路由：
- ✅ `/login` - 登录页面
- ✅ `/register` - 注册页面
- ✅ `/student/dashboard` - 学生主页（受保护路由）
- ✅ `/admin/dashboard` - 管理员后台（受保护路由，需要管理员权限）
- ✅ `/` - 默认重定向到登录页
- ✅ `*` - 404 重定向到登录页

### 4. 页面组件
创建了以下页面组件：
- ✅ [`src/pages/auth/LoginPage.tsx`](file:///home/chen571428/credit_system_next/frontend/src/pages/auth/LoginPage.tsx) - 登录页面
- ✅ [`src/pages/auth/RegisterPage.tsx`](file:///home/chen571428/credit_system_next/frontend/src/pages/auth/RegisterPage.tsx) - 注册页面
- ✅ [`src/pages/student/StudentDashboard.tsx`](file:///home/chen571428/credit_system_next/frontend/src/pages/student/StudentDashboard.tsx) - 学生仪表盘
- ✅ [`src/pages/admin/AdminDashboard.tsx`](file:///home/chen571428/credit_system_next/frontend/src/pages/admin/AdminDashboard.tsx) - 管理员仪表盘

### 5. API 服务示例
创建了 [`src/services/api.service.ts`](file:///home/chen571428/credit_system_next/frontend/src/services/api.service.ts)，包含以下 API 调用示例：
- 登录/注册
- 获取当前用户信息
- 获取用户学分摘要
- 活动管理
- 学分记录管理

## 📋 项目结构

```
frontend/
├── src/
│   ├── api.ts                    # Axios 全局配置
│   ├── router.tsx                # 路由配置
│   ├── App.tsx                   # 主应用组件
│   ├── main.tsx                  # 入口文件
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx     # 登录页
│   │   │   └── RegisterPage.tsx  # 注册页
│   │   ├── student/
│   │   │   └── StudentDashboard.tsx  # 学生仪表盘
│   │   └── admin/
│   │       └── AdminDashboard.tsx    # 管理员仪表盘
│   └── services/
│       └── api.service.ts        # API 服务函数
├── package.json
└── vite.config.ts
```

## 🚀 使用说明

### 启动开发服务器
```bash
cd frontend
bun run dev
```

开发服务器已在 **http://localhost:5173/** 运行。

### 如何使用 API 服务

#### 1. 登录示例
```typescript
import { login, getCurrentUser } from '@/services/api.service';

const handleLogin = async (studentId: string, password: string) => {
  try {
    // 调用登录 API（使用 OAuth2 表单格式）
    const response = await login(studentId, password);
    
    // 保存 token 到 localStorage
    localStorage.setItem('token', response.access_token);
    
    // 获取当前用户信息
    const userInfo = await getCurrentUser();
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    
    // 根据角色跳转
    if (userInfo.role === 'admin' || userInfo.role === 'super_admin') {
      navigate('/admin/dashboard');
    } else {
      navigate('/student/dashboard');
    }
  } catch (error) {
    console.error('登录失败:', error);
  }
};
```

#### 2. 获取学分摘要示例
```typescript
import { getMySummary } from '@/services/api.service';

const fetchMySummary = async () => {
  try {
    const summary = await getMySummary();
    console.log('总学分:', summary.total_score);
    console.log('是否合格:', summary.is_qualified);
    console.log('分类学分:', summary.category_scores);
    console.log('最近记录:', summary.recent_records);
  } catch (error) {
    console.error('获取学分摘要失败:', error);
    // 如果是 401 错误，会自动跳转到登录页
  }
};
```

#### 3. 创建活动示例（管理员）
```typescript
import { createActivity } from '@/services/api.service';

const handleCreateActivity = async () => {
  try {
    const activity = await createActivity({
      name: '志愿者活动',
      max_credits: 5,
      description: '社区志愿服务'
    });
    console.log('活动创建成功:', activity);
  } catch (error) {
    console.error('创建活动失败:', error);
  }
};
```

### 路由守卫说明

#### ProtectedRoute 组件
- 自动检查用户是否已登录（检查 localStorage 中的 token）
- 如果未登录，自动重定向到 `/login`
- 支持管理员权限检查（`adminOnly` 参数）

#### 管理员路由保护
访问 `/admin/dashboard` 时：
1. 检查是否有 token（是否登录）
2. 检查用户角色是否为 `admin` 或 `super_admin`
3. 如果不是管理员，重定向到 `/student/dashboard`

## 🎨 UI 特性

### 已集成的 UI 功能
- ✅ Dark Mode 支持（使用 `next-themes`）
- ✅ Tailwind CSS 样式
- ✅ shadcn/ui 组件库
- ✅ Lucide React 图标库

### 页面特性
- 响应式设计
- 暗色模式支持
- 现代化 UI 界面
- 用户友好的导航

## 📝 待实现功能

以下功能需要在对应的页面中实现：

### LoginPage.tsx
- [ ] 实现 `handleLogin` 函数，调用 `login` API
- [ ] 添加表单验证
- [ ] 添加错误提示（使用 `sonner` toast）
- [ ] 添加加载状态

### RegisterPage.tsx
- [ ] 实现 `handleRegister` 函数，调用 `register` API
- [ ] 添加密码确认验证
- [ ] 添加表单验证
- [ ] 添加错误提示

### StudentDashboard.tsx
- [ ] 调用 API 获取学生学分数据
- [ ] 显示学分统计
- [ ] 显示参与的活动列表
- [ ] 添加学分详情查看功能

### AdminDashboard.tsx
- [ ] 实现用户管理功能
- [ ] 实现活动管理功能
- [ ] 实现学分分配功能
- [ ] 添加数据统计图表

## 🔧 环境变量配置（可选）

如果需要在不同环境使用不同的后端地址，可以创建 `.env` 文件：

```env
VITE_API_BASE_URL=http://localhost:8000
```

然后修改 [`src/api.ts`](file:///home/chen571428/credit_system_next/frontend/src/api.ts)：

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  // ...
});
```

## 🎯 下一步建议

1. **实现登录功能**：在 `LoginPage.tsx` 中完成登录逻辑
2. **实现注册功能**：在 `RegisterPage.tsx` 中完成注册逻辑
3. **完善学生页面**：调用后端 API 显示学分数据
4. **完善管理员页面**：实现管理功能
5. **添加错误处理**：使用 `sonner` toast 显示错误信息
6. **添加加载状态**：使用 loading states 提升用户体验
7. **代码优化**：提取公共组件和 hooks

## 🔍 调试提示

- 使用浏览器开发者工具查看网络请求
- 检查 localStorage 中的 token 和 userInfo
- 查看控制台中的错误信息
- 确保后端服务在 http://localhost:8000 运行

## 📚 相关文档

- [React Router 文档](https://reactrouter.com/)
- [Axios 文档](https://axios-http.com/)
- [Lucide React 图标](https://lucide.dev/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [shadcn/ui 文档](https://ui.shadcn.com/)
