# chsrc.run

使用 Astro 生成静态首页。开发环境使用 Node.js 22.19+ 和 pnpm 11。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

运行 `pnpm build` 生成 `dist/`，可通过 `pnpm preview` 预览。部署时发布整个
`dist/` 目录，确保 `CNAME`、`/posix` 和 `/windows` 位于站点根目录。

安装区自动识别桌面系统，也可手动切换，切换时网址保持不变。

[图标](public/image/chsrc.svg) 来自 Mikachu2333 的
[上游提交](https://github.com/RubyMetric/chsrc/commit/a5e358fc4a47dbd40da78aa97395517e2a84b6f5)。
[完整字标](public/image/wordmark.svg) 组合了该图标与从[原图](public/image/chsrc.png)
提取的文字轮廓。保留原图以兼容现有链接。

首页中文主标题使用[得意黑 v2.0.1](https://github.com/atelier-anchor/smiley-sans/releases/tag/v2.0.1)
的 12 字子集，按 [SIL OFL 1.1](public/fonts/OFL.txt) 更名为 Chsrc Title。
修改标题时需同步更新 [WOFF2 子集](public/fonts/chsrc-title.woff2)。
