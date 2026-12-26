# 城市猎手 · 都柏林（dublin-v261225）

1:1 尺度的都柏林 3D 城市，和在里面玩的捉迷藏。覆盖东西 12.4 km、南北 18.8 km。北半边是市中心：利菲河两岸、奥康奈尔街、圣殿酒吧区、三一学院、梅里恩广场、码头区、史密斯菲尔德、自由区、波多贝罗、林森德，西到凤凰公园东侧，东到普尔贝格。南半边是 UCD 贝尔菲尔德校区、邓德拉姆，以及都柏林 18 邮区（Sandyford、Stepaside、Leopardstown、Foxrock 一带）到 Three Rock 山。

由 `.claude/skills/city-3d-map` 这个 skill 生成，引擎与伊斯坦布尔版（`v261225/`）同源，两个版本互相独立。

## 运行

```bash
npm ci
npm run dev            # 开发
npm run build          # 生成 dist/（已入库，部署不需要在服务器上构建）
npm test               # 冒烟测试，测 dist/，需要 playwright，约 1 分钟
```

要用 HTTP 服务打开，不能双击 `index.html`。需要支持 WebGL2 的浏览器。

网址参数：`?q=low|mid|high` 指定画质；`?cam=经度,纬度,高,看向经度,看向纬度,高&h=小时` 固定机位。

## 玩法

狩猎、好友热座、自由漫游。步行、单车、开车（靠左行驶）、Luas、利菲河游船、无人机、直升机。时间、下雨、难度、画质可调，中英双语，支持触屏。

### 直升机（自由漫游）

开局就在附近停着一架，地图上标 H；按 `J` 可以再叫一架过来。走到旁边按 `E` 上机，空格（或 `X`）升、`Z` 降，`W A S D` 前后左右，鼠标转向，`Shift` 加速，`V` 切座舱，`L` 探照灯，`E` 降落、落稳后再按 `E` 下机。触屏用摇杆、“升 / 降”和“互动”。

平地、广场、街道和够大的平屋顶能落；水面、树上、斜屋顶、窄巷、轨道不能落，会提示原因和最近的落点。直升机会留在原地，走回去能再上。

## 哪些是真实的，哪些不是

| 内容 | 来源 |
|---|---|
| 建筑轮廓、道路、轨道、绿地、店铺类别 | Overture Maps 2026-12-16.0 |
| 地形 | Copernicus DEM GLO-30（30 m 网格，陡坎会被抹平） |
| 大范围地表颜色 | Sentinel-2，2023-06-04 |
| 地面与墙面材质 | Poly Haven |
| 店名与店铺类别 | Overture Maps places，按类别和店名归到 28 类；已去掉个人姓名、诊所和律所的人名、电话 |
| 橱窗图片 | Wikimedia Commons 与 Poly Haven，逐张署名见 `public/credits.html` |

- 建筑高度有数据时用数据，没有时按层数或周边推算。
- 店面是按真实店名和行当拼出来的：门头、橱窗、雨棚、灯箱、店外货架由程序生成，橱窗图片只表示“这是哪类店”，不是该店实景；配色和字体是推测，没有用品牌标志。店铺贴到最近的临街墙面，门牌位置可能差一两个门面。
- 立面、窗户、彩色大门是程序生成的，不是实景照片。哪栋是红砖、哪栋刷什么颜色多数是推测。
- 利菲河上 17 座桥、尖塔、克罗克公园、英杰华球场、普尔贝格双烟囱、惠灵顿纪念碑，以及海关大楼、四法院、邮政总局、爱尔兰银行的柱廊按真实位置建模，尺寸是近似值，细部有简化。
- 潮汐没有模拟，水面固定在一个高度。
- 行人、车辆、Luas、游船的班次和航线是模拟的。

## 城市专属文件

`city.json`、`tools/style.py`、`src/city/`。其余是通用引擎。

## 数据重建

`tools/fetch_*.py` 抓取原始数据，`tools/bake.py`、`tools/bake_textures.py` 生成 `public/data`、`public/tex`。平时不需要运行。

## 数据授权

- Overture Maps Foundation，overturemaps.org。建筑、道路等含 © OpenStreetMap contributors，按 ODbL 授权。
- Copernicus DEM：© DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved.
- Contains modified Copernicus Sentinel data 2023.
- Poly Haven 材质：CC0。three.js：MIT。
