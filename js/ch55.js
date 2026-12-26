// 以賽亞書第五十五章：就近水來；可尋找的時候；雨雪從天降；拍掌的樹
import { Actor, bg, later, petals, play, setMood, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { riseToHeaven } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, thing } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { growUp, treesRejoice } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { inHands } from './land.js';
import { rainfall } from './kingdom.js';

async function comeToTheWaters() {
  // 市場裡有人大聲喊：口渴的都來！沒有錢也沒關係！水、牛奶、餅，全都不用錢。有個窮小孩摸摸空空的口袋，不敢相信
  market('morning', 'elim', 'pipe', { stalls: [1, 3, 0, 2] }); const caller = folk(['father', [1.6, 2.4], -0.7, 'sun'])[0], table = thing('longtable', [2.6, 4.4], -1, { scale: fit(0.42, 0.52) }), pool = thing('stonepool', [0.2, -0.4], -1.4, { scale: fit(0.44, 0.56) }), poor = exiles([[-1.8, -5], [-2.6, -6.4], [-3.4, -7.8]], { z: -0.5 }); void table; void pool; ['milkbowl', 'bread', 'waterjug', 'honeycomb'].slice(0, fit(3, 4)).forEach((name, index) => thing(name, [1.9 + index * 0.6, 3 + index * 1], -0.7, { scale: 0.36, y: fit(1.6, 1.7) })); caller.face('side', true); await arrive(CENTRE, '走進有水的市場');
  await tell(1, 2, { '就近水來': () => { callOut(caller, '都來吧！', 2.6); caller.face('pray'); play('horn'); }, '沒有銀錢的': () => { poor.forEach((person, index) => { person.sp = 2; bg(walkTo(person, at(0.8 - index * 0.8, 1.2 - index * 1.4), person.p.z)); }); play('step'); }, '不用價值': () => { caller.face('side', true); poor.forEach((person, index) => later(index * 0.4, () => { inHands(person, ['milkbowl', 'bread', 'handbowl'][index], { scale: 0.36 }); play('pop'); })); }, '使人飽足': 'low', '享肥甘': () => { poor.comfort('down'); poor.forEach(person => heart(person, { power: 1.2 }).beat()); play('harp'); } });
  await tell(3, 5, { '就必得活': () => { heaven(at(0.4, 0), { rest: 0.4 }).pulse(4); poor.forEach(person => person.face('up')); play('light'); }, '立永約': 'chime', '萬民的君王': 'horn', '必向你奔跑': () => { const guests = folk(['cushite', [6, 12], -0.2, 'saffron'], ['egyptw', [7, 13.6], -0.3, 'linen'], ['persian', [8, 15], -0.2, 'azure']); guests.forEach((person, index) => { person.sp = 3.6; bg(walkTo(person, at(3 + index * 0.8, 5.4 + index * 1.4), person.p.z, true)); }); play('step'); } }, { endHold: 3.2 }); await close();
}

async function seekHimWhileHeMayBeFound() {
  // 走錯路的人停下來，把手上的東西放下，轉過身。他抬起頭：天那麼高。上帝的想法，也比我們的想法，高得那麼多
  land('dusk', 'twomountains', 'still', { hill: 1.8, grass: 340, flowers: 0.1, trees: ['oak', 'olive'], stars: 0.4 }); const man = folk(['scoundrel', [1.6, 2.4], -0.6, 'ash'])[0], bag = inHands(man, 'sack', { scale: 0.44 }), light = heaven(at(-0.6, -2), { rest: 0.3 }); man.face('side'); await arrive(CENTRE, '走到傍晚的山路上');
  await tell(6, 7, { '尋找他': () => { light.pulse(4); play('light'); }, '離棄自己的道路': () => { bag.remove?.(); thing('sack', [2.2, 3.4], -0.4, { scale: 0.44 }); man.face('side', true); play('thud'); }, '歸向耶和華': () => { man.sp = 1.4; bg(walkTo(man, at(0, -0.8), -0.6, true)); play('step'); }, '必廣行赦免': () => { later(1, () => { man.garb = 'linen'; man.face('up'); heart(man, { power: 1.4 }).beat(); }); light.pulse(6); play('harp'); } });
  await tell(8, 9, { '非同你們的意念': 'breath', '天怎樣高過地': () => { skyTo('deepnight', 3, { stars: 1.8 }); play('star'); riseToHeaven(man.p.x, { seconds: 5, count: 70, wide: 1.2 }); }, '我的意念高過': () => { play('chime'); play('flute'); } }, { endHold: 3.6 }); await close();
}

