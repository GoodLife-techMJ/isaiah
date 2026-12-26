// 以賽亞書第二十六章：敞開城門；平義人的路；像風一樣；醒起歌唱
import { R, bg, glint, glow, later, play, tween, wind } from './kit.js';
import { lightTree, lightsRise } from './isaiahstage.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, home } from './town.js';
import { inHands } from './land.js';
import { quake } from './battle.js';

async function openTheGates() {
  // 一座發亮的城，城牆是光做的。大家在門外唱歌：打開城門吧！門開了，守信的人走進去，第一個是抱著包袱的窮人
  cityGate({ ...SKY.dawn }, { centre: at(2, 3.8), mood: 'psalm' }); const singersGroup = folk(['father', [-1.2, -3], -0.7, 'ochre'], ['mother', [-0.4, -1.6], -0.8, 'teal'], ['boy', [-1.8, -4], -0.5, 'sky', 0.72], ['widow', [0.4, 0], -0.7, 'dim'], ['elder', [-2.6, -5.4], -0.8, 'wool']); singersGroup.forEach(person => person.face('side')); await arrive(CENTRE, '走到城門外面');
  await tell(1, 2, { '必唱這歌': () => { tune([0, 4, 7, 9, 7, 9, 12], 0.34); play('horn'); }, '定為城牆': () => { [-5, -1.8, 1.4, 4.6, 7.8].forEach((dx, index) => later(index * 0.2, () => glint(at(dx * 0.6, dx * 1.3), 4.4, -4, '#ffe8a8', 40))); play('light'); }, '敞開城門': () => { play('creak'); glow(at(2, 3.8), 2, -2.4, () => 1, { c: '#ffe8b0', dist: 10, k: 14 }); play('chime'); }, '得以進入': () => { singersGroup.forEach((person, index) => { person.sp = 1.6; later(index * 0.3, () => bg(walkTo(person, at(1.6 - index * 0.5, 3 - index * 1.2), -1.2))); }); play('step'); } });
  await tell(3, 6, { '堅心倚賴你': () => { singersGroup.forEach(person => { person.face('up'); }); }, '十分平安': () => { singersGroup.forEach(person => heart(person, { power: 1 }).beat()); play('flute'); }, '永久的磐石': () => { const rock = thing('boulder:0', [-2.6, -6], -2.2, { scale: fit(0.8, 1), hidden: true }); rock.show(1.2, 'thud'); }, '直到塵埃': () => { play('crash'); stirDust(at(4.6, 10), 50, 5); quake(0.16); }, '窮乏人的腳': 'step' }, { endHold: 3 }); await close();
}

async function theLevelPath() {
  // 半夜，有個人睡不著，坐在路邊看著天上：我心裡想你。天慢慢亮了，彎彎曲曲、都是石頭的路，在他面前變得又平又直
  land('deepnight', 'mizpah', 'still', { hill: 1, grass: 360, flowers: 0.2, trees: ['olive', 'cypress'], stars: 1.6 }); const path = way((t, bend) => [at(-9, -16) + t * fit(18, 32), -0.6 + Math.sin(t * 9) * 1.1 * bend], { wide: 1.2 }), rocks = [[-0.8, -2.4], [1.4, 1.8], [3.2, 6]].map((spot, index) => thing('smoothstone', spot, -0.7 + index % 2 * 0.3, { scale: 0.9 })), man = folk(['man', [0.4, 0.2], -1.4, 'azure'])[0]; man.face('sit'); await arrive(CENTRE, '走到夜裡的小路上');
  await tell(7, 9, { '修平義人的路': () => { path.straighten(0, 3); rocks.forEach((rock, index) => later(index * 0.3, () => { bg(rock.to(rock.p.x + (index % 2 ? 2 : -2), 0.7, 1)); play('thud'); })); play('rise'); }, '等候你': 'breath', '可記念的名': () => { glint(CENTRE, 6, -5, '#fff0c0', 50); play('star'); }, '夜間': () => { man.face('up'); heart(man, { power: 1 }).beat(); play('heart'); }, '切切尋求你': () => { lightsRise([0.4, 0.2], { count: 40, wide: 2 }); play('flute'); }, '學習公義': () => { skyTo('dawn', 5); play('light'); } });
  const other = folk(['scoundrel', [5, 9], -1, 'ash'])[0]; other.face('side', true);
  await tell(10, 11, { '以恩惠待惡人': () => { bg(walkTo(other, at(2.4, 4), -1.2, true)); inHands(man, 'bread', { scale: 0.4 }); man.face('side'); }, '仍不學習': () => { other.face('side'); play('low'); }, '你的手高舉': () => { heaven(CENTRE, { rest: 0.3 }).pulse(4); play('horn'); }, '發的熱心': () => { man.face('up'); play('heart'); }, '有火燒滅': () => { play('fire'); glint(at(4, 7.6), 1.8, -0.8, '#ff9040', 50); other.face('glum'); } }, { endHold: 3 }); await close();
}

