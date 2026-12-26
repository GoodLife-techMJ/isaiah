// 以賽亞書第四十六章：馱著的偶像；懷抱到老；扛在肩上；從遠方來
import { Actor, Beast, G, bg, glint, later, onUpdate, play, setMood, tween } from './kit.js';
import { holyMount, lightTree } from './isaiahstage.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, pay, thing } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { glide } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { quake } from './battle.js';

async function idolsOnTiredBeasts() {
  // 巴比倫的兩個大神像，被綁在驢子和牛的背上逃難。牲畜的腿一直發抖，走幾步就彎下來。神救不了牠們，還要牠們背
  land('dust', 'urland', 'dust', { hill: 0.3, grass: 120, flowers: 0, trees: ['palm', 'stump'] }); new Actor('ziggurat', at(-4, -11), -15, { y: 0.4, scale: fit(0.8, 1), sink: 0, shadow: false }); const beasts = [new Beast('donkey', at(1.4, 2), -0.9, { s: 1.1 }), new Beast('ox', at(3.4, 5.8), -1.2, { s: 1.1 })], loads = beasts.map((beast, index) => { const idol = new Actor(['woodidol:2', 'baal'][index], beast.p.x, beast.p.z + 0.1, { y: 2, scale: [0.6, 0.5][index], sink: 0, shadow: false }); idol.lean = 0; onUpdate(() => { idol.p.x = beast.p.x - 0.1; idol.p.y = beast.p.y + [1.1, 1.4][index]; idol.mesh.rotation.z = idol.lean + Math.sin(G.time * 2 + index) * 0.05; }); return idol; }), driver = folk(['man', [-0.6, -1.8], -0.6, 'azure'])[0]; driver.face('side'); beasts.forEach(beast => { beast.sp = 0.5; }); await arrive(CENTRE, '走到逃難的隊伍旁邊');
  await tell(1, 2, { '彼勒屈身': () => { loads.forEach((idol, index) => bg(tween(1.4, t => { idol.lean = (index ? -0.3 : 0.3) * t; }))); play('creak'); }, '馱在獸和牲畜': () => { beasts.forEach(beast => bg(beast.go(beast.p.x + fit(1, 1.8), beast.p.z))); play('step'); }, '使牲畜疲乏': () => { beasts.forEach(beast => vapour(beast.p.x + 1, 1.4, 0, { count: 12 })); play('breath'); }, '一同彎腰屈身': () => { beasts.forEach(beast => bg(tween(1, t => { beast.a.mesh.scale.y = 1 - t * 0.24; }))); loads.forEach(idol => bg(tween(1, t => { idol.lean = Math.sign(idol.lean) * (0.3 + t * 0.7); }))); play('thud'); }, '倒被擄去': () => { driver.face('glum'); play('low'); } }, { endHold: 3 }); await close();
}

async function carriedToOldAge() {
  // 剛出生的小寶寶，被抱在懷裡；長大了，還是被抱著；頭髮白了，走不動了，也還是被抱著。從頭到尾，都是同一雙看不見的手
  land('dawn', 'pasture', 'rest', { hill: 0.9, grass: 480, flowers: 0.6, trees: ['oak', 'olive'] }); const cot = thing('cradle:1', [-1, -3.4], -0.6, { scale: 0.86 }), ages = folk(['girl', [0.4, -0.6], -0.6, 'sun', 0.66], ['woman', [1.7, 2.2], -0.7, 'teal'], ['crone', [3, 5], -0.6, 'wool']), beams = [[-1, -3.4], [0.4, -0.6], [1.7, 2.2], [3, 5]].map(spot => heaven(at(...spot), { rest: 0.05, width: 0.3 })); ages.forEach(person => person.face('down')); await arrive(CENTRE, '走到清早的草地');
  await tell(3, 4, { '一切餘剩的': 'chime', '從生下': 'breath', '蒙我保抱': () => { bg(beams[0].to(0.5, 1)); glint(cot.p.x, 1.8, -0.4, '#ffe8b0', 30); play('heart'); }, '蒙我懷搋': () => { bg(beams[1].to(0.5, 1)); ages[0].face('up'); heart(ages[0], { power: 1 }).beat(); play('pop'); }, '直到你們年老': () => { bg(beams[2].to(0.5, 1)); ages[1].face('up'); heart(ages[1], { power: 1 }).beat(); play('flute'); }, '直到你們髮白': () => { bg(beams[3].to(0.6, 1)); ages[2].face('up'); heart(ages[2], { power: 1.3 }).beat(); play('harp'); }, '我必懷抱': () => { wingsOfLight(at(1, 0.8), -1.8, { wide: fit(4, 7), high: fit(6, 5.4) }); play('light'); tune([0, 4, 7, 9, 12, 7, 4, 0], 0.5); } }, { endHold: 4.4 }); await close();
}

