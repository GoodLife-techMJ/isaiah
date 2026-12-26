// 以賽亞書第三十章：駱駝上的寶物；刻在版上；平靜安穩；這是正路；七日的光；山上的歌
import { Actor, Beast, R, bg, fire, glint, later, petals, play, waterfall, wind } from './kit.js';
import { greatLight, holyMount, lightTree, signalFlag } from './isaiahstage.js';
import { CENTRE, at, collapse, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { moonByNight, stirDust, way } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands, wheatRows } from './land.js';
import { rainfall } from './kingdom.js';
import { bolt, lampFor, riverside } from './citadel.js';
import { grazing } from './ashheap.js';
import { mounted, quake, smokeColumn } from './battle.js';

async function treasuresOnCamels() {
  // 一長隊駱駝和驢子，馱著滿滿的寶物穿過沙漠，要去求埃及幫忙。路上有獅子，有蛇。遠遠的埃及，一座大石像坐在那裡，動也不動
  land('scorch', 'shur', 'dust', { hill: 0.5, grass: 40, flowers: 0, trees: ['stump', 'acacia'] }); const far = [0, 1].map(index => new Actor('pyramid', at(2.6 + index * 1.8, 5.6 + index * 3.4), -11 - index, { scale: fit(0.5, 0.62) - index * 0.12, sink: 0.1, shadow: false })); void far; const train = [0, 1, 2].map(index => { const beast = new Beast(index === 1 ? 'donkey' : 'camel', at(-5 - index * 2.4, -9 - index * 3), -1.3 - index * 0.2, { s: 0.9 }); beast.sp = 1.6; return beast; }), envoy = folk(['officer', [-3.4, -6], -0.8, 'teal'])[0]; await arrive(CENTRE, '走進南方的沙漠');
  await tell(1, 3, { '同謀': () => { train.forEach((beast, index) => bg(beast.go(at(1.6 - index * 1.9, 3 - index * 3.2), beast.p.z))); envoy.sp = 1.6; bg(walkTo(envoy, at(2.6, 5.4), -0.8)); play('step'); }, '沒有求問我': 'breath', '法老的力量': 'horn', '你們的羞辱': 'low' });
  await tell(4, 5, { '瑣安': 'step', '蒙羞': 'low' });
  await tell(6, 7, { '南方牲畜': () => { train.forEach(beast => glint(beast.p.x, 2.4, -1, '#ffe08a', 16)); play('clang'); }, '公獅、母獅': () => { const lion = new Beast('lion', at(8, 14), -2.4, { s: 0.8, flip: true }); bg(lion.go(at(4.2, 8.6), -2.4)); play('roar'); }, '火焰的飛龍': () => { const snake = thing('snakehole:1', [-2.4, -5.4], 0, { scale: 0.62, hidden: true }); snake.show(0.5); play('low'); }, '徒然無益': () => { envoy.face('glum'); play('wind'); }, '坐而不動': () => { const idol = thing('falconidol', [3.4, 6.8], -3.2, { scale: fit(0.62, 0.8), hidden: true }); idol.show(1, 'thud'); later(1.4, () => play('breath')); } }, { endHold: 2.8 }); await close();
}

