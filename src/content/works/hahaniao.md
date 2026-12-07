---
title: "哈哈鸟"
type: "web"
status: "online"
year: 2026
summary: "用笑声操控的 Flappy Bird：你越笑，它越飞；笑到失控，也是一种玩法。"
cover: "/images/works/hahaniao/cover.png"
coverTone: "ink"
screenshots: []
links:
  - label: "在线试玩"
    url: "https://kevinzhoudyy.github.io/hahaniao/"
  - label: "源码"
    url: "https://github.com/kevinzhoudyy/hahaniao"
stack: ["原生 JavaScript", "Canvas", "Web Audio API"]
role: "设计 / 开发"
featured: true
detail: true
order: 1
---

![打开就是这样：小鸟在中间，等你出个声](/images/works/hahaniao/01.png)

一开始的想法很简单：做个 Flappy Bird，但不用手指点，用笑声让它飞。我想让人一边笑一边玩，笑着笑着就通关了。

真聊起来才发现不对——笑声会传染。一个人笑起来，旁边的人也跟着笑，根本停不下来。要是笑一下飞一下，那最后谁都在一直飞，游戏就没了。

所以哈哈鸟把"笑到停不下来"这件事本身做成了玩法。

打开网页，允许麦克风，然后"哈"一声。小鸟往上窜一下，接着往下掉。你得一直出声，才飞得起来。待机的时候连续发声约两秒，就能起飞。

最初只认"哈"这个字。试的时候，"哈了半天小鸟都没飞起来"。后来把这条删了：不管哈、呵、嘿，还是别的什么声，只要有声音就算一次扇翅。好玩比准确重要。

笑得太猛也不拦着。连笑会累积"笑浪"，笑得越猛，小鸟被甩得越高、砸得越狠。失控不是要修的毛病，是玩法。切到无管道模式更明显——管道没有了，但哈得太狠，自己就把自己砸到地上。

![飞起来以后：管道一个个过来，缝隙只够一只鸟](/images/works/hahaniao/02.png)

现在可以直接在浏览器里玩： [https://kevinzhoudyy.github.io/hahaniao/](https://kevinzhoudyy.github.io/hahaniao/) 。源码在 [https://github.com/kevinzhoudyy/hahaniao](https://github.com/kevinzhoudyy/hahaniao) 。建议戴耳机，外放的时候游戏自己的声音可能被麦克风听见。

希望你玩得开心，玩完比玩之前更开心一点。
