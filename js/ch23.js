// 以賽亞書第二十三章：靜默無言；賜冠冕的城；向海伸手；七十年後
import { Actor, G, bg, later, lerp, onUpdate, petals, play, tween } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { hoard, passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, pay, thing } from './proverbstage.js';
import { daysGoBy } from './psalmland.js';
import { birdFlight, skyTo, tune } from './psalmthings.js';
import { sky } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown } from './town.js';
import { inHands } from './land.js';
import { harpNotes } from './elah.js';
import { greatSea } from './wonders.js';
import { quake, smokeColumn } from './battle.js';

// 海上的泰爾：城在水中央的島上
const seaOfTyre = (sky, { mood = 'sea', ruined = 0 } = {}) => { const sea = greatSea({ ...SKY[sky] }, { centre: CENTRE, mood, near: 0.9 }), city = new Actor('tyrecity:' + ruined, at(1.6, 3.4), -7.4, { y: 0.1, scale: fit(0.62, 0.86), sink: 0, shadow: false }); sea.waves.forEach(wave => { wave.mesh.visible = false; }); return { sea, city }; };
const sailing = (spot, z, to, seconds, scale = 0.5) => { const ship = new Actor('ship', at(...spot), z, { y: 0, scale: fit(scale * 0.8, scale), sink: 0, shadow: false, flip: to[1] < spot[1] }); onUpdate(() => { ship.p.y = Math.sin(G.time * 1.3 + z) * 0.08; ship.mesh.rotation.z = Math.sin(G.time + z) * 0.03; }); bg(tween(seconds, t => { ship.p.x = lerp(at(...spot), at(...to), t); }, t => t)); return ship; };

