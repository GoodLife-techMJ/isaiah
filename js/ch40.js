// 以賽亞書第四十章：安慰我的百姓；曠野的大路；草必枯乾；抱在懷中；水桶的一滴；一一稱其名；如鷹展翅
import { Actor, Beast, G, bg, glint, groundAt, later, petals, play, setMood, splash, tween, tweenEnv, wait, wind } from './kit.js';
import { greatLight, lightTree, lightsRise } from './isaiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { flowerField } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { chaffWind, cord, stirDust, way } from './psalmland.js';
import { heightOf, skyTo, tune } from './psalmthings.js';
import { glide, skyCurtain } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { home } from './town.js';
import { inHands } from './land.js';
import { greatSea } from './wonders.js';
import { farLights, quake } from './battle.js';

async function comfortMyPeople() {
  // 一百多年過去了。耶路撒冷的人坐在巴比倫的河邊，衣服灰灰的，沒有人說話。第一句話，是很輕很輕的：安慰，安慰我的百姓
  babylonCanal({ ...SKY.night, stars: 1 }, { mood: 'grief' }); const people2 = exiles([[-0.8, -2.4], [0.2, -0.8], [0.9, 0.4], [1.8, 2], [2.8, 3.8], [3.6, 5.4]]); people2.forEach((person, index) => { if (index % 2) person.face('sit'); }); await arrive(CENTRE, '走到巴比倫的河邊');
  await tell(1, 2, { '你們要安慰': () => { setMood('still'); play('breath'); heaven(CENTRE, { rest: 0.5 }).pulse(5); play('light'); }, '安慰我的百姓': () => { people2.forEach(person => heart(person, { power: 0.9 }).beat()); play('harp'); }, '說安慰的話': () => { skyTo('dawn', 6); lightsRise(0, { count: 50, wide: fit(8, 18), seconds: 4 }); play('flute'); }, '日子已滿了': 'chime', '罪孽赦免了': () => { people2.comfort('up'); tune([0, 4, 7, 9, 12], 0.5); play('light'); } }, { endHold: 3.6 }); await close();
}

