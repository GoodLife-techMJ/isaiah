// 以賽亞書第五十一章：鑿出的磐石；煙雲消散；海的深處；安慰你們的；忿怒的杯
import { Actor, R, bg, glint, later, petals, play, tween, wind } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { desolateCity, exiles } from './isaiahlands.js';
import { flowerField } from './garden.js';
import { passingShadow, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { breathe } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { wither } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { harpNotes } from './elah.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';

async function theRockYouWereCutFrom() {
  // 先知帶大家看一座石頭山：你們就是從這裡鑿出來的。從前只有亞伯拉罕一個人，後來變成一大群。荒掉的地，也會變成像伊甸園一樣
  land('morning', 'mamre', 'hold', { hill: 1.6, grass: 340, flowers: 0.1, trees: ['oak', 'oak'] }); const cliff = thing('boulder:0', [3, 5.4], -2.6, { scale: fit(1.1, 1.4) }), prophet = role('以賽亞', [-0.8, -2.4], { pose: 'side' }), listeners = folk(['youth', [0.2, -0.6], -0.6, 'moss'], ['maid', [1, 0.8], -0.8, 'rose']); listeners.forEach(person => person.face('side')); void cliff; await arrive(CENTRE, '走到一座石頭山');
  await tell(1, 2, { '追求公義': () => { prophet.named(2.2); play('horn'); }, '被鑿而出': () => { for (let i = 0; i < 4; i++) later(i * 0.4, () => { play('clang'); glint(at(3, 5.4), 2, -2, '#ffe2a0', 8); }); }, '亞伯拉罕和生養你們的撒拉': () => { const old = folk(['elder', [1.9, 2.4], -1, 'linen'], ['crone', [2.6, 3.8], -1.1, 'plum']); old.forEach(person => { person.appear(1.4); person.face('down'); }); callOut(old[0], '亞伯拉罕', 2.6); later(0.6, () => callOut(old[1], '撒拉', 2.6)); play('harp'); }, '人數增多': () => { const crowd = folk(['father', [-1.8, -4.6], -1.6, 'ochre'], ['mother', [-1.2, -3.4], -1.8, 'teal'], ['boy', [-0.4, -1.6], -1.6, 'sky', 0.72], ['man', [0.6, 0.4], -1.9, 'clay'], ['girl', [1.4, 1.6], -1.7, 'sun', 0.7]); crowd.forEach((person, index) => later(index * 0.2, () => { person.appear(0.6); person.face('down'); play('pop'); })); } }, { endHold: 0.7 });
  const eden = await changeScene(() => { land('gold', 'eden', 'life', { hill: 0.8, grass: 480, flowers: 1, trees: ['fig', 'palm'] }); flowerField({ kinds: ['rose', 'white', 'purple'], count: fit(110, 200), depth: [-5, -1.6] }); const singers2 = folk(['singer', [-0.4, -1.4], -0.7, 'sun'], ['maid', [0.6, 0.4], -0.6, 'rose'], ['father', [1.6, 2.2], -0.8, 'ochre'], ['girl', [2.4, 3.6], -0.5, 'sky', 0.72]); singers2[0].face('harp'); standBy(CENTRE); return { singers2 }; });
  await tell(3, 3, { '安慰錫安': 'light', '像伊甸': () => { petals(50, CENTRE, 18); play('chime'); }, '歌唱的聲音': () => { harpNotes(eden.singers2[0]); tune([0, 4, 7, 9, 12, 9, 7, 9], 0.3); eden.singers2.slice(1).forEach(person => person.face('pray')); } }, { endHold: 3.2 }); await close();
}

async function vanishLikeSmoke() {
  // 抬頭看天，天會像煙一樣散掉；低頭看地，地會像衣服一樣穿舊。蛀蟲咬衣服，也咬羊毛。只有祂的救恩，一直都在
  land('dusk', 'highland', 'still', { hill: 1.4, grass: 320, flowers: 0, trees: ['cypress', 'cypress'], stars: 0.6 }); const group = folk(['father', [-0.6, -1.8], -0.6, 'azure'], ['boy', [0.1, -0.6], -0.5, 'sky', 0.74], ['mother', [0.9, 0.8], -0.7, 'teal']), coat = thing('mothcoat', [2.6, 4.4], -0.6, { scale: 0.7, y: 1 }); group.forEach(person => person.face('up')); await arrive(CENTRE, '走到傍晚的山上');
  await tell(4, 5, { '向我留心': 'chime', '萬民之光': () => { greatLight(at(-2, -7), { z: -14, wide: fit(14, 26), high: 9 }).to(0.7, 3); play('light'); }, '海島都要等候': 'flute' });
  await tell(6, 8, { '向天舉目': () => { group.forEach(person => person.face('up')); }, '像煙雲消散': () => { for (let i = 0; i < 9; i++) later(i * 0.3, () => vapour(CENTRE + (R() - 0.5) * fit(9, 22), fit(7, 5.4) + R() * 2, -5, { count: 10, wide: 3, drift: 1.8, seconds: 2.4 })); play('wind'); }, '漸漸舊了': () => { bg(wither(coat, 3, { left: 0.8 })); play('low'); }, '永遠長存': () => { heaven(at(0, -0.6), { rest: 0.5 }).pulse(5); play('harp'); }, '不要怕人的辱罵': () => { group.forEach(person => heart(person, { power: 1 }).beat()); play('horn'); }, '蛀蟲必咬': () => { bg(coat.hide(3)); play('breath'); }, '直到萬代': () => { skyTo('dawn', 4); play('light'); } }, { endHold: 3.2 }); await close();
}

async function throughTheDepthsOfTheSea() {
  // 醒來吧，像從前一樣！從前，是誰把海分開，讓大家從海底走過去？走過海的人又唱起歌來，憂愁和嘆氣，全都跑掉了
  const sea = greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'war', near: 0.9 }), beast = new Actor('beast:leviathan', at(3, 6), -4.6, { y: -2.6, scale: fit(0.6, 0.8), sink: 0, shadow: false }); beast.mat.color.set('#5c6880'); await arrive(CENTRE, '走到大浪的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(9, 9, { '興起': () => { play('horn'); heaven(CENTRE, { rest: 0.4 }).pulse(5); }, '像古時的年日': 'star', '刺透大魚': () => { bg(tween(1.6, t => { beast.p.y = -2.6 + t * 2.6; })); play('roar'); later(1.8, () => { bolt(at(3, 6)); play('thunder'); bg(tween(2, t => { beast.p.y = -t * 5; })); sea.calm(3); }); } }, { endHold: 0.4 });
  const floor = await changeScene(() => { land('dawn', 'seabed', 'psalm', { hill: 0.3, grass: 0, flowers: 0, trees: [] }); [-1.5, -0.5, 0.5, 1.5].forEach((step, index) => { const wall = new Actor('wavecrest', CENTRE + step * fit(7, 9.6), -4.6 - index % 2 * 0.4, { y: 0.5, scale: fit(0.4, 0.5), sink: 0, shadow: false }); breathe(wall, 0.12); }); const walkers = exiles([[-4, -9], [-5, -10.6], [-6, -12.2], [-7, -13.8], [-8, -15.4]]); standBy(CENTRE); return { walkers }; });
  await tell(10, 11, { '贖民經過之路': () => { floor.walkers.forEach((person, index) => { person.sp = 2.2; person.face('side'); bg(walkTo(person, at(2.6 - index * 0.95, 4.4 - index * 1.6), person.p.z)); }); play('step'); }, '歌唱來到錫安': () => { floor.walkers.comfort('up', 0.2); tune([0, 4, 7, 9, 12, 9, 12], 0.3); play('horn'); }, '永樂': () => { petals(40, CENTRE, 18); floor.walkers.forEach(person => heart(person, { power: 1 }).beat()); }, '憂愁歎息': () => { const gone = shades([['widow', at(-2, -5.6), -1.8]]); gone.forEach(person => person.leave(2)); play('wind'); } }, { endHold: 3.2 }); await close();
}