async function writtenOnATablet() {
  // 先知把話刻在石版上。大家搖著手說：不要說不好聽的，說一點好聽的吧！旁邊那道牆，肚子凸出來，忽然整片倒了，碎得連一片能舀水的瓦也找不到
  land('dusk', 'salem', 'hold', { hill: 1, grass: 280, flowers: 0, trees: ['olive', 'stump'] }); const wall = thing('leaningwall', [2.8, 5], -1.8, { scale: fit(0.8, 1) }), prophet = role('以賽亞', [-0.6, -1.8], { pose: 'smith' }), board = thing('tablets', [0.2, -0.7], -0.5, { scale: 0.7 }), crowd = folk(['wealthy', [1.4, 1.6], -0.6, 'purple'], ['man', [2.2, 3], -0.7, 'ochre'], ['lady', [3, 4.4], -0.6, 'rose']); void board; crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到一道舊牆旁邊');
  await tell(8, 11, { '刻在版上': () => { prophet.named(2.2); for (let i = 0; i < 4; i++) later(i * 0.4, () => { play('scribble'); glint(at(0.2, -0.7), 1.6, -0.3, '#ffe2a0', 8); }); }, '說謊的兒女': 'low', '不要望見': () => { crowd.forEach(person => person.face('pray')); words(crowd[0], prophet, 'harsh', { count: 20 }); }, '說柔和的話': () => { words(crowd[2], prophet, 'false', { count: 20 }); play('flute'); }, '離棄正道': () => { crowd.forEach(person => person.face('side')); play('step'); } });
  await tell(12, 14, { '所以，以色列的聖者': () => { prophet.face('side'); play('thunder'); }, '凸出來的高牆': () => { bg(wall.tip(-0.06, 1.4)); play('creak'); stirDust(wall.p.x, 14, 2); }, '忽然坍塌': () => { crowd.forEach(person => { person.sp = 4; }); bg(walkTo(crowd[0], at(0.9, 0.8), 0.1, true)); bg(walkTo(crowd[1], at(-1.8, -3.6), 0.2, true)); bg(walkTo(crowd[2], at(1.6, 2), 0.2, true)); later(0.3, () => { bg(collapse(wall, 1.1)); quake(0.3); }); }, '打碎': () => { [0, 1, 2, 3].forEach(index => later(index * 0.2, () => { thing('potsherd', [1.8 + index * 0.7, 3.4 + index * 1.2], -0.6, { scale: 0.5, hidden: true }).show(0.3, 'crash'); })); }, '從池中舀水': 'splash' }, { endHold: 2.8 }); await close();
}

async function inQuietness() {
  // 水邊有個人，安安靜靜地坐著。別人喊：不要，我們要騎快馬逃走！馬跑了，敵人也跑得一樣快。最後，山頂上只剩下一根旗杆
  const sea = riverside({ ...SKY.gold }, { mood: 'still', wide: 5, near: 2.6, place: 'jordan', reeds: 8, grass: 420 }); void sea; const quiet = folk(['mother', [0, -0.6], -0.4, 'azure'])[0], riders = [0, 1, 2].map(index => mounted(['officer', 'man', 'prince'][index], ['crimson', 'ochre', 'purple'][index], at(1.6 + index * 1.2, 2.4 + index * 2.2), -1 - index * 0.4, { beast: 'horse', sp: 5 })); quiet.face('sit'); await arrive(CENTRE, '走到安靜的水邊');
  await tell(15, 15, { '歸回安息': () => { heaven(at(0, -0.6), { rest: 0.5 }).pulse(4); play('light'); }, '平靜安穩': () => { heart(quiet, { power: 1.2 }).beat(); quiet.face('up'); play('harp'); }, '竟自不肯': 'low' });
  await tell(16, 17, { '騎馬奔走': () => { riders.forEach((rider, index) => later(index * 0.2, () => bg(rider.go(at(12, 22))))); play('rumble'); }, '也必飛快': () => { [0, 1].forEach(index => { const chaser = mounted('officer', 'iron', at(-9 - index * 1.6, -16 - index * 2), -2 - index * 0.5, { beast: 'horse', sp: 6 }); bg(chaser.go(at(13, 24))); }); play('drum'); }, '五人叱喝': 'horn', '山頂的旗杆': () => { const pole = signalFlag([3, 5.6], -2.6, { y: 0.8 }); void pole; play('wind'); skyTo('dusk', 3); }, '岡上的大旗': 'flute' }, { endHold: 3 }); await close();
}

