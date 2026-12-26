# 引擎

three.js 0.188 + vite，纯静态，`base:'./'` 可放任意子路径。

| 文件 | 作用 |
|---|---|
| `data.js` | 载入、解码、`terrainH` `shore` `near` `pondAt` |
| `worker.js` | 瓦片几何：建筑、屋顶、烟囱、`details()` 近景细节、地面分层贴图 |
| `geo.js` | `Geo` 紧凑顶点写入器，建筑/地标/桥共用一个材质，每瓦片一次 draw call |
| `buildings.js` | 墙面着色器：窗、门、店面、砖缝、夜间灯光（全程序生成） |
| `kit.js` | `Kit` 圆润小模型（车、人、街具），实例化 |
| `terrain.js` `water.js` `sky.js` | 地面/驳岸、水、天空与昼夜曝光 |
| `street.js` `traffic.js` `people.js` | 街具与停车、车流/电车/船/海鸥、行人 |
| `bridges.js` + `city/bridges.js` | 自动桥 + 手工桥 |
| `rails.js` + `city/rail.js` | 轨道：平滑、分类（嵌入/道砟/铺面板）、高度、远近两层网格 |
| `city/tram.js` | 本城电车：编组、车身贴图、目的地、车号 |
| `physics.js` | 实体索引与碰撞：人、车、无人机共用；`roofAt` 屋顶站立面 |
| `heli.js` | 直升机：机体模型、飞行、防撞、落点判定、停机点、座舱视角（各城通用，不用改） |
| `game.js` `player.js` `nav.js` | 玩法、移动、寻路 |

## Geo（建筑尺度）

`g.set(K.材质, [r,g,b], 楼层, seed, 边标志, 长度)` 后调用：`wall(ax,az,bx,bz,y0,y1,u0,vbase,y1b)`、`poly(点, 朝向提示)`、`box(cx,cz,半宽,半深,y0,y1,方向,有顶,顶材质)`、`lathe(cx,cz,[[r,y],...],段数,平滑)`、`strip(点,宽,材质,厚)`。`g.or = 128` 夜间泛光。

- 材质 K：WALL0 TILE1 FLAT2 STONE3 LEAD4 PLAIN5 GLASS6 METAL7（seed 200 为镂空栏杆）ASHLAR8 GOLD9 AWNING10 BYZ11 CLOTH12 ROAD13 BRICK14。
- 坐标量化：`new Geo(cap, Q)`，Q=50 最远 655 m；长桥用 Q=20 或分段。几何相对局部原点写，由 `out(g, ox, oz)` 放到世界。
- 多边形从背面看不见就是绕序反了，传朝向提示或 `.reverse()`。

## Kit（人、车、街具）

`k.set(颜色, {rough, glow, tint})`；`box rbox cyl sph lathe pane loft rloft`。lathe 点的 y 要递增；`rloft` 是带圆角的放样，车身、电车、船都用它。

## 地标库 `LM[k](g, x, z, y, o)`

已有可复用的：`portico` 古典柱廊、`monument` `parnell` `redsticks`、`spire` 尖塔、`stack` 烟囱、`chimney`、`windmill`、`wellington` 方尖碑、`gravity` 圆筒观景厅、`aviva` `croke`（参数化球场 `stadium`）、`cranes` `containers`。清真寺生成器在 `mosque.js`，由数据自动触发。新地标加在同一文件，先用 node 跑一遍确认没有 NaN。

## 桥 `LIST`

`arch` 石拱或铸铁拱、`flat`、`penny` 铸铁人行桥、`truss`、`joyce` 双弧、`casey` 双桅斜拉、`harp` 竖琴斜拉。A/B 为两岸中线，会自动往外延到岸上；`covered()` 防止自动桥重复生成。整条高架铁路填 `ELEVATED.names`。

## 直升机 `heli.js`

自由漫游一开始就在出发点附近停一架，按 `J` 也能叫来；捉迷藏模式没有。新城市不用写任何东西，数据齐了就能飞。

- **防撞和落点用画面几何算**：后台线程的 `{t:'air'}` 任务把一块瓦片画出来的三角形（楼、烟囱、女儿墙、机房、地标）压成 1 m 高度图，主线程 `airTop(x,z)` 查。所以地标改了外形不用另写碰撞。
- 桥按三角形单独算（`bridges.js` 的 `airGeo`），桥下净空够就能飞过去；树查 `trees.grid`；灯杆、街具、车查 `physics.depth`。
- `site(x,z,y)` 判断能不能落，`why` 为 `water tree roof tight steep rail block edge wait`，对应文案 `hw_*`。`fit()` 再找一个尾梁不碰、旁边能下人的机头方向，落下去之前自动转过去。
- 能站人的平屋顶靠 `data.js` 的 `par`（女儿墙高）和 `worker.js` 的 `onRoof()`（屋顶设备盒）。换了屋顶生成规则，这两处要一起改，否则人会陷进机房或悬空。
- 清真寺、`FIX` 地标的轮廓标 `inf: 1`，人不能站上去；直升机仍按画面几何判断。

## 改城市专属时最容易漏

- 删掉一种街具（如 `cesme`）后，**搜全部引用**：`player.js` 碰撞表、`people.js` 停留点、`street.js`。漏一处就是每帧抛错，画面却看着正常。
- worker 与着色器里同一件东西的条件要一致（门的间隔 `per`、店铺比例），否则石阶对着墙。
- 靠左行驶：`nav.js` 车道偏移、`street.js` 停车朝向都读 `meta.drive`。
- `localStorage` 键要带城市前缀，多个城市同域名会互相覆盖。
