import { _decorator } from 'cc';
const { ccclass } = _decorator;

@ccclass('HttpManager')
export class HttpManager {
    // 1. 单例模式：保证全局只有一个 HttpManager 实例
    private static _instance: HttpManager;
    public static get instance() {
        if (!this._instance) {
            this._instance = new HttpManager();
        }
        return this._instance;
    }

    // 2. 配置你的本地服务器地址 (注意加上了 /api 前缀)
    private baseUrl: string = 'http://localhost:3000/api';

    // 3. 封装通用的 POST 请求方法
    public async post(endpoint: string, data: any): Promise<any> {
        const url = `${this.baseUrl}${endpoint}`;
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // 💡 预留位置：等我们接入登录后，这里会把 Token 传给后端
                    // 'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data),
            });
            
            const result = await response.json();
            return result;
        } catch (error) {
            console.error(`请求 [${endpoint}] 失败:`, error);
            return { success: false, message: '网络请求失败，请检查服务器是否开启' };
        }
    }
}