async function thisIsTheWay() {
  // 有個孩子站在岔路口，不知道往左還是往右。後面有一個聲音說：這是正路。一條路亮了起來。大家把家裡的銀偶像丟出去：去吧
  land('mist', 'mizpah', 'light', { hill: 1, grass: 420, flowers: 0.3, trees: ['oak', 'olive'] }); const right = way(t => [at(0.4, 0.4) + t * fit(8, 15), -0.7 - t * fit(4.6, 5)], { wide: 1.1 }), left = way(t => [at(0.4, 0.4) - t * fit(8, 15), -0.7 - t * fit(4.6, 5)], { wide: 1.1, power: 0.6 }); void left; const child = folk(['girl', [0.4, 0.4], -0.5, 'sun', 0.8])[0], teacher = folk(['elder', [-1.6, -4.4], -0.5, 'linen'])[0]; teacher.a.u.uBirth.value = 0.001; await arrive(CENTRE, '走到霧裡的岔路口');
  await tell(18, 20, { '必然等候': () => { heaven(at(0.4, 0.4), { rest: 0.5 }).pulse(5); play('light'); }, '都是有福的': 'harp', '不再哭泣': () => { child.face('up'); play('heart'); }, '以困苦給你當水': () => { inHands(child, 'handbowl', { scale: 0.3 }); play('low'); }, '必看見你的教師': () => { teacher.appear(1.4); teacher.face('side'); glint(teacher.p.x, 1.6, 0, '#ffe8b0', 40); play('chime'); } });
  await tell(21, 22, { '或向左或向右': () => { child.face('side', true); later(1, () => child.face('side')); play('breath'); }, '後邊有聲音說': () => { words(teacher, child, 'kind', { count: 24 }); play('flute'); }, '這是正路': () => { right.lit(1, 2.4); skyTo('morning', 3); play('light'); }, '行在其間': () => { child.sp = 1.4; bg(walkTo(child, at(2.6, 4.6), -2)); teacher.sp = 1.4; bg(walkTo(teacher, at(1.4, 2.4), -1.4)); play('step'); }, '拋棄': () => { [0, 1].forEach(index => { const idol = thing(['idol', 'goldcalf'][index], [-1 - index, -2.6 - index * 2], -0.2, { scale: 0.42, y: 2.4 }); bg(idol.to(idol.p.x - 1, 0.76, 0.6).then(() => { idol.tip(1.4, 0.2); play('crash'); })); }); } }, { endHold: 3 }); await close();
}

async function sevenDaysOfLight() {
  // 雨下在種子上，麥子長高了，牛和驢子吃得飽飽的，連高高的山上也有小河流下來。那天晚上，月亮亮得像太陽；第二天的太陽，亮得像七天加在一起
  land('noon', 'highland', 'life', { hill: 1.6, grass: 480, flowers: 0.5, trees: ['fig', 'olive'] }); const stand = wheatRows(at(-3, -9), at(4, 9), { z: -2.6, rows: 2, gap: 1.6, scale: 0.6 }), farmer = folk(['father', [0, -0.8], -0.7, 'ochre'])[0], herd2 = grazing(['cowfat', 'donkey', 'cowfat'], [[at(2, 3.4), -1.2], [at(3.4, 6), -1.6], [at(4.4, 8.6), -1]]); void stand; void herd2; const rain = rainfall(); await arrive(CENTRE, '走到山下的田裡');
  await tell(23, 25, { '撒在地裡': () => { for (let i = 0; i < 20; i++) later(i * 0.06, () => glint(farmer.p.x + R() * 2, 1.4, -0.6 + R(), '#f0d898', 3)); play('pop'); }, '必降雨': () => { rain.fall(0.5, 1); play('rain'); later(4, () => rain.fall(0, 2)); }, '肥美豐盛': () => { petals(30, CENTRE, 16, ['#ffe8a0', '#c8f0a0']); play('chime'); }, '寬闊的草場': 'flute', '必有川流河湧': () => { [[-2.6, -8.4], [3.6, 9]].forEach(spot => { waterfall(at(...spot), -8, fit(0.8, 1.2), 4); }); play('splash'); } }, { endHold: 0.7 });
  const night = await changeScene(() => { land('night', 'highland', 'light', { hill: 1.4, grass: 420, flowers: 0.4, trees: ['olive', 'cypress'], stars: 1.2 }); moonByNight(0.12); const hurt = folk(['man', [0.6, 0.8], -0.6, 'dim'])[0], healer = folk(['mother', [-0.3, -0.5], -0.6, 'linen'])[0]; hurt.face('sit'); healer.face('bow'); standBy(CENTRE); return { hurt, healer }; });
  await tell(26, 26, { '纏裹': () => { play('breath'); thing('woolcloth:white', [0.7, 0.9], -0.3, { scale: 0.16, y: 1.2 }); }, '醫治他民': () => { heart(night.hurt, { power: 1.2 }).beat(); night.hurt.face('down'); play('chime'); }, '月光必像日光': () => { const light = greatLight(at(1.2, 3), { z: -14, wide: fit(16, 30), high: fit(12, 9) }); light.to(0.6, 2.4); skyTo('morning', 2.4); play('light'); later(2.6, () => { light.to(1, 2); skyTo('glory', 2); }); }, '日光必加七倍': () => { tune([0, 2, 4, 7, 9, 12, 14], 0.4); night.hurt.face('up'); night.healer.face('up'); }, '七日的光': 'harp' }, { endHold: 3.6 }); await close();
}

