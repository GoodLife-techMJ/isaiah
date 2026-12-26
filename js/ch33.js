// 以賽亞書第三十三章：每早晨；大路荒涼；誰能同住；王的榮美
import { Actor, G, bg, fire, glint, groundAt, later, lerp, onUpdate, play, wind } from './kit.js';
import { holyMount, lightTree } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { chaffWind, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { wither } from './psalmseasons.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { palaceRoof, riverside } from './citadel.js';
import { quake } from './battle.js';

async function everyMorning() {
  // 天剛亮，城裡的人站在屋頂上禱告：求你每早晨作我們的膀臂。一聲大響，敵人全跑了；掉在地上的東西，像蝗蟲吃過一樣，被大家撿得乾乾淨淨
  palaceRoof({ ...SKY.dawn }, { mood: 'hold', centre: CENTRE }); const people2 = folk(['elder', [0, -0.8], -0.7, 'wool'], ['mother', [1, 0.8], -0.8, 'teal'], ['boy', [1.7, 2], -0.5, 'sky', 0.72], ['father', [2.6, 3.6], -0.8, 'ochre']); people2.forEach(person => person.face('pray')); await arrive(CENTRE, '走上清早的屋頂');
  await tell(1, 3, { '毀滅人的': 'low', '施恩於我們': () => { heaven(at(1.2, 1.2), { rest: 0.5 }).pulse(4); play('light'); }, '作我們的膀臂': () => { people2.forEach((person, index) => later(index * 0.2, () => heart(person, { power: 1 }).beat())); skyTo('morning', 4); play('harp'); }, '響聲一發': () => { quake(0.24); play('thunder'); play('horn'); }, '列國四散': 'step' }, { endHold: 0.6 });
  const field = await changeScene(() => { land('morning', 'shephelah', 'light', { hill: 1, grass: 420, flowers: 0.2, trees: ['olive', 'oak'] }); const loot = ['goldshield', 'sack', 'spicejars', 'goldvessel', 'bundle', 'ingots'].slice(0, fit(4, 6)).map((name, index) => thing(name, [-0.8 + index * 1.3, -2 + index * 2], -0.4, { scale: 0.5 })), gatherers = folk(['youth', [-1.8, -5], 0, 'moss'], ['maid', [4.4, 9], 0, 'rose']); standBy(CENTRE); return { loot, gatherers }; });
  await tell(4, 6, { '好像螞蚱': () => { play('wind'); }, '蹦在其上': () => { bg(walkTo(field.gatherers[0], at(1.4, 2), 0)); bg(walkTo(field.gatherers[1], at(2.2, 3.6), 0, true)); field.loot.forEach((item, index) => later(0.4 + index * 0.4, () => { play('pop'); item.hide(0.4); })); }, '居在高處': () => { heaven(at(1.4, 2), { rest: 0.4 }).pulse(4); play('light'); }, '智慧和知識': 'chime', '為至寶': () => { const treasure = thing('gemchest', [1.8, 2.8], -0.8, { scale: 0.8, hidden: true, glow: 0.4 }); treasure.show(1, 'chime'); glint(at(1.8, 2.8), 2, -0.4, '#ffe8b0', 50); field.gatherers.forEach(person => person.face('up')); } }, { endHold: 2.8 }); await close();
}

async function theHighwaysLieWaste() {
  // 去求和的使臣，一路哭著回來。大路上一個人也沒有，連黎巴嫩的樹也枯了。上帝說：現在，我要起來
  land('dusk', 'cedars', 'grief', { hill: 1.4, grass: 160, flowers: 0, trees: [] }); const trees = [[-3.4, -9], [3.4, 5.4], [4.8, 10]].map((spot, index) => { const tree = new Actor('veg:cedar', at(...spot), -3 - index * 0.5, { scale: fit(0.8, 1), sway: 0.01 }); return tree; }); way(t => [at(-9, -16) + t * fit(18, 32), -0.4 + Math.sin(t * 7) * 0.3], { wide: 1.4, colour: '#a08868', power: 0.7 }); const envoys = folk(['officer', [2.4, 4], -0.7, 'teal'], ['scribe', [3.4, 5.6], -0.8, 'sky']); envoys.forEach(person => person.face('glum')); await arrive(CENTRE, '走到空空的大路上');
  await tell(7, 9, { '哀號': () => { envoys.forEach((person, index) => { weep(person, 6); person.sp = 1; bg(walkTo(person, at(0.6 + index * 0.9, 0.6 + index * 1.6), person.p.z, true)); }); play('flute'); }, '大路荒涼': () => { wind(50, 18); play('wind'); }, '羞愧枯乾': () => { trees.forEach((tree, index) => later(index * 0.4, () => bg(wither(tree, 2.4, { colour: '#a88858', left: 0.8 })))); play('low'); }, '沙崙像曠野': 'breath' });
  await tell(10, 13, { '現在我要起來': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('horn'); quake(0.24, 2.4); skyTo('blaze', 2.4); }, '要生的是碎秸': () => { chaffWind(CENTRE, { seconds: 3 }); }, '在火中焚燒': () => { const thorn = thing('thornhedge', [3.4, 6.4], -1, { scale: 0.6 }); fire(thorn.p.x, -0.8, 1.2, 1.1, 1); play('fire'); }, '承認我的大能': () => { envoys.forEach(person => person.face('up')); play('thunder'); } }, { endHold: 2.8 }); await close();
}

