// 以賽亞書第八章：一個大牌；大河沖來；絆腳的石頭；捲起律法書；不得見晨光
import { Actor, bg, glint, later, lerp, play, splash, tween, wind } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { passingShadow } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { heightOf, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { home, village } from './town.js';
import { riverside } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function writeOnAGreatTablet() {
  // 先知在大街上立了一塊大牌，寫上四個很長的字，每一個路過的人都看得見。後來家裡多了一個孩子，名字就是牌上的那幾個字
  village({ ...SKY.morning, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'city', spacing: 5.6 }); const board = thing('greatboard:0', [1.4, 1.8], -1.6, { scale: fit(0.62, 0.72) }), prophet = role('以賽亞', [0.2, 0], { pose: 'side', z: -0.7 }), priest = role('烏利亞', [3, 4.6], { pose: 'side', left: true, z: -0.8 }), other = role('長老', [3.9, 6], { pose: 'side', left: true, z: -1, label: '撒迦利亞' }); await arrive(CENTRE, '走到大街上');
  await tell(1, 2, { '一個大牌': () => { prophet.named(2.4); prophet.face('smith'); play('thud'); }, '瑪黑珥': () => { board.setArt('greatboard:1'); play('scribble'); }, '沙拉勒': () => { board.setArt('greatboard:2'); play('scribble'); }, '哈施': () => { board.setArt('greatboard:3'); play('scribble'); }, '罷斯': () => { board.setArt('greatboard:4'); play('scribble'); glint(board.p.x, 3.4, -1.4, '#ffe2a0', 36); }, '搶奪快到': 'horn', '誠實的見證人': () => { priest.named(2.4); later(1, () => other.named(2.4)); play('chime'); } }, { endHold: 0.8 });
  const house = await changeScene(() => { home({ hemiI: 0.92, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 24, lamps: [at(-2.6, -5), at(4.4, 7.4)] }); const cot = thing('cradle:1', [1.6, 2.2], -0.6, { scale: 0.76 }), mother = folk(['mother', [2.8, 4], -0.8, 'teal'])[0], prophet = role('以賽亞', [0.2, 0.4], { pose: 'side' }), son = role('小兒子', [-1, -1.6], { pose: 'side', scale: 0.8, label: '施亞雅述' }); mother.face('side', true); standBy(CENTRE); return { cot, mother, prophet, son }; });
  await tell(3, 4, { '以賽亞與妻子': () => { callOut(house.mother, '以賽亞的妻子', 2.4); }, '她懷孕生子': () => { play('harp'); glint(house.cot.p.x, 1.6, -0.4, '#ffe2a0', 40); }, '起名叫': () => { house.prophet.face('bow'); play('chime'); }, '叫父叫母': 'heart', '亞述王面前': () => { play('drum'); passingShadow({ seconds: 4 }); } }, { endHold: 2.6 }); await close();
}

async function theRiverRises() {
  // 城裡有一條安靜的小水溝，百姓嫌它太小。遠方的大河翻騰著沖過來，漫過兩岸，漲到脖子。水退了一點點，石頭上站著的人還在：上帝與我們同在
  riverside({ ...SKY.gold }, { mood: 'still', wide: 1.4, near: 2.4, place: 'salem', reeds: 10 }); const group = folk(['man', [0.4, 0.6], -0.8, 'crimson'], ['youth', [1.3, 2], -1, 'moss'], ['merchant', [2.2, 3.4], -0.8, 'plum']); group.forEach(person => person.face('side')); await arrive(CENTRE, '走到西羅亞的水溝旁');
  await tell(5, 6, { '厭棄西羅亞': () => { group.forEach((person, index) => later(index * 0.25, () => person.face('side', false))); splash(at(-1.4, -2.4), 1, 12, 0.5); play('low'); }, '緩流的水': 'splash', '喜悅利汛': () => { group.forEach(person => { person.sp = 1.6; bg(walkTo(person, person.p.x + fit(1.2, 2.4), person.p.z)); }); } }, { endHold: 0.4 });
  const flood = await changeScene(() => { const sea = greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'flood', near: 0.9 }), rock = thing('boulder:0', [2.2, 3.2], -0.1, { scale: fit(0.62, 0.74) }), people = folk(['father', [1.8, 2.6], -0.3, 'ochre'], ['mother', [2.6, 3.8], -0.3, 'teal']), front = new Actor('wavecrest:2', CENTRE - 30, -0.9, { y: -4.4, scale: 0.8, sink: 0, shadow: false }); people.forEach(person => { heightOf(person, 0.75 + 46 / 16 * fit(0.62, 0.74)); person.face('side', true); }); void rock; standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { sea, people, front }; });
  await tell(7, 8, { '猛然沖來': () => { flood.sea.rise(1, 2.4); play('bigsplash'); bg(tween(5, t => { flood.front.p.x = lerp(CENTRE - 26, CENTRE + 24, t); flood.front.p.y = -4.6 + Math.sin(t * Math.PI) * 3.2; }, t => t)); }, '漲過兩岸': () => { play('rumble'); quake(0.2, 2); }, '直到頸項': () => { splash(at(2, 3), 0.6, 50, 2.4); play('splash'); flood.people.forEach(person => person.face('up')); }, '以馬內利啊': () => { heaven(at(2.2, 3.2), { rest: 0.4 }).pulse(4); play('light'); }, '展開翅膀': () => { passingShadow({ seconds: 6, wide: fit(8, 12), deep: 4, dark: 0.5 }); } });
  await tell(9, 10, { '任憑你們喧嚷': 'thunder', '終必破壞': 'crash', '束起腰來': 'drum', '終歸無有': () => { flood.sea.calm(2.6); play('wind'); }, '與我們同在': () => { skyTo('gold', 3); flood.people.forEach(person => { person.face('pray'); heart(person, { power: 1 }).beat(); }); play('harp'); glint(at(2.2, 3.2), 3.4, 0, '#ffe2a0', 60); } }, { hold: 0.4, endHold: 3 }); await close();
}

