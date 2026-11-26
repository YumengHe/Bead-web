# beadweb

拼豆（fuse bead）项目的每周汇报网站，纯静态 HTML，可直接用 GitHub Pages 发布。

## 页面

| 文件 | 内容 |
|---|---|
| `index.html` | Overview：proposal 标题与 motivation、每周进度、pipeline 总览 |
| `week1_2.html` | 第 1–2 周汇报 |
| `week3.html` | 第 3 周汇报 |
| `measurement.html` | 熨烫标定测量计划 |
| `survey.html` | 文献库：38 篇相关工作 + 8 个现有工具，可搜索、筛选，附英文 abstract |

## 结构

```
style.css            全站共用的像素风样式（我的世界羊毛色配色、字体、按钮、拼豆分隔线、周报组件），含亮色 / 暗色
site.js              主题切换、图片放大、目录高亮
survey.css / .js     survey 页面专用样式和逻辑
bead_survey.md       survey 原文（markdown）
data/survey.js       由 bead_survey.md 生成的文献数据
data/abstracts.js    英文 abstract（本地 PDF / arXiv / Semantic Scholar），手动维护
tools/parse_survey.py  从仓库根目录的 bead_survey.md 重新生成 data/survey.js
assets/weekN/        每周的图片和 PDF
```

## 本地预览

```bash
python3 -m http.server 9004 --directory .
```

然后打开 http://localhost:9004/。

## 更新 survey

改完 `bead_survey.md` 后：

```bash
python3 tools/parse_survey.py
```

新增论文时，在 `data/abstracts.js` 里按编号补上 abstract。

## 新增一周

1. 复制上一周的页面（如 `week3.html`），新页面命名为 `weekN.html`（跨几周的用 `weekA_B.html`），改标题、导航里的 `aria-current` 和正文。
2. 在所有页面的导航栏里加上新一周的链接（`index.html`、各 `weekN.html`、`survey.html`、`measurement.html`）。
3. 在 `index.html` 的「每周进度」里加一张卡片，上一周页面底部的翻页改到新一周。
4. 这一周的图片和 PDF 放在 `assets/weekN/`（跨周用 `assets/weekA_B/`）。
