# 圣诞树动画 · 本地可编辑版

这是从 `https://tree.xqinotes.com/JA3V9E4M` 提取并还原的本地版本，**仅用于个人学习、修改和预览**。原页面是预览/未解锁状态，且代码和配置做了混淆与加密；请勿把还原后的代码直接公开商用或再次分发。

## 运行

在 `C:\Users\solution\Desktop\deepseek` 下打开终端：

```powershell
python -m http.server 8125
```

然后浏览器打开：

- 原版外观（含假代码编辑器）：http://127.0.0.1:8125/xq-tree-editable/index.html
- 干净版（隐藏编辑器层，建议改动画时用）：http://127.0.0.1:8125/xq-tree-editable/clean.html

不要直接双击 `index.html`，字体和脚本在 `file://` 下可能加载不完整。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面外壳、CSS、假编辑器 DOM |
| `clean.html` | 隐藏 `.xc` 编辑器层的版本 |
| `config.js` | **最常改这里**：树、礼物盒、地面、天空、标题、镜头等 |
| `engine.min.js` | 原始引擎，运行用 |
| `engine.pretty.js` | 格式化后的引擎，便于搜索和改代码；改完可替换 `engine.min.js` |
| `loader.js` | 本地启动器，已去掉“未解锁”水印 |
| `util.js` | 原页面用到的工具/校验代码 |
| `start.js` | 用 `config.js` 启动引擎 |
| `overrides.css` | 额外的 CSS 覆盖，例如隐藏编辑器 |
| `fonts/`、`i18n.js` | 字体和多语言资源 |

## 配置示例

打开 `config.js`，例如：

```js
window.XQ_CONFIG = {
  open: { type: "gift" },              // 礼物盒开场
  tree: { style: "plush", color: "pink", fx: "twinkle" },
  ground: { type: "tulips", flowers: "pink", ring: "rings" },
  sky: { type: "rose" },
  air: { snow: "fine", extra: ["dust", "firework"] },
  title: { on: true, text: "Merry Christmas", fx: "wipeL" },
  cam: { type: "cine", flash: true },
  code: { type: "editor", alpha: 0.6 }
};
```

改完直接刷新页面。

## 想改引擎代码

`engine.pretty.js` 是格式化后的版本，按关键字搜索：

- `fullCfg`：默认配置合并
- `Engine`：主引擎
- `function c0`：树上挂饰/彩球
- `function u0`：雪花、尘埃、烟花
- `tap(`：点击/双击开始
- `cam` / `camera`：镜头

改完后，把 `engine.min.js` 备份，再把 `engine.pretty.js` 改名为 `engine.min.js` 即可运行；也可以保留两个文件，在 `index.html` 里切换 `src`。

## 当前已知

- 原页面是“预览版 · 未解锁”，本地版通过本地启动器去掉了水印。
- 原页面的“代码编辑器”是视觉外壳，不是真的编辑器；真正的动画引擎在 `engine.min.js`。
- 原页面点击礼物需要**快速连点**；如果提示“再快一点”，再快一点连点两下。

## 手势交互

页面左下角新增 **「✋ 手势」** 按钮：

- 捏合拇指和食指：缩放
- 左右移动手掌：环绕旋转
- 上下移动：轻微俯仰
- 张开手掌：缓慢回到默认视角

需要：

- 用 `http://127.0.0.1:8125/...` 打开（localhost 允许摄像头）
- 或部署到 HTTPS 网站
- 浏览器允许摄像头
- **微信内置浏览器一般不允许摄像头**，请用 Safari / Chrome 打开

手势模型从 CDN 加载（MediaPipe）。如果国内网络加载不到，可以再让我把模型和 WASM 下载到本地 `gesture/` 目录，做成完全离线版。

## 下一步

告诉我具体要修补什么，例如：

1. 去掉假编辑器，只保留动画
2. 改礼物盒/树/花的时间线
3. 改颜色、树型、地面花海
4. 改镜头、标题、音乐
5. 修手机端卡顿或点击不灵敏

我再直接改 `config.js` 或 `engine.pretty.js`。
