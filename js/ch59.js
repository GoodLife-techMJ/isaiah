// 以賽亞書第五十九章：蜘蛛網；摸索牆壁；誠實仆倒；公義的鎧甲；救贖主來到
import { Actor, bg, glint, later, lerp, play, setMood, tween, wind } from './kit.js';
import { arcOfLight, greatLight, holyMount, lightTree } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, raise, thing, words } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { bolt } from './citadel.js';
import { stoneHall } from './palace.js';

async function spidersWebs() {
  // 不是上帝的手太短，是我們的罪，像一道牆擋在中間。他們孵出來的是毒蛇的蛋，織出來的是蜘蛛網，連一件衣服也做不成
  stoneHall({ hemiI: 0.7, keyI: 0.6 }, { lamp: at(-2.6, -5), mood: 'grief' }); const web = thing('spiderweb', [2, 3.4], -2.2, { scale: fit(0.54, 0.66), y: fit(2.6, 1.8) }), eggs = thing('snakeegg:0', [0.4, 0.2], -0.5, { scale: 0.7 }), liars = shades([['judge', at(1.4, 1.8), -0.9], ['scoundrel', at(2.6, 4.2), -1], ['wealthy', at(3.5, 6), -0.9]]); void web; await arrive(CENTRE, '走進結了蜘蛛網的大廳');
  await tell(1, 4, { '並非縮短': () => { heaven(at(-1.6, -4), { rest: 0.4 }).pulse(5); play('light'); }, '隔絕': () => { const wall = new Actor('courtwall', at(0.2, 0), -3.4, { y: 0.72, scale: fit(0.3, 0.36), sink: 0, shadow: false }); wall.mesh.visible = false; bg(raise(wall, 1.4)); play('thud'); }, '嘴唇說謊言': () => { words(liars[0], liars[1], 'false', { count: 20 }); play('low'); }, '都倚靠虛妄': 'breath' });
  await tell(5, 8, { '毒蛇蛋': () => { glint(eggs.p.x, 1.4, -0.3, '#c8e0a0', 14); play('pop'); }, '必出蝮蛇': () => { eggs.setArt('snakeegg:1'); play('crack'); }, '不能成為衣服': () => { bg(tween(2, t => { web.mesh.rotation.z = Math.sin(t * 12) * 0.05; })); play('wind'); }, '奔跑行惡': 'step', '修彎曲的路': () => { liars.forEach(person => person.face('side')); play('low'); } }, { endHold: 2.8 }); await close();
}

async function gropingAlongTheWall() {
  // 他們說：我們在等光，等到的是黑暗。中午的太陽下，還是摸著牆壁走，像看不見的人，一直絆倒。聲音像熊在吼，又像鴿子在哭
  land('ash', 'salem', 'hold', { hill: 1, grass: 160, flowers: 0, trees: ['stump', 'olive'] }); [-1.5, -0.5, 0.5, 1.5].forEach(step => new Actor('courtwall', CENTRE + step * fit(6, 8), -1.9, { y: 0.72, scale: fit(0.5, 0.62), sink: 0, shadow: false })); const blind = exiles([[-0.6, -1.8], [0.4, 0], [1.4, 1.8], [2.4, 3.6]], { z: -0.9 }); blind.forEach(person => { person.sp = 0.6; person.face('side'); }); await arrive(CENTRE, '走到一道長長的牆邊');
  await tell(9, 11, { '卻是黑暗': () => { skyTo('deepnight', 3, { stars: 0 }); play('low'); }, '摸索牆壁': () => { blind.forEach(person => bg(walkTo(person, person.p.x + fit(0.8, 1.8), person.p.z))); play('step'); }, '晌午絆腳': () => { blind[2].face('bow'); play('thud'); }, '咆哮如熊': 'roar', '哀鳴如鴿': () => { play('bird'); blind.forEach(person => person.face('glum')); }, '卻遠離我們': 'wind' });
  await tell(12, 13, { '我們都知道': () => { blind.forEach((person, index) => later(index * 0.3, () => person.face('bow'))); play('flute'); }, '隨即說出': 'low' }, { endHold: 3 }); await close();
}

