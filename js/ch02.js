// 以賽亞書第二章：萬民流歸耶和華的山；地上滿了偶像；高傲的降為卑；拋給田鼠和蝙蝠
import { Actor, Beast, G, bg, later, lerp, onUpdate, petals, play, tween, wind } from './kit.js';
import { batsFly, beatInto, holyMount, lightTree } from './isaiahstage.js';
import { hoard, sigh } from './undersun.js';
import { CENTRE, at, collapse, fit, folk, land, market, role, thing } from './proverbstage.js';
import { arcOfLight, stirDust, way } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { farTown } from './town.js';
import { insideTheCave } from './wild.js';
import { lebanon } from './temple.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function allNationsShallFlow() {
  // 清早，一座山比所有的山都高，山頂的殿亮著。各國的人從四面走來，匯成一條河，往山上流。鐵匠把刀打成犁頭，把槍打成鐮刀
  land('dawn', 'highland', 'light', { hill: 1.6, grass: 420, flowers: 0.4, trees: ['olive', 'olive'], stars: 0.5 }); const hill = holyMount([2, 4.4], -9), path = way((t, bend) => [lerp(at(-9, -16), hill.p.x, t), lerp(0.6, -8, t * t) + Math.sin(t * 6) * 0.5 * bend], { wide: 1.2 }), prophet = role('以賽亞', [-1.8, -3.4], { pose: 'side', z: -0.5 }); await arrive(CENTRE, '走到山腳下');
  const nations = fromEveryWind(at(0.4, 0.8), fit(6, 9), { spacing: fit(0.86, 1.1), z: -1 });
  await tell(1, 3, { '以賽亞得默示': () => { prophet.named(2.6); }, '耶和華殿的山': () => { hill.shine(5); play('rise'); }, '萬民都要流歸': () => { bg(nations.come()); path.lit(1, 3); play('step'); }, '來吧': () => { nations.forEach((person, index) => later(index * 0.16, () => person.face('up'))); play('horn'); }, '奔雅各': 'step', '必出於錫安': () => { arcOfLight([hill.p.x, hill.top, -8.6], [at(-2, -5), 1.6, 0], { high: 2, seconds: 2.4 }); play('harp'); } });
  const smiths = [beatInto('swordblade', 'plough', [0.4, 0.6], 0.3, { scale: [0.62, 0.56], y: 0.9 }), beatInto('spear', 'sicklehook', [2.8, 4], 0.3, { scale: [0.56, 0.62], y: 0.9 })]; smiths.forEach(item => { item.mesh.visible = false; });
  await tell(4, 5, { '斷定是非': () => { nations.forEach(person => person.face('down')); }, '他們要將刀': () => { smiths[0].mesh.visible = true; smiths[0].strike(); nations[Math.floor(nations.length / 2)].face('smith'); }, '把槍打成鐮刀': () => { smiths[1].mesh.visible = true; smiths[1].strike(); }, '不再學習戰事': () => { petals(40, CENTRE, 12); play('flute'); }, '在耶和華的光明中': () => { skyTo('morning', 3); hill.light.to(1.1, 2); prophet.face('up'); heaven(CENTRE, { rest: 0.5 }).pulse(3); } }, { endHold: 3 }); await close();
}

async function fullOfIdols() {
  // 換一座城：滿街的金子、馬車，每一個轉角都立著自己手做的像，人一個接一個跪下去
  market('noon', 'philistia', 'city', { stalls: [1, 3, 0, 2] }); const gold = hoard([-1.6, -3], -0.9, { stage: 2, scale: 0.6 }), idols = [['idol:0', 0.6, 1.4], ['baal', 2.6, 4.2], ['carvedimage', 4.2, 7.4]].map(([name, phone, wide]) => thing(name.split(':')[0], [phone, wide], -1.8, { scale: name === 'baal' ? 0.62 : 0.66, hidden: true })), crowd = folk(['merchant', [-0.6, -1], -0.6, 'crimson'], ['man', [1.2, 2.4], -0.6, 'moss'], ['lady', [2.2, 5.2], -0.5, 'purple'], ['servant', [3.4, 6.6], -0.8, 'ash']), prophet = role('以賽亞', [-2.6, -5], { pose: 'side', z: -0.8 }); crowd.forEach((person, index) => person.face('side', index % 2 === 0)); await arrive(CENTRE, '走進熱鬧的城');
  await tell(6, 7, { '離棄了': () => { prophet.face('glum'); play('low'); }, '東方的風俗': () => { play('flute'); }, '擊掌': 'cymbal', '滿了金銀': () => { gold.to(4); later(0.8, () => gold.to(5)); }, '滿了馬匹': () => { const chariot = new Actor('chariot', at(-9, -16), -2.6, { scale: 0.8 }), horse = new Beast('horse', at(-7, -13.6), -2.6, { s: 0.9 }); horse.sp = 4; bg(horse.go(at(11, 18), -2.6)); onUpdate(() => { chariot.p.x = horse.p.x - 2.3; }); play('step'); } });
  await tell(8, 9, { '滿了偶像': () => { idols.forEach((idol, index) => later(index * 0.4, () => idol.show(0.8, 'thud'))); }, '自己手所造的': () => { crowd[3].face('smith'); play('clang'); }, '屈膝': () => { crowd.slice(1).forEach((person, index) => later(index * 0.4, () => person.face('bow'))); play('drum'); }, '不可饒恕': () => { skyTo('storm', 2.4); prophet.face('pray'); play('thunder'); } }, { endHold: 2.4 }); await close();
}

