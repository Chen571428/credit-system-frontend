import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { login, getCurrentUser } from '@/services/api.service';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
    const navigate = useNavigate();
    const [studentId, setStudentId] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // 如果已经登录，根据用户角色跳转到对应页面
        const token = localStorage.getItem('token');
        const userInfo = localStorage.getItem('userInfo');

        if (token && userInfo) {
            const user = JSON.parse(userInfo);
            if (user.role === 'admin' || user.role === 'super_admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/student/dashboard');
            }
        }
    }, [navigate]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        // 表单验证
        if (!studentId.trim()) {
            toast.error('请输入学号');
            return;
        }

        if (!password) {
            toast.error('请输入密码');
            return;
        }

        setIsLoading(true);

        try {
            // 调用登录 API
            const response = await login(studentId, password);

            // 保存 token
            localStorage.setItem('token', response.access_token);

            // 获取用户信息
            const userInfo = await getCurrentUser();
            localStorage.setItem('userInfo', JSON.stringify(userInfo));

            // 显示成功提示
            toast.success(`欢迎回来，${userInfo.name}！`);

            // 根据角色跳转
            setTimeout(() => {
                if (userInfo.role === 'admin' || userInfo.role === 'super_admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/student/dashboard');
                }
            }, 500);

        } catch (error: any) {
            console.error('登录失败:', error);

            // 处理不同的错误情况
            if (error.response?.status === 401) {
                toast.error('学号或密码错误');
            } else if (error.response?.status === 422) {
                toast.error('请检查输入格式');
            } else if (error.message === 'Network Error') {
                toast.error('网络连接失败，请检查后端服务是否启动');
            } else {
                toast.error('登录失败，请稍后重试');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="max-w-md w-full space-y-8 p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
                        团校学分管理系统
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        请登录您的账号
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    <div className="rounded-md shadow-sm space-y-4">
                        <div>
                            <label htmlFor="student-id" className="sr-only">
                                学号
                            </label>
                            <input
                                id="student-id"
                                name="student-id"
                                type="text"
                                required
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                disabled={isLoading}
                                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="学号"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">
                                密码
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading}
                                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="密码"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                                    登录中...
                                </>
                            ) : (
                                '登录'
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <a
                            href="/register"
                            className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                        >
                            还没有账号？立即注册
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}
