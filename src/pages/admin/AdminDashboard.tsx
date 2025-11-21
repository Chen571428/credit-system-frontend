import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
    LogOut,
    User,
    Settings,
    Users,
    FileText,
    Award,
    Search,
    Plus,
    Pencil,
    Trash2,
    Download,
    Key,
} from 'lucide-react';
import {
    searchUsers,
    updateUserPassword,
    deleteUser,
    createAdmin,
    getActivities,
    createActivity,
    updateActivity,
    deleteActivity,
    batchAssignCredits,
    manualAssignCredit,
    getStudentRecords,
    updateRecord,
    deleteRecord,
    exportCredits,
    type User as UserType,
    type Activity,
    type CreditRecord,
    type CreditCategory,
} from '@/services/api.service';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [userInfo, setUserInfo] = useState<any>(null);
    const [activeTab, setActiveTab] = useState('users');

    // 用户管理状态
    const [users, setUsers] = useState<UserType[]>([]);
    const [userSearch, setUserSearch] = useState('');
    const [isLoadingUsers, setIsLoadingUsers] = useState(false);
    const [showUserDialog, setShowUserDialog] = useState(false);
    const [userDialogType, setUserDialogType] = useState<'password' | 'create' | 'delete'>('password');
    const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
    const [newPassword, setNewPassword] = useState('');
    const [newAdmin, setNewAdmin] = useState({ student_id: '', name: '', password: '' });

    // 活动管理状态
    const [activities, setActivities] = useState<Activity[]>([]);
    const [activitySearch, setActivitySearch] = useState('');
    const [isLoadingActivities, setIsLoadingActivities] = useState(false);
    const [showActivityDialog, setShowActivityDialog] = useState(false);
    const [activityDialogType, setActivityDialogType] = useState<'create' | 'edit' | 'delete'>('create');
    const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
    const [activityForm, setActivityForm] = useState<Partial<Activity>>({
        name: '',
        category: '学生工作',
        score: 0,
        description: '',
    });

    // 学分管理状态
    const [showCreditDialog, setShowCreditDialog] = useState(false);
    const [creditDialogType, setCreditDialogType] = useState<'batch' | 'manual' | 'records'>('batch');
    const [batchForm, setBatchForm] = useState({ activity_id: 0, student_ids: '' });
    const [manualForm, setManualForm] = useState({
        student_id: '',
        title: '',
        category: '学生工作' as CreditCategory,
        score: 0,
        date: new Date().toISOString().split('T')[0],
    });
    const [studentRecords, setStudentRecords] = useState<CreditRecord[]>([]);
    const [recordStudentId, setRecordStudentId] = useState('');

    const categories: CreditCategory[] = ['学生工作', '个人发展', '志愿服务', '实践参访', '共同生活'];

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userInfoStr = localStorage.getItem('userInfo');

        if (!token) {
            navigate('/login');
            return;
        }

        if (userInfoStr) {
            const user = JSON.parse(userInfoStr);
            if (user.role !== 'admin' && user.role !== 'super_admin') {
                navigate('/student/dashboard');
                return;
            }
            setUserInfo(user);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        toast.success('已退出登录');
        navigate('/login');
    };

    // ===== 用户管理功能 =====
    const handleSearchUsers = async () => {
        if (!userSearch.trim()) {
            toast.error('请输入搜索内容');
            return;
        }

        try {
            setIsLoadingUsers(true);
            const results = await searchUsers(userSearch);
            setUsers(results);
        } catch (error) {
            toast.error('搜索失败');
            console.error(error);
        } finally {
            setIsLoadingUsers(false);
        }
    };

    const handleResetPassword = async () => {
        if (!selectedUser || !newPassword) {
            toast.error('请输入新密码');
            return;
        }

        try {
            await updateUserPassword(selectedUser.id!, { new_password: newPassword });
            toast.success('密码重置成功');
            setShowUserDialog(false);
            setNewPassword('');
            setSelectedUser(null);
        } catch (error) {
            toast.error('密码重置失败');
            console.error(error);
        }
    };

    const handleDeleteUser = async () => {
        if (!selectedUser) return;

        try {
            await deleteUser(selectedUser.id!);
            toast.success('用户删除成功');
            setShowUserDialog(false);
            setSelectedUser(null);
            handleSearchUsers(); // 刷新列表
        } catch (error) {
            toast.error('删除失败');
            console.error(error);
        }
    };

    const handleCreateAdmin = async () => {
        if (!newAdmin.student_id || !newAdmin.name || !newAdmin.password) {
            toast.error('请填写完整信息');
            return;
        }

        try {
            await createAdmin(newAdmin);
            toast.success('管理员创建成功');
            setShowUserDialog(false);
            setNewAdmin({ student_id: '', name: '', password: '' });
        } catch (error: any) {
            if (error.response?.status === 400) {
                toast.error('该学号已存在');
            } else {
                toast.error('创建失败');
            }
            console.error(error);
        }
    };

    // ===== 活动管理功能 =====
    const fetchActivities = async () => {
        try {
            setIsLoadingActivities(true);
            const data = await getActivities({ name: activitySearch });
            setActivities(data);
        } catch (error) {
            toast.error('获取活动列表失败');
            console.error(error);
        } finally {
            setIsLoadingActivities(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'activities') {
            fetchActivities();
        }
    }, [activeTab]);

    const handleCreateActivity = async () => {
        if (!activityForm.name || !activityForm.category || activityForm.score === undefined) {
            toast.error('请填写完整信息');
            return;
        }

        try {
            await createActivity(activityForm as Activity);
            toast.success('活动创建成功');
            setShowActivityDialog(false);
            setActivityForm({ name: '', category: '学生工作', score: 0, description: '' });
            fetchActivities();
        } catch (error) {
            toast.error('创建失败');
            console.error(error);
        }
    };

    const handleUpdateActivity = async () => {
        if (!selectedActivity || !activityForm.name) {
            toast.error('请填写完整信息');
            return;
        }

        try {
            await updateActivity(selectedActivity.id!, activityForm as Activity);
            toast.success('活动更新成功');
            setShowActivityDialog(false);
            setSelectedActivity(null);
            setActivityForm({ name: '', category: '学生工作', score: 0, description: '' });
            fetchActivities();
        } catch (error) {
            toast.error('更新失败');
            console.error(error);
        }
    };

    const handleDeleteActivity = async () => {
        if (!selectedActivity) return;

        try {
            await deleteActivity(selectedActivity.id!);
            toast.success('活动删除成功');
            setShowActivityDialog(false);
            setSelectedActivity(null);
            fetchActivities();
        } catch (error) {
            toast.error('删除失败');
            console.error(error);
        }
    };

    // ===== 学分管理功能 =====
    const handleBatchAssign = async () => {
        if (!batchForm.activity_id || !batchForm.student_ids.trim()) {
            toast.error('请选择活动并输入学号列表');
            return;
        }

        const student_ids = batchForm.student_ids
            .split('\n')
            .map((id) => id.trim())
            .filter((id) => id);

        if (student_ids.length === 0) {
            toast.error('请输入有效的学号列表');
            return;
        }

        try {
            await batchAssignCredits({ activity_id: batchForm.activity_id, student_ids });
            toast.success(`成功为 ${student_ids.length} 名学生分配学分`);
            setShowCreditDialog(false);
            setBatchForm({ activity_id: 0, student_ids: '' });
        } catch (error) {
            toast.error('批量分配失败');
            console.error(error);
        }
    };

    const handleManualAssign = async () => {
        if (!manualForm.student_id || !manualForm.title || manualForm.score === 0) {
            toast.error('请填写完整信息');
            return;
        }

        try {
            await manualAssignCredit(manualForm);
            toast.success('学分分配成功');
            setShowCreditDialog(false);
            setManualForm({
                student_id: '',
                title: '',
                category: '学生工作',
                score: 0,
                date: new Date().toISOString().split('T')[0],
            });
        } catch (error) {
            toast.error('分配失败');
            console.error(error);
        }
    };

    const handleViewRecords = async () => {
        if (!recordStudentId.trim()) {
            toast.error('请输入学号');
            return;
        }

        try {
            const records = await getStudentRecords(recordStudentId);
            setStudentRecords(records);
            toast.success(`找到 ${records.length} 条记录`);
        } catch (error) {
            toast.error('查询失败');
            console.error(error);
        }
    };

    const handleDeleteRecord = async (recordId: number) => {
        if (!confirm('确认删除此学分记录？')) return;

        try {
            await deleteRecord(recordId);
            toast.success('记录删除成功');
            handleViewRecords(); // 刷新列表
        } catch (error) {
            toast.error('删除失败');
            console.error(error);
        }
    };

    const handleExport = async () => {
        try {
            const blob = await exportCredits();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `学分数据_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            toast.success('导出成功');
        } catch (error) {
            toast.error('导出失败');
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <header className="bg-white dark:bg-gray-800 shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <Settings className="h-8 w-8 text-indigo-600" />
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">管理员后台</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <User className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">{userInfo?.name || '管理员'}</span>
                            <span className="px-2 py-1 text-xs font-medium rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200">
                                {userInfo?.role === 'super_admin' ? '超级管理员' : '管理员'}
                            </span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={handleLogout}>
                            <LogOut className="h-4 w-4 mr-2" />
                            退出
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="users">
                            <Users className="h-4 w-4 mr-2" />
                            用户管理
                        </TabsTrigger>
                        <TabsTrigger value="activities">
                            <FileText className="h-4 w-4 mr-2" />
                            活动管理
                        </TabsTrigger>
                        <TabsTrigger value="credits">
                            <Award className="h-4 w-4 mr-2" />
                            学分管理
                        </TabsTrigger>
                    </TabsList>

                    {/* 用户管理标签页 */}
                    <TabsContent value="users" className="space-y-4">
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">用户列表</h2>
                                {userInfo?.role === 'super_admin' && (
                                    <Button
                                        onClick={() => {
                                            setUserDialogType('create');
                                            setShowUserDialog(true);
                                        }}
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        创建管理员
                                    </Button>
                                )}
                            </div>

                            <div className="flex gap-2 mb-4">
                                <Input
                                    placeholder="输入学号或姓名搜索..."
                                    value={userSearch}
                                    onChange={(e) => setUserSearch(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearchUsers()}
                                />
                                <Button onClick={handleSearchUsers} disabled={isLoadingUsers}>
                                    <Search className="h-4 w-4 mr-2" />
                                    搜索
                                </Button>
                            </div>

                            {users.length > 0 && (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>学号</TableHead>
                                            <TableHead>姓名</TableHead>
                                            <TableHead>角色</TableHead>
                                            <TableHead className="text-right">操作</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users.map((user) => (
                                            <TableRow key={user.id}>
                                                <TableCell>{user.student_id}</TableCell>
                                                <TableCell>{user.name}</TableCell>
                                                <TableCell>
                                                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                                                        {user.role === 'super_admin' ? '超级管理员' : user.role === 'admin' ? '管理员' : '学生'}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-right space-x-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedUser(user);
                                                            setUserDialogType('password');
                                                            setShowUserDialog(true);
                                                        }}
                                                    >
                                                        <Key className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedUser(user);
                                                            setUserDialogType('delete');
                                                            setShowUserDialog(true);
                                                        }}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </div>
                    </TabsContent>

                    {/* 活动管理标签页 */}
                    <TabsContent value="activities" className="space-y-4">
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">活动列表</h2>
                                <Button
                                    onClick={() => {
                                        setActivityDialogType('create');
                                        setActivityForm({ name: '', category: '学生工作', score: 0, description: '' });
                                        setShowActivityDialog(true);
                                    }}
                                >
                                    <Plus className="h-4 w-4 mr-2" />
                                    创建活动
                                </Button>
                            </div>

                            <div className="flex gap-2 mb-4">
                                <Input
                                    placeholder="搜索活动名称..."
                                    value={activitySearch}
                                    onChange={(e) => setActivitySearch(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && fetchActivities()}
                                />
                                <Button onClick={fetchActivities} disabled={isLoadingActivities}>
                                    <Search className="h-4 w-4 mr-2" />
                                    搜索
                                </Button>
                            </div>

                            {activities.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>名称</TableHead>
                                            <TableHead>分类</TableHead>
                                            <TableHead>分值</TableHead>
                                            <TableHead>描述</TableHead>
                                            <TableHead className="text-right">操作</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {activities.map((activity) => (
                                            <TableRow key={activity.id}>
                                                <TableCell className="font-medium">{activity.name}</TableCell>
                                                <TableCell>
                                                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                                                        {activity.category}
                                                    </span>
                                                </TableCell>
                                                <TableCell>{activity.score}</TableCell>
                                                <TableCell className="max-w-xs truncate">{activity.description || '-'}</TableCell>
                                                <TableCell className="text-right space-x-2">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedActivity(activity);
                                                            setActivityForm(activity);
                                                            setActivityDialogType('edit');
                                                            setShowActivityDialog(true);
                                                        }}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => {
                                                            setSelectedActivity(activity);
                                                            setActivityDialogType('delete');
                                                            setShowActivityDialog(true);
                                                        }}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <p className="text-center text-gray-500 dark:text-gray-400 py-8">暂无活动</p>
                            )}
                        </div>
                    </TabsContent>

                    {/* 学分管理标签页 */}
                    <TabsContent value="credits" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <Button
                                className="h-24"
                                variant="outline"
                                onClick={() => {
                                    setCreditDialogType('batch');
                                    setShowCreditDialog(true);
                                }}
                            >
                                <div className="text-center">
                                    <Users className="h-8 w-8 mx-auto mb-2" />
                                    <div className="font-semibold">批量分配学分</div>
                                    <div className="text-xs text-gray-500">选择活动批量分配</div>
                                </div>
                            </Button>

                            <Button
                                className="h-24"
                                variant="outline"
                                onClick={() => {
                                    setCreditDialogType('manual');
                                    setShowCreditDialog(true);
                                }}
                            >
                                <div className="text-center">
                                    <Plus className="h-8 w-8 mx-auto mb-2" />
                                    <div className="font-semibold">手动分配学分</div>
                                    <div className="text-xs text-gray-500">单个学生手动录入</div>
                                </div>
                            </Button>

                            <Button className="h-24" variant="outline" onClick={handleExport}>
                                <div className="text-center">
                                    <Download className="h-8 w-8 mx-auto mb-2" />
                                    <div className="font-semibold">导出数据</div>
                                    <div className="text-xs text-gray-500">导出Excel文件</div>
                                </div>
                            </Button>
                        </div>

                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">查看学生记录</h2>
                            <div className="flex gap-2 mb-4">
                                <Input
                                    placeholder="输入学号..."
                                    value={recordStudentId}
                                    onChange={(e) => setRecordStudentId(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleViewRecords()}
                                />
                                <Button onClick={handleViewRecords}>
                                    <Search className="h-4 w-4 mr-2" />
                                    查询
                                </Button>
                            </div>

                            {studentRecords.length > 0 && (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>活动名称</TableHead>
                                            <TableHead>分类</TableHead>
                                            <TableHead>分值</TableHead>
                                            <TableHead>日期</TableHead>
                                            <TableHead className="text-right">操作</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {studentRecords.map((record) => (
                                            <TableRow key={record.id}>
                                                <TableCell>{record.title}</TableCell>
                                                <TableCell>
                                                    <span className="px-2 py-1 text-xs rounded-full bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
                                                        {record.category}
                                                    </span>
                                                </TableCell>
                                                <TableCell>{record.score}</TableCell>
                                                <TableCell>{record.date}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        onClick={() => handleDeleteRecord(record.id!)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </main>

            {/* 用户管理对话框 */}
            <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {userDialogType === 'password' && '重置用户密码'}
                            {userDialogType === 'create' && '创建管理员'}
                            {userDialogType === 'delete' && '删除用户'}
                        </DialogTitle>
                    </DialogHeader>

                    {userDialogType === 'password' && (
                        <div className="space-y-4">
                            <div>
                                <Label>用户：{selectedUser?.name} ({selectedUser?.student_id})</Label>
                            </div>
                            <div>
                                <Label htmlFor="new-password">新密码</Label>
                                <Input
                                    id="new-password"
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="输入新密码"
                                />
                            </div>
                        </div>
                    )}

                    {userDialogType === 'create' && (
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="admin-student-id">学号</Label>
                                <Input
                                    id="admin-student-id"
                                    value={newAdmin.student_id}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, student_id: e.target.value })}
                                    placeholder="10位学号"
                                    maxLength={10}
                                />
                            </div>
                            <div>
                                <Label htmlFor="admin-name">姓名</Label>
                                <Input
                                    id="admin-name"
                                    value={newAdmin.name}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                                    placeholder="管理员姓名"
                                />
                            </div>
                            <div>
                                <Label htmlFor="admin-password">密码</Label>
                                <Input
                                    id="admin-password"
                                    type="password"
                                    value={newAdmin.password}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                                    placeholder="初始密码"
                                />
                            </div>
                        </div>
                    )}

                    {userDialogType === 'delete' && (
                        <p>确认删除用户 <strong>{selectedUser?.name}</strong> ({selectedUser?.student_id}) 吗？</p>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowUserDialog(false)}>
                            取消
                        </Button>
                        <Button
                            onClick={() => {
                                if (userDialogType === 'password') handleResetPassword();
                                if (userDialogType === 'create') handleCreateAdmin();
                                if (userDialogType === 'delete') handleDeleteUser();
                            }}
                            variant={userDialogType === 'delete' ? 'destructive' : 'default'}
                        >
                            {userDialogType === 'password' && '重置'}
                            {userDialogType === 'create' && '创建'}
                            {userDialogType === 'delete' && '删除'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* 活动管理对话框 */}
            <Dialog open={showActivityDialog} onOpenChange={setShowActivityDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {activityDialogType === 'create' && '创建活动'}
                            {activityDialogType === 'edit' && '编辑活动'}
                            {activityDialogType === 'delete' && '删除活动'}
                        </DialogTitle>
                    </DialogHeader>

                    {(activityDialogType === 'create' || activityDialogType === 'edit') && (
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="activity-name">活动名称</Label>
                                <Input
                                    id="activity-name"
                                    value={activityForm.name}
                                    onChange={(e) => setActivityForm({ ...activityForm, name: e.target.value })}
                                    placeholder="活动名称"
                                />
                            </div>
                            <div>
                                <Label htmlFor="activity-category">分类</Label>
                                <Select
                                    value={activityForm.category}
                                    onValueChange={(value) => setActivityForm({ ...activityForm, category: value as CreditCategory })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="activity-score">分值</Label>
                                <Input
                                    id="activity-score"
                                    type="number"
                                    step="0.1"
                                    value={activityForm.score}
                                    onChange={(e) => setActivityForm({ ...activityForm, score: parseFloat(e.target.value) || 0 })}
                                    placeholder="学分分值"
                                />
                            </div>
                            <div>
                                <Label htmlFor="activity-description">描述（可选）</Label>
                                <Input
                                    id="activity-description"
                                    value={activityForm.description}
                                    onChange={(e) => setActivityForm({ ...activityForm, description: e.target.value })}
                                    placeholder="活动描述"
                                />
                            </div>
                        </div>
                    )}

                    {activityDialogType === 'delete' && (
                        <p>确认删除活动 <strong>{selectedActivity?.name}</strong> 吗？</p>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowActivityDialog(false)}>
                            取消
                        </Button>
                        <Button
                            onClick={() => {
                                if (activityDialogType === 'create') handleCreateActivity();
                                if (activityDialogType === 'edit') handleUpdateActivity();
                                if (activityDialogType === 'delete') handleDeleteActivity();
                            }}
                            variant={activityDialogType === 'delete' ? 'destructive' : 'default'}
                        >
                            {activityDialogType === 'create' && '创建'}
                            {activityDialogType === 'edit' && '保存'}
                            {activityDialogType === 'delete' && '删除'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* 学分管理对话框 */}
            <Dialog open={showCreditDialog} onOpenChange={setShowCreditDialog}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>
                            {creditDialogType === 'batch' && '批量分配学分'}
                            {creditDialogType === 'manual' && '手动分配学分'}
                        </DialogTitle>
                    </DialogHeader>

                    {creditDialogType === 'batch' && (
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="batch-activity">选择活动</Label>
                                <Select
                                    value={batchForm.activity_id.toString()}
                                    onValueChange={(value) => setBatchForm({ ...batchForm, activity_id: parseInt(value) })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="选择活动" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {activities.map((activity) => (
                                            <SelectItem key={activity.id} value={activity.id!.toString()}>
                                                {activity.name} ({activity.score}分)
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="batch-students">学号列表（每行一个）</Label>
                                <textarea
                                    id="batch-students"
                                    className="w-full h-40 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    value={batchForm.student_ids}
                                    onChange={(e) => setBatchForm({ ...batchForm, student_ids: e.target.value })}
                                    placeholder="2021000001&#10;2021000002&#10;2021000003"
                                />
                            </div>
                        </div>
                    )}

                    {creditDialogType === 'manual' && (
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="manual-student-id">学号</Label>
                                <Input
                                    id="manual-student-id"
                                    value={manualForm.student_id}
                                    onChange={(e) => setManualForm({ ...manualForm, student_id: e.target.value })}
                                    placeholder="学号"
                                />
                            </div>
                            <div>
                                <Label htmlFor="manual-title">活动名称</Label>
                                <Input
                                    id="manual-title"
                                    value={manualForm.title}
                                    onChange={(e) => setManualForm({ ...manualForm, title: e.target.value })}
                                    placeholder="活动名称"
                                />
                            </div>
                            <div>
                                <Label htmlFor="manual-category">分类</Label>
                                <Select
                                    value={manualForm.category}
                                    onValueChange={(value) => setManualForm({ ...manualForm, category: value as CreditCategory })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="manual-score">分值</Label>
                                <Input
                                    id="manual-score"
                                    type="number"
                                    step="0.1"
                                    value={manualForm.score}
                                    onChange={(e) => setManualForm({ ...manualForm, score: parseFloat(e.target.value) || 0 })}
                                    placeholder="学分分值"
                                />
                            </div>
                            <div>
                                <Label htmlFor="manual-date">日期</Label>
                                <Input
                                    id="manual-date"
                                    type="date"
                                    value={manualForm.date}
                                    onChange={(e) => setManualForm({ ...manualForm, date: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowCreditDialog(false)}>
                            取消
                        </Button>
                        <Button
                            onClick={() => {
                                if (creditDialogType === 'batch') handleBatchAssign();
                                if (creditDialogType === 'manual') handleManualAssign();
                            }}
                        >
                            {creditDialogType === 'batch' && '批量分配'}
                            {creditDialogType === 'manual' && '分配'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
