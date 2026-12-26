// 以賽亞書第十四章：得享安息；陰間震動；明亮之星；滅亡的掃帚；伸出的手；投奔錫安
import { Beast, R, bg, glint, later, onUpdate, petals, play, wind } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { fallingStar, sheolOfKings } from './isaiahlands.js';
import { CENTRE, at, fit, folk, land, role, sparks, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { treesRejoice } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, farTown } from './town.js';
import { onHead } from './land.js';
import { lebanon } from './temple.js';
import { quake, smokeColumn } from './battle.js';

async function theWholeEarthIsAtRest() {
  // 做苦工的人放下籃子，抬起頭：打人的棍子折斷了。香柏樹和松樹一起搖起來唱歌，因為再也沒有人上山來砍它們
  land('morning', 'goodland', 'rest', { hill: 0.7, grass: 440, flowers: 0.4, trees: ['olive', 'fig'] }); const group = folk(['father', [-0.8, -2], -0.7, 'ochre'], ['mother', [0.2, -0.2], -0.8, 'teal'], ['boy', [1, 1.2], -0.6, 'sky', 0.72], ['elder', [2, 3], -0.8, 'wool']), stranger = folk(['merchant', [6, 10], -0.6, 'saffron'], ['cushite', [7, 11.6], -0.8, 'sun']); group.forEach(person => person.face('glum')); group.slice(0, 2).forEach(person => onHead(person, 'basketwide', { scale: 0.36 })); await arrive(CENTRE, '走到田邊');
  await tell(1, 3, { '憐恤雅各': () => { heaven(at(0.4, 0.4), { rest: 0.4 }).pulse(3); play('light'); group.forEach(person => person.face('up')); }, '寄居的必與他們': () => { stranger.forEach((person, index) => bg(walkTo(person, at(3.2 + index, 4.8 + index * 1.6), person.p.z, true))); play('step'); }, '帶回本土': 'horn', '得享安息': () => { group.forEach(person => person.face('sit')); play('harp'); } }, { endHold: 0.8 });
  const wood = await changeScene(() => { lebanon({ ...SKY.gold }, { mood: 'psalm' }); const trees = [[-2.8, -7], [-0.8, -3], [1.4, 1.6], [3.6, 6.4]].map((spot, index) => thing('lebanoncedar', spot, -2.2 - index % 2, { scale: fit(0.46, 0.58) })), rod = thing('ironrod', [0.4, 0.4], 0.2, { scale: 0.7, y: 1.6 }), singer = role('以賽亞', [-1.2, -3.2], { pose: 'side', z: -0.4 }); standBy(CENTRE); return { trees, rod, singer }; });
  await tell(4, 8, { '論巴比倫王': () => { wood.singer.named(2.2); wood.singer.face('harp'); tune([0, 3, 5, 7], 0.4); }, '折斷了': () => { play('crack'); glint(wood.rod.p.x, 2.4, 0.3, '#ffffff', 40); wood.rod.tip(1.5, 0.5); bg(wood.rod.to(wood.rod.p.x, 0.76, 0.6)); }, '連連攻擊': 'low', '全地得安息': () => { petals(50, CENTRE, 14); play('flute'); }, '都因你歡樂': () => { treesRejoice(wood.trees, 6); play('chime'); tune([0, 4, 7, 9, 12], 0.3); }, '砍伐我們': 'bird' }, { hold: 0.4, endHold: 2.8 }); await close();
}

async function sheolIsStirred() {
  // 很深很深的地底下，從前的王坐成一排影子。上面傳來震動，他們一個一個站起來：你也變得和我們一樣了嗎？新來的那個，冠冕掉在地上
  const kings = sheolOfKings(); await arrive(CENTRE, '走進很深的地底下'); let fallen = null;
  await tell(9, 11, { '震動來迎接你': () => { kings.rise(); quake(0.2, 2.4); }, '都離位站起': () => { fallen = role('巴比倫王', [-1.6, -4], { pose: 'glum', z: -0.6, hidden: true }); fallen.a.mat.color.set('#98a0b8'); fallen.appear(1.4); play('low'); }, '他們都要發言': () => { kings.forEach((person, index) => person.face('side', index > 1)); play('breath'); }, '也變為軟弱': () => { fallen?.named(2.2); }, '琴瑟的聲音': () => { const crown = thing('goldcrown', [-1.6, -4], 0, { scale: 0.34, y: 2.6 }); bg(crown.to(at(-1, -3), 0.76, 0.8)); play('clang'); later(0.4, () => play('harp')); }, '下鋪的是蟲': () => { fallen?.face('sit'); play('wind'); } }, { endHold: 3 }); await close();
}

