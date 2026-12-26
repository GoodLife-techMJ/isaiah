// 以賽亞書第三十二章：避風所；安逸的婦女；平安的居所
import { Beast, R, bg, glint, later, petals, play, wind } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { desolateCity, wander } from './isaiahlands.js';
import { passingShadow } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, role, sparks, thing, words } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { inHands } from './land.js';
import { riverside } from './citadel.js';
import { grazing } from './ashheap.js';

async function shadowOfAGreatRock() {
  // 太陽烤著乾乾的地，走路的人快要走不動了。前面有一塊好大的石頭，影子又長又涼，石頭下面還有一條小溪。看不清的人看清了，說話結巴的人，唱出一整首歌
  land('scorch', 'paran', 'hold', { hill: 0.8, grass: 60, flowers: 0, trees: ['acacia', 'stump'] }); const rock = thing('boulder:0', [2.4, 4], -2, { scale: fit(1, 1.24) }), shade = passingShadow({ from: at(2, 3.4) - CENTRE, to: at(2, 3.4) - CENTRE, seconds: 999, wide: fit(3.6, 5.4), deep: 2.6, z: -0.4, dark: 0.4 }); void rock; void shade; const walkers = folk(['father', [-2.4, -6], -0.6, 'dim'], ['mother', [-3.2, -7.4], -0.7, 'dim'], ['boy', [-1.8, -4.8], -0.5, 'dim', 0.72]); walkers.forEach(person => { person.sp = 1.3; person.face('glum'); }); await arrive(CENTRE, '走到又熱又乾的地方');
  await tell(1, 4, { '憑公義行政': 'horn', '像避風所': () => { wind(60, 18); play('wind'); walkers.forEach((person, index) => bg(walkTo(person, at(1.4 + index * 0.9, 2.2 + index * 1.4), person.p.z))); }, '像河流在乾旱': () => { const stream = thing('stonepool', [0.2, -0.4], -1, { scale: fit(0.5, 0.64), hidden: true }); stream.show(1, 'splash'); }, '大磐石的影子': () => { walkers.forEach(person => { person.face('sit'); person.garb = 'teal'; heart(person, { power: 1 }).beat(); }); play('flute'); }, '耳必得聽聞': () => { walkers[0].face('up'); play('chime'); }, '說話通快': () => { walkers[2].face('pray'); tune([0, 2, 4, 7, 9, 12], 0.24); } }, { endHold: 0.7 });
  const street = await changeScene(() => { market('morning', 'salem', 'city', { stalls: [1, 3, 0, 2] }); const miser = folk(['wealthy', [2.6, 4.2], -0.7, 'purple'])[0], hungry = folk(['widow', [1.4, 1.8], -0.7, 'dim'], ['boy', [0.7, 0.7], -0.5, 'dim', 0.72]), noble = folk(['father', [-1, -2.8], -0.6, 'azure'])[0], sack = thing('sack', [3.3, 5.6], -0.5, { scale: 0.6 }); void sack; hungry.forEach(person => person.face('side')); miser.face('side', true); noble.face('side'); standBy(CENTRE); return { miser, hungry, noble }; });
  await tell(5, 8, { '不再稱為大方': () => { street.miser.face('side'); play('low'); }, '無食可吃': () => { street.hungry.forEach(person => person.face('glum')); }, '用謊言毀滅': () => words(street.miser, street.hungry[0], 'false', { count: 18 }), '高明人': () => { street.noble.sp = 1.8; bg(walkTo(street.noble, at(-0.2, -0.8), -0.6).then(() => { street.hungry.forEach((person, index) => later(index * 0.4, () => { person.face('side', true); inHands(person, 'bread', { scale: 0.4 }); heart(person, { power: 1.1 }).beat(); play('pop'); })); })); play('step'); }, '必永存': 'harp' }, { endHold: 2.8 }); await close();
}

