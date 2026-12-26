// 以賽亞書第二十五章：避暑的陰涼；萬民的筵席；素來等候他
import { Actor, bg, glint, later, onUpdate, petals, play, splash, wind } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { passingShadow } from './undersun.js';
import { CENTRE, at, collapse, fit, folk, heart, land, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { heightOf, skyTo, tune } from './psalmthings.js';
import { weep } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { inHands } from './land.js';
import { cheer, rainfall } from './kingdom.js';
import { bolt } from './citadel.js';

async function aShadeFromTheHeat() {
  // 大風大雨打在牆上，窮人躲在牆後面，一滴也淋不到。太陽烤著乾地，一朵雲飄過來，停在他們頭上。遠處，吵吵鬧鬧的堅固城變成了一堆石頭
  land('storm', 'ridge', 'hold', { hill: 1, grass: 220, flowers: 0, trees: ['stump', 'acacia'] }); const wall = new Actor('courtwall', at(1.8, 3), -1.8, { y: 0.7, scale: fit(0.62, 0.72), sink: 0, shadow: false }), far = farTown(at(-3, -8), -12, { scale: 0.5, seed: 27 }), rain = rainfall(), poor = folk(['widow', [0.8, 1.6], -0.9, 'dim'], ['boy', [1.5, 2.6], -0.8, 'dim', 0.72], ['elder', [2.4, 4], -1, 'sack']); void wall; rain.fall(0.9, 0.2); poor.forEach(person => person.face('sit')); await arrive(CENTRE, '走到一道牆後面');
  await tell(1, 3, { '我要尊崇你': () => { poor.forEach(person => person.face('up')); play('harp'); }, '忠信誠實': () => { heaven(at(1.6, 2.6), { rest: 0.4 }).pulse(3); play('light'); }, '變為亂堆': () => { far.ruin(); play('crash'); }, '必敬畏你': 'horn' });
  await tell(4, 5, { '直吹牆壁': () => { wind(100, 24); play('wind'); bolt(at(-4, -9)); }, '貧窮人的保障': () => { poor.forEach(person => heart(person, { power: 0.9 }).beat()); play('heart'); }, '避炎熱的陰涼': () => { rain.fall(0, 1.4); skyTo('scorch', 2); passingShadow({ seconds: 9, wide: fit(6, 9), deep: 3 }); }, '外邦人的喧嘩': 'low', '被雲影消化': () => { const cloud = thing('raincloud', [6, 12], -4, { scale: fit(0.8, 1), y: fit(6, 5) }); bg(cloud.to(at(1.6, 2.8), fit(6, 5), 4)); play('flute'); } }, { endHold: 3 }); await close();
}

async function aFeastForAllPeoples() {
  // 山頂上擺了一張好長好長的桌子，每一國的人都有位子。一直蒙在大家頭上的黑布，從中間裂開，飄走了。有人輕輕地替一個寡婦擦掉眼淚
  land('dusk', 'highland', 'psalm', { hill: 1.2, grass: 440, flowers: 0.6, trees: ['cypress', 'cypress'], stars: 0.6 }); [[-0.6, -4.8], [2.4, 0.6], [9, 6]].forEach(spot => thing('longtable', spot, -1.4, { scale: fit(0.42, 0.5) })); const kinds = [['father', 'ochre'], ['cushite', 'saffron'], ['egyptw', 'linen'], ['persian', 'azure'], ['widow', 'dim'], ['elder', 'wool'], ['maid', 'rose'], ['merchant', 'teal'], ['boy', 'sky']].slice(0, fit(7, 9)), guests = folk(...kinds.map(([kind, garb], index) => [kind, [-2 + index * 0.96, -6 + index * 1.7], -2, garb, kind === 'boy' ? 0.74 : 1])), veil = thing('greatveil', [1, 0.6], -1.2, { y: fit(4.4, 3.8), scale: fit(0.9, 1.7) }); veil.mat.transparent = true; guests.forEach(person => person.face('down')); await arrive(CENTRE, '走上擺筵席的山');
  await tell(6, 6, { '在這山上': () => { play('horn'); heaven(at(1, 0.8), { rest: 0.3 }).pulse(3); }, '肥甘設擺筵席': () => { ['figs', 'bread', 'pomegranates', 'cluster', 'honeycomb', 'basketwide'].slice(0, fit(4, 6)).forEach((name, index) => later(index * 0.24, () => { const dish = thing(name, [-1.4 + index * 1.5, -5 + index * 2.1], -1.2, { scale: 0.3, y: fit(1.5, 1.7), hidden: true }); dish.show(0.4); })); }, '陳酒': () => { guests.forEach((person, index) => { if (index % 2) inHands(person, 'silvercup', { scale: 0.34 }); }); play('chime'); } });
  await tell(7, 8, { '蒙臉的帕子': () => { play('low'); veil.size(1.04, 0.4); later(0.6, () => { play('wind'); bg(veil.to(at(9, 20), fit(10, 8), 3)); veil.tip(-0.4, 3); }); }, '吞滅死亡': () => { skyTo('glory', 3); const light = greatLight(at(1, 0.6), { z: -13, wide: fit(20, 40), high: fit(15, 12) }); light.to(1, 3); play('light'); play('horn'); }, '各人臉上的眼淚': () => { const widow = guests[4]; weep(widow, 1.6); later(1.2, () => { guests[3].face('side'); glint(widow.p.x, 1.8, -1.6, '#d8f0ff', 30); heart(widow, { power: 1.3 }).beat(); widow.face('up'); play('heart'); }); }, '百姓的羞辱': () => { guests.forEach(person => person.face('up')); tune([0, 4, 7, 9, 12, 9, 12], 0.4); petals(60, CENTRE, 18); } }, { endHold: 4.4 }); await close();
}

async function weHaveWaitedForHim() {
  // 等了很久很久的老人站起來，指著天邊：看哪，這是我們的上帝，我們一直在等他。山腳下，高高的城牆倒下來，變成地上的灰塵
  land('morning', 'mizpah', 'light', { hill: 1, grass: 440, flowers: 0.5, trees: ['olive', 'fig'] }); const waiting = folk(['elder', [1, 1.4], -0.7, 'wool'], ['crone', [2, 3], -0.8, 'plum'], ['father', [0, -0.4], -0.9, 'ochre'], ['girl', [-0.8, -1.8], -0.6, 'sun', 0.72], ['mother', [2.9, 4.6], -0.9, 'teal']); waiting.forEach(person => person.face('sit')); await arrive(CENTRE, '走到等候的人旁邊');
  await tell(9, 9, { '這是我們的': () => { waiting[0].face('up'); heaven(at(1, 1.4), { rest: 0.5 }).pulse(5); play('light'); }, '素來等候他': () => { waiting.forEach((person, index) => later(index * 0.4, () => person.face('up'))); play('harp'); }, '他必拯救我們': 'horn', '歡喜快樂': () => { cheer(waiting, at(1, 1.4), { flowers: 50 }); tune([0, 2, 4, 7, 9, 12], 0.3); } }, { endHold: 1.6 });
  const moab = await changeScene(() => { land('dust', 'moabhills', 'hold', { hill: 1.2, grass: 120, flowers: 0, trees: ['stump', 'acacia'] }); const pool = thing('mire', [0.2, -0.4], -0.8, { scale: fit(0.6, 0.76) }), man = folk(['prince', [0.2, -0.4], -0.7, 'crimson'])[0], tower = new Actor('strongtower', at(3.2, 6), -3.4, { scale: fit(0.56, 0.7), shadow: false }); void pool; man.face('up'); heightOf(man, 0.2); standBy(CENTRE); return { man, tower }; });
  await tell(10, 12, { '必按在這山上': () => { heaven(CENTRE, { rest: 0.3 }).pulse(3); play('thunder'); }, '糞池的水中': () => { splash(moab.man.p.x, -0.4, 24, 1); play('splash'); }, '伸開手洑水': () => { let swim = 0; const home = moab.man.p.x; onUpdate(dt => { swim += dt; moab.man.p.x = home + Math.sin(swim * 1.6) * 0.5; }); play('wstep'); }, '一併敗落': () => { moab.man.face('glum'); play('low'); }, '拆平': () => { bg(collapse(moab.tower, 1.6)); }, '直到塵埃': () => { stirDust(moab.tower.p.x, 60, 4); lightTree(25, { spot: [-1.6, -4.6], z: -2.4 }); } }, { endHold: 5.8 }); await close(2);
}

export const SCENES = [aShadeFromTheHeat, aFeastForAllPeoples, weHaveWaitedForHim];
