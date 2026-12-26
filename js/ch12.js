// 以賽亞書第十二章：我要稱謝你；歡然取水；普傳天下
import { P2, bg, glint, later, petals, play, splash } from './kit.js';
import { arcOfLight, lightTree, lightsRise } from './isaiahstage.js';
import { rainbow } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { birdFlight, gush, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { onHead } from './land.js';
import { cheer, rainfall } from './kingdom.js';
import { harpNotes } from './elah.js';
import { singers } from './choir.js';

async function iWillPraiseYou() {
  // 雨剛停，石頭路上還有水。一個人抬起頭，雲散開了，他拿起琴來：你的怒氣已經轉消，你又安慰了我
  land('storm', 'salem', 'still', { hill: 0.9, grass: 420, flowers: 0.3, trees: ['olive', 'olive'] }); farTown(at(4, 8), -12, { scale: 0.62, seed: 4 }); const rain = rainfall(), man = role('彈琴的', [1, 1.4], { pose: 'glum', label: '' }), friend = folk(['mother', [2.2, 3.2], -0.9, 'teal'], ['boy', [2.9, 4.4], -0.7, 'sky', 0.72]); rain.fall(0.7, 0.2); friend.forEach(person => person.face('glum')); await arrive(CENTRE, '走進小雨裡');
  await tell(1, 2, { '我要稱謝你': () => { man.face('up'); play('breath'); }, '卻已轉消': () => { rain.fall(0, 2); skyTo('gold', 4); play('light'); }, '安慰了我': () => { heaven(man.p.x, { rest: 0.4 }).pulse(4); heart(man, { power: 1.2 }).beat(); friend.forEach(person => person.face('up')); }, '是我的拯救': () => { man.face('harp'); harpNotes(man); play('harp'); }, '是我的詩歌': () => { tune([0, 2, 4, 7, 9, 7, 4, 7], 0.36); bg((P2() ? rainbow(CENTRE - 1, 2.6, -46, 13, { w: 3.4, px: 0.2, base: 0 }) : rainbow(CENTRE, -13, -46, 24, { w: 4, px: 0.2, base: 0 })).form(4)); } }, { endHold: 3 }); await close();
}

async function drawWaterWithJoy() {
  // 山腳下有一口泉，水一直湧出來。大家提著水罐跑過來，打滿了水，潑在彼此身上，又笑又唱
  land('morning', 'jordan', 'psalm', { hill: 0.7, grass: 480, flowers: 0.6, trees: ['willow', 'palm'] }); const spring = thing('wellspring', [1.6, 2.4], -1.6, { scale: fit(0.8, 0.94) }), pool = thing('stonepool', [1.6, 2.4], -0.9, { scale: fit(0.6, 0.72) }), group = folk(['maid', [-1.4, -3.4], -0.6, 'rose'], ['mother', [-2.2, -4.8], -0.8, 'teal'], ['girl', [-2.9, -6], -0.5, 'sun', 0.72], ['youth', [4.4, 8], -0.6, 'moss'], ['elder', [5.2, 9.4], -0.8, 'wool']); void pool; group.slice(0, 2).forEach(person => onHead(person, 'waterjug', { scale: 0.4 })); group.forEach((person, index) => person.face('side', index > 2)); const water = gush(spring.p.x, 1.6, -1.4); void water; await arrive(CENTRE, '走到泉水旁邊');
  await tell(3, 3, { '救恩的泉源': () => { glint(spring.p.x, 2.4, -1.4, '#c8f0ff', 60); play('splash'); group.forEach((person, index) => { person.sp = 3; bg(walkTo(person, [at(0.4, 0.8), at(-0.4, -0.6), at(1, 1.4), at(2.6, 4), at(3.4, 5.4)][index], person.p.z, index > 2)); }); }, '歡然取水': () => { for (let i = 0; i < 5; i++) later(i * 0.4, () => { splash(spring.p.x, -0.6, 30, 1.6); play('splash'); }); group.forEach((person, index) => later(index * 0.2, () => person.face('up'))); } });
  await tell(4, 4, { '當稱謝耶和華': () => { cheer(group, CENTRE, { flowers: 30 }); play('horn'); }, '傳揚在萬民中': () => { [0, 1, 2].forEach(index => birdFlight([spring.p.x, 3, -1.4], [at(-7 + index * 7, -13 + index * 13), 7, -7], { seconds: 3.4, scale: 0.7 })); play('bird'); }, '已被尊崇': () => { skyTo('glory', 3); play('harp'); } }, { endHold: 2.8 }); await close();
}

async function madeKnownInAllTheEarth() {
  // 天黑了，錫安的居民站在城牆前面唱歌。歌聲變成一點一點的光，飛過一座山又一座山，遠遠近近的窗戶都亮了起來
  land('dusk', 'salem', 'strings', { hill: 1, grass: 380, flowers: 0.3, trees: ['olive', 'olive'], stars: 1 }); const towns = [[0.4, 0.4, 0.74, 4], [-4, -9.4, 0.4, 11], [4.6, 10, 0.44, 17]].map(([phone, wide, scale, seed]) => farTown(at(phone, wide), -10 - seed * 0.2, { scale: fit(scale * 0.8, scale), seed, houses: 5 })), choir = singers(at(0.8, 1.2), { count: fit(5, 9), spacing: fit(0.9, 1.3), z: -1.2 }); towns.forEach(town => town.dark(0.1)); await arrive(CENTRE, '走到城牆前面');
  await tell(5, 6, { '唱歌': () => { tune([0, 4, 7, 9, 12, 9, 7, 4], 0.34); choir.forEach?.(person => person.face?.('up')); lightsRise([0.8, 1.2], { count: 60, wide: fit(5, 11), seconds: 4 }); }, '普傳天下': () => { towns.forEach((town, index) => later(index * 0.8, () => { arcOfLight([at(0.8, 1.2), 3, -1], [town.x, 3, town.z], { high: 3, seconds: 1.4 }); later(1.4, () => { town.light(1.2); play('chime'); }); })); }, '揚聲歡呼': () => { play('horn'); play('cymbal'); petals(50, CENTRE, 16); }, '乃為至大': () => { heaven(at(0.4, 0.4), { z: -8, rest: 0.3 }).pulse(4); play('light'); later(1, () => lightTree(12, { spot: [-1.8, -4.6], z: -2 })); } }, { endHold: 7 }); await close(2.2);
}

export const SCENES = [iWillPraiseYou, drawWaterWithJoy, madeKnownInAllTheEarth];
