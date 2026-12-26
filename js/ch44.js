// 以賽亞書第四十四章：溪旁的柳樹；首先和末後；鐵匠和木匠；剩下的木頭；厚雲消散；他是我的牧人
import { Actor, R, bg, fire, glint, later, lerp, petals, play, setMood, tween, wind } from './kit.js';
import { holyMount, lightTree } from './isaiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, sparks, thing } from './proverbstage.js';
import { cord } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { inHands } from './land.js';
import { rainfall } from './kingdom.js';
import { riverside } from './citadel.js';
import { quake } from './battle.js';

async function willowsByTheStream() {
  // 水澆在乾裂的地上，也澆在口渴的人身上。小孩子像溪邊的柳樹，一天一天長高。有一個人伸出手，在手上寫下幾個字：歸耶和華
  const river = riverside({ ...SKY.morning }, { mood: 'life', wide: 5, near: 2.6, place: 'lakes', reeds: 10, grass: 460 }); void river; const kids = folk(['girl', [0.2, -0.2], -0.5, 'dim', 0.6], ['boy', [1.1, 1.2], -0.6, 'dim', 0.6], ['youth', [2, 2.6], -0.5, 'dim', 0.6]), willows = [[-3, -7], [3.2, 6.4]].map(spot => { const tree = new Actor('veg:willow', at(...spot), -2.4, { scale: fit(0.8, 1), sway: 0.03 }); return tree; }); willows.forEach(tree => tree.mesh.scale.setScalar(0.3)); await arrive(CENTRE, '走到小溪邊');
  await tell(1, 2, { '現在你當聽': 'chime', '造就你': () => { kids.forEach(person => person.face('up')); play('breath'); }, '不要害怕': () => { heaven(at(1.1, 1.2), { rest: 0.4 }).pulse(4); play('light'); } });
  await tell(3, 5, { '將水澆灌': () => { rainfall().fall(0.4, 1); play('rain'); }, '我的靈澆灌': () => { for (let i = 0; i < 60; i++) later(i * 0.04, () => sparks().emit({ x: at(1.1, 1.2) + (R() - 0.5) * fit(4, 7), y: 7 - R(), z: -0.6, vx: 0, vy: -3, life: 2, size: 0.09, color: '#ffe8b0', bright: 1.9 })); ['sun', 'sky', 'moss'].forEach((garb, index) => later(1 + index * 0.4, () => { kids[index].garb = garb; heart(kids[index], { power: 1 }).beat(); })); play('chime'); }, '溪水旁的柳樹': () => { willows.forEach(tree => bg(tween(4, t => { tree.mesh.scale.setScalar(lerp(0.3, 1, t)); }))); kids.forEach(person => bg(tween(4, t => { person.a.mesh.scale.setScalar(1 + t * 0.4); }))); play('rise'); }, '親手寫': () => { kids[1].face('down'); glint(kids[1].p.x + 0.4, 1.3, 0, '#ffd878', 40); play('scribble'); }, '自稱為以色列': 'harp' }, { endHold: 3 }); await close();
}

async function theFirstAndTheLast() {
  // 山谷裡只有一塊很大很大的磐石。上帝問：除了我以外，還有別的磐石嗎？風吹過山谷，沒有第二個聲音
  land('gold', 'twomountains', 'hold', { hill: 2.2, grass: 340, flowers: 0.1, trees: ['oak', 'olive'] }); const rock = thing('boulder:0', [2, 3.2], -2.4, { scale: fit(1.1, 1.4) }), people2 = folk(['elder', [-0.6, -1.8], -0.6, 'wool'], ['youth', [0.2, -0.4], -0.7, 'moss'], ['mother', [-1.4, -3.4], -0.7, 'teal']); void rock; people2.forEach(person => person.face('up')); await arrive(CENTRE, '走到一塊大磐石前面');
  await tell(6, 8, { '我是首先的': () => { heaven(at(2, 3.2), { rest: 0.5 }).pulse(6); play('light'); }, '再沒有真神': 'thunder', '誰能像我宣告': () => { setMood('silent'); play('wind'); }, '你們不要恐懼': () => { setMood('hold'); people2.forEach(person => heart(person, { power: 1 }).beat()); play('harp'); }, '沒有磐石': () => { glint(at(2, 3.2), 3.4, -2, '#ffe8b0', 50); play('chime'); } }, { endHold: 3 }); await close();
}

