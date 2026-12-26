/* 都柏林专属配置: 换城市时改这一个目录 (config / landmarks / bridges / props) */
export const CITY = { id: 'dublin', name: ['都柏林', 'Dublin'], store: 'ctd_' };
/* 由手工模型替代的数据建筑 [x, z, 半径]; 数据里缺失的大型公共建筑 */
export const SKIP = [[1804, 4335, 8]];   // UCD 水塔 (数据里只有 11 m 高的方块)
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
  { k: 'monument', x: -8.7, z: -53, o: { ped: 3.4, h: 6.5, fig: 3.8, r: 2.2, ring: 5.2, wings: true } },
  { k: 'monument', x: -62, z: -224, o: { ped: 2.2, h: 1.6, fig: 2.6, r: .8, arms: true } },
  { k: 'parnell', x: -128, z: -590 },
  { k: 'redsticks', x: 1330, z: 372 },
  { k: 'cranes', x: 3300, z: -150, o: { y: 2.8 } }, { k: 'cranes', x: 3020, z: 190, o: { y: 2.8, n: 1 } },
  { k: 'containers', x: 3180, z: -330, o: { y: 2.8, nx: 9, nz: 5 } }, { k: 'containers', x: 3560, z: -330, o: { y: 2.8, nx: 9, nz: 5 } },
  // UCD Belfield 与 RTÉ
  { k: 'watertower', x: 1804.5, z: 4333.5, o: { h: 60 } }, { k: 'mast', x: 2369, z: 3615, o: { h: 109.7, r: 5.2, r1: .8, pw: 1.7, dish: 9, top: 5 } },
  // Three Rock 山顶发射站: 主塔 140 m 拉线塔 (公开资料), 其余高度为近似
  { k: 'mast', x: 1401, z: 11427, o: { h: 140, r: 1.1, r1: 1.1, legs: 3, step: 3, guy: true, band: true, top: 6, dish: 4 } }, { k: 'mast', x: 1425, z: 11377, o: { h: 62, r: 3.6, dish: 14 } }, { k: 'mast', x: 1455, z: 11305, o: { h: 40, r: 2.6, dish: 8 } }, { k: 'mast', x: 1393, z: 11159, o: { h: 36, r: 2.4, dish: 6 } }, { k: 'mast', x: 1457, z: 11053, o: { h: 45, r: 2.8, dish: 10 } }, { k: 'mast', x: 1484, z: 10950, o: { h: 32, r: 2.2, dish: 6 } }, { k: 'mast', x: 1691, z: 10617, o: { h: 38, r: 2.5, dish: 8 } }, { k: 'mast', x: 1665, z: 10573, o: { h: 48, r: 3, dish: 12 } }, { k: 'mast', x: 1266, z: 9979, o: { h: 34, r: 2.2, dish: 5 } },
  // 其余通信塔: 位置来自数据, 高度按常见的 24 m 单管塔
  ...[[606, 8759], [1952, 8781], [2557, 7479], [2217, 11100], [2961, 10436], [3462, 12166], [3543, 7713], [4275, 10043], [4157, 10057], [4905, 11945], [7124, 11890], [5727, 10964], [7692, 10262], [6642, 8993], [5903, 8311], [5643, 6153], [5431, 5269]].map(([x, z]) => ({ k: 'pole', x, z })),
  // M50 龙门牌 (位置与内容为示意)
  ...[[1500, 8388, .015, ['Áth an Ghainimh', 'Sandyford', 'Dundrum  13'], ['Bré', 'Bray', 'M50 South']], [3646, 8826.5, .575, ['Carraig Mhaighin', 'Carrickmines  15'], ['Bré', 'Bray', 'M50 South']], [5609.8, 10499.5, .444, ['Coill na Silíní', 'Cherrywood  16'], ['Bré', 'Bray', 'M50 South']], [4715, 9785.4, -2.332, ['Áth an Ghainimh', 'Sandyford  14'], ['An tAerfort', 'Airport', 'M50 North']], [1600, 8411, -3.124, ['Tamhlacht', 'Tallaght  11'], ['An tAerfort', 'Airport', 'M50 North']]].map(([x, z, a, ...t]) => ({ k: 'gantry', x, z, o: { a, w: 18, t } })),
];
/* 旗杆 (政府/公共建筑前) */
export const FLAGS = [[-118, -196], [430, -110], [300, 760], [-520, 440], [-940, 170], [-60, 292], [-2300, 40], [-2880, -230], [345, 800]];
export const FLAG_RE = /Government|Leinster House|City Hall|Embassy|Garda|Civic|Department|Library|Barracks/i;
/* 地图标注 */
export const LABELS = [['尖塔', 'The Spire', -6.26029, 53.34979], ['奥康奈尔桥', 'O’Connell Bridge', -6.2592, 53.3472], ['半便士桥', 'Ha’penny Bridge', -6.26305, 53.34632], ['圣三一学院', 'Trinity College', -6.2573, 53.3444], ['圣殿酒吧区', 'Temple Bar', -6.2640, 53.3455], ['都柏林城堡', 'Dublin Castle', -6.2675, 53.3430], ['基督教堂', 'Christ Church', -6.2712, 53.3435], ['圣帕特里克大教堂', 'St Patrick’s', -6.2715, 53.3395], ['圣斯蒂芬绿地', 'St Stephen’s Green', -6.2591, 53.3382], ['梅里恩广场', 'Merrion Square', -6.2493, 53.3398], ['四法院', 'Four Courts', -6.2735, 53.3459], ['海关大楼', 'Custom House', -6.2532, 53.3487], ['健力士展馆', 'Guinness Storehouse', -6.2867, 53.3419], ['史密斯菲尔德', 'Smithfield', -6.2783, 53.3485], ['休斯顿车站', 'Heuston', -6.2940, 53.3464], ['凤凰公园', 'Phoenix Park', -6.3180, 53.3530], ['克罗克公园', 'Croke Park', -6.25145, 53.36085], ['英杰华球场', 'Aviva Stadium', -6.22847, 53.33521], ['大运河码头', 'Grand Canal Dock', -6.2385, 53.3425], ['塞缪尔·贝克特桥', 'Samuel Beckett Bridge', -6.2413, 53.3469], ['都柏林港', 'Dublin Port', -6.2110, 53.3500], ['普尔贝格烟囱', 'Poolbeg Chimneys', -6.1890, 53.3403], ['植物园', 'Botanic Gardens', -6.2710, 53.3725], ['基尔梅纳姆监狱', 'Kilmainham Gaol', -6.3094, 53.3418], ['波托贝罗', 'Portobello', -6.2650, 53.3315],
  ['都柏林大学 UCD', 'UCD Belfield', -6.2229, 53.3075], ['UCD 水塔', 'UCD Water Tower', -6.2320, 53.3083], ['UCD 湖', 'UCD Lake', -6.2222, 53.3077], ['爱尔兰广播电视台', 'RTÉ', -6.2236, 53.3148], ['邓德拉姆', 'Dundrum', -6.2435, 53.2900], ['达根斜拉桥', 'William Dargan Bridge', -6.2461, 53.2933], ['马莱公园', 'Marlay Park', -6.2701, 53.2730], ['桑迪福德', 'Sandyford', -6.2170, 53.2775], ['中央公园', 'Central Park', -6.2041, 53.2711], ['利奥波德斯敦赛马场', 'Leopardstown Racecourse', -6.1950, 53.2660], ['福克斯罗克', 'Foxrock', -6.1744, 53.2667], ['斯特帕赛德', 'Stepaside', -6.2135, 53.2530], ['卡里克曼斯', 'Carrickmines', -6.1845, 53.2512], ['切里伍德', 'Cherrywood', -6.1450, 53.2440], ['三岩山', 'Three Rock', -6.2386, 53.2447]];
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
  { id: 'ucd', n: ['都柏林大学 UCD', 'UCD Belfield'], p: [-6.22155, 53.30700], to: [-6.2229, 53.3077], d: ['湖边的图书馆和混凝土教学楼，西边立着 60 米高的十二面体水塔', 'Concrete halls and the library by the lake, with the 60 m water tower to the west'] },
  { id: 'dundrum', n: ['邓德拉姆', 'Dundrum'], p: [-6.24480, 53.29190], to: [-6.2463, 53.2938], d: ['Luas 斜拉桥下的老村主街与购物中心', 'The old village street and shopping centre below the cable-stayed Luas bridge'] },
  { id: 'sandyford', n: ['桑迪福德（18 区）', 'Sandyford, Dublin 18'], p: [-6.21650, 53.27730], to: [-6.2140, 53.2778], d: ['玻璃办公楼、公寓塔楼与 Luas，往南就是 M50', 'Glass offices, apartment towers and the Luas, with the M50 to the south'] },
  { id: 'foxrock', n: ['福克斯罗克（18 区）', 'Foxrock, Dublin 18'], p: [-6.17445, 53.26690], to: [-6.1744, 53.2662], d: ['绿树成荫的老村，旁边是利奥波德斯敦赛马场', 'A leafy old village beside Leopardstown racecourse'] },
  { id: 'stepaside', n: ['斯特帕赛德（18 区）', 'Stepaside, Dublin 18'], p: [-6.21400, 53.25330], to: [-6.2386, 53.2447], d: ['山脚下的小村，抬头是三岩山的发射塔', 'A village at the foot of the hills, under the Three Rock masts'] },
];
export const NAMES = [['肖恩', 'Seán'], ['艾芙', 'Aoife'], ['康纳', 'Conor'], ['尼芙', 'Niamh'], ['奥伊辛', 'Oisín'], ['西尔莎', 'Saoirse'], ['帕德里格', 'Pádraig'], ['茜妮德', 'Sinéad'], ['罗南', 'Ronan'], ['克洛达', 'Clodagh']];
/* 文案覆盖 (键与 i18n.js 相同) */
export const TEXT = {
  sub: ['都柏林 · 真实尺度的捉迷藏', 'Dublin · hide and seek at true scale'], free_p: ['没有时限。走路、骑车、开车、坐 Luas 和利菲河游船，放飞无人机，或开直升机随处降落。', 'No timer. Walk, cycle, drive, ride the Luas and Liffey boats, launch the drone, or fly the helicopter and land anywhere open.'],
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
