// 以賽亞書第二十七章：曲行的蛇；看守葡萄園；打碎的灰石；大發角聲
import { Actor, Beast, R, bg, fire, later, onUpdate, petals, play, tween, wind } from './kit.js';
import { arcOfLight, holyMount, lightTree } from './isaiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { CENTRE, at, collapse, fit, folk, heart, lampOn, land, sparks, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { vineyard } from './land.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { blowHorn, quake } from './battle.js';

async function thePiercingSerpent() {
  // 大海翻起浪來，一條長長的怪獸在水裡扭來扭去。天上落下一道很亮的光，像一把大刀；浪停了，海面平得像鏡子
  const sea = greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'war', near: 0.9 }), beast = new Actor('beast:leviathan', at(3, 6), -4.4, { y: -3, scale: fit(0.7, 0.9), sink: 0, shadow: false }); beast.mat.color.set('#5c6880'); let swim = 0, alive = 1; onUpdate(dt => { swim += dt; beast.p.x = at(2.4, 4.6) + Math.sin(swim * 0.8) * fit(1.6, 3) * alive; beast.mesh.rotation.z = Math.sin(swim * 1.6) * 0.08 * alive; }); await arrive(CENTRE, '走到翻騰的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(1, 1, { '到那日': () => { sea.rise(0.9, 2); bg(tween(2.4, t => { beast.p.y = -3 + t * 2.8; })); play('roar'); }, '快行的蛇': () => { play('bigsplash'); }, '曲行的蛇': () => { const blade = arcOfLight([at(-6, -12), 11, -4], [beast.p.x, 1.6, -4.2], { high: 0.4, seconds: 0.8, size: 0.34 }); void blade; later(0.8, () => { bolt(beast.p.x); play('thunder'); quake(0.3); alive = 0.2; }); }, '海中的大魚': () => { bg(tween(3, t => { beast.p.y = -0.2 - t * 5; })); sea.calm(3); skyTo('gold', 4); play('light'); } }, { endHold: 4 }); await close();
}

async function keeperOfTheVineyard() {
  // 還記得第五章那座被拆掉的葡萄園嗎？現在園主白天澆水，晚上點著燈看守。根往下扎，枝子往上長，花開了，果子多得滿出牆外
  vineyard({ ...SKY.morning }, { start: CENTRE - 10, from: -9, to: 30, mood: 'psalm', hill: 0.8 }); const tower = new Actor('vinetower:0', at(3.8, 7), -2.8, { scale: fit(0.6, 0.72) }), keeper = heaven(at(0.8, 1), { rest: 0.4 }), workers = folk(['youth', [-0.8, -2], -0.7, 'moss'], ['maid', [2, 3], -0.8, 'rose']), bunches = [[-1.6, -4.4], [0.2, -0.4], [1.8, 2.8], [3, 5.6]].map(spot => thing('wildgrapes:1', spot, -1.2, { scale: fit(0.5, 0.62), y: 1.6, hidden: true })); void tower; await arrive(CENTRE, '走進從前的葡萄園');
  await tell(2, 3, { '唱歌說': () => { tune([0, 4, 7, 9, 7, 4], 0.36); workers.forEach(person => person.face('up')); }, '看守葡萄園的': () => { keeper.pulse(4); play('light'); }, '時刻澆灌': () => { for (let i = 0; i < 30; i++) later(i * 0.1, () => sparks().emit({ x: CENTRE + (R() - 0.5) * fit(8, 18), y: 5 + R(), z: -2.6, vx: 0, vy: -2.6, life: 1.7, size: 0.08, color: '#a8e0ff', bright: 1.6 })); play('rain'); }, '晝夜看守': () => { skyTo('night', 2, { stars: 1.4 }); lampOn([2.6, 4.4], -1, { lit: true }); play('star'); later(3.4, () => skyTo('dawn', 2)); }, '有人損害': 'flute' });
  await tell(4, 6, { '荊棘蒺藜': () => { const thorn = thing('thornhedge', [4.4, 8.4], -0.8, { scale: 0.5, hidden: true }); thorn.show(0.6, 'creak'); later(1.4, () => { fire(thorn.p.x, -0.6, 1.2, 0.8, 1); play('fire'); thorn.hide(2.4); }); }, '與我和好': () => { play('harp'); workers.forEach(person => heart(person, { power: 1 }).beat()); }, '雅各要扎根': () => { play('rise'); stirDust(CENTRE, 20, 6); }, '發芽開花': () => { skyTo('morning', 2); petals(60, CENTRE, 16, ['#ffffff', '#ffe0ea', '#f0ffc8']); play('chime'); }, '充滿世界': () => { bunches.forEach((bunch, index) => later(index * 0.3, () => bunch.show(0.6))); tune([0, 4, 7, 12], 0.3); } }, { endHold: 3.2 }); await close();
}

