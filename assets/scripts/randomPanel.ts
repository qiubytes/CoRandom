import { _decorator, CCFloat, CCInteger, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('randomPanel')
export class randomPanel extends Component {
    @property(Node)
    focusBox: Node;

    //目标索引
    private targetIndex = -1;
    //当前状态  未开始 进行中 
    private status = "未开始";
    //需要走的节点队列
    private queueList: Node[] = [];

    private totalDeltaTime = 0;
    //切换速度
    @property(CCFloat)
    speed = 0.2;

    start() {

    }

    update(deltaTime: number) {
        if (this.status == "未开始") return;
        if (this.status == "进行中" && this.queueList.length <= 0) {
            this.status = "未开始";
            this.totalDeltaTime = 0;
            return;
        }
        this.totalDeltaTime += deltaTime;
        if (this.totalDeltaTime < this.speed) return;

        //移动一个格子
        let targetNode: Node = this.queueList.shift();
        this.focusBox.setPosition(targetNode.getPosition());
        this.totalDeltaTime = 0;
    }
    startClick() {
        //console.log("点击开始");
        let children: Node[] = this.node.children;
        //console.log(children.length);
        let randomIndex: number = Math.floor(Math.random() * children.length - 1);
        console.log(randomIndex);
        let targetNode: Node = this.node.children[randomIndex];
        //this.focusBox.setPosition(targetNode.getPosition());
        this.pushNodes();
        this.pushNodes();
        for (let i: number = 0; i <= randomIndex; i++) {
            this.queueList.push(this.node.children[i]);
        }
        this.status = "进行中"
    }
    //存入一轮Node
    pushNodes() {
        let children: Node[] = this.node.children;
        for (let i: number = 0; i < children.length; i++) {
            this.queueList.push(this.node.children[i]);
        }
    }
}