async function likeBringingForthWind() {
  // 國家變大了，地界一直往外推；可是遇到急難的時候，大家才想起來禱告。他們說：我們很努力、很痛，張開手，裡面只有風
  land('gold', 'jezreel', 'hold', { hill: 0.8, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); const group = folk(['father', [0, -0.6], -0.7, 'ochre'], ['mother', [1, 1.2], -0.8, 'rose'], ['youth', [2, 3], -0.7, 'moss'], ['elder', [-0.9, -2.2], -0.8, 'wool']), stones = [[-3.6, -9], [4.6, 10]].map(spot => thing('landmark', spot, -1.2, { scale: 0.7 })), masters = shades([['prince', at(3.4, 6.6), -2.2], ['prince', at(4.4, 8.6), -2.4]]); await arrive(CENTRE, '走到寬闊的田裡');
  await tell(12, 15, { '得平安': 'flute', '給我們成就的': () => { heaven(at(0.6, 0.6), { rest: 0.3 }).pulse(3); play('light'); }, '別的主': () => { masters.forEach(person => person.face('side', true)); play('low'); }, '全然消滅': () => { masters.forEach(person => person.leave(1.4)); play('wind'); }, '你增添國民': () => { const more = folk(['maid', [3, 4.6], -0.9, 'sun'], ['boy', [-1.7, -3.6], -0.6, 'sky', 0.72], ['man', [3.9, 6.2], -0.8, 'clay']); more.forEach(person => { person.a.mesh.visible = false; }); more.forEach((person, index) => later(index * 0.3, () => { person.a.mesh.visible = true; person.appear(0.8); play('pop'); })); }, '地的四境': () => { bg(stones[0].to(at(-5, -14), 0.7, 2)); bg(stones[1].to(at(6, 15), 0.7, 2)); play('thud'); } });
  await tell(16, 18, { '急難中尋求': () => { skyTo('storm', 2); group.forEach(person => person.face('pray')); play('thunder'); }, '傾心吐膽': 'breath', '疼痛': () => { group[1].face('bow'); play('heart'); }, '像風一樣': () => { group.forEach((person, index) => later(index * 0.3, () => { person.face('down'); vapour(person.p.x, 1.4, 0, { count: 7, drift: 1.6 }); })); wind(70, 22); play('wind'); }, '未曾敗落': () => { group.forEach(person => person.face('glum')); play('low'); } }, { endHold: 2.8 }); await close();
}

async function awakeAndSing() {
  // 清早，墓園的草上全是露水。一顆露珠亮起來，又一顆，石頭移開了，光從地裡湧出來，睡了很久的人醒過來唱歌
  land('mist', 'machpelah', 'still', { hill: 0.8, grass: 480, flowers: 0.3, trees: ['cypress', 'olive', 'cypress', 'olive'] }); const tomb = thing('opentomb', [2.4, 4], -2.8, { scale: fit(0.7, 0.86) }), door = glow(tomb.p.x, 1.8, -2, () => door.k, { c: '#ffe8b0', dist: 12, k: 18 }); door.k = 0; const visitor = folk(['widow', [0, -0.8], -0.7, 'dim'])[0]; visitor.face('glum'); await arrive(CENTRE, '走進清早的墓園');
  await tell(19, 19, { '死人': 'breath', '要復活': () => { bg(tween(3, t => { door.k = t; })); play('light'); visitor.face('side'); }, '醒起歌唱': () => { skyTo('dawn', 3); const risen = folk(['father', [2, 3.2], -1.4, 'linen'], ['maid', [2.9, 4.8], -1.5, 'linen'], ['elder', [1.1, 1.8], -1.3, 'linen']); risen.forEach((person, index) => { person.a.u.uBirth.value = 0.001; later(index * 0.5, () => { person.appear(1.4); person.face('up'); glint(person.p.x, 1.6, -1.2, '#fff0c0', 40); heart(person, { power: 1.2 }).beat(); }); }); play('horn'); tune([0, 4, 7, 12, 9, 12, 7, 12], 0.34); }, '菜蔬上的甘露': () => { for (let i = 0; i < 40; i++) later(R() * 2, () => glint(CENTRE + (R() - 0.5) * fit(8, 20), 0.9, -R() * 4, '#d8f4ff', 5)); play('chime'); visitor.face('up'); }, '交出死人來': 'harp' }, { endHold: 2 });
  const home2 = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.78 }, { centre: CENTRE, table: false, family: false, mood: 'hold', door: at(3.6, 6.6), lamps: [at(-2.6, -5), at(1.6, 2)] }); const family = folk(['mother', [0.2, 0.2], -0.7, 'teal'], ['father', [1.2, 1.6], -0.8, 'ochre'], ['girl', [-0.5, -1], -0.5, 'sun', 0.72], ['boy', [0.8, 0.8], -0.3, 'sky', 0.66]); family.forEach(person => person.face('side')); standBy(CENTRE); return { family }; });
  await tell(20, 21, { '進入內室': 'step', '關上門': () => { play('thud'); play('creak'); home2.family.forEach(person => person.face('sit')); }, '隱藏片時': () => { play('breath'); home2.family.forEach(person => heart(person, { power: 0.7 }).beat()); }, '忿怒過去': () => { play('thunder'); quake(0.14, 2.4); }, '從他的居所出來': 'rumble', '不再掩蓋': () => { lightTree(26, { spot: [-1.8, -4.6], z: -2 }); } }, { endHold: 5.8 }); await close(2);
}

export const SCENES = [openTheGates, theLevelPath, likeBringingForthWind, awakeAndSing];
