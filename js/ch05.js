// 以賽亞書第五章：葡萄園之歌；撤去籬笆；以房接房；濃酒的筵席；以暗為光；遠方的大旗
import { Actor, Beast, bg, fire, glint, later, lerp, play, tween, wind } from './kit.js';
import { lightTree, signalFlag } from './isaiahstage.js';
import { vapour } from './undersun.js';
import { CENTRE, at, collapse, fit, folk, lampOn, land, market, pay, role, thing, words } from './proverbstage.js';
import { cord, stirDust } from './psalmland.js';
import { nightRoom, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { inHands, onHead, vineyard } from './land.js';
import { harpNotes } from './elah.js';
import { quake } from './battle.js';

async function songOfTheVineyard() {
  // 朋友有一座葡萄園，在最肥美的山岡上。他挖地、撿石頭、種樹、蓋樓、鑿酒池，一樣一樣都自己做。等到秋天，枝子上結的卻是又小又酸的野葡萄
  land('morning', 'vineland', 'psalm', { hill: 0.8, grass: 420, flowers: 0.3, trees: ['cypress', 'olive'] }); const singer = role('以賽亞', [-1.8, -4], { pose: 'harp', z: -0.8 }), song = harpNotes(singer), owner = folk(['father', [0, -0.8], -0.6, 'azure'])[0], rocks = [[0.8, 0.6], [1.8, 2.2], [2.8, 4], [3.6, 6]].map(spot => thing('smoothstone', spot, -1, { scale: 0.8 })), vines = [[0.7, 0.4], [2, 2.6], [3.4, 5.2]].map(spot => { const vine = new Actor('wallvine', at(...spot), -2.2, { scale: fit(0.44, 0.6), birth: 0.001 }); return vine; }), tower = thing('vinetower:0', [4.2, 7.6], -3, { scale: fit(0.6, 0.72), hidden: true }), press = thing('winepress', [1.6, 1.8], -0.1, { scale: 0.56, hidden: true }); await arrive(CENTRE, '走上肥美的山岡');
  await tell(1, 1, { '所親愛的唱歌': () => { singer.named(2.6); tune([0, 4, 7, 9, 7, 4], 0.4); }, '在肥美的山岡': () => { owner.face('side'); glint(CENTRE, 2, -2, '#c8f0a0', 40); } });
  await tell(2, 2, { '刨挖園子': () => { song.k = 0; owner.face('dig'); play('dig'); later(0.6, () => play('dig')); stirDust(owner.p.x + 0.6, 20, 1); }, '撿去石頭': () => { rocks.forEach((rock, index) => later(index * 0.24, () => { bg(rock.to(rock.p.x + 1, 5, 0.6).then(() => rock.hide(0.2))); play('pop'); })); }, '栽種': () => { bg(walkTo(owner, at(1.4, 1.6), -0.9)); vines.forEach((vine, index) => later(index * 0.4, () => { bg(vine.birth(1)); play('rise'); })); }, '蓋了一座樓': () => { tower.show(1.4, 'thud'); }, '壓酒池': () => { press.show(1, 'dig'); }, '指望結好葡萄': () => { owner.face('up'); skyTo('harvest', 3); play('harp'); }, '野葡萄': () => { vines.forEach((vine, index) => { const bunch = thing('wildgrapes:0', 0, -1.6, { scale: fit(0.5, 0.6), y: 1.3, hidden: true }); bunch.p.x = vine.p.x; later(index * 0.3, () => bunch.show(0.5, 'low')); }); owner.face('glum'); } }, { endHold: 3 }); await close();
}

async function takeAwayTheHedge() {
  // 他站在園子中間問：我還有什麼沒做的呢？籬笆撤掉了，牆倒了，野豬踩進來；荊棘從土裡長出來，天上再也沒有一滴雨
  vineyard({ ...SKY.harvest }, { start: CENTRE - 10, from: -9, to: 30, mood: 'hold', hill: 0.7 }); const tower = new Actor('vinetower:0', at(3.4, 6.4), -2.8, { scale: fit(0.6, 0.72) }), walls = [[-1.4, -2.6], [2, 2.4]].map((spot, index) => new Actor('gardenwall:' + (index + 1), at(...spot), -1.6, { scale: fit(0.36, 0.5) })), owner = folk(['father', [0.4, 0.4], -0.7, 'azure'])[0], judges = folk(['judge', [-1.6, -3.6], -0.7, 'wool'], ['woman', [-2.4, -4.8], -0.9, 'teal'], ['man', [-0.8, -2.4], -0.9, 'moss']); judges.forEach(person => person.face('side')); await arrive(CENTRE, '走進葡萄園');
  await tell(3, 4, { '斷定是非': () => { owner.face('side', true); words(owner, judges[0], 'many', { count: 14 }); }, '還有甚麼可做': () => { owner.face('up'); play('flute'); }, '怎麼倒結了': () => { owner.face('glum'); inHands(owner, 'wildgrapes:0', { scale: 0.36 }); play('low'); } });
  const boars = []; await tell(5, 6, { '撤去籬笆': () => { walls.forEach((wall, index) => later(index * 0.4, () => { bg(collapse(wall, 1.2)); })); bg(walkTo(owner, at(-9, -15), -0.7, true)); }, '拆毀牆垣': () => { tower.setArt('vinetower:1'); play('crash'); stirDust(tower.p.x, 40, 2); quake(0.2); }, '使它被踐踏': () => { const boar = new Actor('wildboar', at(9, 15), -1.2, { scale: 0.7, flip: true }); boars.push(boar); bg(tween(4, t => { boar.p.x = lerp(at(9, 15), at(-1, -2), t); boar.p.y = 0.75 + Math.abs(Math.sin(t * 26)) * 0.12; })); play('step'); }, '荊棘蒺藜': () => { [[-0.4, -1], [0.9, 1.2], [2.2, 3.6], [3.4, 5.6]].forEach((spot, index) => later(index * 0.3, () => { const thorn = thing('thornhedge', spot, -0.9, { scale: fit(0.4, 0.5), hidden: true }); thorn.show(1, 'creak'); })); }, '不降雨在其上': () => { skyTo('scorch', 3); play('wind'); wind(50, 20); } });
  await tell(7, 7, { '以色列家': () => { judges.forEach(person => person.face('down')); heaven(CENTRE, { rest: 0.4 }).pulse(3); play('light'); }, '誰知倒有暴虐': () => { judges[2].face('glum'); play('drum'); }, '誰知倒有冤聲': () => { judges[1].face('pray'); weep(judges[1]); play('flute'); } }, { endHold: 2.8 }); await close();
}

async function houseToHouse() {
  // 一棟房子接著一棟房子，把別人的田都蓋滿了。蓋房子的人一個人站在中間。後來燈一盞一盞滅掉，又大又美的房子，沒有人住
  const street = village({ ...SKY.gold, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'city', spacing: 6.4 }); void street; const owner = folk(['wealthy', [0.4, 0.4], -0.6, 'purple'])[0], neighbours = folk(['father', [2.4, 4], -0.8, 'dim'], ['mother', [3.2, 5.2], -0.9, 'dim'], ['boy', [2.9, 6], -0.6, 'dim', 0.72]), more = [[-2.6, -5], [-0.6, -1], [1.4, 3], [3.4, 7]].map((spot, index) => thing('house:' + (2 + index), spot, -1.9, { scale: fit(0.62, 0.72), hidden: true })); neighbours.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到大街上');
  await tell(8, 8, { '以房接房': () => { more.forEach((house, index) => later(index * 0.4, () => { house.show(0.8, 'thud'); })); owner.face('side'); }, '不留餘地': () => { neighbours.forEach((person, index) => later(index * 0.2, () => { bg(walkTo(person, at(9, 16), person.p.z)); })); play('step'); }, '獨居境內': () => { owner.face('down'); play('low'); } });
  await tell(9, 10, { '成為荒涼': () => { skyTo('dusk', 3); play('wind'); more.forEach(house => { house.u.uTint.value.set('#4c3c3a'); }); bg(walkTo(owner, at(-9, -15), -0.6, true)); wind(40, 20); }, '只出一罷特酒': () => { const jar = thing('waterjug', [-0.4, -0.6], -0.2, { scale: 0.6, hidden: true }); jar.show(0.6); }, '一伊法糧食': () => { const sack = thing('sack', [1.2, 1.4], -0.2, { scale: 0.3, hidden: true }), seed = thing('grainheap', [2.4, 3], -0.4, { scale: 0.7 }); seed.hide(1.6); sack.show(0.6); } }, { endHold: 2.8 }); await close();
}

async function banquetOfWine() {
  // 從清早喝到深夜，彈琴、擊鼓、吹笛，杯子滿了又滿，沒有人抬頭看一眼天。後來桌子空了，人走了，羊羔走進來吃草
  const room = nightRoom(CENTRE, { mood: 'pipe', bed: 40, lamp: at(-3, -6) - CENTRE, dim: 1, extras: false }); void room; thing('longtable', [1.4, 1.8], -1.6, { scale: fit(0.5, 0.62) }); const guests = folk(['prince', [0, -0.6], -1.9, 'purple'], ['lady', [1.2, 1.4], -2, 'crimson'], ['merchant', [2.4, 3.6], -1.9, 'plum'], ['man', [3.2, 5.2], -0.8, 'ochre']), players = folk(['singer', [-1.8, -4.2], -0.9, 'sun'], ['singerb', [-2.6, -5.4], -1.1, 'teal']); players[0].face('harp'); players[1].face('flute'); await arrive(CENTRE, '走進亮著燈的大廳');
  await tell(11, 12, { '追求濃酒': () => { guests.forEach(person => inHands(person, 'handbowl', { scale: 0.34 })); play('pop'); }, '留連到夜深': () => { guests[3].face('sit'); play('breath'); }, '彈琴': () => { tune([0, 3, 5, 7, 5, 3], 0.3); }, '擊鼓': 'drum', '吹笛': 'flute', '也不留心': () => { play('low'); heaven(CENTRE, { rest: 0.2 }).pulse(2.6); } }, { endHold: 0.8 });
  const waste = await changeScene(() => { land('scorch', 'negev', 'grief', { hill: 0.9, grass: 120, flowers: 0, trees: ['acacia', 'acacia'] }); const men = folk(['man', [1, 1.6], -0.8, 'dim'], ['prince', [2, 3.2], -0.7, 'dim'], ['youth', [3, 4.6], -0.9, 'dim'], ['elder', [4, 6.2], -0.8, 'dim']), gap = crackInGround(at(1.8, 3), 0.7, { scale: fit(0.8, 1.2) }); men.forEach(person => person.face('glum')); standBy(CENTRE); return { men, gap }; });
  await tell(13, 16, { '因無知就被擄去': () => { waste.men.forEach((person, index) => { person.sp = 1.2; bg(walkTo(person, person.p.x + fit(0.7, 1.2), person.p.z)); }); play('step'); }, '極其乾渴': 'breath', '陰間擴張': () => { waste.gap.open?.(); quake(0.24); play('low'); }, '落在其中': () => { ['goldlump', 'silverpot', 'lyre'].forEach((name, index) => { const item = thing(name, [0.8 + index, 2 + index * 1.2], 0.6, { scale: 0.4, y: 3 }); bg(item.to(item.p.x, -0.4, 0.8).then(() => item.hide(0.2))); }); waste.men.forEach(person => person.leave(1.4)); }, '因公平而崇高': () => { skyTo('gold', 3); heaven(CENTRE, { rest: 0.5 }).pulse(3); play('light'); } }, { hold: 0.5, endHold: 0.8 });
  const lambs = [0, 1, 2, 3].map(index => new Beast('sheep', at(-6 - index, -11 - index * 1.4), -0.9 - index % 2 * 0.5, { s: 0.62 }));
  await tell(17, 17, { '羊羔必來吃草': () => { waste.gap.heal?.(); play('sheep'); lambs.forEach((lamb, index) => { lamb.sp = 2.4; bg(lamb.go(at(0.4 + index, 0.6 + index * 1.8), -0.9 - index % 2 * 0.5)); }); }, '豐肥人的荒場': 'flute' }, { endHold: 3.4 }); await close();
}

async function darknessForLight() {
  // 有人用一條細細的繩子拉著一車重擔走；有人把燈吹滅了，說這樣才亮；有人把苦的放進甜的罐子。最後，一點火星落在乾草上
  market('dusk', 'salem', 'hold', { stalls: [2, 0, 1, 3] }); const hauler = folk(['scoundrel', [-0.6, -2.4], -0.6, 'ash'])[0], load = thing('sledge', [-2.2, -4.8], -0.7, { scale: 0.66 }), rope = cord(() => [hauler.p.x - 0.2, 1.4, -0.4], () => [load.p.x + 0.4, 1.1, -0.5], { colour: '#c4a064', thick: 0.05, slack: 0.2 }), sage = folk(['counsellor', [1.2, 1.6], -0.7, 'plum'])[0], lamp = lampOn([2, 3], -0.7, { lit: true }), taker = folk(['judge', [3.4, 6], -0.8, 'crimson'], ['wealthy', [4.2, 7.2], -0.8, 'purple']); void rope; hauler.face('side'); sage.face('side'); taker[0].face('side'); taker[1].face('side', true); await arrive(CENTRE, '走進傍晚的市場');
  await tell(18, 19, { '虛假之細繩': () => { play('creak'); bg(walkTo(hauler, hauler.p.x + 0.4, -0.6)); }, '套繩拉罪惡': () => { hauler.face('bow'); play('thud'); stirDust(load.p.x, 16, 1); }, '使我們看看': 'say3' });
  await tell(20, 21, { '稱惡為善': () => { sage.named?.(0); words(sage, taker[0], 'false', { count: 16 }); }, '以暗為光': () => { lamp.out(); play('low'); skyTo('night', 2, { stars: 0 }); }, '以光為暗': 'breath', '以苦為甜': () => { const jar = thing('honeycomb', [0.4, 0.4], -0.2, { scale: 0.5, hidden: true }); jar.show(0.5); later(1, () => jar.u.uTint.value.set('#4c5c30')); }, '自看為通達': () => { onHead(sage, 'goldcrown', { scale: 0.3, dy: 1.74 }); play('pop'); } });
  const straw = [[-0.6, -1.2], [0.6, 0.8], [1.8, 2.8], [3, 5]].map((spot, index) => thing('stubble', spot, 0, { scale: 0.6 + index % 2 * 0.1, hidden: true }));
  await tell(22, 24, { '調濃酒': 'pop', '受賄賂': () => { pay(taker[1], taker[0], 5); }, '義奪去': 'low', '火苗怎樣': () => { straw.forEach(item => item.show(0.4, null)); later(0.4, () => { play('fire'); straw.forEach((item, index) => later(index * 0.4, () => { fire(item.p.x, 0.1, 1.1, 0.7, 1); })); }); }, '灰塵飛騰': () => { straw.forEach(item => { vapour(item.p.x, 1.2, 0, { count: 18 }); item.hide(1.4); }); wind(50, 18); play('wind'); }, '厭棄': 'low' }, { endHold: 2.6 }); await close();
}

async function bannerForTheNationsFar() {
  // 山頂上立起一面大旗。地的盡頭，一群影子急速奔來，腰帶沒有鬆，鞋帶沒有斷；吼聲像獅子，像海浪。天黑下來，只有一棵小樹還留著一點光
  land('storm', 'twomountains', 'war', { hill: 1.6, grass: 200, flowers: 0, trees: ['stump', 'stump'], stars: 0 }); const flag = signalFlag([1.2, 1.4], -3, { y: 0.8, hidden: true }), people = folk(['man', [-1.4, -3], -0.7, 'ochre'], ['mother', [-0.6, -1.8], -0.8, 'teal'], ['boy', [-2, -4], -0.6, 'sky', 0.72]); people.forEach(person => person.face('side')); await arrive(CENTRE, '走到兩座山中間');
  const host = shades(Array.from({ length: fit(7, 12) }, (_, index) => ['soldier', at(9 + index * 0.9, 15 + index * 1.1), -1.6 - index % 3 * 0.7, 'dim', 1]));
  await tell(25, 26, { '怒氣向他的百姓': 'thunder', '山嶺就震動': () => { quake(0.3); }, '仍伸不縮': 'low', '豎立大旗': () => { flag.raise(1.4); }, '急速奔來': () => { host.forEach((person, index) => { person.sp = 5; bg(walkTo(person, at(1.4 + index * 0.62, 3 + index * 1.1), person.p.z, true)); }); play('drum'); } });
  await tell(27, 30, { '沒有疲倦的': 'step', '弓也上了弦': 'creak', '好像旋風': () => { stirDust(at(3, 6), 60, 6); play('wind'); }, '像母獅子': () => { play('roar'); const lion = shadeBeasts('lion', [[at(4.4, 7.4), -2.6]], { scale: 1.2 }); lion.closeIn?.(0.8, 2); }, '像海浪匉訇': () => { play('bigsplash'); play('rumble'); skyTo('deepnight', 3, { stars: 0 }); }, '黑暗艱難': () => { people.forEach(person => person.face('glum')); }, '變為昏暗': () => { lightTree(5, { spot: [-1.6, -3.6], z: -2.8 }); } }, { hold: 0.4, endHold: 5.6 }); await close(2);
}

export const SCENES = [songOfTheVineyard, takeAwayTheHedge, houseToHouse, banquetOfWine, darknessForLight, bannerForTheNationsFar];