async function carriedOnTheShoulder() {
  // 有錢人從袋子裡抓出金子，請銀匠做一個神。大家把它扛在肩上，放好，它就站在那裡，一步也不會走。有人對它喊：救命啊！它一聲也沒有
  market('noon', 'nodcity', 'city', { stalls: [2, 0, 1, 3] }); const rich = folk(['wealthy', [0.2, -0.2], -0.8, 'purple'])[0], smith = folk(['mason', [1.6, 2.4], -0.8, 'ash'])[0], idol = thing('woodidol:2', [2.6, 4], -1, { scale: fit(0.76, 0.86), hidden: true }), caller = folk(['widow', [-1.4, -3.6], -0.5, 'dim'])[0]; rich.face('side'); smith.face('side', true); caller.face('glum'); await arrive(CENTRE, '走進熱鬧的街上');
  await tell(5, 6, { '將誰與我相比': 'thunder', '抓金子': () => { pay(rich, smith, 6); play('clang'); }, '製造神像': () => { smith.face('smith'); later(0.8, () => { idol.show(0.8, 'clang'); }); }, '又叩拜': () => { rich.face('bow'); play('low'); } });
  await tell(7, 7, { '扛在肩上': () => { bg(idol.to(idol.p.x, 2.2, 0.8).then(() => idol.to(at(1.6, 2.6), 2.2, 1.4))); play('step'); }, '安置在定處': () => { later(1, () => bg(idol.to(at(1.6, 2.6), 0.76, 0.6).then(() => play('thud')))); }, '人呼求它': () => { caller.sp = 2; bg(walkTo(caller, at(0.6, 0.8), -0.5).then(() => caller.face('pray'))); play('flute'); }, '不能答應': () => { setMood('silent'); play('wind'); }, '脫離患難': () => { caller.face('sit'); weep(caller, 5); play('low'); } }, { endHold: 3 }); await close();
}

async function aBirdFromTheEast() {
  // 還沒發生的事，上帝從一開始就說了。東邊的天空，有一隻大鳥飛過來，越來越近。救恩不會遲到，已經走到錫安的門口了
  land('dusk', 'judea', 'hold', { hill: 1.2, grass: 340, flowers: 0.1, trees: ['oak', 'olive'], stars: 0.5 }); const mount = holyMount([2.8, 5.6], -9.6, { scale: fit(0.7, 0.86) }), listeners = folk(['elder', [-0.8, -2.2], -0.6, 'wool'], ['man', [0.1, -0.6], -0.7, 'clay'], ['mother', [1, 1], -0.6, 'teal']); listeners.forEach(person => person.face('up')); await arrive(CENTRE, '走到山坡上');
  await tell(8, 10, { '自己作大丈夫': 'horn', '上古的事': 'star', '並無別神': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('light'); }, '我的籌算必立定': () => { play('thud'); quake(0.1); }, '我必成就': 'chime' });
  await tell(11, 13, { '召鷙鳥從東方來': () => { glide('greateagle', [at(8, 17), fit(8.6, 7), -8], [at(-7, -14), fit(5, 4.6), -1.6], { seconds: 6, scale: fit(0.8, 1.1) }); play('bird'); play('wind'); }, '也必做成': 'horn', '心中頑梗': () => { listeners[1].face('glum'); play('low'); }, '公義臨近': () => { mount.shine(4, 1); play('light'); skyTo('gold', 4); }, '施行救恩': () => { listeners.forEach(person => { person.face('pray'); heart(person, { power: 1.1 }).beat(); }); play('harp'); lightTree(46, { spot: [-3.2, -7.8], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [idolsOnTiredBeasts, carriedToOldAge, carriedOnTheShoulder, aBirdFromTheEast];