async function rainAndSnow() {
  // 雪落下來，雨落下來，不會空空地飛回天上。它們鑽進土裡，種子發芽，長高，變成麵包。上帝說出來的話，也是這樣
  land('ash', 'jezreel', 'still', { hill: 0.8, grass: 200, flowers: 0, trees: ['stump', 'olive'] }); const snow = snowfall({ centre: CENTRE }), rain = rainfall(), farmer = folk(['father', [0, -1], -0.7, 'ochre'])[0], sprouts = Array.from({ length: fit(9, 17) }, (_, index) => thing('crop', [-3.4 + index * 0.84, -8 + index * 1], -1 - index % 3 * 0.7, { scale: 0.9, hidden: true })); farmer.face('up'); await arrive(CENTRE, '走到下雪的田邊');
  await tell(10, 10, { '雨雪從天而降': () => { bg(snow.fall(1, 1.4)); play('wind'); }, '滋潤地土': () => { bg(snow.fall(0, 2)); rain.fall(0.6, 1.4); play('rain'); }, '發芽結實': () => { skyTo('morning', 5); rain.fall(0, 3); sprouts.forEach((sprout, index) => later(index * 0.1, () => { sprout.show(0.4); bg(tween(5, t => { sprout.u.uFrame.value = Math.min(3, Math.floor(t * 4)); })); })); play('rise'); setMood('life'); }, '要吃的有糧': () => { inHands(farmer, 'bread', { scale: 0.5 }); farmer.face('down'); heart(farmer, { power: 1 }).beat(); play('pop'); } });
  await tell(11, 11, { '我口所出的話': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); }, '徒然返回': 'breath', '必然亨通': () => { petals(50, CENTRE, 20, ['#ffe8a0', '#c8f0a0', '#ffffff']); farmer.face('pray'); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function treesClapTheirHands() {
  // 大家歡歡喜喜地走出來，平平安安地走回家。山在唱歌，田野的樹，都舉起枝子拍手！從前長刺的地方，現在長出松樹；從前長蒺藜的地方，現在開著花
  land('morning', 'gilead', 'psalm', { hill: 1.8, grass: 480, flowers: 0.8, trees: [] }); const trees = [['veg:pine', -4, -11], ['tree:olive', -2.2, -6.4], ['veg:oak', 3.2, 5.6], ['veg:pine', 4.8, 10.4], ['tree:olive', 0.6, -0.4]].map(([kind, phone, wide], index) => new Actor(kind, at(phone, wide), -3.6 - index % 2, { scale: fit(0.74, 0.94), sway: 0.02 })), walkers = folk(['father', [-5, -12], -0.6, 'ochre'], ['mother', [-5.9, -13.4], -0.7, 'teal'], ['girl', [-6.7, -14.8], -0.5, 'sun', 0.72], ['elder', [-7.6, -16.2], -0.7, 'wool'], ['singerb', [-8.5, -17.6], -0.6, 'sky'], ['cushite', [-9.4, -19], -0.7, 'saffron']), thorn = thing('thornhedge', [2.6, 4], -1.2, { scale: 0.5 }); await arrive(CENTRE, '走到唱歌的山谷');
  await tell(12, 12, { '歡歡喜喜而出來': () => { walkers.forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(2.4 - index * 0.9, 4 - index * 1.5), person.p.z)); }); play('step'); play('flute'); }, '發聲歌唱': () => { tune([0, 4, 7, 9, 12, 9, 12, 14, 16], 0.28); play('horn'); }, '也都拍掌': () => { treesRejoice(trees, 9); for (let i = 0; i < 12; i++) later(i * 0.4, () => play('pop')); petals(70, CENTRE, 22, ['#c8f0a0', '#ffffff', '#ffe8a8']); walkers.forEach(person => person.face('pray')); } });
  await tell(13, 13, { '松樹長出': () => { thorn.hide(1.2); const pine = new Actor('veg:pine', at(2.6, 4), -1.8, { scale: fit(0.6, 0.74) }); pine.mesh.visible = false; later(0.8, () => { bg(growUp(pine, 1.8)); play('rise'); }); }, '代替蒺藜': 'chime', '永遠的證據': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); walkers.forEach(person => heart(person, { power: 1.1 }).beat()); }, '不能剪除': () => { play('harp'); lightTree(55, { spot: [-3, -8.6], z: -2 }); } }, { endHold: 7.4 }); await close(2);
}

export const SCENES = [comeToTheWaters, seekHimWhileHeMayBeFound, rainAndSnow, treesClapTheirHands];