async function howYouHaveFallen() {
  // 天還沒亮，有一顆星特別亮。它一直往上爬，越過雲，越過別的星，想要爬到最高。忽然，它從天上掉下來，在很深的坑裡熄了
  land('night', 'twomountains', 'sky', { hill: 2, grass: 160, flowers: 0, trees: ['stump', 'stump'], stars: 1.8 }); const star = thing('lightorb', [1.8, 3], -6, { scale: fit(0.9, 1.1), y: fit(5, 4), glow: 0.6 }), prophet = role('以賽亞', [-1.4, -3.4], { pose: 'up', z: -0.5 }); let trail = true; onUpdate(() => { if (trail && R() < 0.5) sparks().emit({ x: star.p.x + (R() - 0.5) * 0.4, y: star.p.y + 0.6, z: -5.8, vx: 0, vy: -0.5, life: 1, size: 0.09, color: '#ffe8a8', bright: 1.8 }); }); await arrive(CENTRE, '走到天亮以前的山上', { up: [4.4, 3.5] });
  await tell(12, 13, { '明亮之星': () => { star.size(1.3, 1); play('star'); }, '何竟被砍倒': 'low', '我要升到天上': () => { bg(star.to(at(1.4, 2), fit(8, 6), 3)); play('rise'); prophet.named(2.2); }, '高舉我的寶座': () => { star.size(1.6, 1); play('horn'); }, '在聚會的山上': 'thunder' });
  await tell(14, 15, { '高雲之上': () => { bg(star.to(at(1, 1.4), fit(10.4, 7.6), 2.4)); play('rise'); }, '至上者同等': () => { star.size(2, 1); }, '必墜落陰間': () => { fallingStar(star, [at(2.4, 5), 0.6], 1.8); later(1.8, () => { trail = false; quake(0.36); play('crash'); stirDust(at(2.4, 5), 60, 3); star.hide(0.4); const hole = thing('pit', [2.4, 5], -0.6, { scale: 0.8, hidden: true }); hole.show(0.3, null); }); }, '極深之處': () => { prophet.face('glum'); play('low'); skyTo('deepnight', 2, { stars: 0.8 }); } }, { endHold: 3.4 }); await close();
}

async function theBroomOfDestruction() {
  // 路過的人停下來看那個石坑：從前讓地發抖的，就是這個人嗎？列國的王都睡在自己的墓裡，只有他沒有。風像一把大掃帚，把整座城掃成了水池
  land('ash', 'urland', 'grief', { hill: 0.5, grass: 120, flowers: 0, trees: ['stump', 'stump'] }); thing('pit', [2, 3.4], -0.7, { scale: 0.86 }); const tombs = [[3.4, 6.6], [4.6, 9.4]].map(spot => thing('opentomb', spot, -3, { scale: 0.7 })), onlookers = folk(['man', [-1.8, -4], -0.7, 'ochre'], ['woman', [-0.9, -2.4], -0.9, 'teal'], ['merchant', [0, -0.8], -0.7, 'plum']); onlookers.forEach(person => person.face('side')); void tombs; await arrive(CENTRE, '走到一個石坑旁邊');
  await tell(16, 18, { '定睛看你': () => { onlookers.forEach((person, index) => later(index * 0.2, () => bg(walkTo(person, person.p.x + 0.7, person.p.z)))); }, '使大地戰抖': () => { quake(0.16); }, '歸家': 'breath', '是這個人嗎': () => { words(onlookers[1], onlookers[2], 'many', { count: 14 }); }, '榮耀中安睡': 'flute' });
  await tell(19, 21, { '惟獨你被拋棄': () => { play('low'); wind(40, 18); }, '可憎的枝子': () => { const twig = thing('drybush', [2, 3.4], 0, { scale: 0.4, y: 2.2, hidden: true }); twig.show(0.4, 'crack'); bg(twig.to(twig.p.x, 0.5, 0.8)); }, '永不提說': () => { onlookers.forEach(person => person.face('side', true)); }, '修滿城邑': 'drum' }, { hold: 0.4 });
  const broom = thing('sweepbroom', [-5, -11], -0.2, { scale: fit(1, 1.2), y: 0.8, hidden: true });
  await tell(22, 23, { '剪除': 'thunder', '為箭豬所得': () => { const hog = new Beast('hedgehog', at(6, 11), -0.3, { s: 1, flip: true }); hog.sp = 1.4; bg(hog.go(at(3, 5.6), -0.3)); play('scribble'); }, '又變為水池': () => { const pond = thing('mire', [3.6, 7], -1.4, { scale: fit(0.6, 0.8), hidden: true }); pond.show(1.2, 'splash'); }, '滅亡的掃帚': () => { broom.show(0.4, 'wind'); let swing = 0; onUpdate(dt => { swing += dt; broom.mesh.rotation.z = Math.sin(swing * 5) * 0.3; }); bg(broom.to(at(6, 12), 0.8, 4)); for (let i = 0; i < 8; i++) later(i * 0.45, () => { stirDust(broom.p.x, 24, 1.4); play('scribble'); }); } }, { endHold: 3.4 }); await close();
}

