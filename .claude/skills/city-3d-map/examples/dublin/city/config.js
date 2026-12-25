/* 都柏林专属配置: 换城市时改这一个目录 (config / landmarks / bridges / props) */
export const CITY = { id: 'dublin', name: ['都柏林', 'Dublin'], store: 'ctd_' };
/* 由手工模型替代的数据建筑 [x, z, 半径]; 数据里缺失的大型公共建筑 */
export const SKIP = [];
export const FIX = [];
/* 地标 -> worker 里的 LM[k](g, x, z, y, o); 坐标为世界米 (x 东, z 南) */
export const LANDMARKS = [
  { k: 'spire', x: -72, z: -277 },
  { k: 'stack', x: 4683, z: 785, o: { h: 207.8 } }, { k: 'stack', x: 4602, z: 785, o: { h: 207.8 } },
  { k: 'wellington', x: -2914, z: -148 },
  { k: 'aviva', x: 2056, z: 1346, o: { a: 1.30 } }, { k: 'croke', x: 536, z: -1490, o: { a: -1.235 } },
  { k: 'gravity', x: -1830, z: 606, o: { h: 42.5 } }, { k: 'windmill', x: -1653, z: 361 },
  { k: 'chimney', x: -1238, z: -132, o: { h: 56, r: 2.6, col: [158, 92, 70], glass: true } },
  { k: 'portico', x: 400.4, z: -122.1, o: { a: 1.571, w: 13.5, d: 3.2, h: 12.5, n: 4, base: 1.2, fig: true } },
  { k: 'portico', x: -952.4, z: 179.2, o: { a: 1.684, w: 19.6, d: 4.2, h: 13, n: 6, base: 1.2, fig: true } },
  { k: 'portico', x: -76.4, z: -234.6, o: { a: -.244, w: 22.4, d: 4, h: 10.2, n: 6, base: .5, fig: true, deep: true } },
  { k: 'portico', x: -58.3, z: 290, o: { a: 1.342, w: 12.4, d: 5, h: 8.6, n: 4, base: .8, fig: true } },
  { k: 'monument', x: -15, z: -44, o: { ped: 3.4, h: 6.5, fig: 3.8, r: 2.2, ring: 5.2, wings: true } },
  { k: 'monument', x: -62, z: -224, o: { ped: 2.2, h: 1.6, fig: 2.6, r: .8, arms: true } },
  { k: 'parnell', x: -128, z: -590 },
  { k: 'redsticks', x: 1330, z: 372 },
  { k: 'cranes', x: 3300, z: -150, o: { y: 2.8 } }, { k: 'cranes', x: 3020, z: 190, o: { y: 2.8, n: 1 } },
  { k: 'containers', x: 3180, z: -330, o: { y: 2.8, nx: 9, nz: 5 } }, { k: 'containers', x: 3560, z: -330, o: { y: 2.8, nx: 9, nz: 5 } },
];
/* 旗杆 (政府/公共建筑前) */
export const FLAGS = [[-118, -196], [430, -110], [300, 760], [-520, 440], [-940, 170], [-60, 292], [-2300, 40], [-2880, -230], [345, 800]];
export const FLAG_RE = /Government|Leinster House|City Hall|Embassy|Garda|Civic|Department|Library|Barracks/i;
/* 地图标注 */
export const LABELS = [['尖塔', 'The Spire', -6.26029, 53.34979], ['奥康奈尔桥', 'O’Connell Bridge', -6.2592, 53.3472], ['半便士桥', 'Ha’penny Bridge', -6.26305, 53.34632], ['圣三一学院', 'Trinity College', -6.2573, 53.3444], ['圣殿酒吧区', 'Temple Bar', -6.2640, 53.3455], ['都柏林城堡', 'Dublin Castle', -6.2675, 53.3430], ['基督教堂', 'Christ Church', -6.2712, 53.3435], ['圣帕特里克大教堂', 'St Patrick’s', -6.2715, 53.3395], ['圣斯蒂芬绿地', 'St Stephen’s Green', -6.2591, 53.3382], ['梅里恩广场', 'Merrion Square', -6.2493, 53.3398], ['四法院', 'Four Courts', -6.2735, 53.3459], ['海关大楼', 'Custom House', -6.2532, 53.3487], ['健力士展馆', 'Guinness Storehouse', -6.2867, 53.3419], ['史密斯菲尔德', 'Smithfield', -6.2783, 53.3485], ['休斯顿车站', 'Heuston', -6.2940, 53.3464], ['凤凰公园', 'Phoenix Park', -6.3180, 53.3530], ['克罗克公园', 'Croke Park', -6.25145, 53.36085], ['英杰华球场', 'Aviva Stadium', -6.22847, 53.33521], ['大运河码头', 'Grand Canal Dock', -6.2385, 53.3425], ['塞缪尔·贝克特桥', 'Samuel Beckett Bridge', -6.2413, 53.3469], ['都柏林港', 'Dublin Port', -6.2110, 53.3500], ['普尔贝格烟囱', 'Poolbeg Chimneys', -6.1890, 53.3403], ['植物园', 'Botanic Gardens', -6.2710, 53.3725], ['基尔梅纳姆监狱', 'Kilmainham Gaol', -6.3094, 53.3418], ['波托贝罗', 'Portobello', -6.2650, 53.3315]];
/* 街区: 名称, 出生经纬度, 朝向目标, 说明 */
export const DIST = [
  { id: 'templebar', n: ['圣殿酒吧区', 'Temple Bar'], p: [-6.26290, 53.34600], to: [-6.26305, 53.34660], d: ['石块路、彩色酒馆，北口就是半便士桥', 'Cobbles and painted pubs, with the Ha’penny Bridge to the north'] },
  { id: 'oconnell', n: ['奥康奈尔街', 'O’Connell Street'], p: [-6.26000, 53.34870], to: [-6.26029, 53.34979], d: ['邮政总局门前的大道与 121 米的尖塔', 'The wide street of the GPO and the 121 m Spire'] },
  { id: 'trinity', n: ['圣三一学院', 'Trinity & Grafton'], p: [-6.25905, 53.34440], to: [-6.25730, 53.34440], d: ['学院草地广场与旁边的格拉夫顿购物街', 'College Green, with Grafton Street round the corner'] },
  { id: 'merrion', n: ['梅里恩广场', 'Merrion Square'], p: [-6.25010, 53.34085], to: [-6.24800, 53.33910], d: ['乔治亚排屋、彩色大门与铁栏', 'Georgian terraces, coloured doors and iron railings'] },
  { id: 'docklands', n: ['码头区', 'Docklands'], p: [-6.24210, 53.34600], to: [-6.24130, 53.34690], d: ['玻璃办公楼、竖琴桥与大运河码头', 'Glass offices, the harp bridge and Grand Canal Dock'] },
  { id: 'smithfield', n: ['史密斯菲尔德', 'Smithfield'], p: [-6.27830, 53.34830], to: [-6.27780, 53.34910], d: ['老马市广场、酒厂烟囱与四法院', 'The old horse market, the distillery chimney and the Four Courts'] },
  { id: 'liberties', n: ['自由区', 'The Liberties'], p: [-6.28420, 53.34290], to: [-6.28670, 53.34190], d: ['健力士酒厂与红砖工人住宅', 'Guinness brewery and red-brick workers’ houses'] },
  { id: 'portobello', n: ['波托贝罗', 'Portobello'], p: [-6.26480, 53.33120], to: [-6.26200, 53.33070], d: ['大运河边的矮排屋与咖啡馆', 'Low terraces and cafés along the Grand Canal'] },
  { id: 'ringsend', n: ['林森德', 'Ringsend'], p: [-6.22660, 53.34180], to: [-6.18900, 53.34030], d: ['多德河口的老渔村，远处是普尔贝格双烟囱', 'An old fishing village by the Dodder, facing the Poolbeg chimneys'] },
];
export const NAMES = [['肖恩', 'Seán'], ['艾芙', 'Aoife'], ['康纳', 'Conor'], ['尼芙', 'Niamh'], ['奥伊辛', 'Oisín'], ['西尔莎', 'Saoirse'], ['帕德里格', 'Pádraig'], ['茜妮德', 'Sinéad'], ['罗南', 'Ronan'], ['克洛达', 'Clodagh']];
/* 文案覆盖 (键与 i18n.js 相同) */
export const TEXT = {
  sub: ['都柏林 · 真实尺度的捉迷藏', 'Dublin · hide and seek at true scale'], free_p: ['没有时限。走路、骑车、开车、坐 Luas 和利菲河游船，或放飞无人机。', 'No timer. Walk, cycle, drive, ride the Luas and Liffey boats, or launch the drone.'],
  credits: ['欧元', 'euro'], poor: (n) => [`钱不够，需要 €${n}`, `Not enough money, you need €${n}`], ride_t: ['上 Luas 了，E 下车', 'On the Luas. E to get off'], p_tram: ['<kbd>E</kbd> 上 Luas', '<kbd>E</kbd> Board Luas'], p_ferry: ['<kbd>E</kbd> 登上游船', '<kbd>E</kbd> Board boat'],
  ask_n: [['“没注意，进去喝一杯再找吧。”', '“没看见，往人少的地方找找？”', '“这天气，躲屋檐下的人可多了。”'], ['“Didn’t see a soul. Have a pint first.”', '“No. Try somewhere quieter?”', '“In this weather? Try the doorways.”']],
  loot_c: (n) => [`捡到幸运三叶草，+${n}`, `Found a lucky shamrock, +${n}`], loot_e: ['一杯热茶，跑得更快了', 'A cup of tea. You run faster'],
};
/* 线索覆盖: 地点类别 -> 感官线索 */
export const HINTS = { 1: ['炸鱼薯条的香味飘过来', 'I can smell fish and chips'], 2: ['有人在拉小提琴，杯子碰得叮当响', 'A fiddle is playing and glasses clink'], 3: ['刚出炉的苏打面包和黄油味', 'Fresh soda bread and butter'], 6: ['附近有一座清真寺', 'There is a mosque nearby'], 7: ['附近有尖尖的石头教堂', 'A stone church with a spire is close'], 9: ['橱窗里摆满了戒指', 'A window full of rings'] };
export const CHURCH = [[2, '教堂就在几步外', 'A church is only steps away'], [1.1, '走两三分钟就有一座教堂', 'A church is two or three minutes on foot'], [1.2, '要走好一阵才有教堂', 'The nearest church is quite a walk']];
/* 车流: 双层巴士涂装、出租车与电车颜色、街上行人 */
export const FLEET = { busCol: [[.72, .56, .02], [.72, .56, .02], [.03, .16, .34], [.05, .33, .14]], taxi: [.045, .047, .05], taxiShare: .16, tram: 0xb9bcc4, tramBand: 0x5a2a86, scarf: .04 };
/* 船: 利菲河观光船航线 (世界米) 与港内停靠的大船 */
export const BOATS = [{ n: 'Liffey Cruise', p: [[330, -60], [500, -56], [690, -26], [900, 2], [1120, 32], [1400, 70], [1700, 112], [2060, 158], [2420, 205], [2900, 262]] }, { n: 'Dublin Bay Cruise', p: [[2300, 190], [2700, 236], [3200, 300], [3800, 372], [4400, 440], [4900, 500]] }];
/* 河岸有石护墙的范围 */
export const QUAY_WALL = (x, z) => x > -2500 && x < 1050 && z > -300 && z < 330;
/* 水色: 近岸 / 深水 (线性 RGB) 与河道波浪强度 */
export const WATER = { shallow: [.034, .040, .026], deep: [.016, .030, .032], river: .22 };
