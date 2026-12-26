// 以賽亞書第十九章：乘駕快雲；乾涸的河；瑣安的首領；一座壇；三國一律
import { Actor, T, bg, fire, later, onUpdate, petals, play, stage, tween, wind } from './kit.js';
import { holyMount, lightTree, lightsRise } from './isaiahstage.js';
import { nileRiver, pharaohsHall } from './isaiahlands.js';
import { passingShadow } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing, words } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { tangledThought } from './psalmstories.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { inHands } from './land.js';
import { quake } from './battle.js';

async function ridingOnASwiftCloud() {
  // 一大朵雲飛得很快，影子從金字塔上掠過去。廟門口的偶像開始發抖；街上的人本來是鄰居，忽然互相指著罵起來
  land('gold', 'nile', 'hold', { hill: 0.3, grass: 160, flowers: 0, trees: ['palm', 'palm'] }); [[-4, -10, 0.56], [4, 11, 0.7]].forEach(([phone, wide, scale]) => new Actor('pyramid', at(phone, wide), -16, { y: 0.4, scale, sink: 0, shadow: false })); const idols = [[0.8, 1], [2.6, 4.4]].map(spot => thing('falconidol', spot, -2.2, { scale: fit(0.72, 0.84) })), crowd = folk(['egypt', [-1.2, -3], -0.6, 'linen'], ['egypt', [-0.2, -1.2], -0.7, 'sky'], ['egyptw', [1.8, 2.8], -0.7, 'teal'], ['egypt', [3.4, 5.8], -0.6, 'ochre']); crowd.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走進埃及的城');
  const cloud = thing('stormcloud', [-8, -15], -7, { scale: fit(0.9, 1.1), y: fit(8, 6), glow: 0.5 });
  await tell(1, 2, { '乘駕快雲': () => { bg(cloud.to(at(1, 1.4), fit(7.6, 5.6), 3)); passingShadow({ seconds: 4, wide: fit(6, 9) }); play('wind'); play('light'); }, '在他面前戰兢': () => { idols.forEach(idol => { const x = idol.p.x; bg(tween(3, t => { idol.p.x = x + Math.sin(t * 90) * 0.06 * (1 - t); idol.mesh.rotation.z = Math.sin(t * 60) * 0.05; })); }); quake(0.16, 2.4); }, '消化': () => { crowd.forEach(person => person.face('glum')); play('heart'); }, '弟兄攻擊弟兄': () => { crowd.forEach((person, index) => person.face('side', index % 2 === 1)); words(crowd[0], crowd[1], 'harsh', { count: 14 }); }, '鄰舍攻擊鄰舍': () => { words(crowd[3], crowd[2], 'harsh', { count: 14 }); play('drum'); } });
  await tell(3, 4, { '求問偶像': () => { crowd.forEach(person => person.face('pray')); play('low'); }, '行巫術的': 'say3', '殘忍主的手': () => { skyTo('ash', 3); passingShadow({ seconds: 5, dark: 0.6 }); play('horn'); }, '強暴王': () => { crowd.forEach(person => person.face('bow')); play('drum'); } }, { endHold: 2.4 }); await close();
}

