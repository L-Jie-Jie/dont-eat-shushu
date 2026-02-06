import { AudioSourceComponent } from "cc";
import { SOUND_TYPE } from "../../Data/GlobalData";

/**
 * 音效管理
 */
export class AudioManager {

    private constructor() { }

    /** 单例实例 */
    public static readonly instance: AudioManager = new AudioManager();

    //背景音乐管理
    private BgSound: AudioSourceComponent = null;

    //音效列表
    private SoundList: Map<string, AudioSourceComponent> = new Map();

    //是否播放音效
    public IsEffect: boolean = false;
    //是否播放背景
    public IsBg: boolean = false;
    //是否播放震动
    public IsShake: boolean = false;

    //音量
    private Audio_Volume: number = 1;

    /**
     * 初始化
     */
    public Init() {
        this.BgSound = new AudioSourceComponent();
        this.PlayBgSound();

        this.IsBg = true;
        this.IsEffect = true;
        this.IsShake = true;
    }

    /**
     * 播放背景音
     */
    public PlayBgSound() {
        this.BgSound.clip = app.resManager.Audio[SOUND_TYPE.Bg];
        this.BgSound.play();
        this.BgSound.volume = this.Audio_Volume;
        this.BgSound.loop = true;
    }

    /**
     * 暂停背景音乐
     */
    public StopBgSound() {
        this.BgSound.stop();
    }

    /**
     * 播放音效
     */
    public PlayEffect(_type: string) {
        if (!this.IsEffect) return;
        let _effect: AudioSourceComponent = this.SoundList.get(_type);

        if (!_effect) {
            _effect = new AudioSourceComponent();
            this.SoundList.set(_type, _effect);
        }

        _effect.clip = app.resManager.Audio[_type];

        // if (_type == SOUND_TYPE.CarMove) _effect.currentTime = 1;

        _effect.play();
        _effect.volume = this.Audio_Volume;
        _effect.loop = false;
    }

    /**
     * 暂停音效
     */
    public StopEffect(_type: string) {
        let _effect: AudioSourceComponent = this.SoundList.get(_type);
        if (_effect) _effect.stop();
    }

}


export const audioManager = AudioManager.instance;