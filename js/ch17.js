// 以賽亞書第十七章：變作亂堆；兩三個果子；佳美的樹秧；多水滔滔
import { Beast, bg, glint, later, petals, play, wind } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { flowerField } from './garden.js';
import { CENTRE, at, fit, folk, land, thing } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { grainField, inHands, oliveGrove } from './land.js';
import { bolt } from './citadel.js';
import { whirlwind } from './prophets.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function damascusAHeap() {
  // 大馬士革，最老的一座城，現在是一堆石頭。羊從倒下的城門走進去，在王宮的地上睡覺，沒有人趕牠們
  const city = desolateCity('gold', 'aram', { mood: 'rest', seed: 2 }); void city; const sheep = Array.from({ length: fit(4, 7) }, (_, index) => new Beast('sheep', at(-0.6 + index * 0.9, -2 + index * 1.7), -0.8 - index % 3 * 0.8, { s: 0.6 })), shepherd = folk(['boy', [-7, -13], -0.4, 'moss', 0.8])[0]; await arrive(CENTRE, '走進大馬士革的亂石堆');
  await tell(1, 3, { '論大馬士革': () => { play('low'); }, '必變作亂堆': () => { stirDust(at(2, 4), 40, 5); play('thud'); }, '成為牧羊之處': () => { sheep.forEach((beast, index) => later(index * 0.2, () => beast.jump())); play('sheep'); shepherd.sp = 2.4; bg(walkTo(shepherd, at(-1.8, -4), -0.4).then(() => shepherd.face('sit'))); }, '無人驚嚇': 'flute', '不再有國權': () => { const crown = thing('goldcrown', [2.6, 4.4], 0, { scale: 0.36, y: 0.76, hidden: true }); crown.show(0.5, 'clang'); later(1, () => crown.u.uTint.value.set('#5c5040')); } }, { endHold: 2.8 }); await close();
}

