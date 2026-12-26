// 以賽亞書第四章：七個女人；耶和華發生的苗；白日的煙雲、黑夜的火光
import { bg, glint, later, petals, play, splash, wind } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { flowerField } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { arcOfLight } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, village } from './town.js';
import { inHands } from './land.js';
import { rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { gloryCloud } from './temple.js';

async function letUsBeCalledByYourName() {
  // 打過仗的城，男人只剩下幾個。七個女子圍著一個人：糧食我們自己有，衣服我們自己有，只求你讓我們歸在你的名下
  village({ ...SKY.dust, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const man = folk(['man', [2.4, 3], -0.7, 'ochre'])[0], women = folk(...['maid', 'widow', 'woman', 'mother', 'girl', 'maid', 'woman'].map((kind, index) => [kind, [-2.4 + index * 0.66, -5.4 + index * 1.1], -0.5 - index % 3 * 0.35, ['rose', 'dim', 'teal', 'plum', 'sun', 'lilac', 'moss'][index]])); man.face('side', true); women.forEach(person => person.face('side')); await arrive(CENTRE, '走進安靜的街道');
  await tell(1, 1, { '七個女人': () => { women.forEach((person, index) => later(index * 0.16, () => bg(walkTo(person, person.p.x + fit(0.6, 1), person.p.z)))); play('step'); }, '吃自己的食物': () => { women.slice(0, 3).forEach(person => inHands(person, 'bread', { scale: 0.4 })); play('pop'); }, '穿自己的衣服': 'breath', '歸你名下': () => { women.forEach(person => person.face('bow')); man.face('glum'); play('flute'); }, '我們的羞恥': 'heart' }, { endHold: 2.8 }); await close();
}

async function theBranchOfTheLord() {
  // 燒過的地裡，長出一根很小的苗。越長越高，開了花，地上的果子也都熟了。留下來的人，名字一個一個寫在冊子上
  land('dawn', 'burnt', 'still', { hill: 0.8, grass: 120, flowers: 0, trees: ['stump', 'stump'], stars: 0.5 }); const shoot = thing('streamtree:0', [1.6, 2.4], -1.8, { scale: fit(0.6, 0.74), hidden: true }), meadow = flowerField({ kinds: ['white', 'rose', 'crocus'], open: 0, grown: 0.05, count: fit(120, 220), clear: [[0.6, 2.8, -2.6, 0]] }), left = folk(['mother', [-1.8, -3.4], -0.8, 'dim'], ['father', [-0.8, -2], -0.9, 'sack'], ['girl', [-0.1, -0.8], -0.6, 'dim', 0.72]); left.forEach(person => person.face('side')); await arrive(CENTRE, '走到燒過的田裡');
  await tell(2, 2, { '發生的苗': () => { shoot.show(1.6, 'rise'); glint(shoot.p.x, 1.4, -1.6, '#e8ffb0', 40); play('light'); }, '華美尊榮': () => { shoot.setArt('streamtree:1'); play('chime'); skyTo('morning', 4); }, '地的出產': () => { meadow.grow(1, 3); meadow.bloom(1, 4); later(0.8, () => shoot.setArt('streamtree:2')); }, '榮華茂盛': () => { shoot.setArt('streamtree:3'); petals(50, shoot.p.x, 8); play('harp'); } });
  const names = thing('openscroll', [3.6, 6], -0.8, { scale: 0.7, hidden: true });
  await tell(3, 4, { '公義的靈': () => { heaven(at(-0.9, -2), { rest: 0.4 }).pulse(3); play('light'); }, '污穢洗去': () => { splash(at(-0.9, -2), -0.6, 30, 1.4); play('splash'); left.forEach((person, index) => { person.garb = ['teal', 'linen', 'sun'][index]; person.face('up'); }); }, '剩在錫安': () => { names.show(1); }, '生命冊上記名': () => { left.forEach((person, index) => later(index * 0.7, () => { play('scribble'); arcOfLight([person.p.x, 1.8, 0], [names.p.x, 1.6, -0.6], { high: 1.6, seconds: 1 }); heart(person, { power: 1 }).beat(); })); }, '必稱為聖': 'chime' }, { endHold: 3 }); await close();
}

async function cloudByDayFireByNight() {
  // 錫安山上，白天有一朵雲遮著太陽，夜裡有火光照著全城。風雨來了，山上有一座亭子，每個人都躲得進去
  land('scorch', 'salem', 'light', { hill: 1, grass: 360, flowers: 0.2, trees: ['olive', 'olive'] }); const town = farTown(at(1.4, 2), -9, { scale: fit(0.66, 0.86), wings: fit(1, 2), houses: fit(5, 8), seed: 4 }), cloud = gloryCloud(CENTRE, { width: fit(9, 17), high: 2.4 }), shelter = thing('booth', [1.6, 2.6], -1.4, { scale: fit(0.86, 1), hidden: true }), group = folk(['father', [-1.4, -3], -0.7, 'ochre'], ['mother', [-2.2, -4.2], -0.8, 'teal'], ['boy', [-0.7, -1.8], -0.5, 'sky', 0.72], ['elder', [-3, -5.4], -0.9, 'wool']); group.forEach(person => person.face('glum')); await arrive(CENTRE, '走上錫安山');
  await tell(5, 5, { '錫安全山': () => { cloud.to(0.6, 2); play('light'); group.forEach(person => person.face('up')); skyTo('mist', 3); }, '白日有煙雲': 'breath', '黑夜有火焰': () => { skyTo('night', 2.6, { stars: 1 }); town.light(1.4); const pillar = heaven(at(1.4, 2), { z: -8, rest: 0.16 }); pillar.pulse(5); play('fire'); glint(at(1.4, 2), 6, -7.6, '#ffb050', 60); }, '必有遮蔽': () => { arcOfLight([at(-5, -10), 3, -2], [at(5, 10), 3, -2], { high: fit(4, 3.4), seconds: 2 }); play('harp'); } });
  const rain = rainfall();
  await tell(6, 6, { '必有亭子': () => { skyTo('scorch', 2); shelter.show(1.2, 'rise'); cloud.to(0.2, 2); }, '得蔭避暑': () => { group.forEach((person, index) => { person.sp = 2.6; later(index * 0.2, () => bg(walkTo(person, at(0.7 + index * 0.6, 1.4 + index * 0.8), -1 + index * 0.1).then(() => person.face('sit')))); }); }, '狂風暴雨': () => { skyTo('storm', 1.6); rain.fall(1, 1.4); play('thunder'); bolt(at(-5, -9)); wind(60, 24); later(3, () => { rain.fall(0, 2); skyTo('gold', 3); lightTree(4, { spot: [-2, -4.6], z: -3 }); }); } }, { endHold: 9 }); await close(2);
}

export const SCENES = [letUsBeCalledByYourName, theBranchOfTheLord, cloudByDayFireByNight];