async function chalkStonesBeatenSmall() {
  // 東風吹過來，偶像的祭壇被打成碎石頭，一塊一塊滾到牛的腳邊。空了的堅固城裡，小牛自己走進去吃樹葉；有個婦人來撿枯枝，回家生火
  desolateCity('scorch', 'ephraimhills', { mood: 'hold', seed: 1 }); const altar = thing('baalaltar', [1.4, 2], -1.4, { scale: fit(0.7, 0.8) }), idol = thing('idol', [2.8, 4.6], -1, { scale: 0.6 }), men = folk(['man', [-0.6, -1.8], -0.7, 'ochre'], ['youth', [0.2, -0.2], -0.8, 'moss']); men.forEach(person => person.face('side')); await arrive(CENTRE, '走進荒廢的城');
  await tell(7, 9, { '豈像擊打': 'low', '颳東風的日子': () => { wind(120, 26); play('wind'); }, '得赦免': () => { heaven(at(0, -1), { rest: 0.3 }).pulse(3); play('light'); men.forEach(person => person.face('bow')); }, '打碎的灰石': () => { men.forEach(person => person.face('smith')); play('crash'); later(0.6, () => { bg(collapse(altar, 1.2)); [0, 1, 2, 3].forEach(index => { const stone = thing('smoothstone', 0, 0.1, { scale: 0.3, y: 1.8 }); stone.p.x = altar.p.x; bg(stone.to(altar.p.x - 1.4 + index, 0.76, 0.6)); }); }); }, '不再立起': () => { bg(idol.tip(1.4, 0.8)); play('thud'); } });
  const calf = new Beast('cowfat', at(7, 13), -0.8, { s: 0.7, flip: true }), woman = folk(['mother', [-5, -10], -0.4, 'plum'])[0], bush = thing('drybush', [3.6, 6.4], -0.5, { scale: 0.7 });
  await tell(10, 11, { '變為淒涼': 'wind', '牛犢必在那裡': () => { calf.sp = 2.4; bg(calf.go(at(4.4, 7.8), -0.6)); play('step'); }, '枝條枯乾': () => { bush.u.uTint.value.set('#3c2c1c'); play('crack'); }, '點火燒著': () => { woman.sp = 3; bg(walkTo(woman, bush.p.x - 1, -0.3).then(() => { woman.face('bow'); fire(bush.p.x, -0.3, 1.2, 0.7, 1); play('fire'); })); }, '蒙昧無知': 'low' }, { endHold: 3 }); await close();
}

async function theGreatTrumpet() {
  // 像人打樹撿果子一樣，一個一個地收回來。號角一響，從亞述，從埃及，快要倒下的人都站起來，走向錫安的山
  land('dusk', 'salem', 'light', { hill: 0.8, grass: 420, flowers: 0.4, trees: ['olive', 'olive'], stars: 0.7 }); const mount = holyMount([2.2, 4.4], -9, { scale: fit(0.76, 0.96) }), blower = folk(['priest', [-1.6, -4.2], -0.6, 'linen'])[0], group = fromEveryWind(at(1.2, 1.8), fit(6, 10), { spacing: fit(0.84, 1.1), z: -0.9 }); blower.face('side'); await arrive(CENTRE, '走到聖山腳下');
  await tell(12, 12, { '直到埃及小河': 'splash', '一一地收集': () => { bg(group.come()); play('step'); for (let i = 0; i < 6; i++) later(i * 0.4, () => play('pop')); }, '打樹拾果': () => { play('chime'); } });
  await tell(13, 13, { '大發角聲': () => { blowHorn(blower); play('horn'); later(0.9, () => play('horn')); }, '將要滅亡的': () => { group.forEach((person, index) => later(index * 0.12, () => { person.face('up'); heart(person, { power: 0.9 }).beat(); })); }, '聖山上': () => { mount.shine(4, 1); play('light'); }, '敬拜耶和華': () => { skyTo('gold', 4); group.forEach(person => person.face('pray')); tune([0, 4, 7, 9, 12], 0.4); lightTree(27, { spot: [-3, -7.4], z: -2.4 }); } }, { endHold: 7 }); await close(2.2);
}

export const SCENES = [thePiercingSerpent, keeperOfTheVineyard, chalkStonesBeatenSmall, theGreatTrumpet];
