import { _decorator, Component, Label, log } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MainUI')
export class MainUI extends Component {
    
    // 🌟 核心语法：@property(Label) 可以让这个变量在 Cocos 编辑器里“暴露”出来，供我们拖拽绑定！
    @property(Label)
    woodLabel: Label | null = null;

    @property(Label)
    clayLabel: Label | null = null;

    @property(Label)
    ironLabel: Label | null = null;

    @property(Label)
    cropLabel: Label | null = null;

    start() {
        log("📺 主界面脚本已加载！正在尝试更新资源数据...");
        
        // 我们先用一组模拟数据来测试 UI 绑定是否成功。
        // （等跑通之后，我们会把这里换成调用 HttpManager 去请求你后端的真实数据）
        const testData = {
            wood: 1250,
            clay: 880,
            iron: 600,
            crop: 3200
        };

        this.updateResourceUI(testData);
    }

    // 更新 UI 的通用方法
    updateResourceUI(data: any) {
        if (this.woodLabel) this.woodLabel.string = `🪵 ${data.wood}`;
        if (this.clayLabel) this.clayLabel.string = `🧱 ${data.clay}`;
        if (this.ironLabel) this.ironLabel.string = `🔪 ${data.iron}`;
        if (this.cropLabel) this.cropLabel.string = `🌾 ${data.crop}`;
    }
}