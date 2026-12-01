# beadweb

拼豆（fuse bead）项目的每周汇报网站，纯静态 HTML，可直接用 GitHub Pages 发布。

## 页面

| 文件 | 内容 |
|---|---|
| `index.html` | Overview：proposal 标题与 motivation、每周进度、pipeline 总览 |
| `pipeline.html` | Pipeline：共享状态 + 0 冷启动标定 → 1 图纸初始化 → 2 联合优化（局部循环）→ 3 实物轮次（全局回路）；顶部导航和 Overview 的「详细 →」都指向这里 |
| `week1_2.html` | 第 1–2 周汇报：Survey、pipeline、更新 proposal、采买清单、测量数据 |
| `week3.html` | 第 3 周汇报：跑代码（方法与 tool 总结、平均运行数据、结果对比图） |
| `measurement.html` | 第 0 步冷启动标定的测量方案：测试板 A、B，实验设置，测量方法 M1–M7，记录表 |
| `survey.html` | 文献库：38 篇相关工作 + 8 个现有工具，可搜索、筛选，附英文 abstract |

## 结构

```
style.css            全站共用的像素风样式（我的世界羊毛色配色、字体、按钮、拼豆分隔线、周报组件），含亮色 / 暗色
site.js              主题切换、图片放大、外部链接自动在新页面打开
survey.css / .js     survey 页面专用样式和逻辑
bead_survey.md       survey 原文（markdown）
data/survey.js       由 bead_survey.md 生成的文献数据
data/abstracts.js    英文 abstract（本地 PDF / arXiv / Semantic Scholar），手动维护
tools/parse_survey.py  从仓库根目录的 bead_survey.md 重新生成 data/survey.js
assets/weekN/        每周的图片和 PDF（如 assets/week1_2/、assets/week3/）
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

1. 复制上一周的页面（如 `week3.html`），新页面命名为 `weekN.html`（跨几周的用 `weekA_B.html`），改标题和正文。
2. 在 `index.html` 的「每周进度」里加一张卡片，上一周页面底部的翻页改到新一周。顶部导航栏只放 Overview / Pipeline / Survey / 测量，不放每周的链接。
3. 这一周的图片和 PDF 放在 `assets/weekN/`（跨周用 `assets/weekA_B/`）。
4. 周报页面不放 TODO 清单、目录和本周小结，只放每项的内容和结果；各节编号从 01 连续排。

## 其他约定

- 顶部导航栏：Overview / Pipeline / Survey / 测量。
- 外部链接（指向其他网站）都在新页面打开：写 HTML 时加 `target="_blank" rel="noopener"`，`site.js` 也会自动补上。
- 改了 `style.css` 后，把各页面里的 `style.css?v=N` 版本号加 1，避免浏览器用缓存的旧样式。
