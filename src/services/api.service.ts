import api from '@/api';

/**
 * 用户登录
 * 注意：后端登录接口使用 OAuth2 Password Flow，需要 form-urlencoded 格式
 */
export interface LoginRequest {
    username: string;  // 实际上是 student_id
    password: string;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
}

export const login = async (student_id: string, password: string): Promise<LoginResponse> => {
    // 使用 URLSearchParams 构建 form-urlencoded 数据
    const formData = new URLSearchParams();
    formData.append('username', student_id);
    formData.append('password', password);

    const response = await api.post('/token', formData, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
    });
    return response.data;
};

/**
 * 用户注册
 */
export interface RegisterRequest {
    student_id: string;
    name: string;
    password: string;
}

export interface UserResponse {
    id: number;
    student_id: string;
    name: string;
    role: 'student' | 'admin' | 'super_admin';
}

export const register = async (data: RegisterRequest): Promise<UserResponse> => {
    const response = await api.post('/register', data);
    return response.data;
};

/**
 * 获取当前用户信息
 */
export const getCurrentUser = async (): Promise<UserResponse> => {
    const response = await api.get('/users/me');
    return response.data;
};

/**
 * 获取我的学分摘要
 */
export interface UserSummary {
    total_score: number;
    is_qualified: boolean;
    category_scores: Record<string, number>;
    recent_records: CreditRecord[];
}

export const getMySummary = async (): Promise<UserSummary> => {
    const response = await api.get('/me/summary');
    return response.data;
};

/**
 * 学分分类
 */
export type CreditCategory = '学生工作' | '个人发展' | '志愿服务' | '实践参访' | '共同生活';

/**
 * 活动模型
 */
export interface Activity {
    id?: number;
    name: string;
    category: CreditCategory;
    score: number;
    description?: string;
}

/**
 * 学分记录模型
 */
export interface CreditRecord {
    id?: number;
    user_id: number;
    activity_id?: number;
    title: string;
    category: CreditCategory;
    score: number;
    date: string;  // ISO 8601 date format
}

/**
 * 获取活动列表
 */
export interface GetActivitiesParams {
    skip?: number;
    limit?: number;
    name?: string;
}

export const getActivities = async (params?: GetActivitiesParams): Promise<Activity[]> => {
    const response = await api.get('/activities/', { params });
    return response.data;
};

/**
 * 创建活动（管理员）
 */
export const createActivity = async (data: Activity): Promise<Activity> => {
    const response = await api.post('/activities/', data);
    return response.data;
};

/**
 * 更新活动（管理员）
 */
export const updateActivity = async (activityId: number, data: Activity): Promise<Activity> => {
    const response = await api.put(`/activities/${activityId}`, data);
    return response.data;
};

/**
 * 删除活动（管理员）
 */
export const deleteActivity = async (activityId: number): Promise<void> => {
    await api.delete(`/activities/${activityId}`);
};

/**
 * 批量分配学分（管理员）
 */
export interface BatchAssignRequest {
    activity_id: number;
    student_ids: string[];
}

export const batchAssignCredits = async (data: BatchAssignRequest): Promise<void> => {
    await api.post('/admin/credits/batch_assign', data);
};

/**
 * 手动分配学分（管理员）
 */
export interface ManualCreditRequest {
    student_id: string;
    title: string;
    category: CreditCategory;
    score: number;
    date?: string;
}

export const manualAssignCredit = async (data: ManualCreditRequest): Promise<void> => {
    await api.post('/admin/credits/manual', data);
};

/**
 * 获取学生学分记录（管理员）
 */
export const getStudentRecords = async (studentId: string): Promise<CreditRecord[]> => {
    const response = await api.get(`/admin/students/${studentId}/records`);
    return response.data;
};

/**
 * 更新学分记录（管理员）
 */
export const updateRecord = async (recordId: number, data: CreditRecord): Promise<CreditRecord> => {
    const response = await api.put(`/admin/records/${recordId}`, data);
    return response.data;
};

/**
 * 删除学分记录（管理员）
 */
export const deleteRecord = async (recordId: number): Promise<void> => {
    await api.delete(`/admin/records/${recordId}`);
};

/**
 * 导出学分数据（管理员）
 */
export const exportCredits = async (): Promise<Blob> => {
    const response = await api.get('/admin/export/credits', {
        responseType: 'blob',
    });
    return response.data;
};

/**
 * 搜索用户（管理员）
 */
export interface User {
    id?: number;
    student_id: string;
    name: string;
    hashed_password: string;
    role: 'student' | 'admin' | 'super_admin';
}

export const searchUsers = async (query: string): Promise<User[]> => {
    const response = await api.get('/users/search', { params: { q: query } });
    return response.data;
};

/**
 * 更新用户密码（管理员）
 */
export interface PasswordUpdate {
    new_password: string;
}

export const updateUserPassword = async (uid: number, data: PasswordUpdate): Promise<void> => {
    await api.put(`/admin/user/${uid}/password`, data);
};

/**
 * 创建管理员（超级管理员）
 */
export interface AdminCreate {
    student_id: string;
    name: string;
    password: string;
}

export const createAdmin = async (data: AdminCreate): Promise<User> => {
    const response = await api.post('/admin/create_admin', data);
    return response.data;
};

/**
 * 删除用户（管理员）
 */
export const deleteUser = async (uid: number): Promise<void> => {
    await api.delete(`/admin/user/${uid}`);
};