async function theLoftyShallBeBroughtLow() {
  // 風從天上下來：黎巴嫩最高的香柏樹彎下腰，山嶺上的高臺倒塌，海上的大船沉下去；只有天上的光一直沒有動
  lebanon({ ...SKY.storm }, { mood: 'flood' }); const cedars = [[-1.4, -3.4], [1.2, 1.4], [3.6, 6.4]].map((spot, index) => thing('lebanoncedar', spot, -2.4 - index % 2, { scale: fit(0.62, 0.8) })), proud = folk(['prince', [0, -1], -0.6, 'purple'], ['lady', [2.2, 3.6], -0.6, 'crimson']); proud.forEach(person => person.face('down')); await arrive(CENTRE, '走到黎巴嫩的山上');
  await tell(10, 13, { '進入巖穴': 'rumble', '必降為卑': () => { proud[0].face('bow'); play('low'); }, '都必屈膝': () => { proud[1].face('bow'); }, '被尊崇': () => { heaven(CENTRE, { rest: 0.4 }).pulse(3); play('light'); }, '一個日子': 'thunder', '高大的香柏樹': () => { play('wind'); wind(90, 24); cedars.forEach((tree, index) => later(index * 0.6, () => { bg(tree.tip(index % 2 ? -1.35 : 1.35, 1.8)); later(1.4, () => { play('crash'); stirDust(tree.p.x, 30, 2); }); })); } }, { endHold: 1 });
  const fortress = await changeScene(() => { land('storm', 'twomountains', 'flood', { hill: 2, grass: 160, flowers: 0, trees: ['stump', 'stump'] }); const tower = new Actor('strongtower', at(1.6, 2.6), -3, { scale: fit(0.7, 0.86), shadow: false }), walls = farTown(at(-3, -7), -10, { scale: 0.6, seed: 12 }); standBy(CENTRE); return { tower, walls }; });
  await tell(14, 15, { '高山的峻嶺': 'rumble', '堅固城牆': () => { quake(0.3); fortress.walls.ruin(); later(0.6, () => { bg(collapse(fortress.tower, 1.6)); }); } }, { endHold: 1.6 });
  const port = await changeScene(() => { const sea = greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'flood', near: 0.8 }), ship = new Actor('ship', at(1, 2), -4.4, { y: 0.1, scale: fit(0.6, 0.74), sink: 0, shadow: false }); onUpdate(() => { if (!ship.gone) ship.mesh.rotation.z = Math.sin(G.time * 1.2) * 0.07; }); standBy(CENTRE, { lane: 2, up: [4.2, 3.4], pitch: 12 }); return { sea, ship }; });
  await tell(16, 18, { '他施的船隻': () => { port.sea.rise(1, 2); play('horn'); }, '可愛的美物': () => { port.ship.gone = true; bg(tween(3.4, t => { port.ship.mesh.rotation.z = t * 0.6; port.ship.p.y = 0.1 - t * 6; })); play('bigsplash'); }, '狂妄的必降卑': () => { port.sea.calm(2); }, '惟獨耶和華被尊崇': () => { skyTo('gold', 3); heaven(CENTRE, { rest: 0.4 }).pulse(3); play('light'); play('harp'); }, '全然廢棄': 'splash' }, { endHold: 2.8 }); await close();
}

async function castToTheBats() {
  // 地震動的時候，人抱著金的、銀的偶像往山洞裡跑；跑不動了，就把它們丟在地上，留給田鼠和蝙蝠
  insideTheCave({ mouth: at(-7, -13), mood: 'hold', light: 1.2 }); const men = folk(['prince', [-2.4, -5], -0.7, 'purple'], ['merchant', [-3.6, -7.4], -1, 'crimson'], ['man', [-1.2, -3], -1.2, 'moss']); men.forEach(person => { person.face('side'); person.sp = 3; }); const gods = [['goldcalf', 0], ['idol', 1], ['silverpot', 2]].map(([art, index]) => holding(men[index], art, { dx: 0.4, dy: 0.7, scale: 0.4 })); await arrive(CENTRE, '走進山洞裡面');
  await tell(19, 20, { '使地大震動': () => { quake(0.3); play('rumble'); men.forEach((person, index) => bg(walkTo(person, at(1 + index * 1.1, 1.6 + index * 2), person.p.z))); }, '進入土穴': () => { play('step'); men.forEach(person => stirDust(person.p.x, 10, 1)); }, '金偶像': () => { men.forEach((person, index) => later(index * 0.3, () => { const idol = gods[index]; idol.mesh.visible = false; const fallen = thing(['goldcalf', 'idol', 'silverpot'][index], 0, 0.2, { scale: 0.44, y: 1.4 }); fallen.p.x = person.p.x + 0.8; bg(fallen.to(person.p.x + 1.3, 0.75, 0.6).then(() => { play('clang'); fallen.tip(-1.3, 0.3); })); })); }, '田鼠和蝙蝠': () => { batsFly(8); play('creak'); } });
  await tell(21, 22, { '巖石穴裡': () => { quake(0.2); men.forEach(person => person.face('bow')); }, '威嚴的榮光': () => { const lit = heaven(at(-5, -9), { rest: 0.5 }); lit.pulse(4); play('light'); }, '休要倚靠世人': () => { men.forEach(person => person.face('side', true)); }, '不過有氣息': () => { sigh(men[0]); later(0.6, () => sigh(men[2])); }, '可算甚麼': () => { lightTree(2, { spot: [2.6, 5.4], z: -2.6, y: 0.7 }); } }, { endHold: 5.4 }); await close(2);
}

export const SCENES = [allNationsShallFlow, fullOfIdols, theLoftyShallBeBroughtLow, castToTheBats];
