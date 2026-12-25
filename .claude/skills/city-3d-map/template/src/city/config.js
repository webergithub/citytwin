/* 本城专属配置: 换城市时改这一个目录 (config / landmarks / bridges / props)。写满的例子见 skill 的 examples/dublin/city */
export const CITY = { id: '__ID__', name: ['__ZH__', '__EN__'], store: '__ID___' };
/* 由手工模型替代的数据建筑 [x, z, 半径]; 数据里缺失的大型公共建筑 */
export const SKIP = [];
export const FIX = [];
/* 地标 -> worker 里的 LM[k](g, x, z, y, o); 坐标为世界米 (x 东, z 南) */
export const LANDMARKS = [];
export const FLAGS = [];                                             // 旗杆 [x, z]
export const FLAG_RE = /Government|City Hall|Embassy|Police|Civic|Department|Barracks/i;
export const LABELS = [['市中心', 'City centre', __LON__, __LAT__]];        // 地图标注: 中文, 英文, 经度, 纬度
/* 街区: 名称, 出生经纬度, 朝向目标, 说明。至少 1 个, 建议 6-9 个 */
export const DIST = [
  { id: 'centre', n: ['市中心', 'City centre'], p: [__LON__, __LAT__], to: [__LON__, __LAT2__], d: ['从市中心出发', 'Start in the centre'] },
];
export const NAMES = [['小安', 'Ann'], ['小本', 'Ben'], ['小凯', 'Cai'], ['小迪', 'Dee'], ['小伊', 'Eve'], ['小飞', 'Finn']];
/* 文案覆盖 (键与 i18n.js 相同) */
export const TEXT = { sub: ['__ZH__ · 真实尺度的捉迷藏', '__EN__ · hide and seek at true scale'], loot_c: (n) => [`捡到幸运三叶草，+${n}`, `Found a lucky shamrock, +${n}`] };
export const HINTS = {};                                             // 地点类别 -> 感官线索, 覆盖 game.js 的 PH
export const CHURCH = [[2, '教堂就在几步外', 'A church is only steps away'], [1.1, '走两三分钟就有一座教堂', 'A church is two or three minutes on foot'], [1.2, '要走好一阵才有教堂', 'The nearest church is quite a walk']];
/* 车流: 巴士涂装 (线性 RGB)、出租车与电车颜色、戴头巾行人比例 */
export const FLEET = { busCol: [[.65, .06, .05], [.05, .2, .4]], taxi: [.045, .047, .05], taxiShare: .16, tram: 0xb9bcc4, tramBand: 0x2a5a86, scarf: .04 };
export const BOATS = [];                                             // { n: 航线名, p: [[x, z], ...] } 会自动吸到水道最深处
export const QUAY_WALL = (x, z) => false;                            // 河岸有石护墙的范围
export const WATER = { shallow: [.034, .040, .026], deep: [.016, .030, .032], river: .22 };   // 线性 RGB; river 为河道波浪强度