async function aStoneOfStumbling() {
  // 路中間有一塊大石頭。有人靠著它坐下來，曬不到太陽，也吹不到風；有人低著頭只顧往前走，就在它上面絆倒了
  land('noon', 'judea', 'hold', { hill: 0.8, grass: 360, flowers: 0.1, trees: ['olive', 'olive'] }); way((t, bend) => [at(-9, -16) + t * fit(18, 32), 0.1 + Math.sin(t * 5) * 0.3 * bend], { wide: 1.3 }); const stone = thing('boulder:0', [1.6, 2.4], -0.9, { scale: fit(0.76, 0.9) }), prophet = role('以賽亞', [-1.4, -3.2], { pose: 'side', z: -0.7 }), crowd = folk(['man', [-6, -11], -0.1, 'crimson'], ['merchant', [-7, -12.6], 0, 'plum'], ['youth', [-8, -14.2], -0.1, 'moss']), child = folk(['girl', [-2.2, -4.4], -0.6, 'sun', 0.74])[0]; crowd.forEach(person => person.face('side')); child.face('side'); await arrive(CENTRE, '走到大路上');
  await tell(11, 13, { '大能的手': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(3); play('light'); prophet.named(2.4); }, '不可行這百姓': () => { prophet.face('up'); }, '同謀背叛': 'say3', '你們不要怕': () => { play('flute'); }, '尊萬軍之耶和華為聖': () => { prophet.face('pray'); child.face('pray'); play('harp'); } });
  await tell(14, 15, { '他必作為聖所': () => { bg(walkTo(prophet, stone.p.x - 1.2, -0.7).then(() => prophet.face('sit'))); bg(walkTo(child, stone.p.x - 2, -0.6).then(() => child.face('sit'))); stone.u.uLit.value = 0.16; glint(stone.p.x, 2, -0.7, '#ffe2a0', 40); play('chime'); }, '絆腳的石頭': () => { crowd.forEach((person, index) => { person.sp = 3; bg(walkTo(person, stone.p.x + fit(-0.2, -0.4) + index * 0.9, 0.2).then(() => { person.face('bow'); play('thud'); stirDust(person.p.x, 20, 1); })); }); }, '圈套和網羅': () => { const net = thing('huntnet', [2.4, 3.8], 0.3, { scale: 0.6, hidden: true }); later(2, () => net.show(0.6, 'creak')); }, '被纏住': 'low' }, { endHold: 3 }); await close();
}