async function aWayInTheWilderness() {
  // 沙漠裡，有人大聲喊：把路準備好！低的地方填滿，高的地方削平，彎來彎去的，變成一條筆直的大路，一直通到光裡
  land('dust', 'negev', 'light', { hill: 0.8, grass: 60, flowers: 0, trees: ['stump', 'acacia'] }); const path = way((t, bend) => [at(-9, -16) + t * fit(18, 32), -1.9 + Math.sin(t * 11) * 1.3 * bend], { wide: 2, colour: '#ecd8b0' }), mounds = [[-1.4, -3.6], [1.6, 2.6], [4, 7.6]].map(spot => thing('boulder:0', spot, -2.2, { scale: fit(0.5, 0.62) })), caller = folk(['man', [0, -0.6], -0.6, 'sack'])[0]; caller.face('side'); await arrive(CENTRE, '走進沙漠');
  await tell(3, 4, { '有人聲喊著說': () => { caller.face('up'); callOut(caller, '預備道路！', 2.6); play('horn'); }, '修平': () => { play('dig'); bg(path.straighten(0, 5)); }, '都要填滿': () => { stirDust(at(-3, -8), 40, 4); play('rumble'); }, '都要削平': () => { mounds.forEach((mound, index) => later(index * 0.4, () => { bg(tween(1.6, t => { mound.mesh.scale.y = 1 - t; }).then(() => { mound.mesh.visible = false; })); stirDust(mound.p.x, 30, 2); play('thud'); })); }, '必成為平原': () => { petals(20, CENTRE, 18, ['#fff0c0', '#ffe0a0']); play('chime'); } });
  const glow2 = greatLight(at(3, 8), { z: -13, wide: fit(16, 30), high: fit(13, 10) });
  await tell(5, 5, { '耶和華的榮耀': () => { bg(path.lit(1, 3)); glow2.to(1, 4); skyTo('glory', 4); play('light'); play('horn'); }, '必一同看見': () => { caller.face('pray'); const others = folk(['cushite', [1.2, 1.4], -0.7, 'saffron'], ['mother', [2.1, 2.8], -0.8, 'teal'], ['persian', [3, 4.4], -0.7, 'azure']); others.forEach(person => { person.appear(1); person.face('up'); }); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function theGrassWithers() {
  // 一片開著花的草地。風吹過來，花掉了，草黃了，一下子就乾了。可是有一行發亮的字，在風裡一動也不動
  land('noon', 'fields', 'still', { hill: 0.7, grass: 420, flowers: 0.4, trees: ['oak', 'olive'] }); const flowers = flowerField({ kinds: ['rose', 'white', 'purple'], count: fit(130, 240), depth: [-5, -1] }), listener = folk(['youth', [0.6, 0.4], -0.6, 'moss'])[0]; listener.face('up'); await arrive(CENTRE, '走進開滿花的草地');
  await tell(6, 7, { '你喊叫吧': 'horn', '我喊叫甚麼呢': () => { listener.face('pray'); play('breath'); }, '盡都如草': 'wind', '野地的花': () => { petals(30, CENTRE, 16); play('chime'); }, '吹在其上': () => { wind(90, 24); play('wind'); skyTo('scorch', 4); bg(flowers.bloom(0, 3)); later(1, () => bg(flowers.grow(0.15, 4))); petals(60, CENTRE, 22, ['#c8a060', '#a87c48', '#d8b878']); }, '百姓誠然是草': 'low' });
  await tell(8, 8, { '草必枯乾': 'breath', '永遠立定': () => { play('light'); play('harp'); skyTo('gold', 3); listener.face('up'); heaven(at(-1.4, -3.4), { rest: 0.4 }).pulse(3); const book = thing('openscroll', [1.6, 2.6], -2, { scale: fit(0.6, 0.8), y: fit(4, 3.2), hidden: true }); book.show(1.4, 'chime'); glint(at(1.6, 2.6), fit(5, 4.2), -1.8, '#ffe8b0', 60); } }, { endHold: 3.4 }); await close();
}

async function heGathersTheLambs() {
  // 報好消息的人爬到高高的山上大聲喊。傍晚，牧人領著羊回來了；走不動的小羊，抱在他的懷裡；帶著小寶寶的母羊，他就慢慢地走
  land('morning', 'highland', 'psalm', { hill: 1.8, grass: 440, flowers: 0.4, trees: ['cypress', 'cypress'] }); const rock = thing('boulder:0', [1.6, 2.6], -1.8, { scale: fit(0.84, 1) }), herald = folk(['maid', [1.6, 2.6], -1.7, 'sun'])[0]; heightOf(herald, groundAt(at(1.6, 2.6), -1.8) + fit(2.3, 2.8)); void rock; herald.face('down'); await arrive(CENTRE, '走到高山下面');
  await tell(9, 10, { '登高山': 'rise', '極力揚聲': () => { herald.face('pray'); play('horn'); }, '不要懼怕': 'chime', '看哪': () => { callOut(herald, '看哪！', 2.6); skyTo('gold', 3); heaven(at(1.6, 2.6), { rest: 0.5 }).pulse(5); play('light'); }, '大能者臨到': () => { play('horn'); quake(0.12); }, '他的賞賜': 'harp' }, { endHold: 0.7 });
  const pasture = await changeScene(() => { land('dusk', 'pasture', 'rest', { hill: 1, grass: 480, flowers: 0.3, trees: ['oak', 'olive'] }); const shepherd = folk(['father', [2.6, 4.4], -0.7, 'clay'])[0], flock2 = [[3.6, 6.2], [4.5, 7.8], [5.3, 9.4], [6.2, 11]].map(([phone, wide], index) => { const sheep = new Beast('sheep', at(phone, wide), -0.9 - index % 2 * 0.5, { s: 0.9, flip: true }); sheep.sp = 1; return sheep; }), lambs = [new Beast('sheep', at(4.1, 7), -0.3, { s: 0.5, flip: true })]; lambs[0].sp = 1; shepherd.sp = 1; shepherd.face('side', true); standBy(CENTRE); return { shepherd, flock2, lambs }; });
  await tell(11, 11, { '他必像牧人': () => { bg(walkTo(pasture.shepherd, at(0.6, 0.4), -0.7, true)); pasture.flock2.forEach((sheep, index) => bg(sheep.go(at(1.6 + index * 0.9, 2.2 + index * 1.6), sheep.p.z))); play('flute'); }, '抱在懷中': () => { inHands(pasture.shepherd, 'lamb', { scale: 0.5, dy: 0.56, dx: 0.2 }); heart(pasture.shepherd, { power: 1.2 }).beat(); play('heart'); }, '慢慢引導': () => { bg(pasture.lambs[0].go(at(1.2, 1.4), -0.3)); play('harp'); } }, { endHold: 4 }); await close();
}

async function aDropInTheBucket() {
  // 誰用手心量過海水？誰把山放在天平上秤過？一個水桶滴下一滴水，叮。萬國就像那一滴水。工匠正忙著替他們的神，釘一條鍊子，免得它倒下來
  const sea = greatSea({ ...SKY.morning }, { centre: CENTRE, mood: 'sea', near: 0.9 }); sea.calm(0.1); const scale2 = thing('scales', [1.8, 3], 0.1, { scale: fit(0.8, 0.94) }), man = folk(['scribe', [0, -0.6], 0.2, 'sky'])[0]; man.face('side'); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(12, 14, { '量諸水': () => { play('splash'); glint(CENTRE, 1, -3, '#b8ecff', 50); }, '量蒼天': 'star', '稱山嶺': () => { bg(tween(2, t => { scale2.mesh.rotation.z = Math.sin(t * 9) * 0.08; })); play('creak'); }, '測度耶和華的心': () => { man.face('up'); play('breath'); }, '誰教導他': 'low', '通達的道': 'chime' });
  const drop = thing('waterjug', [0.8, 0.8], 0.2, { scale: 0.6, y: 2.4, hidden: true });
  await tell(15, 17, { '水桶的一滴': () => { drop.show(0.6); later(0.8, () => { bg(drop.tip(-0.9, 0.6)); later(0.6, () => { const bead = new Actor('smoothstone', drop.p.x + 0.4, 0.3, { y: 2.2, scale: 0.1, sink: 0, shadow: false }); bead.mat.color.set('#a8e8ff'); bg(tween(0.7, t => { bead.p.y = 2.2 - t * t * 1.5; }).then(() => { bead.remove(); splash(drop.p.x + 0.4, 0.3, 14, 0.6); play('chime'); })); }); }); }, '微塵': () => { glint(scale2.p.x, 1.8, 0.2, '#fff0c0', 6); play('pop'); }, '極微之物': 'breath', '不夠當柴燒': 'crackle', '乃為虛空': 'wind' }, { endHold: 0.7 });
  const shop = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'hold', door: 24, lamps: [at(-3, -6), at(3.8, 7.4)] }); const idol = thing('woodidol:1', [1.8, 2.8], -1, { scale: fit(0.84, 1) }), smith = folk(['mason', [0.8, 1.2], -0.8, 'ash'])[0], buyer = folk(['wealthy', [3, 4.8], -0.8, 'purple'])[0]; smith.face('smith'); buyer.face('side', true); standBy(CENTRE); return { idol, smith, buyer }; });
  await tell(18, 20, { '誰比': 'breath', '匠人鑄造': () => { for (let i = 0; i < 4; i++) later(i * 0.4, () => { play('clang'); glint(shop.idol.p.x, 2, -0.8, '#ffe0a0', 8); }); }, '用金包裹': () => { shop.idol.setArt('woodidol:2'); glint(shop.idol.p.x, 2.6, -0.8, '#ffd860', 40); play('chime'); }, '鑄造銀鍊': 'clang', '不能搖動': () => { const base = shop.idol.p.x; cord(() => [base - 0.3, 2.6, -0.7], () => [base - 1.6, 0.9, -0.4], { thick: 0.04, slack: 0.2, colour: '#d8e0ec' }); cord(() => [base + 0.3, 2.6, -0.7], () => [base + 1.6, 0.9, -0.4], { thick: 0.04, slack: 0.2, colour: '#d8e0ec' }); bg(tween(1.4, t => { shop.idol.mesh.rotation.z = Math.sin(t * 16) * 0.07 * (1 - t); })); play('creak'); } }, { endHold: 2.8 }); await close();
}