const workshop = (mood = 'hold') => { home({ hemiI: 0.94, keyI: 0.84 }, { centre: CENTRE, table: false, family: false, mood, door: 24, lamps: [at(-3.2, -6.4), at(4, 7.8)] }); };
async function theSmithAndTheCarpenter() {
  // 鐵匠把鐵燒得紅紅的，一鎚一鎚地打，打到自己肚子好餓，沒有力氣。木匠拉線、畫樣子、用鉋子鉋，照著人的樣子，刻出一個不會動的人
  workshop(); const forge = thing('hearth', [-0.6, -2.2], -1.2, { scale: 0.9 }), coals = fire(at(-0.6, -2.2), -1.1, 0.9, 0.7, 1), anvil = thing('anvil', [0.6, 0.2], -0.8, { scale: 0.7 }), smith = folk(['mason', [1.3, 1.4], -0.9, 'ash'])[0], log = thing('woodidol:0', [3, 5], -1, { scale: fit(0.8, 0.96) }), carver = folk(['cutter', [2.4, 3.8], -0.8, 'ochre'])[0]; void forge; void coals; smith.face('smith', true); carver.face('side'); await arrive(CENTRE, '走進鐵匠和木匠的屋子');
  await tell(9, 11, { '盡都虛空': 'low', '誰製造神像': 'breath', '也不過是人': () => { smith.face('down'); carver.face('down'); play('low'); }, '一同羞愧': 'flute' });
  await tell(12, 14, { '用鎚打鐵器': () => { smith.face('smith', true); for (let i = 0; i < 6; i++) later(i * 0.4, () => { play('clang'); glint(anvil.p.x, 1.7, -0.5, '#ffb060', 12); }); }, '他飢餓而無力': () => { smith.face('sit'); vapour(smith.p.x, 1.6, 0, { count: 10 }); play('breath'); }, '木匠拉線': () => { cord(() => [log.p.x - 0.5, 1, -0.7], () => [log.p.x + 0.4, 3.6, -0.7], { thick: 0.04, slack: 0.05, colour: '#e04040' }); play('scribble'); }, '用鉋子': () => { carver.face('smith'); play('dig'); for (let i = 0; i < 5; i++) later(i * 0.3, () => glint(log.p.x, 2, -0.7, '#ecc48c', 8)); }, '仿照人的體態': () => { log.setArt('woodidol:1'); play('chime'); }, '砍伐香柏樹': 'crack' }, { endHold: 2.8 }); await close();
}

async function halfOfItIBurned() {
  // 同一塊木頭，他拿一半燒火，烤餅、烤肉，舒服地說：啊哈，好暖和！剩下的一半，他刻成神像，趴下來說：救救我
  workshop(); const hearth = thing('hearth', [0.2, -0.4], -0.8, { scale: 0.9 }), flame = fire(at(0.2, -0.4), -0.7, 0.9, 1, 0.1), man = folk(['cutter', [1.2, 1.2], -0.7, 'ochre'])[0], halves = [thing('woodidol:0', [2.6, 4.2], -1, { scale: fit(0.66, 0.8) }), thing('woodidol:0', [3.4, 5.6], -1.1, { scale: fit(0.66, 0.8) })]; void hearth; man.face('side'); await arrive(CENTRE, '走到生火的人旁邊');
  await tell(15, 17, { '用以燒火': () => { halves[0].hide(0.6); flame.k = 1; play('fire'); man.face('side', true); }, '又燒著烤餅': () => { thing('bread', [0.2, -0.4], -0.4, { scale: 0.4, y: 1.5 }); play('crackle'); }, '我暖和了': () => { man.face('sit'); heart(man, { power: 0.8 }).beat(); play('pop'); }, '就是雕刻的偶像': () => { halves[1].setArt('woodidol:2'); glint(halves[1].p.x, 2.4, -0.8, '#ffd860', 30); play('clang'); }, '求你拯救我': () => { bg(walkTo(man, at(2.5, 4.2), -0.6).then(() => man.face('bow'))); play('low'); } });
  await tell(18, 20, { '不能看見': () => { setMood('silent'); play('wind'); }, '這剩下的': () => { glint(halves[1].p.x, 2, -0.8, '#ffe2a0', 12); play('breath'); }, '向木墩子叩拜': 'thud', '以灰為食': () => { vapour(at(0.2, -0.4), 1.2, -0.5, { count: 20 }); flame.k = 0.2; play('low'); }, '有虛謊': () => { man.face('glum'); } }, { endHold: 2.8 }); await close();
}

