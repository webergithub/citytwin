/* 本城轨道参数. T1/T4/T5 与铁路 1435 mm; 塔克西姆与卡德柯伊怀旧电车 1000 mm; T5 用阿尔斯通 APS 地面供电 (轨道中间一条供电轨, 没有接触网) */
const NOS = (n, x, z) => x > 2000 || Math.hypot(x + 36, z + 2356) < 1500 && !/^T[145]/.test(n);
export const RAIL = {
  gauge: (c, n, x, z) => c === 0 && NOS(n, x, z) ? 1.0 : 1.435,
  paved: (n) => !/^T4/.test(n),
  slab: (n) => /^T5/.test(n),
  deck: 0, // 公路桥面的路面条比桥面高出多少
  aps: (n) => /^T5/.test(n),
};