async function womenAtEase() {
  // 花園裡的婦女靠著軟墊，什麼也不擔心。先知說：起來，聽我說。一年多以後，葡萄沒有了，花園長滿了荊棘，野驢在空空的宮殿裡睡覺
  land('gold', 'orchard', 'strings', { hill: 0.8, grass: 480, flowers: 0.9, trees: ['fig', 'cypress'] }); const ladies = folk(['lady', [0.8, 1], -0.7, 'rose'], ['princess', [1.8, 2.8], -0.8, 'purple'], ['maid', [2.8, 4.6], -0.7, 'sun']), basket = thing('cluster', [2.3, 3.8], -0.2, { scale: 0.5 }), prophet = role('以賽亞', [-1.4, -3.4], { pose: 'side' }); void basket; ladies.forEach(person => person.face('sit')); await arrive(CENTRE, '走進開滿花的園子');
  await tell(9, 12, { '起來聽': () => { prophet.named(2.2); prophet.face('up'); play('horn'); }, '必受騷擾': () => { ladies.forEach(person => person.face('side', true)); play('low'); }, '無葡萄可摘': () => { basket.hide(1); play('wind'); skyTo('dusk', 3); }, '要戰兢': () => { tremble(ladies, 0.05); }, '腰束麻布': () => { ladies.forEach(person => { person.garb = 'sack'; person.face('glum'); }); play('crack'); }, '搥胸哀哭': () => { weep(ladies[1], 5); play('flute'); } }, { endHold: 0.7 });
  const ruin = await changeScene(() => { desolateCity('mist', 'carmel', { mood: 'still', seed: 2 }); const donkeys = [0, 1].map(index => new Beast('donkey', at(0.8 + index * 1.8, 1 + index * 3), -0.9 - index * 0.4, { s: 0.84, flip: index === 1 })), sheep = grazing(['sheep', 'sheep', 'goat'], [[at(-1.2, -3), -0.9], [at(3.6, 7), -1], [at(-2, -5), -1.4]]); void sheep; const thorns = [[-0.4, -1.6], [2.4, 5.4]].map(spot => thing('thornhedge', spot, -1.6, { scale: 0.6, hidden: true })); standBy(CENTRE); return { donkeys, thorns }; });
  await tell(13, 14, { '荊棘蒺藜': () => { ruin.thorns.forEach((thorn, index) => later(index * 0.4, () => thorn.show(0.8, 'creak'))); }, '必被離棄': 'wind', '野驢所喜樂': () => { wander(ruin.donkeys, { reach: 0.8, speed: 0.4 }); play('step'); }, '羊群的草場': 'flute' }, { endHold: 2.8 }); await close();
}

async function habitationsOfPeace() {
  // 有什麼從很高很高的地方澆下來，像光，又像雨。曠野一片一片變綠，家家開著門，沒有人害怕。水邊有人撒種，牛和驢子在旁邊走來走去
  land('dusk', 'negev', 'still', { hill: 0.8, grass: 60, flowers: 0, trees: ['stump', 'acacia'] }); const sitter = folk(['elder', [0, -0.8], -0.7, 'wool'])[0]; sitter.face('up'); await arrive(CENTRE, '走到乾乾的曠野');
  await tell(15, 15, { '從上澆灌': () => { heaven(CENTRE, { rest: 0.6, width: 0.8 }).pulse(6); play('light'); for (let i = 0; i < 70; i++) later(i * 0.05, () => sparks().emit({ x: CENTRE + (R() - 0.5) * fit(9, 22), y: 9 - R(), z: -4 + R() * 4, vx: 0, vy: -3, life: 2.8, size: 0.09, color: '#ffe8b0', bright: 1.8 })); }, '變為肥田': () => { play('rise'); petals(60, CENTRE, 20, ['#c8f0a0', '#fff4c0', '#a8e088']); } }, { endHold: 0.4 });
  const farm = await changeScene(() => { riverside({ ...SKY.dawn }, { mood: 'psalm', wide: 4, near: 3, place: 'goodland', reeds: 8, grass: 520 }); const town = farTown(at(3, 7), -11, { scale: fit(0.5, 0.62), seed: 21 }); town.light(1); const family = folk(['father', [0.2, -0.2], -0.7, 'ochre'], ['mother', [1.2, 1.4], -0.8, 'teal'], ['girl', [2, 2.8], -0.5, 'sun', 0.72]), beasts = [new Beast('ox', at(3.4, 6.4), -1.2, { s: 0.9, flip: true }), new Beast('donkey', at(-2, -5.6), -1, { s: 0.84 })]; wander(beasts, { reach: 0.9, speed: 0.4 }); standBy(CENTRE); return { family }; }, { tint: '#fff4d8' });
  await tell(16, 18, { '公平要居在': () => { play('harp'); }, '必是平安': () => { farm.family.forEach(person => heart(person, { power: 1.1 }).beat()); play('heart'); }, '平靜的安歇所': () => { farm.family.slice(1).forEach(person => person.face('sit')); play('flute'); } });
  await tell(19, 20, { '要降冰雹': 'thunder', '撒種': () => { farm.family[0].face('side'); for (let i = 0; i < 24; i++) later(i * 0.08, () => glint(farm.family[0].p.x + 0.6 + R() * 2, 1.4, 0.2 + R() * 0.6, '#f0d898', 3)); play('pop'); lightTree(32, { spot: [4.4, 8.8], z: -2.2 }); }, '有福了': 'chime' }, { endHold: 6 }); await close(2);
}

export const SCENES = [shadowOfAGreatRock, womenAtEase, habitationsOfPeace];
