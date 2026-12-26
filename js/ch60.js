// 以賽亞書第六十章：你的光來到；舉目四看；飛來如雲；城門常開；金子代替銅；永遠的光
import { Actor, Beast, G, R, bg, glint, glow, later, lerp, onUpdate, petals, play, setMood, stage, tween } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { sunDown } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { birdFlight, skyTo, tune } from './psalmthings.js';
import { growUp } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut } from './actors.js';
import { greatSea } from './wonders.js';

// 山上那座城：先是暗的，光來到以後一點一點亮起來
const cityAt = (stage, spot = [1.4, 3], z = -7) => { const city = new Actor('radiantcity:' + stage, at(...spot), z, { y: 0.6, scale: fit(0.62, 0.9), sink: 0, shadow: false }); return city; };

async function yourLightHasCome() {
  // 整個世界都是黑的，城也是黑的，連窗戶都沒有光。忽然，有光照在她身上：起來，發光！她亮起來了，像早晨的太陽
  land('deepnight', 'judea', 'still', { hill: 0.8, grass: 420, flowers: 0.3, trees: ['oak', 'olive'], stars: 0.2 }); const city = cityAt(0), glow3 = greatLight(at(1.4, 3), { z: -12, wide: fit(20, 40), high: fit(16, 12), y: 1 }), group = folk(['elder', [-1, -2.8], -0.6, 'wool'], ['mother', [-0.2, -1.4], -0.7, 'teal'], ['boy', [0.5, 0], -0.5, 'sky', 0.74]); group.forEach(person => person.face('up')); await arrive(CENTRE, '走到黑暗裡的城外');
  await tell(1, 1, { '興起': () => { setMood('light'); play('horn'); }, '你的光已經來到': () => { bg(glow3.to(1, 4)); play('light'); later(1.4, () => { city.setArt('radiantcity:1'); glint(at(1.4, 3), 4, -6.6, '#fff0c0', 120); }); }, '發現照耀你': () => { play('harp'); group.forEach(person => heart(person, { power: 1.2 }).beat()); } });
  await tell(2, 3, { '黑暗遮蓋大地': 'low', '顯現照耀你': () => { skyTo('dawn', 5); tune([0, 4, 7, 9, 12, 16], 0.5); }, '來就你的光': () => { const kings = folk(['prince', [-5, -11], -0.4, 'purple'], ['cushite', [-6, -12.6], -0.5, 'saffron'], ['persian', [-7, -14.2], -0.4, 'azure']); kings.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(1.4 + index * 0.9, 1.8 + index * 1.5), person.p.z)); }); play('step'); }, '發現的光輝': 'chime' }, { endHold: 3.6 }); await close();
}

async function liftUpYourEyes() {
  // 抬起頭，四面看一看！兒子從遠方走回來，女兒被抱回來。駱駝一大群一大群，馱著黃金和乳香，連羊也一起來了
  land('gold', 'goodland', 'psalm', { hill: 1, grass: 460, flowers: 0.5, trees: ['olive', 'palm'] }); const mother = folk(['mother', [0.6, 0.4], -0.6, 'plum'])[0]; mother.face('up'); await arrive(CENTRE, '走到寬闊的山坡');
  const convoy = [0, 1, 2].map(index => { const camel = new Beast('camel', at(9 + index * 2.6, 17 + index * 3.6), -2.4 - index * 0.5, { s: 0.92, flip: true }); camel.sp = 2.6; return camel; });
  await tell(4, 5, { '向四方觀看': () => { mother.face('side', true); later(0.8, () => mother.face('side')); play('chime'); }, '從遠方而來': () => { const home3 = folk(['youth', [-6, -13], -0.5, 'moss'], ['maid', [-7, -14.6], -0.6, 'rose'], ['girl', [-7.8, -16], -0.5, 'sun', 0.72]); home3.forEach((person, index) => { person.sp = 3.2; bg(walkTo(person, at(-0.4 - index * 0.8, -1.2 - index * 1.3), person.p.z)); }); play('step'); }, '又跳動又寬暢': () => { const own = heart(mother, { power: 1.6 }); own.beat(); later(0.8, () => own.beat()); later(1.6, () => own.beat()); play('heart'); }, '豐盛的貨物': 'splash' });
  await tell(6, 7, { '成群的駱駝': () => { convoy.forEach((camel, index) => bg(camel.go(at(2 + index * 1.3, 3.4 + index * 2.6), camel.p.z))); play('rumble'); }, '黃金乳香': () => { ['gemchest', 'spicejars'].forEach((name, index) => { const gift = thing(name, [1.4 + index * 0.9, 1.8 + index * 1.6], -0.3, { scale: 0.5, hidden: true }); later(index * 0.4, () => gift.show(0.8, 'chime')); }); }, '基達的羊群': () => { [0, 1, 2].forEach(index => { const sheep = new Beast('sheep', at(8 + index, 15 + index * 1.6), 0.2 - index * 0.2, { s: 0.8, flip: true }); sheep.sp = 3; bg(sheep.go(at(3 + index * 0.7, 5.4 + index * 1.2), sheep.p.z)); }); play('step'); }, '我榮耀的殿': () => { play('harp'); } }, { endHold: 3.2 }); await close();
}