async function likeAThickCloud() {
  // 天上的雲好厚，什麼也看不見。風輕輕一吹，雲散開了，連最後一絲薄薄的雲也沒有了。上帝說：你的罪，我就是這樣擦掉的。山唱歌，樹也唱歌
  land('mist', 'gilead', 'still', { hill: 1.6, grass: 440, flowers: 0.4, trees: ['oak', 'olive', 'fig'] }); const clouds = [[-3, -8, 5.4], [0.4, 0, 6], [3.6, 8, 5.2], [-1, -4, 4.4], [2.4, 4.6, 4.2]].map(([phone, wide, y], index) => { const cloud = thing('stormcloud', [phone, wide], -3 - index * 0.4, { scale: fit(0.6, 0.94), y }); cloud.mat.transparent = true; return cloud; }), man = folk(['father', [0.6, 0.4], -0.6, 'dim'])[0]; man.face('glum'); await arrive(CENTRE, '走到雲下面的山坡');
  await tell(21, 22, { '你是我的僕人': 'breath', '必不忘記你': () => { heart(man, { power: 1.1 }).beat(); man.face('up'); play('heart'); }, '像厚雲消散': () => { play('wind'); clouds.forEach((cloud, index) => { const from = cloud.p.x, side = index % 2 ? 1 : -1; bg(tween(5, t => { cloud.p.x = from + side * t * fit(5, 10); cloud.mat.opacity = 1 - t; })); }); skyTo('morning', 5); }, '薄雲滅沒': () => { play('light'); man.garb = 'azure'; }, '你當歸向我': () => { heaven(man.p.x, { rest: 0.5 }).pulse(5); play('harp'); } });
  await tell(23, 23, { '諸天哪': () => { setMood('psalm'); tune([0, 4, 7, 9, 12, 14, 12, 9], 0.3); }, '眾山應當': () => { quake(0.08, 2); play('horn'); }, '樹林和其中': () => { petals(60, CENTRE, 20, ['#c8f0a0', '#ffffff', '#ffe8a8']); wind(30, 10); }, '榮耀自己': () => { man.face('pray'); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function cyrusMyShepherd() {
  // 荒掉的城，還沒有人回去。上帝對深深的水說：乾了吧。然後，他第一次說出一個名字：古列。那個人還沒有來，名字已經先說出來了
  desolateCity('night', 'salem', { mood: 'still', grass: 340, seed: 1 }); const ghosts = holyMount([2.6, 5], -9, { scale: fit(0.7, 0.86) }), king = role('古列', [4.6, 9.6], { pose: 'side', left: true, z: -0.8 }); king.a.u.uBirth.value = 0.001; king.sp = 1; await arrive(CENTRE, '走進荒掉的耶路撒冷');
  await tell(24, 26, { '獨自鋪張諸天': 'star', '變為愚拙': 'low', '必有人居住': () => { lampOn([1.6, 2.6], -2.4, { lit: true, main: false }); lampOn([-1.4, -4], -2.6, { lit: true, main: false }); play('chime'); }, '必被建造': () => { [[0, -1], [0.7, 0.4], [1.4, 1.8]].forEach((spot, index) => later(index * 0.4, () => { const stone = thing('smoothstone', spot, -1.4, { scale: 0.8, y: 5 }); bg(stone.to(stone.p.x, 0.76, 0.6).then(() => play('thud'))); })); }, '必興起': 'rise' });
  await tell(27, 28, { '你乾了吧': 'splash', '論古列說': () => { king.appear(1.6); play('horn'); later(0.8, () => { king.named(3); bg(walkTo(king, at(1.4, 2.6), -0.8, true)); }); }, '他是我的牧人': () => { inHands(king, 'crutch', { scale: 0.5 }); heaven(at(1.4, 2.6), { rest: 0.4 }).pulse(4); play('light'); }, '建造耶路撒冷': () => { ghosts.shine(4, 0.9); skyTo('dawn', 5); play('harp'); lightTree(44, { spot: [-3, -7.6], z: -2.2 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [willowsByTheStream, theFirstAndTheLast, theSmithAndTheCarpenter, halfOfItIBurned, likeAThickCloud, cyrusMyShepherd];
