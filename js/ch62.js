// 以賽亞書第六十二章：明燈發亮；我所喜悅的；城上守望的；撿去石頭
import { Actor, G, R, bg, glint, later, petals, play, setMood, tween } from './kit.js';
import { arcOfLight, lightTree, signalFlag } from './isaiahstage.js';
import { flowerField } from './garden.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { breathe, way } from './psalmland.js';
import { heightOf, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { grainField, inHands } from './land.js';
import { lampFor } from './citadel.js';
import { farLights } from './battle.js';

async function aTorchThatBurns() {
  // 為了錫安，我不能不說話，一直說到她的光像燈一樣亮起來。城裡一盞燈亮了，又一盞，整座城，變成一頂放在手心上的冠冕
  land('deepnight', 'salem', 'still', { hill: 0.8, grass: 400, flowers: 0.2, trees: ['olive', 'olive'], stars: 0.8 }); const city = new Actor('radiantcity:0', at(1.6, 3.4), -7, { y: 0.6, scale: fit(0.62, 0.86), sink: 0, shadow: false }), speaker = folk(['elder', [0, -1], -0.6, 'wool'])[0]; speaker.face('up'); await arrive(CENTRE, '走到夜裡的城外');
  await tell(1, 1, { '必不靜默': () => { speaker.face('pray'); play('horn'); }, '如光輝發出': () => { const lamps = farLights(80); for (let i = 0; i < 30; i++) lamps.add(at(1.6, 3.4) + (R() - 0.5) * fit(7, 10), 1.6 + R() * 3, -6.8, '#ffc870', G.time + i * 0.12, 0.26); play('star'); }, '如明燈發亮': () => { city.setArt('radiantcity:1'); glint(at(1.6, 3.4), 4, -6.6, '#fff0c0', 100); play('light'); } });
  await tell(2, 3, { '新名的稱呼': 'chime', '要作為華冠': () => { const crown = thing('wiltcrown:2', [1.6, 3.4], -6.4, { scale: fit(1.1, 1.6), y: fit(7, 6.2), hidden: true, glow: 0.9 }); crown.show(1.6, 'light'); breathe(crown, 0.08); heaven(at(1.6, 3.4), { z: -7, rest: 0.4 }).pulse(5); }, '冕旒': () => { play('harp'); skyTo('dawn', 5); heart(speaker, { power: 1.2 }).beat(); } }, { endHold: 3.4 }); await close();
}

async function myDelightIsInHer() {
  // 從前人叫她「沒人要的」，叫她的地「荒涼的」。上帝說：不要再那樣叫了，她的新名字是「我所喜悅的」。地上馬上開滿了花
  land('dust', 'negev', 'grief', { hill: 0.8, grass: 80, flowers: 0, trees: ['stump', 'acacia'] }); const woman = folk(['woman', [0.8, 0.8], -0.5, 'dim'])[0], flowers = flowerField({ kinds: ['rose', 'white', 'purple'], count: fit(130, 230), depth: [-5.4, -1], open: 0, grown: 0 }); woman.face('glum'); await arrive(CENTRE, '走到荒涼的地方');
  await tell(4, 5, { '撇棄的': () => { woman.face('sit'); play('low'); }, '荒涼的': 'wind', '我所喜悅的': () => { heaven(woman.p.x, { rest: 0.6 }).pulse(6); callOut(woman, '我所喜悅的', 3); woman.garb = 'rose'; woman.face('up'); setMood('psalm'); play('light'); }, '有夫之婦': () => { bg(flowers.grow(1, 2)); later(0.8, () => bg(flowers.bloom(1, 3))); skyTo('morning', 4); play('rise'); }, '新郎怎樣喜悅': () => { heart(woman, { power: 1.6 }).beat(); petals(50, CENTRE, 18); tune([0, 4, 7, 9, 12, 9], 0.34); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function watchmenOnTheWalls() {
  // 城牆上站著守望的人，白天喊，晚上也喊：上帝啊，不要忘記耶路撒冷！以後，種麥子的人，吃自己種的麥子；釀酒的人，喝自己釀的酒
  land('dusk', 'salem', 'hold', { hill: 0.8, grass: 340, flowers: 0.1, trees: ['olive', 'olive'], stars: 0.6 }); [-1.5, -0.5, 0.5, 1.5].forEach(step => new Actor('courtwall', CENTRE + step * fit(7, 9.4), -4, { y: 0.72, scale: fit(0.66, 0.8), sink: 0, shadow: false })); const top = 0.72 + 52 / 16 * fit(0.66, 0.8), watch = folk(['soldier', [-2.2, -6], -3.9, 'ochre'], ['elder', [0.2, -0.6], -3.9, 'wool'], ['soldier', [2.6, 5], -3.9, 'teal']); watch.forEach(person => { heightOf(person, top); person.face('down'); lampFor(person, {}); }); await arrive(CENTRE, '走到城牆下面');
  await tell(6, 7, { '設立守望的': 'horn', '晝夜必不靜默': () => { skyTo('night', 3, { stars: 1.6 }); watch.forEach((person, index) => later(index * 0.6, () => { person.face('pray'); vapour(person.p.x, top + 1.8, -3.8, { count: 5, high: 0.3 }); play('breath'); })); }, '直等他建立': () => { heaven(at(0.2, -0.6), { rest: 0.4 }).pulse(4); play('light'); }, '可讚美的': 'harp' }, { endHold: 0.7 });
  const yard = await changeScene(() => { grainField({ ...SKY.gold }, { start: CENTRE - 10, wheat: [[-10, 40]], mood: 'life' }); const eaters = folk(['father', [0, -0.8], -0.4, 'ochre'], ['mother', [1, 0.9], -0.5, 'teal'], ['boy', [1.8, 2.4], -0.3, 'sky', 0.74]); eaters.forEach(person => person.face('down')); standBy(CENTRE); return { eaters }; });
  await tell(8, 9, { '給你仇敵作食物': 'thunder', '收割的要吃': () => { yard.eaters.forEach((person, index) => later(index * 0.3, () => { inHands(person, 'bread', { scale: 0.42 }); play('pop'); heart(person, { power: 1.1 }).beat(); })); }, '院內喝': () => { inHands(yard.eaters[0], 'handbowl', { scale: 0.34, dx: -0.3 }); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function gatherOutTheStones() {
  // 走過去，走過去，把路鋪好，把石頭撿起來，把大旗舉高！看，救你的那一位來了。以後，這座城的名字叫作「不撇棄的城」
  land('dawn', 'judea', 'light', { hill: 1.2, grass: 420, flowers: 0.4, trees: ['oak', 'olive'] }); const path = way(t => [at(-9, -16) + t * fit(18, 32), -1.9 + Math.sin(t * 5) * 0.3], { wide: 2 }), stones2 = [[-1.6, -4.4], [0, -0.8], [1.6, 2.4], [3, 5.4]].map(spot => thing('smoothstone', spot, -1.6, { scale: 0.9 })), team = folk(['father', [-0.8, -2.6], -0.9, 'ochre'], ['maid', [0.9, 0.8], -1, 'rose'], ['youth', [2.4, 4], -0.9, 'moss']), flag = signalFlag([4, 8], -3, { y: 0.8, hidden: true }); team.forEach(person => person.face('dig')); await arrive(CENTRE, '走到大路上');
  await tell(10, 10, { '預備百姓的路': 'step', '撿去石頭': () => { stones2.forEach((stone, index) => later(index * 0.4, () => { bg(stone.to(stone.p.x + 0.6, 0.9, 0.8)); bg(tween(0.8, t => { stone.p.z = -1.6 - t * 2.4; })); play('thud'); })); }, '豎立大旗': () => { flag.raise(1.6); team.forEach(person => person.face('up')); play('horn'); } });
  await tell(11, 12, { '你的拯救者來到': () => { bg(path.lit(1, 3)); arcOfLight([at(-8, -16), 1.8, -1.9], [at(2, 4), 1.8, -1.9], { high: 0.6, seconds: 3, size: 0.24 }); play('light'); skyTo('gold', 5); }, '稱他們為': () => { team.forEach(person => heart(person, { power: 1.2 }).beat()); play('chime'); }, '不撇棄的城': () => { const city = new Actor('radiantcity:1', at(1.4, 3), -8, { y: 0.6, scale: fit(0.5, 0.7), sink: 0, shadow: false, birth: 0.001, edge: '#fff0c0' }); bg(tween(2.4, t => { city.u.uBirth.value = Math.max(0.001, t); })); play('harp'); lightTree(62, { spot: [-3.4, -9], z: -3 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [aTorchThatBurns, myDelightIsInHer, watchmenOnTheWalls, gatherOutTheStones];
