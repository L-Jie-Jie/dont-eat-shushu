import { _decorator, Component, Director, director, instantiate, js, Node } from 'cc';
import { BaseComponent } from '../UIManager/BaseComponent';
import { GAME_TOP } from '../../Data/GlobalData';
import { TopPromptText } from '../../Top/TopPromptText';
const { ccclass, property } = _decorator;


export class TopManager {
    private constructor() {
        // director.once(Director.EVENT_AFTER_SCENE_LAUNCH, this.Init, this);
    }

    /** 初始化方法 */
    public Init(): void {
        this.Root = director.getScene().getChildByName('Canvas').getChildByName("TopManager");
        this.NoTouch = this.Root.getChildByName("NoTouch");
        this.NoTouch.active = false;

        console.log(this.NoTouch)
    }

    /** 单例实例 */
    public static readonly instance: TopManager = new TopManager();

    //场景节点
    private Root: Node = null;

    //禁止点击背景
    private NoTouch: Node = null;

    //已添加弹窗列表
    private TopList: Map<string, BaseComponent> = new Map();

    //当前场景
    public CurrentTop: BaseComponent | null = null;

    /**
     * 显示弹窗
     * @param 类名称
     */
    public ShowTop(_classname: string, _istouch: boolean = true) {

        this.NoTouch.active = _istouch;

        let view: BaseComponent = this.TopList.get(_classname);
        const UIClass = js.getClassByName(_classname) as { new(): BaseComponent };

        if (!view) {
            const node: Node = instantiate(app.resManager.Prefabs[_classname]);
            view = node.getComponent(UIClass);
            this.TopList.set(_classname, view);
        }

        //如果有场景则隐藏掉
        if (this.CurrentTop) {
            this.CurrentTop.node.removeFromParent();
        }

        this.CurrentTop = view;

        this.CurrentTop.node.parent = this.Root;
        this.CurrentTop.node.setSiblingIndex(this.Root.children.length - 1);

    }

    /**
     * 隐藏弹窗
     */
    public HideTop(_classname: string) {
        this.NoTouch.active = false;
        let view: BaseComponent = this.TopList.get(_classname);
        if (view) {
            view.node.removeFromParent();
        }
    }

    /**
     * 显示提醒内容
     */
    public ShowPrompt(_conetnt: string) {
        this.ShowTop(GAME_TOP.TopPromptText, false);
        this.CurrentTop.getComponent(TopPromptText).UpdatePrompt(_conetnt);

    }

}

/** 导出单例实例 */
export const topManager = TopManager.instance;


