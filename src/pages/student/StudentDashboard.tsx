import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMySummary, type UserSummary, type CreditCategory } from '@/services/api.service';
import { LogOut, User, Award, CheckCircle, XCircle, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentDashboard() {
    const navigate = useNavigate();
    const [userInfo, setUserInfo] = useState<any>(null);
    const [summary, setSummary] = useState<UserSummary | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userInfoStr = localStorage.getItem('userInfo');

        if (!token) {
            navigate('/login');
            return;
        }

        if (userInfoStr) {
            setUserInfo(JSON.parse(userInfoStr));
        }

        // 获取学分摘要
        fetchSummary();
    }, [navigate]);

    const fetchSummary = async () => {
        try {
            setIsLoading(true);
            const data = await getMySummary();
            setSummary(data);
        } catch (error: any) {
            console.error('获取学分摘要失败:', error);
            if (error.response?.status !== 401) {
                toast.error('获取学分数据失败');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        toast.success('已退出登录');
        navigate('/login');
    };

    // 分类名称映射
    const categoryColors: Record<string, string> = {
        '学生工作': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        '个人发展': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        '志愿服务': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
        '实践参访': 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
        '共同生活': 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <Award className="h-8 w-8 text-indigo-600" />
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            团校学分管理系统
                        </h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <User className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                                {userInfo?.name || '学生'}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                ({userInfo?.student_id})
                            </span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                            <LogOut className="h-4 w-4" />
                            <span>退出</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : summary ? (
                    <>
                        {/* 学分概览卡片 */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {/* 总学分卡片 */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            总学分
                                        </p>
                                        <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                                            {summary.total_score.toFixed(1)}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-full">
                                        <Award className="h-8 w-8 text-indigo-600 dark:text-indigo-300" />
                                    </div>
                                </div>
                            </div>

                            {/* 合格状态卡片 */}
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                            结业状态
                                        </p>
                                        <p className={`text-2xl font-bold mt-2 ${summary.is_qualified
                                                ? 'text-green-600 dark:text-green-400'
                                                : 'text-red-600 dark:text-red-400'
                                            }`}>
                                            {summary.is_qualified ? '已合格' : '未合格'}
                                        </p>
                                    </div>
                                    <div className={`p-3 rounded-full ${summary.is_qualified
                                            ? 'bg-green-100 dark:bg-green-900'
                                            : 'bg-red-100 dark:bg-red-900'
                                        }`}>
                                        {summary.is_qualified ? (
                                            <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-300" />
                                        ) : (
                                            <XCircle className="h-8 w-8 text-red-600 dark:text-red-300" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 分类学分 */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                分类学分
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                                {Object.entries(summary.category_scores).map(([category, score]) => (
                                    <div
                                        key={category}
                                        className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className={`px-2 py-1 text-xs font-medium rounded ${categoryColors[category as CreditCategory] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                                                }`}>
                                                {category}
                                            </span>
                                        </div>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {typeof score === 'number' ? score.toFixed(1) : '0.0'}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 最近学分记录 */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                最近学分记录
                            </h2>
                            {summary.recent_records && summary.recent_records.length > 0 ? (
                                <div className="space-y-4">
                                    {summary.recent_records.map((record) => (
                                        <div
                                            key={record.id}
                                            className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center space-x-2 mb-1">
                                                        <h3 className="font-medium text-gray-900 dark:text-white">
                                                            {record.title}
                                                        </h3>
                                                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${categoryColors[record.category] || 'bg-gray-100 dark:bg-gray-700'
                                                            }`}>
                                                            {record.category}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                                                        <span className="flex items-center space-x-1">
                                                            <Calendar className="h-4 w-4" />
                                                            <span>{record.date}</span>
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                                                        +{record.score.toFixed(1)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                                    暂无学分记录
                                </p>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
                        <p className="text-gray-500 dark:text-gray-400">暂无数据</p>
                    </div>
                )}
            </main>
        </div>
    );
}
