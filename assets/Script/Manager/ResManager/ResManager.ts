import { _decorator, assetManager, AudioClip, Component, JsonAsset, Node, Prefab, SpriteFrame } from 'cc';
const { ccclass, property } = _decorator;

export class ResManager {

    public constructor() { };

    /** 单例实例 */
    public static readonly instance: ResManager = new ResManager();

    //包体
    private Bundles = {};

    //预设体数组
    public Prefabs = {}

    //纹理数组
    public SpriteFrames = {};

    //音乐数组
    public Audio = {};

    //json文件
    public Json = {};

    //当前加载进度
    public NowProgress: number = 0;

    //加载进度
    public LoadProgress: number = 0;

    /**
     * 加载包体
     * @param 包体名称
     * @oaran 完成进度
     */
    public async LoadBundle(_bundlename: string, _completeprogress: number = 0) {
        return new Promise<void>((_resolve, _reject) => {
            assetManager.loadBundle(_bundlename, (err, bundle) => {
                app.logManager.info(_bundlename + "包加载包完成", err, bundle);
                this.Bundles[_bundlename] = bundle;
                this.LoadProgress += _completeprogress;
                this.NowProgress = this.LoadProgress;
                _resolve && _resolve();
            })
        })
    }

    /**
     * 加载资源
     * @param 包体名称
     * @param 加载类型
     * @oaran 完成进度
     */
    public async LoadRes(_bundlename: string, _type: any, _completeprogress: number = 0) {
        return new Promise<void>((_resolve, _reject) => {
            this.Bundles[_bundlename].loadDir(_type.path, _type.type, (_fish: number, _total: number) => {
                this.LoadProgress = _completeprogress * (_fish / _total) + this.NowProgress;
                // app.logManager.info("加载" + _bundlename + "包体进度", _type, _fish, _total, Global.LoadProgress);
            }, (_err: any, _assets: any[]) => {
                app.logManager.info("加载完成", _assets, _err, _bundlename)

                this.NowProgress = this.LoadProgress;
                app.logManager.warn("当前包资源", this.NowProgress, _type)
                //单个资源
                let asset: any;

                if (_type.type == Prefab) {//预设体
                    for (let i = 0; i < _assets.length; i++) {
                        asset = _assets[i];
                        this.Prefabs[asset.data.name] = asset;
                        app.logManager.info("prefab name==", asset.data.name)
                    }
                }

                if (_type.type == SpriteFrame) {//纹理
                    for (let i = 0; i < _assets.length; i++) {
                        asset = _assets[i];
                        this.SpriteFrames[asset.name] = asset;
                        app.logManager.info("spriteframe name==", asset.name)
                    }
                }

                if (_type.type == JsonAsset) {
                    for (let i = 0; i < _assets.length; i++) {
                        app.logManager.info("json name==", _assets[i].name)
                        this.Json[_assets[i].name] = _assets[i].json;
                    }
                }

                if (_type.type == AudioClip) {//音效
                    for (let i = 0; i < _assets.length; i++) {
                        asset = _assets[i];
                        this.Audio[asset.name] = asset;
                        app.logManager.info("audioclip name==", asset.name)
                    }
                }

                _resolve && _resolve();
            })
        })
    }

    /**
     * 加载进度初始化
     */
    public LoadInit() {
        this.NowProgress = 0;
        this.LoadProgress = 0;
    }
}

export const resManager = ResManager.instance;