async function whoAreTheseThatFly() {
  // 天上那些飛來的，像雲一樣，又像鴿子飛回自己的窗戶，是誰呢？是他施的大船，張著白白的帆，把遠方的孩子帶回家
  const sea = greatSea({ ...SKY.morning }, { centre: CENTRE, mood: 'sea', near: 0.9 }); sea.waves.forEach(wave => { wave.mesh.visible = false; }); const waiting = folk(['mother', [0.8, 0.8], 0.2, 'plum'], ['elder', [1.7, 2.2], 0.1, 'wool']); waiting.forEach(person => person.face('up')); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(8, 8, { '飛來如雲': () => { for (let i = 0; i < fit(9, 16); i++) later(i * 0.16, () => birdFlight([at(-8 - R() * 2, -16 - R() * 3), 5 + R() * 3, -7 + R() * 3], [at(5, 10) + R() * 4, 3 + R() * 2.4, -4], { seconds: 5, scale: 0.6 })); play('bird'); play('wind'); }, '向窗戶飛回': 'chime' });
  await tell(9, 9, { '他施的船隻': () => { [[-6, -14, -5, 0.5], [-8.4, -19, -7.4, 0.42], [-10.6, -24, -9.6, 0.34]].forEach(([phone, wide, z, size], index) => { const boat = new Actor('ship', at(phone, wide), z, { y: 0, scale: fit(size * 0.8, size), sink: 0, shadow: false }); onUpdate(() => { boat.p.y = Math.sin(G.time * 1.2 + index) * 0.08; }); bg(tween(8, t => { boat.p.x = lerp(at(phone, wide), at(-0.4 + index * 1.8, -1.6 + index * 4.4), 1 - (1 - t) ** 2); }, t => t)); }); play('horn'); }, '從遠方一同帶來': () => { const kids = folk(['boy', [-0.4, -1.4], 0.3, 'sky', 0.72], ['girl', [0.2, -0.2], 0.2, 'sun', 0.7]); kids.forEach((person, index) => later(1.6 + index * 0.4, () => { person.appear(1); person.face('side'); heart(person, { power: 1.2 }).beat(); play('pop'); })); }, '已經榮耀了你': () => { waiting.forEach(person => heart(person, { power: 1.3 }).beat()); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function gatesAlwaysOpen() {
  // 從前打他們的人，現在來幫忙砌牆。城門白天也開，晚上也開，再也不用關了。黎巴嫩最好的樹，都種到聖殿旁邊
  land('dusk', 'salem', 'light', { hill: 0.7, grass: 400, flowers: 0.4, trees: ['olive', 'olive'], stars: 0.6 }); const city = cityAt(1, [2, 4], -5.4), builders = folk(['persian', [-0.8, -2.4], -0.8, 'azure'], ['egypt', [0, -0.8], -0.9, 'linen'], ['cushite', [0.8, 0.8], -0.8, 'saffron']); void city; builders.forEach((person, index) => person.face(index % 2 ? 'smith' : 'dig')); glow(at(2, 4), 2, -4, () => 1, { c: '#ffe8b0', dist: 14, k: 7 }); await arrive(CENTRE, '走到城牆下面');
  await tell(10, 12, { '建築你的城牆': () => { [0, 1, 2].forEach(index => { const block = thing('smoothstone', [-0.8 + index * 0.8, -2.4 + index * 1.6], -0.7, { scale: 0.7, y: 0.9 }); bg(block.to(block.p.x + 0.6, 4, 1.4).then(() => { block.hide(0.2); play('thud'); })); }); play('clang'); }, '施恩憐恤你': 'flute', '時常開放': () => { play('creak'); glint(at(2, 4), 2, -5, '#fff8d0', 80); play('light'); }, '晝夜不關': () => { skyTo('night', 2, { stars: 1.6 }); play('star'); later(3, () => skyTo('dawn', 3)); }, '全然荒廢': 'low' });
  await tell(13, 14, { '黎巴嫩的榮耀': () => { [['veg:pine', -3.6, -9.4], ['veg:cedar', 4.8, 11.4], ['veg:pine', -2.2, -6]].forEach(([kind, phone, wide], index) => { const tree = new Actor(kind, at(phone, wide), -3.4 - index * 0.4, { scale: fit(0.7, 0.9) }); tree.mesh.visible = false; later(index * 0.6, () => { bg(growUp(tree, 1.6)); play('rise'); }); }); }, '屈身來就你': () => { builders.forEach(person => person.face('bow')); play('low'); }, '耶和華的城': () => { builders.forEach(person => { person.face('up'); heart(person, { power: 1 }).beat(); }); play('horn'); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function goldInsteadOfBronze() {
  // 銅換成了金，鐵換成了銀，木頭換成了銅，石頭換成了鐵。守衛的名字叫「和平」，城牆的名字叫「拯救」，城門的名字，叫「讚美」
  land('noon', 'salem', 'city', { hill: 0.7, grass: 420, flowers: 0.6, trees: ['olive', 'fig'] }); const city = cityAt(1, [2, 4], -5.4), child = folk(['girl', [0, -0.8], -0.5, 'sun', 0.76])[0], grandma = folk(['crone', [0.9, 0.8], -0.6, 'wool'])[0]; [child, grandma].forEach(person => person.face('up')); await arrive(CENTRE, '走到發亮的城門口');
  await tell(15, 16, { '無人經過': 'breath', '永遠的榮華': () => { play('chime'); city.setArt('radiantcity:2'); glint(at(2, 4), 4, -5, '#ffe8a0', 100); }, '累代的喜樂': () => { [child, grandma].forEach(person => heart(person, { power: 1.2 }).beat()); play('flute'); }, '你的救主': 'horn' });
  await tell(17, 18, { '金子代替銅': () => { ['#ffd860', '#e8f0ff', '#f0b060', '#c0ccd8'].forEach((colour, index) => later(index * 0.6, () => { glint(at(0.6 + index, 1 + index * 2), 2.4, -4.8, colour, 40); play('clang'); })); }, '和平為你的官長': () => { birdFlight([at(-6, -13), 6, -3], [at(1.6, 2.4), 3, -1], { seconds: 3, scale: 0.8 }); play('bird'); }, '稱你的牆': () => { callOut(grandma, '拯救！', 2.4); play('horn'); }, '你的門為': () => { callOut(child, '讚美！', 2.4); tune([0, 4, 7, 12], 0.3); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function anEverlastingLight() {
  // 太陽下山了，月亮也不見了，可是一點也不黑。有另外一種光，從城的中間照出來，一直照，一直照，再也不會下山
  land('gold', 'judea', 'light', { hill: 0.8, grass: 480, flowers: 0.9, trees: ['oak', 'olive'] }); const city = cityAt(2), glow3 = greatLight(at(1.4, 3), { z: -12, wide: fit(20, 42), high: fit(17, 13), y: 1 }), crowd = folk(['father', [-1.2, -3.4], -0.6, 'ochre'], ['widow', [-0.4, -1.8], -0.7, 'plum'], ['boy', [0.4, -0.2], -0.5, 'sky', 0.74], ['cushite', [1.3, 1.6], -0.7, 'saffron'], ['elder', [2.2, 3.4], -0.6, 'wool']); void city; crowd.forEach(person => person.face('up')); await arrive(CENTRE, '走到城外的山坡');
  await tell(19, 20, { '日頭不再': () => { bg(sunDown(3)); play('low'); }, '月亮也不再': () => { skyTo('night', 2, { stars: 0.4 }); play('breath'); }, '作你永遠的光': () => { bg(glow3.to(1.1, 4)); skyTo('glory', 5); play('light'); play('horn'); }, '不再下落': 'chime', '也完畢了': () => { crowd.forEach((person, index) => later(index * 0.2, () => heart(person, { power: 1.3 }).beat())); play('harp'); } });
  await tell(21, 22, { '我種的栽子': () => { [[-3, -7.6], [3.2, 6]].forEach(spot => { const plant = thing('rootsprout:0', spot, -1, { scale: 0.8, hidden: true }); plant.show(0.6, 'pop'); later(0.9, () => plant.setArt('rootsprout:1')); later(1.8, () => plant.setArt('rootsprout:2')); }); play('rise'); }, '加增千倍': () => { petals(60, CENTRE, 22); play('flute'); }, '速成這事': () => { play('harp'); lightTree(60, { spot: [-3.4, -9], z: -2.6 }); } }, { endHold: 7.4 }); await close(2.2);
}

export const SCENES = [yourLightHasCome, liftUpYourEyes, whoAreTheseThatFly, gatesAlwaysOpen, goldInsteadOfBronze, anEverlastingLight];