async function theNileDriesUp() {
  // 尼羅河的水一天比一天低，河床裂開，蘆葦倒在泥裡。打魚的人提著空網站在岸邊；織布的人手裡，一根線也沒有
  const river = nileRiver(SKY.scorch, { mood: 'grief', near: 0.8, wide: 9, reeds: 10 }); void river; const bed = new T.Mesh(new T.PlaneGeometry(90, 9), new T.MeshBasicMaterial({ color: '#a07850', transparent: true, opacity: 0 })); bed.rotation.x = -Math.PI / 2; bed.position.set(CENTRE, 0.36, -5.2); bed.renderOrder = 1; stage.add(bed); const fishers = folk(['egypt', [0.4, 0.4], -0.2, 'dim'], ['egypt', [1.6, 2.4], 0, 'ochre']), net = inHands(fishers[0], 'fishnet', { scale: 0.44 }), weaver = folk(['egyptw', [3, 5], 0.2, 'linen'])[0], loom = thing('webloom', [4.2, 7], 0, { scale: 0.4 }); void net; void loom; fishers.forEach(person => person.face('up')); weaver.face('side'); await arrive(CENTRE, '走到尼羅河邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(5, 7, { '必絕盡': () => { bg(tween(6, t => { bed.material.opacity = t * 0.96; })); play('low'); }, '減少枯乾': () => { [[-2, -5], [1.4, 2]].forEach(spot => { const crack = crackInGround(at(...spot), -2.4, { scale: fit(0.5, 0.8) }); crack.open?.(2); }); }, '蘆荻都必衰殘': () => { stirDust(at(-1, -3), 30, 5); play('crack'); }, '莊稼被風吹去': () => { wind(90, 24); play('wind'); } });
  await tell(8, 10, { '打魚的必哀哭': () => { fishers.forEach(person => { person.face('glum'); weep(person, 5); }); play('flute'); }, '撒網的': () => { const empty = thing('huntnet', [-0.6, -1.4], 0.2, { scale: 0.5, hidden: true }); empty.show(0.5, 'thud'); }, '織白布的': () => { weaver.face('glum'); play('creak'); }, '國柱必被打碎': () => { quake(0.2); play('crash'); bg(river.pillar.mesh ? tween(1.6, t => { river.pillar.mesh.rotation.z = t * 1.3; }) : tween(0.1, () => {})); } }, { endHold: 2.8 }); await close();
}

async function theFoolishPrincesOfZoan() {
  // 法老坐在寶座上，問了一個問題。最有名的謀士一個接一個說自己最聰明，說著說著，站都站不穩，東倒西歪，撞成一團
  const palace = pharaohsHall({}, { mood: 'city', throne: [3.2, 5.6] }), sages = folk(['counsellor', [-0.8, -2.4], -0.8, 'plum'], ['counsellor', [0.2, -0.6], -1, 'turquoise'], ['scribe', [1.2, 1.4], -0.8, 'saffron']); sages.forEach(person => person.face('side')); palace.king.face('side', true); await arrive(CENTRE, '走進法老的宮');
  await tell(11, 12, { '瑣安的首領': () => { callOut(sages[0], '瑣安的首領', 2.4); play('horn'); }, '成為愚謀': () => { palace.king.face('glum'); play('low'); }, '智慧人的子孫': () => { words(sages[0], palace.king, 'false', { count: 18 }); }, '古王的後裔': () => { words(sages[1], palace.king, 'false', { count: 18 }); }, '在哪裡呢': () => { palace.king.face('up'); heaven(at(0.4, 0.4), { rest: 0.24 }).pulse(3); play('light'); } });
  await tell(13, 15, { '受了迷惑': () => { sages.forEach(person => person.face('glum')); }, '走錯了路': () => { sages.forEach((person, index) => { bg(walkTo(person, person.p.x + (index % 2 ? 1.4 : -1), person.p.z, index % 2 === 0)); }); }, '乖謬的靈': () => { const swirl = tangledThought(at(0.2, -0.4), 4.4, {}); void swirl; play('wind'); }, '東倒西歪': () => { let sway = 0; const homes = sages.map(person => person.p.x); onUpdate(dt => { sway += dt; if (sway > 6) return; sages.forEach((person, index) => { person.a.mesh.rotation.z = Math.sin(sway * 2.6 + index) * 0.26; person.p.x = homes[index] + Math.sin(sway * 1.4 + index * 2) * 0.4; }); }); play('say3'); later(2.6, () => { play('thud'); sages[2].face('sit'); }); }, '都不成就': () => { palace.king.face('glum'); play('low'); } }, { endHold: 3 }); await close();
}

async function anAltarInEgypt() {
  // 埃及人害怕了。邊界上，有人立起一根柱子，田中間，有人用石頭疊了一座壇。受欺壓的人在那裡呼求，有人來救他們；手上的傷，慢慢好了
  land('dust', 'egyptfarm', 'still', { hill: 0.2, grass: 320, flowers: 0.1, trees: ['palm', 'palm'] }); new Actor('pyramid', at(-4, -11), -18, { y: 0.4, scale: 0.6, sink: 0, shadow: false }); const people = folk(['egypt', [-1.6, -3.6], -0.7, 'dim'], ['egyptw', [-0.7, -2.2], -0.9, 'dim'], ['egypt', [0.2, -0.6], -0.7, 'dim'], ['boy', [0.9, 0.6], -0.5, 'dim', 0.72]); people.forEach(person => person.face('glum')); await arrive(CENTRE, '走到埃及的邊界');
  const pillar = thing('templepillar', [4, 7.4], -2.2, { scale: 0.66, hidden: true }), altar = thing('plasterstone', [2.2, 3.6], -1.2, { scale: 0.74, hidden: true });
  await tell(16, 18, { '戰兢懼怕': () => { tremble(people, 0.04); play('low'); }, '猶大地': 'horn', '迦南的方言': () => { words(people[0], people[1], 'kind', { count: 20 }); people.forEach(person => person.face('side')); }, '滅亡城': 'drum' }, { hold: 0.4 });
  await tell(19, 20, { '築的一座壇': () => { altar.show(1.2, 'thud'); people[2].face('dig'); later(1, () => { [-0.3, 0.3].forEach(dx => fire(altar.p.x + dx, -1.1, 2.2, 0.5, 1)); play('fire'); }); }, '立的一根柱': () => { pillar.show(1.2, 'rise'); }, '哀求耶和華': () => { people.forEach(person => person.face('pray')); play('flute'); }, '一位救主': () => { skyTo('gold', 3); heaven(altar.p.x, { rest: 0.4 }).pulse(4); play('light'); play('horn'); } });
  await tell(21, 22, { '必被埃及人所認識': () => { people.forEach(person => person.face('up')); play('chime'); }, '又擊打又醫治': () => { people.forEach((person, index) => later(index * 0.3, () => { person.garb = ['linen', 'teal', 'sky', 'sun'][index]; person.face('down'); heart(person, { power: 1.1 }).beat(); })); play('heart'); }, '應允他們的禱告': () => { lightsRise([1, 1.6], { count: 50, wide: 6 }); play('harp'); } }, { endHold: 3 }); await close();
}

async function aHighwayAndThreeBlessings() {
  // 一條長長的大路，這一頭是埃及的金字塔，那一頭是亞述的高塔，中間是錫安。三國的人從兩頭走過來，在中間坐下，一起吃餅
  land('morning', 'steppe', 'psalm', { hill: 0.5, grass: 420, flowers: 0.6, trees: ['palm', 'cypress'] }); new Actor('pyramid', at(-4.6, -12), -15, { y: 0.4, scale: fit(0.44, 0.6), sink: 0, shadow: false }); new Actor('ziggurat', at(4.6, 12), -14, { y: 0.4, scale: fit(0.56, 0.8), sink: 0, shadow: false }); const mount = holyMount([0.3, 0.4], -13, { scale: fit(0.42, 0.56), y: -0.2 }); way((t, bend) => [at(-10, -18) + t * fit(20, 36), -0.7 + Math.sin(t * 6) * 0.2 * bend], { wide: 1.5 }).lit(1, 3); const egypt = folk(['egypt', [-6, -11], -0.7, 'linen'], ['egyptw', [-7, -12.6], -0.9, 'teal']), assyria = folk(['assyrian', [6, 11], -0.7, 'clay'], ['assyrianb', [7, 12.6], -0.9, 'plum']), israel = folk(['father', [-0.4, -0.8], -1, 'ochre'], ['mother', [0.6, 0.8], -1.1, 'rose']); await arrive(CENTRE, '走到一條大道上');
  await tell(23, 24, { '通亞述去的大道': () => { play('horn'); egypt.forEach((person, index) => bg(walkTo(person, at(-1.4 - index * 0.8, -2.6 - index * 1.4), person.p.z))); assyria.forEach((person, index) => bg(walkTo(person, at(1.6 + index * 0.8, 2.6 + index * 1.4), person.p.z, true))); play('step'); }, '一同敬拜': () => { [...egypt, ...assyria, ...israel].forEach(person => person.face('up')); mount.shine(3, 0.8); play('harp'); }, '三國一律': () => { callOut(egypt[0], '埃及', 3); callOut(assyria[0], '亞述', 3); callOut(israel[0], '以色列', 3); }, '得福': () => { petals(50, CENTRE, 16); play('chime'); } });
  const table = thing('mealmat', [0.1, 0], 0.1, { scale: 0.8, hidden: true });
  await tell(25, 25, { '我的百姓': () => { egypt.forEach(person => heart(person, { power: 1.1 }).beat()); play('heart'); }, '我手的工作': () => { assyria.forEach(person => heart(person, { power: 1.1 }).beat()); play('heart'); }, '我的產業': () => { israel.forEach(person => heart(person, { power: 1.1 }).beat()); play('heart'); }, '都有福了': () => { table.show(0.6, 'pop'); [...egypt, ...assyria, ...israel].forEach(person => person.face('sit')); skyTo('glory', 3); tune([0, 4, 7, 9, 12, 12], 0.34); lightTree(19, { spot: [3.4, 6.8], z: -1.8 }); } }, { endHold: 6 }); await close(2.2);
}

export const SCENES = [ridingOnASwiftCloud, theNileDriesUp, theFoolishPrincesOfZoan, anAltarInEgypt, aHighwayAndThreeBlessings];
