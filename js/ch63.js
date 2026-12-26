// 以賽亞書第六十三章：從波斯拉來；保抱懷搋；經過深處；我們的父
import { Actor, Beast, bg, glint, later, play, setMood, wind } from './kit.js';
import { arcOfLight, greatLight, lightTree } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven, holding } from './actors.js';
import { footprints } from './deeds.js';
import { grazing } from './ashheap.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';
import { tentsBehind } from './gathering.js';

async function whoIsThisFromEdom() {
  // 守望的人看著東南邊，天空紅紅的，好像有誰走過來了。看不見人，只看見路上，一個一個腳印。為什麼衣服是紅的呢？只有祂一個人踩過酒醡，沒有人幫忙
  land('ember', 'seir', 'war', { hill: 1.6, grass: 120, flowers: 0, trees: ['stump', 'acacia'] }); const watch = folk(['soldier', [-0.8, -2.4], -0.6, 'ochre'], ['elder', [0, -1], -0.7, 'wool']), press = thing('winepress', [3, 5.4], -1.4, { scale: fit(0.7, 0.84) }), red = greatLight(at(4, 9), { z: -13, wide: fit(14, 26), high: 9, colour: '#ff9060', core: '#ffd0a0' }); void press; watch.forEach(person => person.face('side')); await arrive(CENTRE, '走到往以東的路上');
  await tell(1, 2, { '從以東的波斯拉': () => { bg(red.to(0.7, 3)); play('drum'); }, '大步行走': () => { for (let i = 0; i < 9; i++) later(i * 0.5, () => { const x = at(4.6 - i * 0.44, 10 - i * 1); footprints(x, -0.2 - i % 2 * 0.3); play('step'); stirDust(x, 6, 0.6); }); }, '施行拯救': () => { heaven(at(1.4, 2), { rest: 0.4 }).pulse(5); play('horn'); }, '為何有紅色': () => { watch.forEach(person => person.face('up')); play('breath'); }, '踹酒醡': () => { glint(at(3, 5.4), 2, -1.2, '#d86080', 20); play('low'); } });
  await tell(3, 6, { '我獨自踹酒醡': () => { setMood('silent'); play('thud'); }, '污染了': 'low', '救贖我民之年': () => { setMood('hold'); play('light'); }, '見無人幫助': 'wind', '自己的膀臂': () => { heaven(at(1.4, 2), { rest: 0.5 }).pulse(5); play('thunder'); quake(0.2); }, '倒在地上': () => { watch.forEach(person => person.face('bow')); skyTo('dusk', 4); play('low'); } }, { endHold: 3 }); await close();
}

async function heCarriedThem() {
  // 我要說說祂的好。他們受苦，祂也跟著受苦；祂把他們抱在懷裡，走過好長好長的日子。可是他們不聽話，祂很傷心
  land('gold', 'elim', 'rest', { hill: 0.8, grass: 380, flowers: 0.3, trees: ['palm', 'palm'] }); tentsBehind(at(1.4, 2.4), { count: fit(3, 5), z: -5.4 }); const family = folk(['father', [0.2, -0.4], -0.6, 'ochre'], ['mother', [1.2, 1.4], -0.7, 'teal'], ['boy', [2, 2.8], -0.5, 'sky', 0.72], ['elder', [-0.8, -2.2], -0.7, 'wool']), light = heaven(at(0.8, 0.6), { rest: 0.4 }); await arrive(CENTRE, '走到有棕樹的營地');
  await tell(7, 8, { '慈愛和美德': () => { family.forEach(person => person.face('up')); tune([0, 4, 7, 9, 7], 0.44); play('harp'); }, '豐盛的慈愛': () => { family.forEach(person => heart(person, { power: 1.1 }).beat()); }, '他們的救主': 'horn' });
  await tell(9, 10, { '他也同受苦難': () => { skyTo('dusk', 3); family.forEach(person => person.face('glum')); light.pulse(4); play('flute'); }, '他面前的使者': () => { arcOfLight([at(-5, -12), 6, -5], [at(0.8, 0.6), 2, -0.6], { high: 1.6, seconds: 2 }); play('light'); }, '常保抱他們': () => { wingsOfLight(at(0.8, 0.6), -1.8, { wide: fit(4, 6.4), high: fit(6, 5) }); family.forEach(person => person.face('up')); play('heart'); }, '聖靈擔憂': () => { family.forEach(person => person.face('side')); play('low'); weep({ p: { x: at(0.8, 0.6), y: 3.4, z: -1 } }, 5); }, '親自攻擊': 'thunder' }, { endHold: 3 }); await close();
}

