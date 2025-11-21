import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { register } from '@/services/api.service';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function RegisterPage() {
    const navigate = useNavigate();
    const [studentId, setStudentId] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        // 表单验证
        if (!studentId.trim()) {
            toast.error('请输入学号');
            return;
        }

        if (studentId.trim().length !== 10) {
            toast.error('学号必须是10位');
            return;
        }

        if (!name.trim()) {
            toast.error('请输入姓名');
            return;
        }

        if (!password) {
            toast.error('请输入密码');
            return;
        }

        if (password.length < 6) {
            toast.error('密码长度至少为6位');
            return;
        }

        if (password !== confirmPassword) {
            toast.error('两次输入的密码不一致');
            return;
        }

        setIsLoading(true);

        try {
            // 调用注册 API
            await register({
                student_id: studentId,
                name: name.trim(),
                password: password,
            });

            // 显示成功提示
            toast.success('注册成功！请登录');

            // 跳转到登录页
            setTimeout(() => {
                navigate('/login');
            }, 1000);

        } catch (error: any) {
            console.error('注册失败:', error);

            // 处理不同的错误情况
            if (error.response?.status === 400) {
                toast.error('该学号已被注册');
            } else if (error.response?.status === 422) {
                toast.error('请检查输入格式');
            } else if (error.message === 'Network Error') {
                toast.error('网络连接失败，请检查后端服务是否启动');
            } else {
                toast.error('注册失败，请稍后重试');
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
                        注册新账号
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                        创建您的团校学分账号
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleRegister}>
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
                                maxLength={10}
                                value={studentId}
                                onChange={(e) => setStudentId(e.target.value)}
                                disabled={isLoading}
                                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="学号（10位）"
                            />
                        </div>
                        <div>
                            <label htmlFor="name" className="sr-only">
                                姓名
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isLoading}
                                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="姓名"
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
                                placeholder="密码（至少6位）"
                            />
                        </div>
                        <div>
                            <label htmlFor="confirm-password" className="sr-only">
                                确认密码
                            </label>
                            <input
                                id="confirm-password"
                                name="confirm-password"
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                disabled={isLoading}
                                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white dark:bg-gray-700 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                placeholder="确认密码"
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
                                    注册中...
                                </>
                            ) : (
                                '注册'
                            )}
                        </button>
                    </div>

                    <div className="text-center">
                        <a
                            href="/login"
                            className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                        >
                            已有账号？立即登录
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}