async function heCallsThemAllByName() {
  // 夜裡抬起頭看：滿天的星星，一顆一顆亮起來，好像有人在點名。有一個算一個，連一顆也沒有少
  land('deepnight', 'steppe', 'night', { hill: 0.7, grass: 360, flowers: 0.1, trees: ['stump', 'acacia'], stars: 0.2 }); const child = folk(['girl', [0.6, 0.4], -0.5, 'sun', 0.76])[0], father = folk(['father', [1.5, 1.8], -0.7, 'azure'])[0]; [child, father].forEach(person => person.face('up')); const ringOfEarth = skyCurtain(CENTRE, { colour: '#4860b0', power: 0.34 }); await arrive(CENTRE, '走到沒有燈的曠野');
  await tell(21, 24, { '從起初': 'breath', '地球大圈': () => { play('light'); }, '鋪張穹蒼': () => { bg(ringOfEarth.open(1, 3.4)); play('wind'); }, '歸於虛無': 'low', '便都枯乾': () => { chaffWind(CENTRE, { seconds: 3 }); play('wind'); }, '像碎秸': 'breath' });
  const stars = farLights(400);
  await tell(25, 26, { '向上舉目': () => { bg(ringOfEarth.fade(1.6)); bg(tweenEnv({ stars: 0.6 }, 2)); child.face('pray'); }, '按數目領出': () => { bg((async () => { for (let i = 0; i < fit(40, 70); i++) { const across = (i * 0.618) % 1; stars.add(CENTRE + (across - 0.5) * fit(16, 44), fit(6, 4.6) + ((i * 0.37) % 1) * fit(13, 9), -13, i % 5 ? '#dfe8ff' : '#ffe6b0', G.time, 0.42 + (i % 3) * 0.16); if (i % 3 === 0) play('star'); await wait(0.13); } })()); }, '一一稱其名': () => { play('chime'); }, '一個都不缺': () => { play('harp'); bg(tweenEnv({ stars: 1.8 }, 2)); child.face('up'); heart(child, { power: 1.1 }).beat(); } }, { endHold: 4 }); await close();
}

