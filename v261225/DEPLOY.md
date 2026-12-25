# 部署说明：CityTwin v261225（opc 服务器）

交给 opcstudio 频道，转 remoteservermanagement 执行。本项目的开发会话没有登录过服务器，也没有使用任何 SSH 密钥；下面的服务器路径是建议值，以服务器现状为准。

| 项 | 值 |
|---|---|
| 项目 | 城市猎手 / CityTwin（项目总表 #20） |
| 新版本 | v261225 |
| 原版本 | V1.0，继续保留在 https://opcstudio.cc/citytwin/ ，不要改动 |
| 仓库 | https://github.com/webergithub/citytwin |
| 分支与提交 | `v261225`，部署该分支最新提交；原版本是 `main` 的 `4423ccf` |
| 目标地址 | https://opcstudio.cc/citytwin-v261225/ |
| 要部署的内容 | 仓库里的 `v261225/dist/`，17 个静态文件，约 7.4 MB |
| 后端进程 | 无 |
| 端口 | 不新增，沿用主站的 80 / 443 |
| 环境变量 | 无 |
| 内存 | 服务器端几乎为零（只由 nginx 发送静态文件），磁盘约 10 MB |
| 数据库 / 密钥 | 无 |

**不要把 `v261225` 合并或推送到 `main`**：推送 `main` 会触发原版本的线上部署。

## 步骤

1. 取代码，不需要 Node，也不需要构建：

   ```bash
   git clone --depth 1 -b v261225 https://github.com/webergithub/citytwin.git /tmp/citytwin-v261225
   git -C /tmp/citytwin-v261225 rev-parse --short HEAD      # 记下提交号
   ```

2. 放到独立目录，不碰原版本目录：

   ```bash
   sudo mkdir -p /var/www/citytwin-v261225
   sudo cp -r /tmp/citytwin-v261225/v261225/dist/. /var/www/citytwin-v261225/
   ```

3. 在主站 opcstudio.cc 现有的 `server` 块里加（不要新建 server 块）：

   ```nginx
   location = /citytwin-v261225 { return 301 /citytwin-v261225/; }
   location /citytwin-v261225/ {
       alias /var/www/citytwin-v261225/;
       index index.html;
       add_header Cache-Control "no-cache";
   }
   location /citytwin-v261225/assets/ {
       alias /var/www/citytwin-v261225/assets/;
       add_header Cache-Control "public, max-age=31536000, immutable";
   }
   ```

   如果站点配置了 CSP，需要允许 `worker-src 'self' blob:`、`img-src 'self' blob: data:`。

4. `sudo nginx -t && sudo systemctl reload nginx`

## 验证

```bash
B=https://opcstudio.cc/citytwin-v261225
curl -sI  $B/                             | head -1    # 200
curl -s   $B/data/meta.json | head -c 60               # 以 {"lon0": 28.985 开头
curl -sI  $B/data/buildings.bin.gz        | head -1    # 200
curl -sI  https://opcstudio.cc/citytwin/  | head -1    # 原版本仍是 200
```

然后用浏览器打开：能看到圣索菲亚航拍的菜单；点“出发”，能走动，左上有线索，右下有小地图；控制台没有红色报错。电脑和手机各看一次。

常见问题：
- 显示“加载失败，请刷新重试”：多半是 `data/*.gz` 返回了 404，或被主站的其他规则拦截。服务器给 `.gz` 加不加 `Content-Encoding: gzip` 都可以，程序两种都能处理。
- JS 被当成 `text/plain`：检查 `mime.types` 有没有生效。

## 回滚

删掉第 3 步加的 `location`，执行 `sudo nginx -t && sudo systemctl reload nginx`。`/var/www/citytwin-v261225` 可以留着。原版本全程不受影响。

## 上线后

主页“孪生”模块可以加一个指向新地址的入口，原版本入口保留。
