# 有序生活 · 官网

介绍有序生活的产品理念、生活场景、数据方式与公开发布状态。

- 公开官网：https://zhuangle.github.io/orderly-life-site/
- 内容与设计规划：[docs/site-plan.md](docs/site-plan.md)
- 页面源文件：`dist/index.html`、`dist/styles.css`、`dist/app.js`

## 预览与维护

无依赖、无构建步骤。可直接打开 `dist/index.html`，或在本目录运行 `python -m http.server 4173` 后访问 `/dist/`。
GitHub Actions 将 `dist/` 部署至 GitHub Pages；Sites 使用 `.openai/hosting.json` 中的同一目录。
修改后只做必要检查，完整批次提交并推送 main。

## 应用发布

应用源码仓库目前为私有，不作为公开下载入口。当前暂无公开安装包。
后续通过本公开仓库的 Releases 分发版本及安装包，并同步更新官网中的下载状态。
公开网站只放产品资料和正式分发文件，不放凭据、私有源码或个人生活数据。