async function bindUpTheTestimony() {
  // 晚上，先知把寫好的書捲起來，封上，交在學生的手裡。他坐下來等，兩個兒子在他身邊；他們的名字，就是給百姓的記號
  home({ hemiI: 0.9, keyI: 0.78 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [at(-2.6, -5), at(4.4, 7.4)] }); const prophet = role('以賽亞', [1, 1.4], { pose: 'side', left: true }), pupils = folk(['prophetb', [-1.6, -3], -0.7, 'moss'], ['youth', [-0.7, -1.7], -0.9, 'sky'], ['prophetc', [0, -0.5], -0.6, 'wool']), scroll = thing('openscroll', [2.2, 3.2], -0.5, { scale: 0.44 }), sons = [role('小兒子', [2.2, 3.4], { pose: 'side', left: true, scale: 0.8, z: -1, label: '施亞雅述' }), role('小兒子', [3, 4.6], { pose: 'side', left: true, scale: 0.56, z: -0.8, garb: 'sun', label: '瑪黑珥' })]; pupils.forEach(person => person.face('sit')); sons.forEach(person => { person.a.mesh.visible = false; }); await arrive(CENTRE, '走進先知的家');
  await tell(16, 17, { '捲起律法書': () => { prophet.named(2.4); scroll.setArt('lawscroll:0'); play('scribble'); }, '封住訓誨': () => { scroll.setArt('lawscroll:1'); play('thud'); glint(scroll.p.x, 1.4, -0.4, '#ffb0a0', 24); later(0.8, () => { bg(scroll.to(pupils[2].p.x + 0.4, 1.4, 1)); pupils[2].face('side'); }); }, '我要等候': () => { prophet.face('sit'); play('flute'); }, '仰望他': () => { prophet.face('up'); heaven(prophet.p.x, { rest: 0.4 }).pulse(3); play('light'); } });
  await tell(18, 18, { '我的兒女': () => { sons.forEach((person, index) => later(index * 0.6, () => { person.a.mesh.visible = true; bg(person.a.birth(1)); person.named(3); play('pop'); })); }, '預兆和奇蹟': () => { sons.forEach(person => heart(person, { power: 1 }).beat()); play('chime'); } }, { endHold: 3 }); await close();
}

async function noDawnForThem() {
  // 有人走進黑黑的帳棚，問那些小聲說話的人；書卷就在門外，沒有人打開。他們越走越暗，抬頭看天，低頭看地，都是黑的。很遠的地方，有一點點快要亮的光
  land('deepnight', 'ridge', 'grief', { hill: 1, grass: 160, flowers: 0, trees: ['stump', 'acacia'], stars: 0.2 }); thing('goattent', [2.6, 4.4], -2, { scale: fit(0.7, 0.84) }); const lamp = lampOn([1.4, 2.2], -1.4, { lit: true, main: false }), crone = folk(['crone', [2.2, 3.4], -0.9, 'plum'])[0], group = folk(['man', [-0.6, -1.4], -0.7, 'crimson'], ['woman', [0.2, 0], -0.9, 'dim'], ['youth', [-1.4, -2.8], -0.9, 'ash']), law = thing('lawscroll:0', [-2.4, -4.6], 0.1, { scale: 0.44, glow: 0.24 }), prophet = role('以賽亞', [-3, -5.8], { pose: 'side', z: -0.5 }); crone.face('side', true); group.forEach(person => person.face('side')); await arrive(CENTRE, '走到一座帳棚旁邊');
  await tell(19, 20, { '交鬼的': () => { play('breath'); words(crone, group[1], 'false', { count: 16 }); }, '言語微細': 'say3', '求問自己的': () => { prophet.named(2.4); play('chime'); }, '求問死人': 'low', '訓誨和法度': () => { glint(law.p.x, 1.4, 0.3, '#ffe2a0', 50); play('light'); }, '不得見晨光': () => { lamp.out(); skyTo('deepnight', 1.6, { stars: 0, hemiI: 0.6 }); } });
  await tell(21, 22, { '經過這地': () => { group.forEach((person, index) => { person.sp = 1; person.face('glum'); bg(walkTo(person, at(4 + index * 0.8, 6.4 + index * 1.2), person.p.z)); }); play('step'); }, '心中焦躁': 'low', '仰觀上天': () => { group.forEach(person => person.face('up')); play('wind'); }, '俯察下地': () => { group.forEach(person => person.face('glum')); }, '烏黑的黑暗': () => { wind(40, 20); play('low'); lightTree(8, { spot: [-1, -2.6], z: -2 }); const far = greatLight(at(3, 8), { z: -13, wide: fit(10, 18), high: 5 }); later(2.4, () => far.to(0.36, 4)); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [writeOnAGreatTablet, theRiverRises, aStoneOfStumbling, bindUpTheTestimony, noDawnForThem];