async function theHandStretchedOut() {
  // 山上有一副重軛壓著人的肩膀。一道光從天上橫過來，跨過所有的山；軛斷了。這樣定下來的事，沒有人能叫它轉回去
  land('storm', 'judea', 'hold', { hill: 1.4, grass: 300, flowers: 0, trees: ['olive', 'olive'] }); const group = folk(['man', [0.4, 0.6], -0.7, 'ochre'], ['youth', [1.6, 2.4], -0.9, 'moss'], ['mother', [-0.8, -1.4], -0.8, 'teal']), yoke = thing('carriedyoke:0', [1, 1.5], -0.5, { scale: fit(0.6, 0.66), y: 2.3 }); group.slice(0, 2).forEach(person => person.face('bow')); await arrive(CENTRE, '走上猶大的山');
  await tell(24, 25, { '萬軍之耶和華起誓': () => { play('thunder'); heaven(CENTRE, { rest: 0.3 }).pulse(3); }, '必照樣成就': 'horn', '打折亞述人': () => { play('crash'); quake(0.24); }, '必離開以色列人': () => { yoke.setArt('carriedyoke:1'); play('crack'); glint(yoke.p.x, 2.8, -0.3, '#fff0c0', 50); bg(yoke.to(yoke.p.x, 0.76, 0.6)); group.forEach(person => person.face('up')); }, '他們的肩頭': 'breath' });
  await tell(26, 27, { '所伸出的手': () => { arcOfLight([at(-7, -15), 5, -7], [at(7, 15), 5, -7], { high: fit(4, 2.6), seconds: 2.6, size: 0.24 }); skyTo('gold', 3); play('light'); }, '誰能廢棄呢': 'harp', '誰能轉回呢': () => { arcOfLight([at(-7, -15), 4, -6], [at(7, 15), 4, -6], { high: fit(4, 2.6), seconds: 2.4, size: 0.24 }); play('horn'); } }, { endHold: 3 }); await close();
}

async function theAfflictedFindRefuge() {
  // 非利士的城門還在慶祝，北邊的地平線已經有煙升起來。可是在錫安，窮人躺下來睡得很安穩，因為這座城是上帝立的
  cityGate({ ...SKY.dust, place: 'philistia' }, { centre: at(1.8, 3.6), mood: 'city' }); const crowd = folk(['man', [-1.4, -3.4], -0.7, 'crimson'], ['youth', [-0.5, -1.8], -0.9, 'sun'], ['woman', [0.4, 0], -0.8, 'plum']); crowd.forEach(person => person.face('side')); await arrive(CENTRE, '走到非利士的城門');
  await tell(28, 29, { '亞哈斯王崩': 'horn', '不要因擊打你的杖': () => { crowd.forEach(person => person.face('up')); play('cymbal'); }, '必生出毒蛇': () => { const snake = thing('snakehole:0', [1.6, 2], 0.2, { scale: 0.7 }); later(0.8, () => { snake.setArt('snakehole:1'); play('low'); crowd.forEach(person => person.face('side')); }); }, '火焰的飛龍': () => { glint(at(1.6, 2), 1.8, 0.4, '#ff8040', 40); play('fire'); } }, { endHold: 0.6 });
  const smoke = [-9, -4, 3, 9].map(dx => smokeColumn(at(dx * 0.6, dx), -9, { y: 5, rate: 14, height: 1.6, strength: 0 })); void smoke;
  await tell(30, 31, { '必安然躺臥': 'flute', '以饑荒': 'low', '門哪': () => { play('horn'); crowd.forEach(person => person.face('glum')); }, '有煙從北方出來': () => { smoke.forEach(column => { if (column) column.k = 0.8; }); skyTo('ash', 3); play('drum'); }, '無亂隊的': 'step' }, { endHold: 0.6 });
  const zion = await changeScene(() => { land('gold', 'salem', 'rest', { hill: 1, grass: 420, flowers: 0.4, trees: ['olive', 'olive'] }); const town = farTown(at(1.6, 2.6), -9, { scale: fit(0.62, 0.84), wings: fit(1, 2), houses: fit(5, 8), seed: 4 }), poor = folk(['widow', [-5, -9], -0.7, 'dim'], ['boy', [-5.8, -10.2], -0.5, 'dim', 0.72], ['elder', [-6.6, -11.6], -0.8, 'sack']); standBy(CENTRE); return { town, poor }; });
  await tell(32, 32, { '建立了錫安': () => { zion.town.light(1.4); heaven(at(1.6, 2.6), { z: -8, rest: 0.3 }).pulse(4); play('light'); }, '困苦人': () => { zion.poor.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(1.4 - index * 0.9, 2.4 - index * 1.4), person.p.z).then(() => person.face('sit'))); }); play('step'); }, '投奔在其中': () => { later(1.4, () => lightTree(14, { spot: [3.4, 7], z: -1.8 })); } }, { endHold: 7.4 }); await close(2);
}

export const SCENES = [theWholeEarthIsAtRest, sheolIsStirred, howYouHaveFallen, theBroomOfDestruction, theHandStretchedOut, theAfflictedFindRefuge];
