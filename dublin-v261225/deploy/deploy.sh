#!/usr/bin/env bash
# CityTwin 都柏林版 v261225 部署: 在自己的电脑上运行, 只写服务器上的新目录 citytwin-dublin-v261225, 不动原版本。
#   SRV=用户@服务器 bash dublin-v261225/deploy/deploy.sh          先看会传什么 (不改服务器)
#   SRV=用户@服务器 GO=1 bash dublin-v261225/deploy/deploy.sh     正式部署
# SRV 也可以是 ~/.ssh/config 里的主机别名。私钥由 ssh 自己处理; 需要指定时加 KEY=/私钥/路径。
set -euo pipefail
: "${SRV:?请设置 SRV, 例如 SRV=opc 或 SRV=用户@服务器}"
ROOT="${ROOT:-/home/ubuntu/website}"; NAME=citytwin-dublin-v261225; SITE="${SITE:-https://opcstudio.cc}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"; DIST="$HERE/dist"
[ -f "$DIST/index.html" ] && [ -f "$DIST/data/buildings.bin.gz" ] || { echo "缺少 $DIST, 请先切到 v261225 分支"; exit 1; }
[ -z "$(git -C "$HERE" status --porcelain -- dist)" ] || { echo "dist/ 有未提交的改动, 先处理再部署"; exit 1; }
echo "提交 $(git -C "$HERE" rev-parse --short HEAD) → $SRV:$ROOT/$NAME"
SSH=(ssh); RSH=ssh
if [ -n "${KEY:-}" ]; then SSH=(ssh -i "$KEY"); RSH="ssh -i '$KEY'"; fi
sum() { "${SSH[@]}" "$SRV" "cksum '$ROOT/citytwin/index.html'"; }
code() { curl -s -o /dev/null -m 20 -w '%{http_code}' "$SITE/citytwin/" || true; }
OLD="$(code)"; BEFORE="$(sum)" || { echo "在 $ROOT/citytwin 没找到原版本, 停止。请确认网站目录后用 ROOT=... 指定"; exit 1; }
if [ "${GO:-0}" != 1 ]; then
  "${SSH[@]}" "$SRV" "ls -ld '$ROOT/$NAME' 2>/dev/null || echo '新目录还不存在, 正式部署时会创建'"
  (cd "$DIST" && find . -type f | sort); echo "以上是要传的文件, 服务器没有改动。确认后加 GO=1 再运行。"; exit 0
fi
"${SSH[@]}" "$SRV" "mkdir -p '$ROOT/$NAME'"
rsync -rtvz --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r -e "$RSH" "$DIST/" "$SRV:$ROOT/$NAME/"
[ "$(sum)" = "$BEFORE" ] && echo "原版本文件没有变化" || { echo "注意: 原版本 index.html 变了, 请检查"; exit 1; }
AFTER="$(code)"; echo "原版本网址: 部署前 $OLD, 部署后 $AFTER"; [ "$AFTER" = "$OLD" ] || { echo "注意: 原版本网址的返回变了, 请检查"; exit 1; }
# 主站对不存在的路径也返回 200 (主页), 所以要看内容, 不能只看状态码
H="$(curl -s -m 20 -D - "$SITE/$NAME/data/meta.json" || true)"
if grep -q '"lon0"' <<<"$H"; then echo "部署完成, 不登录就能打开: $SITE/$NAME/"
elif grep -qi 'auth=required' <<<"$H"; then echo "文件已上传, 网址需要登录。请登录后用浏览器打开确认: $SITE/$NAME/"
else echo "文件已上传, 但网址返回的还不是游戏 (多半是主页)。要在主站 nginx 里加 location, 见 dublin-v261225/DEPLOY.md 第 3 步"; exit 1; fi
