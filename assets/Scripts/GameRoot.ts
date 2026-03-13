import { _decorator, Component, log } from 'cc';
import { HttpManager } from './Net/HttpManager';
const { ccclass, property } = _decorator;

@ccclass('GameRoot')
export class GameRoot extends Component {
    
    async start() {
        log("🚀 游戏启动！开始执行完整的【登录 -> 创角】流程...");

        // ==========================================
        // 第一步：模拟微信登录，换取真实的 userId
        // ==========================================
        log("1️⃣ 正在请求登录接口...");
        // 这里我们随便传一个假的 code 进去测试
        const loginRes = await HttpManager.instance.post('/auth/wx-login', {
            code: 'test_cocos_code_001' 
        });

        if (!loginRes.success) {
            log("❌ 登录失败：", loginRes.message);
            return; // 登录失败就直接停止后续操作
        }

        const myUserId = loginRes.data.userId;
        log(`✅ 登录成功！系统分配的真实 userId: ${myUserId}`);

        // ==========================================
        // 第二步：拿着真实合法的 userId，去请求创角！
        // ==========================================
        log("2️⃣ 正在请求创角建城...");
        const createRes = await HttpManager.instance.post('/player/create', {
            userId: myUserId,      // 👈 这里动态传入刚才获取的合法 userId！
            serverId: 1,
            nickname: "常胜将军",   // 💡 如果提示重名，你可以改一下这里的名字
            faction: "shu",
            avatarId: "hero_zhaoyun"
        });

        if (createRes.success) {
            log("🎉 创角建城大成功！完整数据：", createRes.data);
        } else {
            log("❌ 创角失败：", createRes.message);
            // 💡 提示：如果你多运行几次这段代码，这里会报错“您在该服务器已经创建过角色了”，这也是完全正常的拦截！
        }
    }
}