async function twoOrThreeBerries() {
  // 收割的人走過去了，後面的人只撿到幾根麥穗。橄欖樹打過了，最高的枝子上還剩兩三顆，陽光照在上面。有人放下手裡的偶像，抬起頭來
  grainField({ ...SKY.harvest }, { start: CENTRE - 10 }); const man = folk(['reaper', [0.2, 0], -0.7, 'ochre'], ['widow', [-0.8, -1.8], -0.9, 'dim']); man.forEach(person => person.face('dig')); await arrive(CENTRE, '走進收割過的田');
  await tell(4, 5, { '漸瘦弱': 'low', '收斂禾稼': () => { play('scribble'); stirDust(at(0.4, 0.4), 16, 1); }, '拾取遺落': () => { man[1].face('bow'); inHands(man[1], 'sheaf', { scale: 0.3 }); play('pop'); } }, { endHold: 0.6 });
  const grove = await changeScene(() => { oliveGrove({ ...SKY.gold }, { start: CENTRE - 10, mood: 'still' }); const tree = thing('seasontree:1', [1.8, 2.8], -1.8, { scale: fit(0.8, 0.96) }), beater = folk(['man', [0.4, 0.8], -0.7, 'moss'])[0], berries = [[1.4, 2.2, 5.2], [2.1, 3.3, 5.7], [1.8, 2.8, 6]].map(([phone, wide, y]) => thing('applered', [phone, wide], -1.6, { scale: 0.26, y: y * fit(0.84, 1), hidden: true })), idol = thing('idol', [3.2, 5.4], -0.7, { scale: 0.62 }), worshipper = folk(['father', [2.6, 4.2], -0.6, 'crimson'])[0]; worshipper.face('pray'); standBy(CENTRE); return { tree, beater, berries, idol, worshipper }; });
  await tell(6, 8, { '打橄欖樹': () => { grove.beater.face('smith'); for (let i = 0; i < 4; i++) later(i * 0.4, () => { play('thud'); grove.tree.mesh.rotation.z = 0.04; later(0.16, () => { grove.tree.mesh.rotation.z = 0; }); const drop = thing('applered', 0, -0.4, { scale: 0.22, y: 3.6 }); drop.p.x = grove.tree.p.x - 1.4 + i * 0.8; drop.u.uTint.value.set('#203018'); bg(drop.to(drop.p.x, 0.75, 0.5)); }); }, '只剩兩三個果子': () => { grove.berries.forEach((berry, index) => later(index * 0.4, () => { berry.show(0.5); glint(berry.p.x, berry.p.y + 0.2, -1.4, '#ffe8a0', 16); })); }, '四五個果子': 'chime', '仰望造他們的主': () => { grove.worshipper.face('up'); heaven(grove.worshipper.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '必不仰望祭壇': () => { bg(grove.idol.tip(1.4, 1)); play('thud'); }, '木偶是日像': () => { stirDust(grove.idol.p.x, 14, 1); } }, { endHold: 3 }); await close();
}

async function pleasantPlants() {
  // 早上把漂亮的樹苗種下去，圍好籬笆，花當天就開了。到了收割的日子，一陣風，全部飛走。背後的大磐石，沒有人記得它在那裡
  land('morning', 'jezreel', 'still', { hill: 0.7, grass: 440, flowers: 0.1, trees: ['olive', 'olive'] }); const rock = thing('boulder:1', [3.6, 6.6], -2.6, { scale: fit(0.9, 1.1) }), gardener = folk(['man', [0, -0.4], -0.7, 'ochre'], ['maid', [1.2, 1.6], -0.8, 'rose']), bed = flowerField({ kinds: ['pink', 'orange', 'purple'], open: 0, grown: 0.2, count: fit(70, 120), wide: fit(6, 11), from: at(0.8, 1), depth: [-2.6, -1.2] }); gardener.forEach(person => person.face('dig')); await arrive(CENTRE, '走到新的園子裡');
  await tell(9, 10, { '撇棄的地方': () => { play('wind'); }, '忘記救你的': () => { gardener.forEach(person => person.face('side', true)); play('low'); }, '你能力的磐石': () => { rock.u.uLit.value = 0.2; glint(rock.p.x, 3, -2.4, '#ffe2a0', 40); play('light'); }, '佳美的樹秧子': () => { gardener.forEach(person => person.face('dig')); bed.grow(0.7, 2); play('dig'); } });
  await tell(11, 11, { '圈上籬笆': () => { [[-0.8, -2.4], [2.6, 4]].forEach(spot => thing('thornhedge', spot, -0.6, { scale: fit(0.3, 0.4), hidden: true }).show(0.6, 'creak')); }, '種的開花': () => { bed.grow(1, 1.4); bed.bloom(1, 2); play('chime'); sunrise(3); }, '傷痛的日子': () => { skyTo('storm', 2); gardener.forEach(person => person.face('glum')); play('thunder'); }, '都飛去了': () => { play('wind'); wind(100, 26); petals(80, CENTRE, 16, ['#ffb0c4', '#ffc890', '#d0b0f0']); bed.bloom(0, 1.4); bed.grow(0.05, 2); } }, { endHold: 3 }); await close();
}

async function beforeMorningTheyAreGone() {
  // 傍晚，許多國的人像大海一樣湧過來，聲音蓋過一切。上帝一斥責，他們就像山上的糠被風吹散。天還沒亮，海邊已經安安靜靜
  const sea = greatSea({ ...SKY.dusk }, { centre: CENTRE, mood: 'flood', near: 0.8 }), people = folk(['father', [0.6, 1.2], 0.2, 'ochre'], ['mother', [1.5, 2.6], 0.3, 'teal'], ['boy', [2.2, 3.8], 0.3, 'sky', 0.72]); people.forEach(person => person.face('up')); await arrive(CENTRE, '走到傍晚的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(12, 13, { '海浪匉訇': () => { sea.rise(0.9, 2.4); play('roar'); }, '猛水滔滔': () => { play('bigsplash'); quake(0.16, 2); }, '斥責他們': () => { bolt(at(-3, -6)); heaven(CENTRE, { rest: 0.3 }).pulse(3); play('thunder'); sea.calm(2); }, '遠遠逃避': () => { play('wind'); }, '風前糠': () => { chaffWind(CENTRE, { seconds: 4 }); }, '旋風土': () => { const storm = whirlwind(at(4, 9), { z: -3 }); storm.to(0.8, 1); later(3, () => storm.to(0, 1.4)); } });
  await tell(14, 14, { '到晚上有驚嚇': () => { skyTo('night', 1.6, { stars: 0.6 }); people.forEach(person => person.face('glum')); play('low'); }, '未到早晨': () => { skyTo('dawn', 4); play('flute'); people.forEach(person => person.face('up')); }, '所得的分': 'harp', '我們之人的報應': () => { lightTree(17, { spot: [-1.4, -3.6], z: 0 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [damascusAHeap, twoOrThreeBerries, pleasantPlants, beforeMorningTheyAreGone];
