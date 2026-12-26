/* 本城轨道参数 (rails.js 读)。先查清轨距和轨道形式再填
 * paved: 电车轨在此范围内一律按路面嵌入式; 其余路段按离道路远近自动判断, 离路远的走道砟 */
export const RAIL = {
  gauge: (c, name, x, z) => 1.435,                          // 轨距 (m); 米轨 1.0, 爱尔兰宽轨 1.6; c: 0 电车 2 铁路
  paved: (name, x, z) => Math.hypot(x, z) < 1500,           // 市中心范围
  slab: (name) => false,                                    // 路面段用混凝土板 (否则石块)
  deck: .075,                                               // 公路桥面的路面条比桥面高出多少 (手工桥没有抬高就填 0)
  aps: (name) => false,                                     // 地面供电轨
};
