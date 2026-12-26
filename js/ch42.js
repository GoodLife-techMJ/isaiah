// 以賽亞書第四十二章：壓傷的蘆葦；外邦人的光；唱新歌；引瞎子行路；眼瞎的耳聾的
import { bg, fire, glint, glow, later, play, setMood, tween } from './kit.js';
import { arcOfLight, lightTree, lightsRise } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { prisonCell } from './psalmstories.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer } from './kingdom.js';
import { burntCity } from './wild.js';
import { bolt, riverside } from './citadel.js';
import { harbour } from './temple.js';
import { quake } from './battle.js';
import { tentsBehind } from './gathering.js';

async function aBruisedReed() {
  // 有一個平常的人，走路很輕，不大聲說話。水邊有一根折彎的蘆葦，他沒有折斷它，把它扶起來，綁好；一盞快要熄滅的燈，他用手圍著，等它再亮起來
  riverside({ ...SKY.mist }, { mood: 'still', wide: 5, near: 2.4, place: 'jordan', reeds: 14, grass: 440 }); const servant = folk(['man', [-1.6, -4.4], -0.3, 'linen'])[0], reed = thing('bentreed:0', [0.8, 0.6], -0.5, { scale: fit(0.74, 0.86) }), lamp = thing('dimlamp:0', [2.6, 4.2], -0.4, { scale: 0.62 }), light = glow(lamp.p.x + 0.5, 1.6, 0.2, () => light.k, { c: '#ffc070', dist: 9, k: 14 }); light.k = 0.1; servant.face('side'); servant.sp = 1.1; await arrive(CENTRE, '走到清早的水邊');
  await tell(1, 2, { '我的僕人': () => { heaven(servant.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '我的靈賜給他': () => { arcOfLight([at(-3, -7), 9, -5], [servant.p.x, 2, -0.3], { high: 1, seconds: 2 }); play('chime'); }, '他不喧嚷': () => { setMood('still'); bg(walkTo(servant, at(0, -0.6), -0.3)); play('breath'); } });
  await tell(3, 4, { '壓傷的蘆葦': () => { servant.face('bow'); play('heart'); }, '他不折斷': () => { reed.setArt('bentreed:1'); glint(reed.p.x, 2.4, -0.3, '#d8ffa8', 40); play('chime'); }, '將殘的燈火': () => { bg(walkTo(servant, at(1.9, 3), -0.2).then(() => servant.face('bow'))); }, '他不吹滅': () => { later(0.8, () => { lamp.setArt('dimlamp:1'); bg(tween(2, t => { light.k = 0.1 + t * 0.9; })); play('fire'); glint(lamp.p.x + 0.5, 1.8, 0, '#ffe2a0', 30); }); }, '將公理傳開': 'flute', '他不灰心': () => { servant.face('up'); skyTo('dawn', 5); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function aLightToTheNations() {
  // 創造天空的那一位，拉著僕人的手說：你要作外邦人的光。監牢的門開了，坐在黑暗裡的人，用手遮著眼睛走出來
  prisonCell(CENTRE, { mood: 'grief', light: 0.4 }); const captives = exiles([[1.2, 1.6], [2.2, 3.2], [3.1, 4.8]], { z: -0.9 }); captives.forEach(person => person.face('sit')); const servant = folk(['man', [-1.8, -5], -0.5, 'linen'])[0], bright = glow(at(0, -0.4), 2, 0, () => bright.k, { c: '#ffe8b0', dist: 16, k: 26 }); bright.k = 0; servant.face('side'); servant.sp = 1; await arrive(CENTRE, '走進很暗的監牢');
  await tell(5, 6, { '鋪張穹蒼': 'star', '賜氣息': 'breath', '攙扶你的手': () => { heaven(servant.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '外邦人的光': () => { bg(tween(3, t => { bright.k = t; })); bg(walkTo(servant, at(0, -0.4), -0.5)); play('horn'); } });
  await tell(7, 9, { '開瞎子的眼': () => { captives[0].face('up'); glint(captives[0].p.x, 1.6, -0.6, '#ffffff', 40); play('chime'); }, '出牢獄': () => { play('creak'); play('clang'); captives.comfort('side'); }, '出監牢': () => { captives.forEach((person, index) => { person.sp = 1.2; later(index * 0.4, () => bg(walkTo(person, at(0.8 + index * 0.8, 0.8 + index * 1.3), -0.5, true))); }); play('step'); }, '這是我的名': 'thunder', '我將新事說明': () => { captives.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('harp'); } }, { endHold: 3 }); await close();
}

async function singANewSong() {
  // 船上的人唱，海島上的人唱，曠野的帳棚裡也唱，連山頂上的人都大聲喊。一首新的歌，從地的這一頭，唱到那一頭
  const water = harbour({ ...SKY.morning }, { mood: 'psalm', ship: at(3, 6), near: 1.6 }); void water; const crew = folk(['sailor', [-0.6, -1.8], -0.2, 'teal'], ['singerb', [0.4, -0.2], -0.3, 'sun'], ['cushite', [1.4, 1.4], -0.2, 'saffron'], ['maid', [-1.5, -3.4], -0.3, 'rose']); await arrive(CENTRE, '走到港口');
  await tell(10, 11, { '唱新歌': () => { crew.forEach(person => person.face('up')); tune([0, 2, 4, 7, 9, 7, 12, 9], 0.3); play('horn'); }, '從地極讚美他': () => { lightsRise(0, { count: 50, wide: fit(8, 18) }); play('harp'); } }, { endHold: 0.5 });
  const wild = await changeScene(() => { land('gold', 'arabia', 'psalm', { hill: 1.6, grass: 200, flowers: 0.1, trees: ['palm', 'acacia'] }); tentsBehind(at(1.4, 2), { count: fit(3, 5), z: -5 }); const singers3 = folk(['merchant', [-0.6, -1.8], -0.6, 'plum'], ['mother', [0.4, 0], -0.7, 'teal'], ['elder', [1.3, 1.6], -0.6, 'wool'], ['boy', [2.1, 3], -0.5, 'sky', 0.72]); singers3.forEach(person => person.face('pray')); standBy(CENTRE); return { singers3 }; });
  later(0.6, () => { tune([0, 4, 7, 9, 12, 9, 12], 0.3); cheer(wild.singers3, at(0.8, 0.8), { flowers: 30 }); });
  await tell(12, 13, { '傳揚他的頌讚': 'harp', '像勇士出去': () => { play('horn'); quake(0.2, 2); heaven(CENTRE, { rest: 0.4 }).pulse(5); }, '大聲吶喊': () => { play('thunder'); bolt(at(-5, -11)); }, '攻擊仇敵': 'drum' }, { endHold: 2.8 }); await close();
}

async function leadingTheBlind() {
  // 看不見的人排成一排，手搭著前面的人的肩膀，走一條從來沒走過的路。走著走著，黑的變亮，彎的變直
  land('night', 'mizpah', 'hold', { hill: 1, grass: 320, flowers: 0.1, trees: ['oak', 'olive'], stars: 0.6 }); const path = way((t, bend) => [at(-9, -16) + t * fit(18, 32), -1.5 + Math.sin(t * 9) * 1.1 * bend], { wide: 2, colour: '#d8b888' }), blind = exiles([[-1, -3], [-1.8, -4.4], [-2.6, -5.8], [-3.4, -7.2]], { z: -1 }); blind.forEach(person => { person.sp = 0.8; person.face('side'); }); await arrive(CENTRE, '走到彎彎的小路上');
  await tell(14, 15, { '閉口不言': () => { setMood('silent'); play('breath'); }, '現在我要喊叫': () => { setMood('hold'); play('thunder'); quake(0.24); bolt(at(5, 11)); }, '變為荒場': 'crash', '都乾涸': 'wind' });
  await tell(16, 17, { '不認識的道': () => { blind.forEach((person, index) => bg(walkTo(person, at(2.6 - index * 0.8, 4.4 - index * 1.4), -1))); play('step'); }, '使黑暗變為光明': () => { skyTo('morning', 5); bg(path.lit(1, 3)); play('light'); }, '使彎曲變為平直': () => { bg(path.straighten(0, 3)); play('rise'); }, '並不離棄他們': () => { blind.comfort('up'); blind.forEach(person => heart(person, { power: 1 }).beat()); play('harp'); }, '全然蒙羞': 'low' }, { endHold: 3 }); await close();
}

async function blindAndDeaf() {
  // 他們有眼睛，卻看不懂；有耳朵，卻沒聽進去。被搶的人坐在坑裡，沒有人說：還給他們。火在四周燒，他們也沒放在心上
  burntCity({ ...SKY.ash }, { centre: at(2, 3), mood: 'grief' }); const lost = exiles([[-0.6, -1.8], [0.3, -0.4], [1.2, 1], [2.1, 2.6]]), prophet = role('以賽亞', [-2, -4.8], { pose: 'side' }), flames = [[3.4, 6], [-3.4, -8.6]].map(spot => fire(at(...spot), -1.6, 1, 0.9, 1)); void flames; await arrive(CENTRE, '走到燒過的城裡');
  await tell(18, 21, { '你們這耳聾的': () => { prophet.named(2.2); prophet.face('side'); words(prophet, lost[1], 'good', { count: 18 }); play('horn'); }, '卻不領會': () => { lost.forEach(person => person.face('side')); play('low'); }, '卻不聽見': 'breath', '律法': () => { const scroll = thing('lawscroll:0', [-1.2, -3], -0.2, { scale: 0.6, y: 2.2, hidden: true, glow: 0.5 }); scroll.show(0.8, 'chime'); } });
  await tell(22, 25, { '被搶被奪': () => { lost.forEach(person => person.face('sit')); play('flute'); }, '說交還': 'wind', '誰肯側耳': () => { prophet.face('glum'); weep(prophet, 5); play('heart'); }, '我們所得罪的那位': 'thunder', '如火著起': () => { play('fire'); glint(at(3.4, 6), 2, -1.4, '#ff9040', 40); }, '他也不介意': () => { lost.forEach(person => person.face('glum')); play('low'); lightTree(42, { spot: [4.4, 9], z: -2.6 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [aBruisedReed, aLightToTheNations, singANewSong, leadingTheBlind, blindAndDeaf];
