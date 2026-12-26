// 以賽亞書第三十一章：馬匹和車輛；獅子和雀鳥；歸向他
import { Actor, Beast, bg, glint, later, play, setMood, tween } from './kit.js';
import { arcOfLight, lightTree, signalFlag } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { birdFlight, shades, skyTo } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { bonfire, farTown, village } from './town.js';
import { inHands } from './land.js';
import { saulsCamp } from './kingdom.js';
import { quake } from './battle.js';

async function horsesAndChariots() {
  // 埃及的戰車排得好長，大家看得眼睛發亮。可是馬只是馬，輪子只是輪子。一隻看不見的手一伸，車翻了，靠著車的人也跟著跌倒
  land('scorch', 'nile', 'war', { hill: 0.5, grass: 120, flowers: 0, trees: ['palm', 'palm'] }); new Actor('pyramid', at(-3.6, -9.6), -11, { scale: fit(0.5, 0.62), sink: 0.1, shadow: false }); const teams = [0, 1].map(index => { const x = at(1.8 + index * 2.2, 3 + index * 4.4), cart = new Actor('chariot', x, -1.5 - index * 0.5, { scale: 0.62 }), horse = new Beast('horse', x + fit(1, 1.7), -1.5 - index * 0.5, { s: 0.9 }); return { cart, horse }; }), driver = folk(['egypt', [0.8, 1.2], -0.8, 'linen'])[0], asker = folk(['officer', [-0.6, -1.6], -0.7, 'teal'])[0]; asker.face('pray'); driver.face('side', true); await arrive(CENTRE, '走到埃及的戰車旁邊');
  await tell(1, 1, { '下埃及': 'step', '倚靠甚多的車輛': () => { asker.face('side'); teams.forEach(team => glint(team.cart.p.x, 2, -1.2, '#ffe08a', 24)); play('clang'); }, '強壯的馬兵': 'rumble', '不仰望以色列的聖者': () => { heaven(at(-2.6, -6), { rest: 0.4 }).pulse(4); play('breath'); } });
  await tell(2, 3, { '耶和華有智慧': 'chime', '不過是人': () => { driver.face('glum'); play('low'); }, '一伸手': () => { arcOfLight([at(-6, -13), 9, -4], [at(3, 5.6), 1.4, -1.5], { high: 1, seconds: 1 }); play('light'); later(1, () => { quake(0.3); play('crash'); teams.forEach(team => { bg(tween(0.6, t => { team.cart.mesh.rotation.z = -1.2 * t; })); stirDust(team.cart.p.x, 30, 2); team.horse.sp = 5; bg(team.horse.go(at(13, 24), -2)); }); }); }, '也必跌倒': () => { asker.face('sit'); driver.face('sit'); play('thud'); } }, { endHold: 2.8 }); await close();
}

async function lionAndBirds() {
  // 獅子守著牠的食物，牧人們敲著棍子大聲喊，牠連頭也不抬。鳥媽媽張開翅膀，在鳥窩上面拍呀拍；上帝就是這樣保護耶路撒冷
  land('gold', 'twomountains', 'hold', { hill: 1.8, grass: 420, flowers: 0.1, trees: ['oak', 'olive'] }); const lion = new Beast('lion', at(1.6, 2.6), -0.9, { s: 1.1, flip: true }), cub = new Beast('lion', at(2.8, 4.6), -1.1, { s: 0.74, flip: true }); void cub; const shepherds = folk(['father', [-1.6, -4], -0.7, 'clay'], ['youth', [-0.9, -2.8], -0.8, 'moss'], ['man', [-2.3, -5.4], -0.8, 'ochre']); shepherds.forEach(person => { person.face('side'); inHands(person, 'crutch', { scale: 0.44 }); }); await arrive(CENTRE, '走到山岡上');
  await tell(4, 4, { '護食咆哮': () => { play('roar'); quake(0.14); glint(lion.p.x - 0.8, 1.6, -0.6, '#ffe2a0', 20); }, '喊許多牧人': () => { shepherds.forEach(person => person.face('pray')); play('drum'); }, '驚惶': () => { play('low'); shepherds.forEach(person => person.face('side')); }, '錫安山岡上': () => { heaven(at(1.6, 2.6), { rest: 0.4 }).pulse(5); play('horn'); } }, { endHold: 0.8 });
  const city = await changeScene(() => { land('dawn', 'salem', 'light', { hill: 1, grass: 420, flowers: 0.4, trees: ['olive', 'fig'] }); farTown(at(2.2, 4.4), -7.6, { scale: fit(0.62, 0.84), wings: 2, seed: 44 }); const nest = thing('nestlings', [-0.8, -2.4], -0.6, { scale: 0.62, y: 0.76 }); standBy(CENTRE); return { nest }; });
  await tell(5, 5, { '搧翅覆雛': () => { const wings = wingsOfLight(at(2.2, 4.4), -4.6, { wide: fit(5, 9), high: fit(6, 5.4) }); void wings; birdFlight([at(-7, -14), 6, -2], [city.nest.p.x, 2, -0.6], { seconds: 2.6, scale: 0.7 }); play('bird'); play('light'); }, '保護耶路撒冷': () => { glint(city.nest.p.x, 1.6, -0.4, '#ffe8b0', 30); play('harp'); }, '越門保守': 'chime' }, { endHold: 3.4 }); await close();
}