async function truthHasFallen() {
  // 街上，誠實跌倒了，沒有人扶它；正直站在城門外，進不來。上帝看見了，心裡很難過
  cityGate({ ...SKY.dusk }, { centre: at(3.4, 6.4), elders: 0, extras: false, mood: 'grief' }); const truth = folk(['maid', [0.8, 0.8], -0.5, 'linen'])[0], far = folk(['judge', [-2, -5], -1.4, 'linen'])[0]; truth.face('side'); far.face('side'); await arrive(CENTRE, '走到城門口的街上');
  await tell(14, 15, { '公義站在遠處': () => { far.face('glum'); play('breath'); }, '在街上仆倒': () => { truth.face('bow'); play('thud'); stirDust(truth.p.x, 20, 1.6); passAcross([['wealthy', 'purple'], ['man', 'ochre'], ['lady', 'rose']], { speed: 2.4, gap: 1.4, z: 0.4 }); }, '不得進入': 'creak', '反成掠物': 'low', '沒有公平': () => { heaven(truth.p.x, { rest: 0.4 }).pulse(4); play('thunder'); } }, { endHold: 3 }); await close();
}

async function armourOfRighteousness() {
  // 沒有人出來幫忙。於是上帝自己來了：公義是祂的鎧甲，拯救是祂的頭盔。從太陽落下的地方到太陽升起的地方，大家都抬起頭來
  land('storm', 'twomountains', 'war', { hill: 2, grass: 300, flowers: 0, trees: ['oak', 'stump'] }); const helpless = exiles([[-0.8, -2.4], [0, -0.8], [2.8, 4.8]]), light = heaven(at(1.4, 1.8), { rest: 0.2 }); await arrive(CENTRE, '走到沒有人幫忙的山谷');
  await tell(16, 17, { '無人拯救': () => { setMood('silent'); play('wind'); }, '自己的膀臂': () => { setMood('hold'); light.pulse(6); play('thunder'); play('light'); }, '公義為鎧甲': () => { const plate = thing('lightarmour:0', [0.6, 0.6], -1.2, { scale: fit(0.62, 0.72), y: fit(3.6, 3), hidden: true }); plate.show(1.4, 'clang'); glint(plate.p.x, 4.4, -1, '#ffe8b0', 60); }, '拯救為頭盔': () => { const helmet = thing('lightarmour:1', [2.6, 3.8], -1.2, { scale: fit(0.62, 0.72), y: fit(3.8, 3.2), hidden: true }); helmet.show(1.4, 'clang'); glint(helmet.p.x, 4.2, -1, '#ffe8b0', 60); play('horn'); }, '熱心為外袍': () => { greatLight(at(1.4, 1.8), { z: -13, wide: fit(16, 30), high: fit(13, 10) }).to(0.9, 3); play('fire'); } });
  await tell(18, 19, { '施行報應': () => { bolt(at(-4, -9)); play('thunder'); }, '從日落之處': () => { helpless.comfort('up'); skyTo('dusk', 3); }, '從日出之地': () => { skyTo('dawn', 3); play('harp'); }, '急流的河水': () => { wind(80, 22); play('bigsplash'); } }, { endHold: 3.2 }); await close();
}

async function aRedeemerComesToZion() {
  // 天亮的時候，城門開了。大家擠在門口，看著遠遠的路。祂說：我給你的話，不會離開你的口，也不會離開你孩子的口，永遠都不會
  land('night', 'salem', 'light', { hill: 1, grass: 420, flowers: 0.3, trees: ['olive', 'olive'], stars: 1 }); const mount = holyMount([2.8, 5.6], -9, { scale: fit(0.74, 0.92) }), path = way(t => [lerp(at(-8, -16), at(2.8, 5.6), t), lerp(-0.6, -8, t ** 1.6)], { wide: 1.8 }), family = folk(['elder', [0.8, 0.8], -0.6, 'wool'], ['father', [1.6, 2.2], -0.7, 'azure'], ['boy', [2.3, 3.4], -0.5, 'sky', 0.74]), coming = heaven(at(-7, -15), { rest: 0.5, z: -1 }); family.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到通往錫安的路上');
  await tell(20, 20, { '救贖主來到': () => { bg(path.lit(1, 4)); arcOfLight([at(-8, -16), 1.6, -0.6], [at(-0.4, -1.4), 1.6, -0.8], { high: 0.6, seconds: 3, size: 0.22 }); coming.pulse(5); play('light'); play('horn'); skyTo('dawn', 6); } });
  await tell(21, 21, { '所立的約': 'chime', '傳給你的話': () => { family.forEach(person => person.face('up')); words(family[0], family[1], 'good', { count: 20 }); play('flute'); }, '你後裔與你後裔': () => { words(family[1], family[2], 'good', { count: 20 }); heart(family[2], { power: 1.2 }).beat(); play('heart'); }, '直到永遠': () => { mount.shine(4, 1); play('harp'); lightTree(59, { spot: [-3.4, -9], z: -2.6 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [spidersWebs, gropingAlongTheWall, truthHasFallen, armourOfRighteousness, aRedeemerComesToZion];
