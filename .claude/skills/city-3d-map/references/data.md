# 数据与烘焙

## 来源

| 内容 | 来源 | 授权（必须写进 README 和游戏内说明） |
|---|---|---|
| 建筑、部件、道路、轨道、水体、用地、设施、店铺 | Overture Maps，S3 parquet，DuckDB 按 bbox 直接查 | 含 © OpenStreetMap contributors，ODbL |
| 地形 | Copernicus DEM GLO-30 | © DLR e.V. / Airbus，COPERNICUS |
| 地表颜色、NDVI（种树、分裸土） | Sentinel-2 L2A，选夏季少云 | Contains modified Copernicus Sentinel data 年份 |
| 材质 | Poly Haven | CC0 |

## 抓取的坑

- **环境里有 AWS 变量会让匿名读公开桶失败**：fetch.py 已清掉；自己写脚本也要清。
- Sentinel 场景要检查**整个覆盖本城**，相邻 UTM 带的瓦片也会被搜到。
- places 的分类列是 `taxonomy.primary`。
- parquet 几何列存成 WKB（`ST_AsWKB`），读出来是 bytearray，要 `wkb.loads(bytes(w))`。

## city.json

`bounds` 世界米，400 的整数倍；`quay` 岸顶高；`tidalMax` 低于此高程的水域算潮汐水面；`solarNoon` 当地正午（建城脚本会算，天光按夏至）；`drive` left/right；`cloud` 平均云量。

## 烘焙顺序和要点

1. **海陆**：`sdf` 4 m 距离场，岸线用等值线提取，渲染、碰撞、水面共用。
2. **水分两种**。潮汐水域（港、河口）压到 y=0；高处的运河、溪流、池塘是**贴地水面 `ponds`**。全压到海平面，运河会变成十几米的深坑。
3. **地形**：DEM 含建筑和树，要先去高频再平滑；大型建筑脚下找平；岸边抬到 `quay`；30 m 网格表现不了陡坎。
4. **建筑高度**：有数据用数据 → 有层数乘层高 → KNN 按周边推算并按类别封顶。直接用默认值会出现一片等高的房子。
5. **has_parts 建筑**：部件只覆盖塔楼或穹顶时，主体要按整体轮廓拉起，不然主体消失（按底座覆盖率 .55 判定）。
6. **悬空部件**：min_height 比下方支撑高时补上空隙；坡屋顶部件的屋檐在 `h - rh`，不是 `h`。
7. **颜色**：OSM 的颜色常是纯色（red、yellow、slategray）。`mute()` 压饱和度；石墙偏蓝的颜色不可信，改用石材色板。
8. **边标志**：1 共墙、2 临街、4 主街、16 老城排屋、32 女儿墙、64 凸窗。门、店面、石阶全靠“临街”。人行道宽或有前院时 4 m 内碰不到路，要再往外看 12 m 且中间没有别的房子；不做这一步，最有代表性的广场排屋会一扇门都没有。
9. **凹形大轮廓**拆成主体 + 附屋（`carve`），坡屋顶才合理。
10. **树**：按 NDVI × 地类概率种，避开路、建筑、水。湿润地区草地 NDVI 也很高，只看 NDVI 会种出几十万棵。

世界可以是长方形，也可以很大：都柏林扩到 12.4×18.8 km。建筑按 `sector`（默认 8×8 瓦片）分文件，靠近才下载，首屏不会变慢。

## 文件

`buildings.bin.gz`（每瓦片一段，21 字节头 + 环 + 边标志，末字节是墙材质 0 抹灰 1 砖 2 石 3 玻璃）、`ground.json.gz`（路、轨、岸线、绿地、ponds、名称）、`terrain.bin.gz`、`sdf.bin.gz`、`trees.bin.gz`、`places.bin.gz`、`props.json.gz`、`outer.*`（世界外 18 km 的低模与卫星图）、`sat.webp`、`meta.json`。

都柏林 9.6×8.4 km：14.2 万栋输入，约 8 MB。注意 `rails[].n` 是名称字符串，`roads[].n` 是 names 的索引。