async function songOnTheMountain() {
  // 晚上，大家提著燈，吹著笛子，一路唱著歌上山。山的另一邊，暴風和火落在亞述的軍隊那裡；那根打人的棍子，自己斷了
  land('night', 'salem', 'psalm', { hill: 1, grass: 340, flowers: 0.1, trees: ['olive', 'cypress'], stars: 1.2 }); const mount = holyMount([2.4, 4.8], -8.4, { scale: fit(0.8, 1) }), pilgrims = folk(['singerb', [-1.2, -3.4], -0.6, 'sun'], ['father', [-0.3, -1.8], -0.8, 'ochre'], ['mother', [0.6, -0.2], -0.6, 'teal'], ['boy', [1.3, 1.2], -0.5, 'sky', 0.72], ['maid', [-2.1, -5], -0.8, 'rose']); pilgrims[0].face('flute'); pilgrims.slice(1).forEach(person => { person.face('side'); lampFor(person, {}); }); await arrive(CENTRE, '走進夜裡上山的隊伍');
  await tell(27, 29, { '從遠方來': () => { smokeColumn(at(-5, -12), -9, { y: 2, rate: 20, strength: 0.7, colour: '#8c6058' }); bolt(at(-5, -12)); play('thunder'); }, '吞滅的火': 'fire', '篩淨列國': () => { wind(60, 20); play('wind'); }, '你們必唱歌': () => { tune([0, 4, 7, 9, 7, 9, 12], 0.34); pilgrims.forEach(person => heart(person, { power: 0.9 }).beat()); }, '吹笛': 'flute', '上耶和華的山': () => { mount.shine(3, 0.8); pilgrims.slice(1).forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + fit(1.2, 2.4), person.p.z)); }); play('step'); } }, { endHold: 0.7 });
  const field = await changeScene(() => { land('storm', 'ridge', 'war', { hill: 1.2, grass: 160, flowers: 0, trees: ['stump', 'stump'] }); const host = shades([0, 1, 2, 3].map(index => ['officer', at(1 + index * 0.95, 1.2 + index * 1.7), -1 - index % 2 * 0.4])), rod = thing('ironrod', [-1, -2.6], -0.6, { scale: 0.7, y: 2 }), pile = thing('pyre', [3.4, 7.4], -2.6, { scale: fit(0.6, 0.8) }); standBy(CENTRE); return { host, rod, pile }; });
  await tell(30, 33, { '威嚴的聲音': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('thunder'); quake(0.26, 2.4); }, '冰雹': () => { rainfall().fall(0.8, 0.8); play('rain'); }, '亞述人': () => { field.host.forEach(person => person.face('glum')); tremble(field.host, 0.06); }, '擊鼓彈琴': () => { tune([0, 4, 7, 12, 7, 4], 0.28); play('drum'); field.rod.tip(1.4, 0.6); later(0.6, () => play('crack')); }, '與他交戰': () => { bolt(at(3, 6)); field.host.forEach((person, index) => later(index * 0.2, () => person.leave(1))); }, '又深又寬': 'low', '使他著起來': () => { [-0.8, 0, 0.8].forEach((dx, index) => later(index * 0.3, () => fire(field.pile.p.x + dx * fit(0.8, 1.4), -2.4, 1.8, 1, 1))); play('fire'); lightTree(30, { spot: [-2.8, -7], z: -2.2 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [treasuresOnCamels, writtenOnATablet, inQuietness, thisIsTheWay, sevenDaysOfLight, songOnTheMountain];