async function turnToHim() {
  // 大家把金的、銀的偶像丟在一起，轉過身來。黑夜裡，亞述的大旗倒了，軍隊跑了；沒有人拔刀，是另一把刀。錫安的火，還亮著
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 5.8 }); const people2 = folk(['father', [0, -0.8], -0.6, 'ochre'], ['mother', [1, 0.8], -0.7, 'teal'], ['wealthy', [2, 2.6], -0.6, 'purple'], ['maid', [2.9, 4.2], -0.7, 'rose']), idols = people2.map((person, index) => inHands(person, ['idol', 'goldcalf', 'idol', 'carvedimage'][index], { scale: 0.4 })); await arrive(CENTRE, '走進傍晚的村子');
  await tell(6, 7, { '深深地悖逆': 'low', '現今要歸向他': () => { people2.forEach((person, index) => later(index * 0.3, () => { person.face('up'); heart(person, { power: 1 }).beat(); })); heaven(at(1.4, 1.6), { rest: 0.4 }).pulse(4); play('light'); }, '都拋棄了': () => { idols.forEach((idol, index) => later(index * 0.4, () => { idol.remove(); const piece = thing(['idol', 'goldcalf', 'idol', 'carvedimage'][index], [3.6 + index * 0.4, 6 + index * 0.7], -0.3, { scale: 0.42 }); piece.tip(1.4, 0.3); play('crash'); })); } }, { endHold: 0.7 });
  const camp = await changeScene(() => { saulsCamp({ ...SKY.deepnight, hemiI: 0.8, stars: 1 }, { place: 'ridge', tents: fit(3, 5) }); setMood('still'); const host = shades([0, 1, 2, 3].map(index => ['officer', at(0.2 + index * 1.1, 0.2 + index * 2), -0.9 - index % 2 * 0.3])), flag = signalFlag([-1.4, -3.6], -2, { y: 0.8 }); standBy(CENTRE); return { host, flag }; });
  await tell(8, 9, { '並非人的刀': () => { arcOfLight([at(-5, -12), 10, -4], [at(1.8, 3), 1.6, -1], { high: 0.6, seconds: 1.2, size: 0.26 }); play('light'); later(1.2, () => { play('thunder'); quake(0.26); }); }, '必逃避這刀': () => { camp.host.forEach((person, index) => { person.sp = 5; later(index * 0.15, () => bg(walkTo(person, at(13, 24), person.p.z))); }); play('step'); }, '他的磐石': 'thud', '因大旗驚惶': () => { play('wind'); }, '有火在錫安': () => { bonfire(at(1.6, 2.4), -1.2, 0.9); play('fire'); skyTo('dawn', 5); lightTree(31, { spot: [3.8, 7.4], z: -2.4 }); } }, { endHold: 6.2 }); await close(2);
}

export const SCENES = [horsesAndChariots, lionAndBirds, turnToHim];
