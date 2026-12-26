# 部署说明：CityTwin 都柏林版 v261225（opc 服务器）

交给 opcstudio 频道，转 remoteservermanagement 执行。本项目的开发会话没有登录过服务器，也没有使用任何 SSH 密钥；下面的服务器路径是建议值，以服务器现状为准。

| 项 | 值 |
|---|---|
| 项目 | 城市猎手 / CityTwin（项目总表 #20） |
| 新版本 | 都柏林版 dublin-v261225（新城市，不替换任何已有版本） |
| 已有版本 | V1.0（https://opcstudio.cc/citytwin/ ）和伊斯坦布尔版（https://opcstudio.cc/citytwin-v261225/ ）都保留，不要改动 |
| 仓库 | https://github.com/webergithub/citytwin |
| 分支与提交 | `v261225`，部署该分支最新提交；原版本是 `main` 的 `4423ccf` |
| 目标地址 | https://opcstudio.cc/citytwin-dublin-v261225/ |
| 要部署的内容 | 仓库里的 `dublin-v261225/dist/`，44 个静态文件，约 20 MB |
| 后端进程 | 无 |
| 端口 | 不新增，沿用主站的 80 / 443 |
| 环境变量 | 无 |
| 内存 | 服务器端几乎为零（只由 nginx 发送静态文件），磁盘约 25 MB |
| 数据库 / 密钥 | 无 |

**不要把 `v261225` 合并或推送到 `main`**：推送 `main` 会触发原版本的线上部署。

## 先看这个：放进网站根目录通常就够了

静态站放进网站根目录下的 `/citytwin-dublin-v261225/` 一般可以直接打开，不用改 nginx。只有打不开时才做第 3、4 步。

## 更新已有目录时：缓存

- 主站对不存在的路径也返回主页（200），Cloudflare 会按扩展名把它缓存约 4 小时。**文件传上去之前，不要从外网访问新的 `assets/` 文件名**，否则上线后别人拿到的脚本是一页 HTML。万一访问过，重新构建换个文件名，或在 Cloudflare 后台清掉那几个地址。
- `assets/` 文件名带内容哈希，`data/` 和 `tex/` 的地址带 `?v=内容版本`（`vite.config.js` 算出来的），换数据不用清缓存。`index.html` 不缓存。
- 上线后核对：`index.html` 里引用的 `assets/` 文件返回的类型是 JavaScript / CSS，不是 `text/html`。

## 访问权限

2026-12-25 从外部查看：原版本 `/citytwin/` 未登录时返回 302，跳到登录页。新地址要不要同样登录，由 Weber 决定；要的话，在 nginx 里照原版本的登录规则给新路径也加上。文件放进网站目录后，新路径可能默认不需要登录。

## 用脚本部署（在有服务器权限的电脑上）

```bash
SRV=用户@服务器 bash dublin-v261225/deploy/deploy.sh         # 先看，不改服务器
SRV=用户@服务器 GO=1 bash dublin-v261225/deploy/deploy.sh    # 正式部署
```

脚本把 `dist/` 传到 `/home/ubuntu/website/citytwin-dublin-v261225/`（根据原版本的 `deploy/mac-deploy.sh` 推定，不对就用 `ROOT=` 指定），并检查原版本有没有被影响。不要用 `deploy/mac-deploy.sh` 部署新版本：它会执行 `git reset --hard`，而且部署的是原版本。

## 手动步骤

1. 取代码，不需要 Node，也不需要构建：

   ```bash
   git clone --depth 1 -b v261225 https://github.com/webergithub/citytwin.git /tmp/citytwin-dublin-v261225
   git -C /tmp/citytwin-dublin-v261225 rev-parse --short HEAD      # 记下提交号
   ```

2. 放到独立目录，不碰原版本目录：

   ```bash
   sudo mkdir -p /home/ubuntu/website/citytwin-dublin-v261225
   sudo cp -r /tmp/citytwin-dublin-v261225/dublin-v261225/dist/. /home/ubuntu/website/citytwin-dublin-v261225/
   ```

3. 在主站 opcstudio.cc 现有的 `server` 块里加（不要新建 server 块）：

   ```nginx
   location = /citytwin-dublin-v261225 { return 301 /citytwin-dublin-v261225/; }
   location /citytwin-dublin-v261225/ {
       alias /home/ubuntu/website/citytwin-dublin-v261225/;
       index index.html;
       add_header Cache-Control "no-cache";
   }
   location /citytwin-dublin-v261225/assets/ {
       alias /home/ubuntu/website/citytwin-dublin-v261225/assets/;
       add_header Cache-Control "public, max-age=31536000, immutable";
   }
   ```

   如果站点配置了 CSP，需要允许 `worker-src 'self' blob:`、`img-src 'self' blob: data:`。

4. `sudo nginx -t && sudo systemctl reload nginx`

## 验证

```bash
B=https://opcstudio.cc
curl -s  $B/citytwin-dublin-v261225/data/meta.json | head -c 60    # 必须以 {"lon0": -6.2592 开头；需要登录时是 302
curl -sI $B/citytwin/ | head -1                             # 原版本，和部署前一样（目前是 302）
```

**不能只看状态码**：主站对任何不存在的路径都返回 200 和主页内容。

然后用浏览器打开：标题是“城市猎手 · 都柏林”，能看到利菲河航拍的菜单；点“出发”，能走动，左上有线索，右下有小地图；控制台没有红色报错。电脑和手机各看一次。

常见问题：
- 显示“加载失败，请刷新重试”：多半是 `data/*.gz` 返回了 404，或被主站的其他规则拦截。服务器给 `.gz` 加不加 `Content-Encoding: gzip` 都可以，程序两种都能处理。
- JS 被当成 `text/plain`：检查 `mime.types` 有没有生效。

## 回滚

删掉第 3 步加的 `location`，执行 `sudo nginx -t && sudo systemctl reload nginx`。`/home/ubuntu/website/citytwin-dublin-v261225` 可以留着。原版本全程不受影响。

## 上线后

主页“孪生”模块可以加一个指向新地址的入口，原版本入口保留。