async function whoCanDwellWithFire() {
  // 一大片火，熱得沒有人敢靠近。大家問：誰能住在火旁邊呢？有一個人走過去：他不說謊，不收錢，不看壞事。他走上高高的磐石，那裡有餅，也有水
  land('blaze', 'horeb', 'still', { hill: 1.2, grass: 40, flowers: 0, trees: [] }); const flames = [-3.6, -2.2, -0.8, 0.6, 2, 3.4].slice(0, 6).map((dx, index) => fire(at(dx * 0.8, dx * 1.9), -5 - index % 2 * 0.5, 0.8, 1.7, 1)); void flames; const afraid = folk(['wealthy', [-1.2, -3], -0.6, 'purple'], ['judge', [-0.4, -1.6], -0.7, 'ash'], ['prince', [-2, -4.6], -0.7, 'crimson']), upright = folk(['father', [1, 1.4], -0.6, 'linen'])[0], rock = thing('boulder:0', [3.6, 6.6], -1.6, { scale: fit(0.7, 0.9) }); afraid.forEach(person => person.face('side')); upright.face('side'); await arrive(CENTRE, '走到很大的火前面');
  await tell(14, 14, { '都懼怕': () => { tremble(afraid, 0.06); play('low'); }, '誰能與吞滅的火': () => { play('fire'); afraid.forEach(person => person.face('bow')); }, '誰能與永火': 'thunder' });
  await tell(15, 16, { '行事公義': () => { upright.face('up'); heart(upright, { power: 1.3 }).beat(); play('chime'); }, '不受賄賂': () => { const coin = thing('goldlump', [0.4, 0.4], -0.3, { scale: 0.5, y: 1.4 }); bg(coin.to(at(-0.4, -1.2), 0.76, 0.6)); play('clang'); }, '必居高處': () => { upright.sp = 1.6; const base = rock.p.x; bg(walkTo(upright, base - fit(0.4, 0.4), -1.4).then(() => { const top = groundAt(base, -1.6) + fit(1.9, 2.5); let up = 0; const from = upright.p.y; onUpdate(dt => { up = Math.min(1, up + dt); upright.p.y = lerp(from, top, up); }); upright.face('down'); play('rise'); })); play('step'); }, '糧必不缺乏': () => { thing('bread', [2.6, 4.6], -0.4, { scale: 0.5, hidden: true }).show(0.6, 'pop'); }, '水必不斷絕': () => { thing('waterjug', [2, 3.6], -0.4, { scale: 0.5, hidden: true }).show(0.6, 'splash'); skyTo('dawn', 3); play('harp'); } }, { endHold: 3 }); await close();
}

