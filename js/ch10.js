// 以賽亞書第十章：不義的律例；亞述的棍；鳥窩和雀蛋；一日之間；剩下的歸回；來到挪伯
import { bg, fire, glint, later, onUpdate, play, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { hoard, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven, holding } from './actors.js';
import { farTown } from './town.js';
import { inHands } from './land.js';
import { cheer } from './kingdom.js';
import { bolt } from './citadel.js';
import { advance, army, quake } from './battle.js';
import { stoneHall } from './palace.js';

async function unjustDecrees() {
  // 官長坐在桌子後面寫律例，寫一條，就從寡婦手裡拿走一樣東西。外面的天暗下來，遠遠的地方有事情要發生
  stoneHall({ hemi: '#c8bca8' }, { mood: 'hold', lamp: 12 }); thing('longtable', [1.8, 2.6], -1.2, { scale: fit(0.46, 0.56) }); const clerks = folk(['judge', [1.2, 1.4], -1.6, 'crimson'], ['scribe', [2.5, 3.8], -1.6, 'plum']), poor = folk(['widow', [-1, -2.2], -0.6, 'dim'], ['boy', [-1.7, -3.2], -0.5, 'dim', 0.72], ['elder', [-2.4, -4.4], -0.7, 'sack']), bundle = holding(poor[0], 'basketwide', { dx: 0.4, dy: 0.5, scale: 0.4 }); clerks.forEach(person => person.face('side', true)); poor.forEach(person => person.face('side')); await arrive(CENTRE, '走進官長的廳');
  await tell(1, 2, { '不義之律例': () => { play('scribble'); words(clerks[0], poor[0], 'harsh', { count: 16 }); }, '奸詐之判語': 'scribble', '奪去我民中': () => { bundle.mesh.visible = false; const taken = thing('basketwide', [-0.6, -1.6], -0.3, { scale: 0.4, y: 1.3 }); taken.to(at(2, 3), 1.9, 1.2); play('pop'); poor[0].face('glum'); }, '以孤兒當作': () => { poor[1].face('glum'); play('flute'); } });
  await tell(3, 4, { '降罰的日子': () => { skyTo('ash', 2); quake(0.24, 2.4); play('thunder'); }, '向誰逃奔': () => { clerks.forEach(person => person.face('up')); play('horn'); }, '你們的榮耀': () => { const heap = hoard([3.6, 5.6], -1, { stage: 4, scale: 0.42 }); later(1.4, () => heap.to(1)); later(2.4, () => heap.to(0)); }, '只得屈身': () => { clerks.forEach(person => person.face('bow')); }, '仍伸不縮': 'low' }, { endHold: 2.4 }); await close();
}

async function assyriaTheRod() {
  // 亞述王拿著棍子走在最前面，後面的兵看不到盡頭。他數著打下來的城，一座一座倒在他腳邊；他不知道，那根棍子不是他自己的
  land('dust', 'shinar', 'war', { hill: 0.4, grass: 260, flowers: 0, trees: ['palm', 'palm'] }); const king = role('亞述王', [-1, -2], { pose: 'side', z: -0.7 }), staff = holding(king, 'ironrod', { dx: 0.5, dy: 0.2, scale: 0.62 }), host = army('assyria', fit(5, 9), at(-8, -15), { z: -1.6, spacing: fit(0.8, 1.1) }), light = heaven(at(-1, -2), { rest: 0.1 }); void staff; await arrive(CENTRE, '走到亞述的路上');
  await tell(5, 7, { '怒氣的棍': () => { king.named(2.4); light.pulse(3); play('light'); }, '搶財為擄物': () => { advance(host, fit(4.6, 8.6)); play('drum'); }, '像街上的泥土': () => { stirDust(at(-3, -6), 60, 8); play('step'); }, '不是這樣的意思': () => { king.face('down'); play('low'); }, '不少的國': 'horn' });
  const cities = ['迦勒挪', '哈馬', '撒馬利亞'].map((name, index) => { const town = farTown(at(0.4 + index * 2, 1.4 + index * 3.6), -7.4 - index % 2, { scale: fit(0.3, 0.4), houses: 3, wings: 0, seed: 20 + index }); return { town, name }; });
  await tell(8, 11, { '豈不都是王': () => { king.face('side'); play('horn'); }, '迦勒挪豈不像': () => { callOut(cities[0].town.walls[0], '迦勒挪', 2.2); later(0.8, () => cities[0].town.ruin()); }, '哈馬豈不像': () => { callOut(cities[1].town.walls[0], '哈馬', 2.2); later(0.8, () => cities[1].town.ruin()); }, '撒馬利亞豈不像': () => { callOut(cities[2].town.walls[0], '撒馬利亞', 2.2); later(0.8, () => cities[2].town.ruin()); }, '有偶像的國': 'low', '豈不照樣待耶路撒冷': () => { king.face('up'); play('drum'); } }, { hold: 0.4, endHold: 2.6 }); await close();
}

async function likeEggsFromANest() {
  // 他把手伸進鳥窩，一窩蛋都拿走了，沒有一隻鳥敢張翅膀。可是，斧頭怎麼能向拿斧頭的人誇口呢？
  land('gold', 'gopher', 'hold', { hill: 0.6, grass: 380, flowers: 0.1, trees: ['oak', 'oak', 'oak', 'oak'] }); const king = role('亞述王', [0.4, 0.8], { pose: 'side', z: -0.6 }), nest = thing('nest', [1.8, 2.6], -0.8, { scale: 0.8, y: 2.2 }), tree = thing('oldstump:1', [1.8, 2.6], -1, { scale: 0.8 }), treasure = hoard([3.4, 5.6], -0.9, { stage: 1, scale: 0.5 }); void tree; await arrive(CENTRE, '走進樹林裡');
  await tell(12, 13, { '錫安山和耶路撒冷': () => { heaven(CENTRE, { rest: 0.3 }).pulse(3); play('light'); }, '我必罰亞述王': 'thunder', '靠我手的能力': () => { king.named(2.4); king.face('down'); play('horn'); }, '搶奪他們': () => { treasure.to(3); }, '降為卑': () => { treasure.to(5); play('low'); } });
  await tell(14, 14, { '好像人搆到鳥窩': () => { king.face('up'); bg(walkTo(king, nest.p.x - 0.9, -0.6)); play('creak'); }, '拾起所棄的雀蛋': () => { [0, 1, 2].forEach(index => { const egg = thing('smoothstone', 0, -0.5, { scale: 0.24, y: 3 }); egg.p.x = nest.p.x + index * 0.2; later(index * 0.3, () => { bg(egg.to(king.p.x + 0.4, 1.2, 0.6).then(() => egg.hide(0.2))); play('pop'); }); }); }, '沒有動翅膀': () => { play('breath'); }, '沒有張嘴的': 'wind' });
  const axe = thing('axehead', [1, 1.6], 0.3, { scale: 0.8, y: 1.4, hidden: true }), woodman = role('伐木的人', [6, 10], { pose: 'side', left: true, z: -0.4 });
  await tell(15, 15, { '斧豈可': () => { axe.show(0.6, 'clang'); let up = 0; onUpdate(dt => { up += dt; axe.p.y = 1.4 + Math.abs(Math.sin(up * 2)) * 0.5; }); }, '鋸豈可': () => { bg(walkTo(woodman, axe.p.x + 0.8, -0.2, true)); }, '掄起那舉棍的': () => { woodman.face('smith'); play('thud'); }, '非木的人': () => { axe.hide(0.6); inHands(woodman, 'woodaxe', { scale: 0.4 }); king.face('glum'); play('low'); } }, { endHold: 3 }); await close();
}

async function inOneDay() {
  // 一點光落進樹林，一天之內，荊棘和蒺藜都燒光了。火過去以後，一個孩子蹲在地上數：一、二、三……剩下的樹，小孩子也數得完
  land('dusk', 'gopher', 'hold', { hill: 0.7, grass: 200, flowers: 0, trees: ['oak', 'oak', 'oak', 'oak'], stars: 0.4 }); const wood = Array.from({ length: fit(7, 10) }, (_, index) => thing(index % 2 ? 'seasontree:1' : 'thornhedge', [-3.4 + index * 1.2, -7 + index * 1.7], -1.4 - index % 3 * 0.7, { scale: index % 2 ? fit(0.4, 0.5) : fit(0.4, 0.46) })), light = heaven(CENTRE, { rest: 0.2 }); await arrive(CENTRE, '走進黑森林');
  await tell(16, 18, { '變為瘦弱': 'low', '必有火著起': () => { light.pulse(3); play('light'); glint(CENTRE, 5, -3, '#ffb050', 60); }, '必如火焰': () => { skyTo('blaze', 2); wood.forEach((tree, index) => later(index * 0.24, () => { if (index % 3 !== 1) { const flame = fire(tree.p.x, tree.p.z + 0.2, 1.2, 1, 1); tree.flame = flame; play('fire'); } })); }, '焚燒淨盡': () => { wood.forEach((tree, index) => { if (index % 3 !== 1) later(index * 0.2, () => { vapour(tree.p.x, 1.6, tree.p.z, { count: 20 }); tree.hide(1.6); }); }); }, '全然燒盡': () => { wood.forEach(tree => { if (tree.flame) bg(tween(2, t => { tree.flame.k = 1 - t; })); }); play('wind'); } });
  await tell(19, 19, { '必稀少': () => { skyTo('dawn', 3); play('flute'); }, '也能寫其數': () => { const child = folk(['boy', [-5, -9], -0.3, 'sky', 0.74])[0]; child.sp = 3; bg(walkTo(child, at(0.2, 0.2), -0.3).then(() => { child.face('dig'); play('scribble'); wood.filter((_, index) => index % 3 === 1).forEach((tree, index) => later(index * 0.7, () => { callOut({ p: { x: tree.p.x, y: 1.6, z: tree.p.z } }, ['一', '二', '三', '四'][index], 2.4); play('pop'); })); })); } }, { endHold: 5.4 }); await close();
}

async function aRemnantReturns() {
  // 走回來的人只有一小群，像海邊的沙被風吹過，剩下亮亮的幾粒。壓在肩膀上的軛自己裂開，掉在地上
  land('morning', 'steppe', 'rest', { hill: 0.7, grass: 320, flowers: 0.3, trees: ['acacia', 'olive'] }); way((t, bend) => [at(-9, -16) + t * fit(18, 32), -0.4 + Math.sin(t * 5) * 0.4 * bend], { wide: 1.3 }).lit(1, 3); const group = folk(['father', [-5.6, -10], -0.6, 'ochre'], ['mother', [-6.5, -11.4], -0.7, 'teal'], ['girl', [-7.2, -12.6], -0.5, 'sun', 0.72], ['elder', [-8, -14], -0.8, 'wool'], ['youth', [-8.8, -15.4], -0.6, 'moss']); group.forEach(person => person.face('side')); await arrive(CENTRE, '走到回家的路上');
  group.forEach((person, index) => { person.sp = 2; bg(walkTo(person, at(2.6 - index * 0.94, 4 - index * 1.5), person.p.z)); });
  await tell(20, 23, { '不再倚靠': 'step', '誠實倚靠': () => { heaven(CENTRE, { rest: 0.4 }).pulse(3); play('light'); }, '必歸回全能的': () => { group.forEach(person => person.face('up')); play('harp'); }, '雖多如海沙': () => { stirDust(CENTRE, 60, 10); play('wind'); }, '惟有剩下的歸回': () => { group.forEach(person => heart(person, { power: 0.9 }).beat()); play('chime'); }, '如水漲溢': 'splash' });
  const yoke = thing('carriedyoke:0', 0, -0.4, { scale: 0.6, y: 2.4, hidden: true }); yoke.p.x = group[0].p.x;
  await tell(24, 27, { '不要怕他': () => { yoke.p.x = group[0].p.x; yoke.show(0.6, 'thud'); group[0].face('bow'); }, '一點點時候': 'breath', '俄立磐石': 'horn', '要向海伸出': () => { play('thunder'); }, '必離開你的肩頭': () => { group[0].face('up'); }, '撐斷': () => { yoke.setArt('carriedyoke:1'); play('crack'); glint(yoke.p.x, 2.8, -0.2, '#fff0c0', 50); bg(yoke.to(yoke.p.x, 0.76, 0.5)); cheer(group, CENTRE, { flowers: 24 }); } }, { hold: 0.4, endHold: 3 }); await close();
}

const ROAD = ['亞葉', '米磯崙', '密抹', '迦巴', '拉瑪', '基比亞', '迦琳', '亞拿突', '基柄', '挪伯'];
async function atNobThatDay() {
  // 一個村子接著一個村子，軍隊越走越近，人都往山上逃。到了挪伯，已經看得見耶路撒冷，他舉起手來搖。這時候，最高的樹從頂上被砍了下來
  land('dust', 'judea', 'war', { hill: 1, grass: 260, flowers: 0, trees: ['olive', 'olive'] }); const towns = [[-3.2, -7.4], [-0.8, -3], [1.6, 1.6], [3.8, 6.2]].map((spot, index) => { const house = thing('house:' + (1 + index * 2), spot, -2.6 - index % 2, { scale: fit(0.5, 0.62) }); return house; }), folkAway = folk(['mother', [-1.6, -3.4], -0.7, 'teal'], ['boy', [-0.9, -2.2], -0.5, 'sky', 0.72], ['elder', [1, 1], -0.8, 'wool'], ['maid', [2.4, 3.8], -0.7, 'rose']), host = shades(Array.from({ length: fit(5, 9) }, (_, index) => ['soldier', at(-8 - index * 0.8, -14 - index * 1.1), -1 - index % 2 * 0.6])); await arrive(CENTRE, '走到一個小村子');
  const signpost = index => () => { const spot = towns[index % 4]; callOut({ p: { x: spot.p.x, y: 2.6, z: spot.p.z } }, ROAD[index], 1.6); play('drum'); };
  await tell(28, 31, { '來到亞葉': signpost(0), '經過米磯崙': signpost(1), '在密抹': signpost(2), '在迦巴住宿': signpost(3), '拉瑪人': signpost(4), '掃羅的基比亞': signpost(5), '迦琳的居民': signpost(6), '亞拿突啊': signpost(7), '基柄的居民': () => { signpost(8)(); folkAway.forEach((person, index) => { person.sp = 3.4; later(index * 0.2, () => bg(walkTo(person, at(9, 16), person.p.z))); }); host.forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(-0.4 - index * 0.6, -1 - index), person.p.z)); }); play('step'); } }, { hold: 0.4, endHold: 0.8 });
  const hill = await changeScene(() => { land('storm', 'highland', 'hold', { hill: 1.2, grass: 300, flowers: 0, trees: ['oak', 'oak'] }); const town = farTown(at(3, 7), -11, { scale: fit(0.5, 0.66), seed: 4 }), king = role('亞述王', [0, -0.6], { pose: 'side', z: -0.6 }), guard = shades([['soldier', at(-1, -2), -1], ['soldier', at(-1.8, -3.2), -0.8]]), trees = [[1.4, 2], [2.8, 5]].map((spot, index) => thing('lebanoncedar', spot, -2.6 - index * 0.5, { scale: fit(0.54, 0.7) })); void town; void guard; standBy(CENTRE); return { king, trees }; });
  await tell(32, 34, { '要在挪伯歇兵': () => { callOut({ p: { x: at(-1, -2), y: 2.4, z: -1 } }, '挪伯', 2); }, '掄手攻他': () => { hill.king.named(2.4); hill.king.face('up'); play('horn'); }, '以驚嚇削去': () => { heaven(CENTRE, { rest: 0.3 }).pulse(3); bolt(at(2.8, 5)); play('thunder'); }, '必被砍下': () => { bg(hill.trees[1].tip(1.4, 1.2)); play('crack'); }, '用鐵器砍下': () => { bg(hill.trees[0].tip(-1.4, 1.2)); later(1, () => { play('crash'); stirDust(CENTRE, 50, 5); }); hill.king.face('bow'); }, '必被大能者': () => { skyTo('gold', 4); lightTree(10, { spot: [2, 3.8], z: -1.8 }); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [unjustDecrees, assyriaTheRod, likeEggsFromANest, inOneDay, aRemnantReturns, atNobThatDay];
