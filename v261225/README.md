# 城市猎手 · 伊斯坦布尔（v261225）

1:1 尺度的伊斯坦布尔 3D 城市，和在里面玩的捉迷藏。覆盖 9.6 × 8.4 km：历史半岛、金角湾、加拉塔 / 贝伊奥卢、博斯普鲁斯两岸、于斯屈达尔、卡德柯伊。

这是 CityTwin 的重构版本，独立放在 `v261225/`。原版本（仓库根目录，提交 `4423ccf`）没有改动。

## 运行

```bash
npm ci
npm run dev            # 开发
npm run build          # 生成 dist/（已入库，部署不需要在服务器上构建）
npm test               # 冒烟测试，测 dist/，需要 playwright，约 30 秒
```

要用 HTTP 服务打开；和原版本不同，不能双击 `index.html` 运行。需要支持 WebGL2 的浏览器（近两年的 Chrome、Edge、Safari、Firefox）。

## 玩法

- **狩猎**：电脑玩家藏在真实街区里，按线索、偷笑声和雷达找人。
- **好友热座**：轮流飞去选藏身处、写线索，再交给找的人。
- **自由漫游**：步行、单车、开车、电车、渡轮、无人机、直升机。

直升机：开局就在附近停着一架，地图上标 H；按 `J` 可以再叫一架过来。走到旁边按 `E` 上机，空格（或 `X`）升、`Z` 降，`W A S D` 前后左右，鼠标转向，`Shift` 加速，`V` 切座舱，`L` 探照灯，`E` 降落、落稳后再按 `E` 下机。触屏用摇杆、“升 / 降”和“互动”。平地、广场、街道和够大的平屋顶能落；水面、树上、斜屋顶、窄巷、轨道不能落，会提示原因和最近的落点。

九个起点：苏丹艾哈迈德、加拉塔、独立大街、艾米诺努、苏莱曼尼耶、巴拉特、奥塔科伊、于斯屈达尔、卡德柯伊。时间、下雨、难度、画质可调，中英双语，支持触屏。线索由藏身处周围的真实数据生成。按键见游戏内“操作”。

网址参数：`?q=low|mid|high` 指定画质；`?cam=经度,纬度,高,看向经度,看向纬度,高&h=小时` 固定机位。

## 哪些是真实的，哪些不是

| 内容 | 来源 |
|---|---|
| 建筑轮廓、道路、轨道、渡轮航线、绿地、城墙、店铺类别 | Overture Maps 2026-12-16.0 |
| 地形 | Copernicus DEM GLO-30（30 m 网格，陡坎会被抹平） |
| 大范围地表颜色 | Sentinel-2，2025-07-22 |
| 地面与墙面材质 | Poly Haven |
| 店名与店铺类别 | Overture Maps places，按类别和店名归到 28 类；已去掉个人姓名、诊所和律所的人名、电话 |
| 橱窗图片 | Wikimedia Commons 与 Poly Haven，逐张署名见 `public/credits.html` |

- 建筑高度有数据时用数据，没有时按层数或周边推算。
- 店面是按真实店名和行当拼出来的：门头、橱窗、雨棚、灯箱、店外货架由程序生成，橱窗图片只表示“这是哪类店”，不是该店实景；配色和字体是推测，没有用品牌标志。店铺贴到最近的临街墙面，门牌位置可能差一两个门面。
- 立面、窗户、阳台是程序生成的，不是实景照片。
- 圣索菲亚、蓝色清真寺、苏莱曼尼耶、加拉塔塔、少女塔、各座大桥按真实位置和主要尺寸建模，细部有简化。
- 行人、车辆、电车和渡轮的班次是模拟的。

## 没有从原版本移过来的

伦敦、上海、纽约、迪拜、随机小镇；联网对战、排行榜；Google 实景瓦片。这些仍在原版本里。

## 数据重建

`tools/fetch_*.py` 抓取原始数据，`tools/bake.py`、`tools/bake_textures.py` 生成 `public/data`、`public/tex`。平时不需要运行。

## 数据授权

- Overture Maps Foundation，overturemaps.org。建筑、道路等含 © OpenStreetMap contributors，按 ODbL 授权。
- Copernicus DEM：© DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved.
- Contains modified Copernicus Sentinel data 2025.
- Poly Haven 材质：CC0。
- three.js：MIT。
