# 打包、同步、交接

## README 必写

范围；怎么运行；**哪些真实哪些不是**的表；授权（ODbL、Copernicus、Sentinel 年份、CC0）；城市专属文件在哪。

## 版本与同步（Weber 的规则）

- 新版本按日期命名（v261225），放新目录；原版本不改、不覆盖、不删。新仓库一律私有。
- 本地、云端、Google Drive、GitHub 四处同步。每做完一步就提交推送；Drive 放带时间和提交号的源码压缩包，不含 `node_modules`、`dist`。Drive 连接器单个文件约 7 MB 上限，数据大时分包。
- 不要推送 `citytwin` 仓库的 `main`：会触发原版线上部署。

## 部署交接

`dist/` 入库，服务器不需要 Node 也不构建（内存小）。模板已带 `DEPLOY.md` 和 `deploy/deploy.sh`，建城时填好了地址。

- 部署到 opc 用 `opc-deploy` skill 的规则，由 remoteservermanagement 执行；开发会话不登录服务器，不读 SSH 密钥。云端会话只写交接文字。
- 验证要看内容不能看状态码：主站对不存在的路径也返回 200 和主页。看 `data/meta.json` 开头的 `lon0`、页面标题。
- 提醒用户：放在网站根目录的新版不需要登录，任何人都能打开。
- 说明里不写完整 IP、密钥、邮箱。