async function theKingInHisBeauty() {
  // 從高處看出去，好遠好遠都是平安的地方。錫安像一頂不會再拆的帳棚，繩子一根也沒有斷。寬寬的河上沒有戰船，住在這裡的人，再也不說「我病了」
  land('dawn', 'salem', 'light', { hill: 1, grass: 460, flowers: 0.5, trees: ['olive', 'fig'] }); const mount = holyMount([2.6, 5], -9.6, { scale: fit(0.76, 0.94) }), lookers = folk(['mother', [-0.8, -2.2], -0.6, 'teal'], ['boy', [0, -0.8], -0.5, 'sky', 0.74], ['elder', [-1.6, -3.8], -0.7, 'wool']); lookers.forEach(person => person.face('up')); await arrive(CENTRE, '走到看得很遠的地方');
  await tell(17, 19, { '王的榮美': () => { mount.shine(4, 1); play('light'); lookers.forEach(person => heart(person, { power: 1.2 }).beat()); }, '遼闊之地': () => { skyTo('morning', 4); play('horn'); }, '平貢銀的': 'low', '數戍樓的': 'breath', '強暴的民': () => { const gone = shades([['officer', at(3.6, 7), -1.6], ['officer', at(4.4, 8.4), -1.8]]); gone.forEach(person => person.leave(1.6)); play('wind'); } }, { endHold: 0.6 });
  const camp = await changeScene(() => { riverside({ ...SKY.gold }, { mood: 'rest', wide: 9, near: 0.8, place: 'salem', reeds: 6, grass: 460 }); const tent = new Actor('tent:2', at(2, 3.6), -9.4, { scale: fit(1.1, 1.4) }), lame = folk(['man', [-1.6, -4], 0.2, 'dim'])[0], sick = folk(['woman', [0.4, 0.2], 0.1, 'dim'])[0], friends = folk(['father', [1.4, 1.8], 0.1, 'ochre'], ['girl', [2.2, 3.2], 0.2, 'sun', 0.72]); sick.face('sit'); lame.face('glum'); standBy(CENTRE, { lane: 2, up: [4.2, 3.4], pitch: 12 }); return { tent, lame, sick, friends }; });
  await tell(20, 22, { '安靜的居所': 'flute', '橛子永不拔出': () => { play('thud'); glint(camp.tent.p.x, 3, -4.6, '#ffe8b0', 40); }, '江河寬闊': 'splash', '是審判我們的': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('horn'); }, '是我們的王': () => { camp.friends.forEach(person => person.face('pray')); play('light'); } });
  await tell(23, 24, { '繩索鬆開': () => { const ship = new Actor('ship', at(-3.4, -8.4), -5, { y: 0, scale: fit(0.4, 0.5), sink: 0, shadow: false }); ship.mesh.rotation.z = 0.12; onUpdate(() => { ship.p.y = Math.sin(G.time) * 0.08; }); play('creak'); }, '瘸腿的': () => { camp.lame.sp = 3; bg(walkTo(camp.lame, at(-0.6, -1.6), 0.2)); inHands(camp.lame, 'goldvessel', { scale: 0.4 }); play('step'); }, '我病了': () => { camp.sick.garb = 'rose'; camp.sick.face('up'); heart(camp.sick, { power: 1.3 }).beat(); play('heart'); }, '都赦免了': () => { play('harp'); camp.friends.forEach(person => person.face('up')); lightTree(33, { spot: [3.8, 7.6], z: -0.8 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [everyMorning, theHighwaysLieWaste, whoCanDwellWithFire, theKingInHisBeauty];
