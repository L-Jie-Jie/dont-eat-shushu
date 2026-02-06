import { _decorator, Component, Label, Node, Sprite } from 'cc';
import { HeadSkinInfo } from '../Data/GlobaInterface';
import { GAME_SPRITEFRAME } from '../Data/GlobalData';
const { ccclass, property } = _decorator;

@ccclass('PopHeadSkin')
export class PopHeadSkin extends Component {
    //球
    @property(Sprite)
    private Ball: Sprite = null;

    //价格文字
    @property(Label)
    private PriceLabel: Label = null;

    //皮肤信息
    public Info: HeadSkinInfo = null;

    //已解锁文字
    @property(Node)
    private UnLockLabel: Node = null;

    //对号
    @property(Node)
    public RightIcon: Node = null;

    //索引
    public MyIndex: number = 0;

    /**
     * 更新球得信息
     */
    public UpdateBallInfo(_info: HeadSkinInfo, _myindex: number) {
        this.Info = _info;
        this.MyIndex = _myindex;
        this.Ball.spriteFrame = app.resManager.SpriteFrames[GAME_SPRITEFRAME.DragonHead + (_info.Index)];
        this.PriceLabel.string = _info.Price.toString();
        this.UnLockLabel.active = false;

        this.JudgeShow();

        this.RightIcon.active = false;
    }

    /**
     * 判断解锁显示
     */
    public JudgeShow() {
        if (this.Info.IsBuy) {
            this.UnLockLabel.active = true;
            this.PriceLabel.node.active = false;
        }
    }

}



