/* 本城轨道参数. 轨距: Luas 1435 mm (TII), 爱尔兰国铁 1600 mm
 * paved: 电车轨在此范围内一律按路面嵌入式 (其余路段按离道路远近自动判断, 离路远的走道砟) */
export const RAIL = {
  gauge: (c) => c === 2 ? 1.6 : 1.435,
  paved: (n, x, z) => { const d = Math.hypot(x, z); return d < 1120 || z > 0 && d < 1650 || x > 0 && x < 2150 && z > -420 && z < 50; },
  slab: () => false,   // 路面段用混凝土板 (否则用石块)
  deck: .075, // 公路桥面的路面条比桥面高出多少
  aps: () => false,    // 地面第三轨供电
};
