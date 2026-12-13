# David Portfolio

David · 曹滨山的中英文个人作品集。首页保持静态，先展示三个 AI 项目，再展示工作经历和联系方式。设计规范见 [DESIGN.md](./DESIGN.md)。

## 页面

- `/`：中文首页
- `/en`：英文首页
- `/work/choice-ai`、`/en/work/choice-ai`：Choice AI 推荐结果和规则
- `/work/ai-video-evaluation`、`/en/work/ai-video-evaluation`：AI 视频模型评测与成片

首页的 Creator Scout 直接打开工作台；Choice AI 区分试用和案例；视频只展示封面，进入案例页后手动播放。案例过程及首页六张摄影作品使用原生折叠，默认收起。社交入口仅保留小红书主页。

## 本地运行

```bash
npm install
npm run dev
```

正式构建和六个页面的回归检查：

```bash
npm test
```

## EdgeOne 静态镜像

用于国内 PC、手机和微信内置浏览器访问的无脚本静态镜像：

```bash
npm run build:edgeone
```

构建产物输出到 `edgeone-dist/`。EdgeOne Pages 使用该命令构建，并将输出目录设置为 `edgeone-dist`。
