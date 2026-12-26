// 以賽亞書第二十一章：南方的旋風；站在望樓上；夜裡如何；拿水拿餅
import { Actor, Beast, bg, glint, groundAt, later, lerp, play, tween, wind } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut } from './actors.js';
import { standAt } from './town.js';
import { inHands, onHead } from './land.js';
import { cedarHall, lampFor } from './citadel.js';
import { whirlwind } from './prophets.js';
import { mounted, quake } from './battle.js';

async function whirlwindsFromTheSouth() {
  // 沙漠那一頭捲起一根沙柱，越來越近。先知按著肚子蹲下來，他看見的事太可怕了。城裡的人還在大廳擺筵席，有人大喊：起來，擦亮盾牌
  land('dust', 'arabia', 'war', { hill: 0.6, grass: 30, flowers: 0, trees: ['acacia', 'stump'] }); const storm = whirlwind(at(4, 9), { z: -4, colour: '#d8b888', high: 11 }), prophet = role('以賽亞', [0, -0.6], { pose: 'side', z: -0.6 }); await arrive(CENTRE, '走到曠野的邊上');
  await tell(1, 4, { '從曠野': () => { storm.to(1, 2); play('wind'); }, '猛然掃過': () => { bg(tween(4, t => { storm.x = lerp(at(4, 9), at(1.4, 2.4), t); })); wind(90, 26); }, '毀滅的行毀滅': 'thunder', '米底亞啊': 'horn', '滿腰疼痛': () => { prophet.named(2.4); prophet.face('bow'); play('heart'); tremble([prophet], 0.03); }, '不能看': () => { prophet.face('glum'); }, '我所羨慕的黃昏': () => { skyTo('dusk', 3); storm.to(0, 2); }, '我的戰兢': 'low' }, { hold: 0.5, endHold: 0.8 });
  const hall = await changeScene(() => { cedarHall({ mood: 'pipe', throne: at(9, 20) }); thing('longtable', [1.2, 1.6], -1.6, { scale: fit(0.5, 0.62) }); const guests = folk(['prince', [0, -0.8], -1.9, 'purple'], ['lady', [1.2, 1.4], -2, 'crimson'], ['officer', [2.4, 3.6], -1.9, 'iron'], ['officer', [3.4, 5.6], -0.9, 'armour']); standBy(CENTRE); return { guests }; });
  await tell(5, 5, { '擺設筵席': () => { hall.guests.forEach(person => inHands(person, 'handbowl', { scale: 0.32 })); play('flute'); }, '你們起來': () => { hall.guests.slice(2).forEach(person => person.face('side', true)); play('horn'); quake(0.16); }, '用油抹盾牌': () => { hall.guests.slice(2).forEach(person => inHands(person, 'shield', { scale: 0.5 })); play('clang'); glint(at(2.8, 4.4), 1.8, -0.6, '#ffffff', 40); } }, { endHold: 2.6 }); await close();
}

async function onTheWatchtower() {
  // 守望的人站在望樓上，白天站，晚上也站。他看見騎馬的，一對一對地來；又是驢子，又是駱駝。他大聲喊：巴比倫傾倒了
  land('gold', 'judea', 'hold', { hill: 1, grass: 260, flowers: 0, trees: ['olive', 'olive'] }); const tower = new Actor('vinetower:0', at(1.8, 2.8), -2.2, { scale: fit(0.84, 0.94) }), watchman = folk(['soldier', [1.8, 2.8], -2.1, 'ochre'])[0], top = groundAt(at(1.8, 2.8), -2.2) + (118 - 26) / 16 * fit(0.84, 0.94); void tower; standAt(watchman, top); watchman.face('side'); const prophet = role('以賽亞', [-0.2, -0.8], { pose: 'side' }); await arrive(CENTRE, '走到望樓下面', { up: [4.4, 3.5] });
  await tell(6, 8, { '設立守望的': () => { prophet.named(2.4); prophet.face('up'); play('horn'); }, '騎馬的': () => { [0, 1].forEach(row => { const rider = mounted('officer', 'crimson', at(9 + row * 1.4, 16 + row * 2), -4 - row * 0.7, { beast: 'horse', sp: 3, flip: true }); bg(rider.go(at(-9, -16))); }); play('step'); }, '又看見驢隊': () => { [0, 1].forEach(index => { const donkey = new Beast('donkey', at(10 + index * 1.6, 18 + index * 2), -3.4, { s: 0.8, flip: true }); donkey.sp = 3; bg(donkey.go(at(-10, -18), -3.4)); }); }, '駱駝隊': () => { const camel = new Beast('camel', at(12, 22), -3.8, { s: 0.9, flip: true }); camel.sp = 3; bg(camel.go(at(-10, -18), -3.8)); }, '像獅子吼叫': () => { play('roar'); watchman.face('up'); }, '整夜立在': () => { skyTo('night', 3, { stars: 1.2 }); lampFor(watchman, {}); } });
  await tell(9, 10, { '一對一對地來': () => { watchman.face('side'); play('step'); }, '巴比倫傾倒了': () => { play('horn'); watchman.face('down'); callOut(watchman, '傾倒了！', 2.6); quake(0.24); }, '都打碎於地': () => { [0, 1, 2].forEach(index => { const piece = thing(['idol', 'carvedimage', 'dagonhead'][index], [3.4 + index * 0.7, 5.6 + index * 1.2], -0.4, { scale: 0.4, y: 4 }); later(index * 0.24, () => { bg(piece.to(piece.p.x, 0.76, 0.5).then(() => { piece.tip(1.4, 0.2); stirDust(piece.p.x, 14, 1); })); play('crash'); }); }); }, '被打的禾稼': () => { prophet.face('side', true); play('flute'); }, '都告訴你們了': 'harp' }, { endHold: 2.8 }); await close();
}