async function wingsLikeEagles() {
  // 走了好久的人坐在路邊：上帝是不是把我忘記了？連年輕人都累得跌倒。可是等候上帝的人，像老鷹張開翅膀，飛起來了
  land('dusk', 'twomountains', 'grief', { hill: 2, grass: 260, flowers: 0, trees: ['oak', 'stump'] }); way(t => [at(-9, -16) + t * fit(18, 32), 0.1], { wide: 1.2, power: 0.8 }); const tired = folk(['father', [0, -0.8], -0.4, 'dim'], ['mother', [1, 0.8], -0.6, 'dim'], ['youth', [2, 2.4], -0.4, 'dim'], ['elder', [2.9, 4], -0.6, 'dim']); tired.forEach(person => person.face('glum')); tired[2].face('sit'); await arrive(CENTRE, '走到累倒的人旁邊');
  await tell(27, 28, { '你為何說': () => { tired[0].face('up'); play('flute'); }, '並不查問': 'low', '你豈不曾知道嗎': 'breath', '創造地極的主': () => { heaven(CENTRE, { rest: 0.5 }).pulse(5); play('light'); }, '也不困倦': 'harp' });
  await tell(29, 31, { '他賜能力': () => { tired.forEach((person, index) => later(index * 0.4, () => { heart(person, { power: 1.1 }).beat(); play('pop'); })); }, '全然跌倒': () => { tired[2].face('bow'); play('thud'); }, '重新得力': () => { skyTo('morning', 4); ['ochre', 'teal', 'moss', 'wool'].forEach((garb, index) => later(index * 0.2, () => { tired[index].garb = garb; tired[index].face('up'); })); play('rise'); setMood('light'); }, '如鷹展翅': () => { glide('greateagle', [at(-7, -15), 2.6, -1.6], [at(8, 16), fit(8, 6.4), -3], { seconds: 6, scale: fit(0.8, 1.1) }); later(1, () => glide('greateagle', [at(-8, -17), 3.4, -3], [at(8, 16), fit(9.4, 7.4), -5], { seconds: 7, scale: fit(0.56, 0.8) })); play('horn'); play('wind'); }, '奔跑卻不困倦': () => { tired.forEach(person => { person.sp = 3; bg(walkTo(person, person.p.x + fit(1.4, 3), person.p.z)); }); play('step'); }, '行走卻不疲乏': () => { tune([0, 4, 7, 9, 12, 14, 12], 0.4); lightTree(40, { spot: [-3, -7.4], z: -2.6 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [comfortMyPeople, aWayInTheWilderness, theGrassWithers, heGathersTheLambs, aDropInTheBucket, heCallsThemAllByName, wingsLikeEagles];