async function throughTheDepths() {
  // 他們想起從前：摩西舉起手，海水分開了，大家從海底走過去，像馬在平地上跑，沒有人絆倒。後來，又像牛羊走下山谷，好好地休息
  const sea = greatSea({ ...SKY.night, stars: 1 }, { centre: CENTRE, mood: 'hold', near: 0.9 }), moses = folk(['elder', [1, 1.2], 0.2, 'clay'])[0], staff = holding(moses, 'crutch', { scale: 0.7 }); void staff; moses.face('side'); await arrive(CENTRE, '走到夜裡的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(11, 12, { '摩西和他百姓': () => { callOut(moses, '摩西', 2.6); play('horn'); }, '他的聖靈': () => { heaven(at(1, 1.2), { rest: 0.4 }).pulse(4); play('light'); }, '將水分開': () => { moses.face('pray'); sea.rise(1.1, 2); wind(80, 20); play('bigsplash'); quake(0.24, 2.4); } }, { endHold: 0.4 });
  const floor = await changeScene(() => { land('dawn', 'seabed', 'psalm', { hill: 0.3, grass: 0, flowers: 0, trees: [] }); [-1.5, -0.5, 0.5, 1.5].forEach((step, index) => { const wall = new Actor('wavecrest', CENTRE + step * fit(7, 9.6), -4.6 - index % 2 * 0.4, { y: 0.5, scale: fit(0.4, 0.5), sink: 0, shadow: false }); breathe(wall, 0.12); }); const walkers = folk(['father', [-4, -9], -0.6, 'ochre'], ['mother', [-5, -10.6], -0.8, 'teal'], ['boy', [-5.8, -12], -0.5, 'sky', 0.72], ['elder', [-6.8, -13.6], -0.7, 'wool']), horse = new Beast('horse', at(-9, -17), -2, { s: 0.94 }); standBy(CENTRE); return { walkers, horse }; });
  await tell(13, 13, { '經過深處': () => { floor.walkers.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(2.2 - index * 0.95, 3.8 - index * 1.5), person.p.z)); }); play('step'); }, '如馬行走曠野': () => { floor.horse.sp = 6; bg(floor.horse.go(at(12, 22), -2)); play('rumble'); } }, { endHold: 0.5 });
  const valley = await changeScene(() => { land('dusk', 'pasture', 'rest', { hill: 1.2, grass: 480, flowers: 0.4, trees: ['oak', 'olive'] }); const herd2 = grazing(['cowfat', 'sheep', 'cowfat', 'sheep'], [[at(-0.8, -2.4), -1.2], [at(0.6, 0.4), -0.7], [at(2, 3.4), -1.5], [at(3.2, 6), -0.8]]); standBy(CENTRE); return { herd2 }; }); void valley;
  await tell(14, 14, { '使他們得安息': 'flute', '引導你的百姓': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('light'); }, '自己榮耀的名': 'harp' }, { endHold: 3.2 }); await close();
}

async function youAreOurFather() {
  // 夜裡，一個人站在燒掉的聖殿前面，對著天空喊：祢在哪裡呢？就算亞伯拉罕不認識我們，祢還是我們的爸爸呀
  land('night', 'salem', 'grief', { hill: 1, grass: 220, flowers: 0, trees: ['stump', 'olive'], stars: 1.6 }); thing('templeruin', [2.6, 4.6], -3.4, { scale: fit(0.7, 0.86) }); const prayer = folk(['man', [0.6, 0.4], -0.6, 'sack'])[0], others = exiles([[-0.6, -1.8], [1.6, 2.2]]); prayer.face('up'); others[0].face('sit'); await arrive(CENTRE, '走到燒掉的聖殿前面');
  await tell(15, 16, { '從天上垂顧': () => { prayer.face('pray'); play('breath'); }, '在哪裡呢': 'wind', '向我們止住了': 'low', '你卻是我們的父': () => { heaven(prayer.p.x, { rest: 0.4 }).pulse(4); heart(prayer, { power: 1.4 }).beat(); play('light'); play('heart'); }, '我們的救贖主': 'harp' });
  await tell(17, 19, { '走差離開': 'low', '轉回來': () => { weep(prayer, 6); play('flute'); }, '踐踏你的聖所': 'thud', '未曾得稱你名下': () => { prayer.face('bow'); others.forEach(person => person.face('bow')); setMood('silent'); play('wind'); lightTree(63, { spot: [-3.2, -8], z: -2.6 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [whoIsThisFromEdom, heCarriedThem, throughTheDepths, youAreOurFather];
