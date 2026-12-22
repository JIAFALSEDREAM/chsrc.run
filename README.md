# chsrc.run

使用 Astro 生成静态首页。开发环境使用 Node.js 22.19+ 和 pnpm 11。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

运行 `pnpm build` 生成 `dist/`，可通过 `pnpm preview` 预览。部署时发布整个
`dist/` 目录，确保 `CNAME`、`/posix` 和 `/windows` 位于站点根目录。

安装区自动识别桌面系统，也可手动切换，切换时网址保持不变。终端使用静态示例数据，
不会执行命令或访问镜像站。

[图标](public/image/chsrc.svg) 来自 Mikachu2333 的
[上游提交](https://github.com/RubyMetric/chsrc/commit/a5e358fc4a47dbd40da78aa97395517e2a84b6f5)。
[完整字标](public/image/wordmark.svg) 组合了该图标与从[原图](public/image/chsrc.png)
提取的文字轮廓。保留原图以兼容现有链接。

首页中文主标题使用[得意黑 v2.0.1](https://github.com/atelier-anchor/smiley-sans/releases/tag/v2.0.1)
的 12 字子集，按 [SIL OFL 1.1](public/fonts/OFL.txt) 更名为 Chsrc Title。
修改标题时需同步更新 [WOFF2 子集](public/fonts/chsrc-title.woff2)。

## 换源示例

[本地目标数据](src/data/examples.ts) 供官网演示使用。新增目标时核对上游配方的命令名、
适用平台和写入权限。示例从 pip 开始按固定顺序轮换，Linux 示例中的发行版需要用户自行确认。
查询命令不加 `sudo`。终端演示固定使用 npm，与示例轮换相互独立。

[支持列表](src/data/catalog.json) 是 chsrc v0.2.7.2 的本地快照，按
`chsrc ls dishes` 的输出逐行保留别名分组，镜像站来自 `chsrc ls mirrors`。
更新快照时同步修改 Catalog.astro 中的版本说明。

运行 `pnpm contributors` 可手动更新主仓贡献者快照。按 GitHub Contributors API
返回顺序保留 User 类型账号，取前 6 位头像合成一张 WebP。人数仅统计 GitHub
识别的贡献者账号。普通构建直接使用本地快照，无需连接 GitHub。

刷新头像后，请在确认没有其他刷新任务运行时，清理不再被快照引用的旧版头像图。

[Sync contributors](.github/workflows/contributors.yml) 每周一北京时间 09:17 计划运行，
也可在 Actions 里选择默认分支手动触发。工作流使用内置的 GitHub Token，需允许
写入默认分支。它会清理旧头像，仅在快照有变化且构建成功后提交。请求失败时不会推送。
Fork 需自行启用 Actions 和定时任务。此工作流不部署网站。

## GitHub Pages 手动预览

运行 `pnpm build:pages`，将 `dist-pages/` 的内容（包括 `.nojekyll`）发布到
fork 的 `gh-pages` 分支根目录。此构建使用 `/chsrc.run/` 路径，排除 CNAME 和
正式统计，并添加 noindex。安装命令继续指向正式域名。正式站点仍使用 `pnpm build`。