async function iAmHeWhoComfortsYou() {
  // 你怕誰呢？人像草一樣，今天在，明天就不在了。祂用手的影子蓋住你，對你說：你是我的百姓
  land('storm', 'ridge', 'hold', { hill: 1.2, grass: 300, flowers: 0, trees: ['stump', 'olive'] }); const scared = exiles([[0.4, 0], [1.2, 1.4], [-0.4, -1.4]]), foes = shades([['officer', at(3, 5.6), -1.2], ['officer', at(3.9, 7.2), -1.4]]), light = heaven(at(0.4, 0), { rest: 0.4 }); foes.forEach(person => person.face('side', true)); scared[1].face('sit'); await arrive(CENTRE, '走到害怕的人旁邊');
  await tell(12, 13, { '是安慰你們的': () => { light.pulse(5); play('light'); play('harp'); }, '變如草的世人': () => { wind(60, 18); play('wind'); }, '鋪張諸天': 'star', '暴怒在哪裡': () => { foes.forEach((person, index) => later(index * 0.4, () => person.leave(1.4))); play('breath'); } });
  await tell(14, 16, { '快得釋放': () => { scared.comfort('up'); play('clang'); skyTo('morning', 4); }, '攪動大海': 'bigsplash', '遮蔽你': () => { passingShadow({ from: 0, to: 0.4, seconds: 9, wide: fit(4, 6), deep: 2.4, dark: 0.3 }); play('flute'); }, '你是我的百姓': () => { scared.forEach(person => heart(person, { power: 1.3 }).beat()); tune([0, 4, 7, 12], 0.5); } }, { endHold: 3.4 }); await close();
}