async function watchmanWhatOfTheNight() {
  // 半夜，西珥山那邊有人喊：守望的啊，夜裡還有多久？塔上的人回答：早晨快到了，可是黑夜也會再來。你要問，就再回來問
  land('deepnight', 'seir', 'still', { hill: 1.6, grass: 160, flowers: 0, trees: ['acacia', 'acacia'], stars: 1.4 }); const tower = new Actor('vinetower:0', at(2.4, 4), -2, { scale: fit(0.8, 0.9) }), watchman = folk(['elder', [2.4, 4], -1.9, 'wool'])[0], caller = folk(['man', [-1.4, -3.4], -0.6, 'clay'])[0]; void tower; standAt(watchman, groundAt(at(2.4, 4), -2) + (118 - 26) / 16 * fit(0.8, 0.9)); watchman.face('side', true); caller.face('up'); lampFor(watchman, {}); await arrive(CENTRE, '走到西珥山下', { up: [4.4, 3.5] });
  await tell(11, 11, { '從西珥呼問': () => { play('breath'); }, '夜裡如何': () => { words(caller, watchman, 'kind', { count: 18 }); later(3, () => { words(caller, watchman, 'kind', { count: 18 }); play('breath'); }); } });
  const dawn = greatLight(at(4, 9), { z: -14, wide: fit(14, 26), high: 8 });
  await tell(12, 12, { '早晨將到': () => { dawn.to(0.6, 3); skyTo('dawn', 3); play('light'); play('bird'); caller.face('up'); }, '黑夜也來': () => { later(1.6, () => { dawn.to(0.08, 3); skyTo('night', 3, { stars: 1.2 }); play('low'); }); }, '可以回頭再來': () => { caller.face('side', true); bg(walkTo(caller, at(-3, -7), -0.6, true)); play('flute'); } }, { endHold: 4 }); await close();
}

async function waterForTheThirsty() {
  // 阿拉伯的樹林裡，有一隊客旅躲在樹後面。提瑪的人聽說了，頂著水罐、抱著餅跑過來：先喝一口水吧
  land('dusk', 'shur', 'rest', { hill: 0.5, grass: 120, flowers: 0, trees: ['palm', 'palm', 'acacia', 'palm'], stars: 0.5 }); const travellers = folk(['merchant', [1, 1.4], -0.9, 'dim'], ['youth', [2, 3], -0.8, 'dim'], ['mother', [2.9, 4.6], -1, 'dim'], ['boy', [3.5, 5.6], -0.7, 'dim', 0.72]), camel = new Beast('camel', at(4.6, 8.4), -1.8, { s: 0.9, flip: true }), helpers = folk(['maid', [-5, -9], -0.6, 'teal'], ['father', [-6, -10.6], -0.7, 'saffron']); void camel; travellers.forEach(person => person.face('sit')); onHead(helpers[0], 'waterjug', { scale: 0.4 }); inHands(helpers[1], 'bread', { scale: 0.44 }); await arrive(CENTRE, '走進沙漠的小樹林');
  await tell(13, 15, { '底但結伴的客旅': () => { callOut(travellers[0], '底但的客旅', 2.4); }, '拿水來': () => { helpers.forEach((person, index) => { person.sp = 3; bg(walkTo(person, at(0 - index, 0 - index * 1.4), person.p.z)); }); play('step'); }, '拿餅來': () => { later(1, () => { travellers.forEach((person, index) => later(index * 0.3, () => { person.face('side', true); inHands(person, index % 2 ? 'handbowl' : 'bread', { scale: 0.34 }); heart(person, { power: 0.9 }).beat(); play('pop'); })); }); }, '逃避刀劍': 'drum', '弓與刀兵': 'low' });
  await tell(16, 17, { '一年之內': () => { skyTo('night', 3, { stars: 1.4 }); play('horn'); }, '歸於無有': 'wind', '弓箭手': () => { const bow = thing('bow', [-1.6, -4], 0.2, { scale: 0.6, y: 0.8, hidden: true }); bow.show(0.4); later(0.8, () => { bow.tip(1.3, 0.4); play('crack'); }); }, '必然稀少': () => { lightTree(21, { spot: [-2.4, -6], z: -2.2 }); } }, { endHold: 5.8 }); await close(2);
}

export const SCENES = [whirlwindsFromTheSouth, onTheWatchtower, watchmanWhatOfTheNight, waterForTheThirsty];
