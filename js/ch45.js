// 以賽亞書第四十五章：銅門和鐵閂；造光和造暗；泥土和窯匠；給人居住；仰望我
import { Actor, R, bg, glint, later, onUpdate, play, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { sunAcross, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, home } from './town.js';
import { inHands } from './land.js';
import { quake } from './battle.js';

async function gatesOfBronze() {
  // 古列走在前面，好像有人拉著他的右手。又高又重的銅門，自己打開了；鐵做的門閂，斷成兩截。他不認識這位上帝，上帝卻早就認識他
  land('gold', 'urland', 'war', { hill: 0.3, grass: 200, flowers: 0, trees: ['palm', 'palm'] }); const gate = thing('bronzegate:0', [2.6, 4.4], -2.6, { scale: fit(0.7, 0.86) }), king = role('古列', [-0.6, -2.2], { pose: 'side', z: -0.8 }), guard = folk(['persian', [-1.6, -4], -1, 'crimson'], ['persian', [-2.4, -5.4], -0.8, 'azure'], ['persian', [-3.2, -6.8], -1, 'moss']), light = heaven(at(0, -1), { rest: 0.5, z: -1.4 }); guard.forEach(person => person.face('side')); king.sp = 1.1; await arrive(CENTRE, '走到很高的城門前');
  await tell(1, 2, { '所膏的古列': () => { king.named(2.6); play('chime'); glint(king.p.x, 2.4, -0.4, '#ffe2a0', 30); }, '攙扶他的右手': () => { light.pulse(4); play('light'); }, '列國降伏': 'horn', '敞開': () => { bg(walkTo(king, at(0.8, 0.8), -0.8)); play('step'); }, '修平崎嶇': 'dig', '打破銅門': () => { play('crash'); quake(0.3); gate.setArt('bronzegate:1'); glint(gate.p.x, 2, -2.2, '#fff0c0', 80); stirDust(gate.p.x, 40, 4); }, '砍斷鐵閂': 'clang' });
  await tell(3, 4, { '暗中的寶物': () => { const goods = ['gemchest', 'goldvessel', 'ingots'].map((name, index) => thing(name, [1.4 + index * 0.9, 1.8 + index * 1.7], -1, { scale: 0.56, hidden: true })); goods.forEach((item, index) => later(index * 0.3, () => item.show(0.6, 'chime'))); }, '提名召你': () => { king.face('up'); heart(king, { power: 1 }).beat(); play('heart'); }, '不認識我': () => { play('breath'); light.pulse(4); }, '加給你名號': 'harp' }, { endHold: 3 }); await close();
}

async function lightAndDarkness() {
  // 太陽從這一邊升起，從那一邊落下；白天是祂造的，黑夜也是祂造的。天空滴下露水，地打開一條縫，新芽長了出來
  land('dawn', 'jezreel', 'light', { hill: 0.8, grass: 440, flowers: 0.3, trees: ['oak', 'olive'] }); const sower = folk(['father', [0.4, 0.2], -0.7, 'ochre'])[0]; sower.face('up'); const sprouts = [[-1.2, -4], [-0.4, -1.8], [1.4, 2.2], [2.4, 4.4], [3.4, 6.6]].map(spot => { const sprout = thing('rootsprout:0', spot, -0.8, { scale: 0.7, hidden: true }); return sprout; }); await arrive(CENTRE, '走到一片田裡');
  await tell(5, 6, { '再沒有': 'thunder', '從日出之地到日落': () => { bg(sunAcross(7)); play('light'); }, '沒有別神': 'horn' });
  await tell(7, 8, { '我造光': () => { skyTo('noon', 1.6); play('light'); }, '又造暗': () => { skyTo('deepnight', 2, { stars: 1.6 }); play('star'); }, '降災禍': 'low', '自上而滴': () => { skyTo('morning', 4); for (let i = 0; i < 70; i++) later(i * 0.05, () => sparks().emit({ x: CENTRE + (R() - 0.5) * fit(9, 22), y: 8 - R(), z: -3 + R() * 3, vx: 0, vy: -3.4, life: 2.2, size: 0.08, color: i % 3 ? '#c8ecff' : '#ffe8b0', bright: 1.7 })); play('rain'); }, '產出救恩': () => { sprouts.forEach((sprout, index) => later(index * 0.3, () => { sprout.show(0.6, 'pop'); later(1, () => sprout.setArt('rootsprout:1')); later(2.2, () => sprout.setArt('rootsprout:2')); })); play('rise'); }, '所造的': 'harp' }, { endHold: 3 }); await close();
}

async function clayAndPotter() {
  // 輪子上的泥土，會不會對做陶器的人說：你在做什麼？孩子會不會對爸爸說：你生的是什麼？上帝說：古列會替我蓋好城，不收一塊錢
  home({ hemiI: 0.94, keyI: 0.84 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [at(-3, -6), at(3.8, 7.6)] }); const wheel = thing('potterswheel', [0.8, 0.8], -0.8, { scale: fit(0.8, 0.92) }), potter = folk(['father', [-0.2, -0.8], -0.9, 'clay'])[0], shards = [[2, 2.8], [2.7, 4.2]].map(spot => thing('potsherd', spot, -0.5, { scale: 0.6 })), child = folk(['boy', [3.4, 5.6], -0.7, 'sky', 0.72])[0]; void shards; potter.face('side'); child.face('side', true); await arrive(CENTRE, '走進做陶器的屋子');
  await tell(9, 10, { '一塊瓦片': () => { shards.forEach(shard => glint(shard.p.x, 1.1, -0.4, '#ffe2a0', 10)); play('pop'); }, '你做甚麼呢': () => { bg(tween(2, t => { wheel.mesh.rotation.z = Math.sin(t * 16) * 0.07; })); play('creak'); }, '你沒有手呢': 'low', '你生的是甚麼': () => { child.face('glum'); play('breath'); } });
  await tell(11, 13, { '你們可以問我': () => { potter.face('up'); play('chime'); }, '我造地': 'rumble', '鋪張諸天': () => { play('star'); }, '我憑公義興起古列': 'horn', '建造我的城': () => { const plan = thing('cityoutline', [0.6, 0.6], -2.6, { scale: fit(0.6, 0.8), y: fit(4, 3), hidden: true }); plan.show(1.4, 'light'); breathe(plan, 0.05); }, '不是為工價': () => { potter.face('side'); play('harp'); } }, { endHold: 3 }); await close();
}

async function madeToBeInhabited() {
  // 埃及人、古實人、高高的西巴人，帶著貨物走過來說：上帝真的在你們中間。大地不是造來空著的，是要給人住的。一扇一扇窗，亮起了燈
  land('dusk', 'goodland', 'city', { hill: 1, grass: 420, flowers: 0.3, trees: ['olive', 'fig'], stars: 0.6 }); const town = farTown(at(2.6, 5.4), -8, { scale: fit(0.6, 0.8), wings: 2, seed: 33 }), hosts = folk(['elder', [2, 3.4], -0.7, 'wool'], ['mother', [2.9, 4.8], -0.8, 'teal']), visitors = folk(['egypt', [-5, -11], -0.6, 'linen'], ['cushite', [-6, -12.6], -0.8, 'saffron', 1.16], ['cushite', [-7.2, -14.4], -0.6, 'plum', 1.2]); hosts.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到傍晚的城外');
  await tell(14, 15, { '古實的貨物': () => { ['spicejars', 'tusks', 'sack'].forEach((name, index) => inHands(visitors[index], name, { scale: 0.36 })); visitors.forEach((person, index) => { person.sp = 2.6; bg(walkTo(person, at(0.8 - index, 1.2 - index * 1.8), person.p.z)); }); play('step'); }, '身量高大': 'horn', '下拜': () => { visitors.forEach(person => person.face('bow')); play('low'); }, '真在你們中間': () => { heaven(at(2, 3.4), { rest: 0.4 }).pulse(4); play('light'); }, '實在是自隱': () => { play('breath'); } });
  await tell(16, 19, { '抱愧蒙羞': 'low', '永遠的救恩': () => { hosts.forEach(person => heart(person, { power: 1.1 }).beat()); play('harp'); }, '堅定大地': 'thud', '給人居住': () => { skyTo('night', 4, { stars: 1.4 }); town.light(1.6); play('star'); play('chime'); }, '尋求我是徒然': 'breath', '所說的是正直': () => { visitors.forEach(person => person.face('up')); play('flute'); } }, { endHold: 3.2 }); await close();
}

async function lookToMe() {
  // 有人抬著很重的木頭神像走過來，累得滿頭大汗。上帝對地的每一個角落說：看著我，就會得救。一個一個，全都跪下來了
  land('noon', 'steppe', 'hold', { hill: 0.8, grass: 380, flowers: 0.2, trees: ['oak', 'acacia'] }); const bearers = folk(['man', [-4.4, -10], -0.7, 'ochre'], ['youth', [-5.6, -11.8], -0.7, 'moss']), idol = new Actor('woodidol:2', at(-5, -10.9), -0.6, { y: 2.2, scale: 0.56, sink: 0, shadow: false }); onUpdate(() => { if (!idol.dropped) { idol.p.x = (bearers[0].p.x + bearers[1].p.x) / 2; } }); bearers.forEach(person => { person.sp = 1.3; }); await arrive(CENTRE, '走到寬寬的平原');
  await tell(20, 21, { '抬著雕刻木偶': () => { bearers.forEach((person, index) => bg(walkTo(person, at(0.6 - index * 1.2, 0.6 - index * 1.9), -0.7))); play('step'); }, '毫無知識': () => { bearers.forEach(person => { person.face('glum'); vapour(person.p.x, 1.6, 0, { count: 8 }); }); play('creak'); }, '誰從古時指明': 'breath', '又是救主': () => { heaven(CENTRE, { rest: 0.5 }).pulse(5); play('light'); } });
  const crowd = folk(['persian', [1.8, 2.6], -0.8, 'azure'], ['cushite', [2.6, 4], -0.6, 'saffron'], ['egyptw', [3.4, 5.4], -0.8, 'linen'], ['widow', [-2.2, -4.8], -0.5, 'plum']); crowd.forEach(person => { person.a.u.uBirth.value = 0.001; });
  await tell(22, 25, { '都當仰望我': () => { crowd.forEach((person, index) => later(index * 0.2, () => { person.appear(1); person.face('up'); })); bearers.forEach(person => person.face('up')); idol.dropped = true; bg(tween(0.6, t => { idol.p.y = 2.2 - t * 1.45; idol.mesh.rotation.z = t * 1.4; }).then(() => { play('thud'); stirDust(idol.p.x, 20, 1.4); })); play('horn'); }, '並不反回': 'thunder', '萬膝必向我跪拜': () => { [...crowd, ...bearers].forEach((person, index) => later(index * 0.2, () => person.face('bow'))); play('low'); }, '公義、能力': 'light', '並要誇耀': () => { [...crowd, ...bearers].forEach(person => { person.face('pray'); heart(person, { power: 1 }).beat(); }); play('harp'); lightTree(45, { spot: [4.6, 9.6], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [gatesOfBronze, lightAndDarkness, clayAndPotter, madeToBeInhabited, lookToMe];