async function theCupTakenAway() {
  // 她喝下了那杯很苦很苦的酒，搖搖晃晃，倒在街上，沒有人扶她。有一隻看不見的手，把杯子從她手裡拿走：你再也不用喝了
  desolateCity('dusk', 'salem', { mood: 'grief', grass: 220, seed: 3 }); const woman = folk(['widow', [0.8, 0.8], -0.6, 'dim'])[0], cup = thing('greatcup', [1.6, 2.2], -0.4, { scale: 0.42, y: 1.2 }); woman.face('sit'); await arrive(CENTRE, '走到倒在街上的人旁邊');
  await tell(17, 20, { '站起來': () => { heaven(woman.p.x, { rest: 0.3 }).pulse(4); play('horn'); }, '以致喝盡': () => { sway([woman], 0.1, 1.6); play('low'); }, '攙扶她': 'wind', '誰為你舉哀': () => { weep(woman, 6); play('flute'); }, '在網羅之中': () => { thing('huntnet', [2.8, 4.8], -0.5, { scale: 0.6 }); play('breath'); } });
  await tell(21, 23, { '你這困苦': 'chime', '從你手中接過來': () => { play('light'); bg(cup.to(cup.p.x, fit(9, 7), 3).then(() => cup.hide(0.8))); glint(cup.p.x, 2, -0.2, '#ffe8b0', 50); }, '必不致再喝': () => { woman.face('up'); woman.garb = 'teal'; heart(woman, { power: 1.4 }).beat(); play('harp'); skyTo('dawn', 5); }, '苦待你的人': 'thunder', '任人經過': () => { woman.sp = 1; bg(walkTo(woman, at(0.2, -0.4), -0.6)); play('step'); lightTree(51, { spot: [4.4, 9.4], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [theRockYouWereCutFrom, vanishLikeSmoke, throughTheDepthsOfTheSea, iAmHeWhoComfortsYou, theCupTakenAway];