async function beStillYouPeopleOfTheCoast() {
  // 從他施回來的大船，遠遠看見的不是熱鬧的碼頭，是冒著煙的廢墟。船員放下帆，誰也沒有說話
  const { city } = seaOfTyre('gold', { mood: 'sea' }), sailors = folk(['sailor', [-0.8, -2.4], 0.2, 'teal'], ['sailor', [0.1, -1], 0.3, 'ochre'], ['merchant', [-1.7, -4], 0.2, 'plum']); sailors.forEach(person => person.face('up')); const ship = sailing([-6, -13], -3.4, [-1.4, -3.6], 9, 0.62); void ship; await arrive(CENTRE, '走到海邊的港口', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(1, 1, { '他施的船隻': 'horn', '變為荒場': () => { city.setArt('tyrecity:1'); smokeColumn(city.p.x, -7.2, { y: 3, rate: 16, height: 1.4, strength: 0.8 }); play('crash'); skyTo('dusk', 4); }, '這消息': () => { sailors.forEach(person => person.face('glum')); play('low'); } });
  await tell(2, 5, { '靜默無言': () => { play('breath'); }, '列國的大碼頭': () => { ['spicejars', 'sack', 'basketwide'].forEach((name, index) => thing(name, [1.6 + index * 1, 2.4 + index * 1.7], 0.4, { scale: 0.5, hidden: true }).show(0.5 + index * 0.2)); }, '你當慚愧': 'splash', '傳到埃及': () => { birdFlight([city.p.x, 4, -7], [at(-7, -14), 7, -5], { seconds: 4, scale: 0.7 }); play('bird'); } }, { hold: 0.4, endHold: 2.6 }); await close();
}

async function bestowerOfCrowns() {
  // 從前的泰爾，商人都穿得像王子，送出去的冠冕一頂又一頂。是誰定意要它倒下的呢？是萬軍之耶和華
  market('morning', 'coast', 'city', { stalls: [3, 1, 2, 0] }); const lords = folk(['merchant', [-0.4, -1], -0.7, 'purple'], ['prince', [0.8, 1], -0.8, 'crimson'], ['wealthy', [2, 3.2], -0.7, 'sun'], ['lady', [3.1, 5.4], -0.8, 'plum']), crowns = [[0.2, 0], [1.4, 2.1], [2.6, 4.3]].map(spot => thing('goldcrown', spot, 0, { scale: 0.34, y: 2.6, hidden: true, glow: 0.2 })); lords.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走進泰爾的市場');
  await tell(6, 7, { '過到他施去': 'horn', '歡樂的城': () => { play('flute'); play('cymbal'); petals(24, CENTRE, 12); }, '往遠方寄居': () => { passAcross([['mother', 'dim'], ['boy', 'dim'], ['elder', 'dim']], { speed: 2.4, gap: 0.8, z: 0.4 }); play('step'); } });
  await tell(8, 9, { '賜冠冕的': () => { crowns.forEach((crown, index) => later(index * 0.3, () => crown.show(0.5, 'chime'))); lords.forEach(person => person.face('down')); }, '尊貴人': 'horn', '是誰定的呢': () => { lords.forEach(person => person.face('up')); play('breath'); }, '萬軍之耶和華所定的': () => { play('thunder'); heaven(CENTRE, { rest: 0.4 }).pulse(4); quake(0.2); }, '高傲的榮耀': () => { crowns.forEach((crown, index) => later(index * 0.2, () => { bg(crown.to(crown.p.x, 0.76, 0.5)); play('clang'); })); lords.forEach(person => person.face('bow')); } }, { endHold: 2.8 }); await close();
}

async function handOverTheSea() {
  // 一道光從天上伸到海面，海水都震動了。城堡一座一座倒下，逃難的船往基提去，可是到了那裡，也找不到可以休息的地方
  const { sea, city } = seaOfTyre('storm', { mood: 'flood' }); sea.waves.forEach(wave => { wave.mesh.visible = true; }); const people = folk(['mother', [-0.8, -2.2], 0.2, 'dim'], ['girl', [-0.1, -1], 0.3, 'dim', 0.72], ['father', [-1.7, -3.6], 0.2, 'dim']); people.forEach(person => person.face('up')); await arrive(CENTRE, '走到大浪的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(10, 11, { '好像尼羅河': 'splash', '向海伸手': () => { arcOfLight([at(-6, -14), 9, -9], [city.p.x, 2.6, -7], { high: 1, seconds: 2, size: 0.24 }); play('light'); sea.rise(0.9, 2); }, '震動列國': () => { quake(0.3, 2.6); play('rumble'); }, '拆毀其中的保障': () => { city.setArt('tyrecity:1'); play('crash'); } });
  await tell(12, 14, { '起來': () => { sailing([3, 6], -4, [-8, -15], 9, 0.5); play('horn'); }, '不得安歇': () => { people.forEach(person => person.face('glum')); play('flute'); }, '迦勒底人之地': 'low', '建築戍樓': 'drum', '成為荒涼': 'wind', '都要哀號': () => { sea.calm(2); play('horn'); } }, { hold: 0.4, endHold: 2.8 }); await close();
}

async function afterSeventyYears() {
  // 七十年過去了，月亮圓了又缺。被忘記的女人拿起琴，在城裡慢慢走、慢慢唱。後來碼頭又有了船，這一次，賺來的錢變成了別人碗裡的飯
  land('night', 'coast', 'strings', { hill: 0.6, grass: 260, flowers: 0, trees: ['palm', 'olive'], stars: 1.4 }); const town = farTown(at(3, 6.6), -9, { scale: fit(0.5, 0.7), seed: 31 }), singer = folk(['woman', [-0.6, -1.8], -0.6, 'plum'])[0], glass = thing('hourglass:0', [-2.2, -5], -0.6, { scale: 0.8 }); singer.face('harp'); await arrive(CENTRE, '走進安靜的泰爾');
  await tell(15, 16, { '被忘記七十年': () => { daysGoBy([SKY.night, SKY.dawn, SKY.noon, SKY.dusk, SKY.night], 0.9); play('wind'); later(3, () => glass.setArt('hourglass:1')); }, '所唱的歌': () => { harpNotes(singer); tune([4, 3, 0, 3, 5, 4], 0.5); }, '周流城內': () => { singer.sp = 1; bg(walkTo(singer, at(2, 3.6), -0.6)); }, '想念你': () => { town.light(1.6); play('harp'); } }, { endHold: 0.8 });
  const quay = await changeScene(() => { land('morning', 'coast', 'land', { hill: 0.6, grass: 320, flowers: 0.3, trees: ['palm', 'olive'] }); const seller = folk(['merchant', [1.4, 2.2], -0.7, 'teal'])[0], poor = folk(['widow', [-1.4, -3.4], -0.6, 'dim'], ['boy', [-0.7, -2.2], -0.5, 'dim', 0.72], ['levite', [-2.2, -4.8], -0.8, 'linen']), goods = hoard([3, 5], -1, { stage: 4, scale: 0.5 }); seller.face('side', true); poor.forEach(person => person.face('side')); standBy(CENTRE); return { seller, poor, goods }; });
  await tell(17, 18, { '必眷顧泰爾': () => { heaven(quay.seller.p.x, { rest: 0.3 }).pulse(3); play('light'); }, '萬國交易': 'clang', '歸耶和華為聖': () => { quay.goods.to(2); quay.goods.heap && (quay.goods.heap.u.uLit.value = 0.2); play('chime'); }, '吃飽': () => { quay.poor.forEach((person, index) => later(index * 0.4, () => { pay(quay.seller, person, 4); later(0.8, () => { inHands(person, 'bread', { scale: 0.4 }); person.face('down'); heart(person, { power: 1 }).beat(); }); })); }, '穿耐久的衣服': () => { quay.poor.forEach((person, index) => { person.garb = ['teal', 'sun', 'linen'][index]; person.face('up'); }); play('harp'); lightTree(23, { spot: [4.4, 8.4], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [beStillYouPeopleOfTheCoast, bestowerOfCrowns, handOverTheSea, afterSeventyYears];
