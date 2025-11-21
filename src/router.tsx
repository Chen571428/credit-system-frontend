import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import StudentDashboard from '@/pages/student/StudentDashboard';
import AdminDashboard from '@/pages/admin/AdminDashboard';

// 受保护的路由组件
const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) => {
    const token = localStorage.getItem('token');
    const userInfoStr = localStorage.getItem('userInfo');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && userInfoStr) {
        const userInfo = JSON.parse(userInfoStr);
        if (userInfo.role !== 'admin' && userInfo.role !== 'super_admin') {
            return <Navigate to="/student/dashboard" replace />;
        }
    }

    return <>{children}</>;
};

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* 公开路由 */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* 学生路由 */}
                <Route
                    path="/student/dashboard"
                    element={
                        <ProtectedRoute>
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* 管理员路由 */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute adminOnly>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* 默认重定向到登录页 */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* 404 重定向 */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
