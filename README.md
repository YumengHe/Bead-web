# beadweb

拼豆（fuse bead）项目的每周汇报网站，纯静态 HTML，可直接用 GitHub Pages 发布。

## 页面

| 文件 | 内容 |
|---|---|
| `index.html` | 首页（暂时跳转到 survey，之后改成周汇报总览） |
| `survey.html` | 文献库：38 篇相关工作 + 8 个现有工具，可搜索、筛选，附英文 abstract |

## 结构

```
style.css            全站共用的像素风样式（颜色变量、字体、按钮、拼豆分隔线）
survey.css / .js     survey 页面专用样式和逻辑
bead_survey.md       survey 原文（markdown）
data/survey.js       由 bead_survey.md 生成的文献数据
data/abstracts.js    英文 abstract（本地 PDF / arXiv / Semantic Scholar），手动维护
tools/parse_survey.py  从仓库根目录的 bead_survey.md 重新生成 data/survey.js
assets/              图片等资源
```

## 本地预览

```bash
python3 -m http.server 9004 --directory .
```

然后打开 http://localhost:9004/survey.html。

## 更新 survey

改完 `bead_survey.md` 后：

```bash
python3 tools/parse_survey.py
```

新增论文时，在 `data/abstracts.js` 里按编号补上 abstract。
