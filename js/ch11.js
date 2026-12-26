// 以賽亞書第十一章：耶西的本發出一條；豺狼和羊羔；萬民的大旗；一條大道
import { Beast, T, bg, glint, later, lerp, onUpdate, petals, play, stage, tween, wind } from './kit.js';
import { holyMount, lightTree, lightsRise, signalFlag } from './isaiahstage.js';
import { windTrail } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { birdFlight, skyTo, tune } from './psalmthings.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { riverside } from './citadel.js';

const SPIRIT = [['智慧和聰明', '#ffe08a'], ['謀略和能力', '#a8e8ff'], ['知識和敬畏', '#d8b8ff']];
async function aShootFromTheStump() {
  // 樹墩子上冒出一根嫩枝。一陣風從天上下來，停在它上面，六點光繞著它慢慢轉。窮人排在樹下，一個一個都有人替他說話
  land('dawn', 'orchard', 'still', { hill: 0.7, grass: 440, flowers: 0.4, trees: ['olive', 'olive'], stars: 0.6 }); const stump = thing('oldstump:0', [1.4, 2], -1.4, { scale: fit(0.8, 0.94) }), group = folk(['widow', [-1.4, -3], -0.7, 'dim'], ['boy', [-0.7, -1.9], -0.5, 'dim', 0.72], ['elder', [-2.2, -4.2], -0.9, 'sack']); group.forEach(person => person.face('side')); await arrive(CENTRE, '走到樹墩子旁邊');
  await tell(1, 2, { '必發一條': () => { stump.setArt('oldstump:1'); play('rise'); glint(stump.p.x, 3.4, -1.2, '#e8ffb0', 40); }, '必結果實': () => { stump.setArt('oldstump:2'); later(1, () => stump.setArt('oldstump:3')); play('chime'); }, '住在他身上': () => { play('wind'); windTrail((t, stream) => [stump.p.x - 6 + t * 6 + stream * 0.2, 8 - t * 4 + stream * 0.3, -1.2], { seconds: 2.4 }); heaven(stump.p.x, { rest: 0.3 }).pulse(3); }, ...Object.fromEntries(SPIRIT.map(([words, colour], index) => [words, () => { [0, 1].forEach(side => { const orb = thing('lightorb', 0, -0.9, { scale: 0.4, y: 4, hidden: true, glow: 0.4 }); let turn = index * 2.1 + side * Math.PI; onUpdate(dt => { turn += dt * 0.7; orb.p.x = stump.p.x + Math.cos(turn) * fit(1.5, 2); orb.p.z = -1.2 + Math.sin(turn) * 0.8; orb.p.y = 3.4 + index * 0.6 + Math.sin(turn * 2) * 0.2; }); orb.show(0.6, 'star'); glint(stump.p.x, 4 + index * 0.5, -0.8, colour, 24); }); }])) });
  await tell(3, 5, { '不憑眼見': 'breath', '審判貧窮人': () => { group.forEach((person, index) => later(index * 0.3, () => { person.face('up'); heart(person, { power: 1 }).beat(); })); play('heart'); }, '口中的杖': 'thunder', '當他的腰帶': () => { play('chime'); }, '脅下的帶子': () => { skyTo('morning', 4); play('harp'); petals(30, stump.p.x, 8); } }, { endHold: 3 }); await close();
}

async function theWolfAndTheLamb() {
  // 草地上，豺狼躺在羊羔旁邊，豹子和小山羊睡在一起，獅子低頭吃草，一個小孩牽著牠們走。最小的嬰兒把手伸進蛇洞裡，蛇只是探出頭來看看他
  land('morning', 'eden', 'eden', { hill: 0.4, grass: 520, flowers: 0.8, trees: ['fig', 'willow'] }); const beast = (kind, spot, z, s, flip) => new Beast(kind, at(...spot), z, { s, flip }), wolf = beast('wolf', [-3.6, -8], -1.2, 0.8, false), lamb = beast('sheep', [0, -0.6], -1, 0.56, true), leopard = thing('leopard', [1.8, 2.6], -2, { scale: 0.7 }), kid = beast('goat', [2.8, 4.2], -1.7, 0.6, true), lion = beast('lion', [5.6, 10], -1, 0.86, true), calf = beast('cowfat', [3.8, 6.2], -2.2, 0.64, true), child = folk(['boy', [1, 1.2], -0.5, 'sky', 0.76])[0]; void leopard; void kid; await arrive(CENTRE, '走進山上的草地');
  await tell(6, 7, { '豺狼必與': () => { wolf.sp = 2; bg(wolf.go(at(-0.9, -2), -1)); play('sheep'); }, '豹子與山羊羔': () => { glint(leopard.p.x, 1.6, -1.8, '#ffe2a0', 20); play('flute'); }, '少壯獅子': () => { lion.sp = 2; bg(lion.go(at(2.6, 4), -0.9)); }, '小孩子要牽引': () => { bg(walkTo(child, at(1.9, 2.8), -0.5).then(() => { bg(walkTo(child, at(0.8, 0.4), -0.4, true)); lion.sp = 1.7; bg(lion.go(at(1.7, 2), -0.8)); calf.sp = 1.6; bg(calf.go(at(2.6, 4), -1.6)); })); play('step'); }, '牛必與熊': () => { const bear = beast('bear', [7, 13], -2.4, 0.84, true); bear.sp = 2.4; bg(bear.go(at(3.8, 6.8), -2.4)); }, '獅子必吃草': () => { play('flute'); lion.jump(); } });
  const hole = thing('snakehole:0', [-0.2, -1.2], 0.3, { scale: 0.7 }), baby = folk(['girl', [-1, -2.4], 0.2, 'rose', 0.5])[0]; baby.face('side');
  await tell(8, 9, { '虺蛇的洞口': () => { hole.setArt('snakehole:1'); play('pop'); baby.face('sit'); }, '按手在毒蛇': () => { bg(walkTo(baby, hole.p.x - 0.7, 0.3).then(() => baby.face('sit'))); glint(hole.p.x, 1.5, 0.5, '#fff0c0', 24); play('chime'); }, '都不傷人': () => { play('harp'); lamb.jump(); }, '充滿遍地': () => { skyTo('glory', 4); lightsRise(0, { count: 70, wide: fit(8, 16), seconds: 4 }); }, '水充滿洋海': () => { play('splash'); tune([0, 2, 4, 7, 9, 12], 0.4); petals(50, CENTRE, 16); } }, { endHold: 3.4 }); await close();
}

const LANDS = [['亞述', -4.2, -9], ['埃及', 4, 9], ['古實', 3, 6.6], ['以攔', -3.2, -6.4]];
async function aBannerForThePeoples() {
  // 樹根那裡立起一面大旗，全世界都看得見。東邊、西邊、南邊、北邊，失散的人一群一群走回來；從前吵架的兩兄弟，在旗子底下握手
  land('gold', 'highland', 'light', { hill: 1, grass: 420, flowers: 0.3, trees: ['cypress', 'cypress'] }); const flag = signalFlag([0.4, 0.4], -2.2, { hidden: true }); await arrive(CENTRE, '走上高高的山岡');
  const returning = fromEveryWind(at(0.8, 1), fit(7, 11), { spacing: fit(0.8, 1.1), z: -0.8 });
  await tell(10, 12, { '萬民的大旗': () => { flag.raise(1.4); }, '大有榮耀': () => { heaven(flag.p.x, { rest: 0.4 }).pulse(3); play('light'); }, '在亞述': () => { LANDS.forEach(([name, phone, wide], index) => later(index * 0.5, () => { callOut({ p: { x: at(phone, wide), y: 2.4, z: -4 } }, name, 2); play('horn'); })); bg(returning.come()); }, '從地的四方': () => { play('step'); returning.forEach((person, index) => later(index * 0.12, () => person.face('down'))); } });
  const brothers = folk(['man', [-2.6, -6], 0.1, 'crimson'], ['man', [4, 7.4], 0.1, 'azure']);
  await tell(13, 14, { '以法蓮的嫉妒': () => { callOut(brothers[0], '以法蓮', 2.4); callOut(brothers[1], '猶大', 2.4); brothers[0].face('side'); brothers[1].face('side', true); }, '必不嫉妒猶大': () => { bg(walkTo(brothers[0], at(0, -0.2), 0.1)); bg(walkTo(brothers[1], at(0.9, 1), 0.1, true)); }, '也不擾害': () => { brothers.forEach(person => heart(person, { power: 1.1 }).beat()); play('heart'); petals(30, CENTRE, 10); }, '向西飛': () => { [0, 1, 2].forEach(index => birdFlight([at(7, 13), 5 + index * 0.6, -4], [at(-8, -15), 6 + index * 0.5, -5], { seconds: 4 + index * 0.4, scale: 0.7 })); play('bird'); }, '必順服他們': 'cymbal' }, { endHold: 3 }); await close();
}

async function aHighwayForTheRemnant() {
  // 一條大河擋在前面。熱風吹過來，河分成七條淺淺的小溪，鞋子都不會濕。河的那一邊，一條大道一直通到山上
  const river = riverside({ ...SKY.scorch }, { mood: 'sea', wide: 5, near: 1, place: 'shinar', reeds: 8 }); void river; const mount = holyMount([2.6, 6], -13, { scale: fit(0.5, 0.62), y: -0.2 }), group = folk(['father', [-0.6, -1.8], 0.4, 'ochre'], ['mother', [-1.4, -3], 0.5, 'teal'], ['girl', [-2, -4], 0.6, 'sun', 0.72], ['elder', [-2.8, -5.2], 0.4, 'wool']); group.forEach(person => person.face('up')); await arrive(CENTRE, '走到大河邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  const dry = Array.from({ length: 6 }, (_, index) => { const bar = new T.Mesh(new T.PlaneGeometry(fit(20, 40), 0.5), new T.MeshBasicMaterial({ color: '#d8b880', transparent: true, opacity: 0 })); bar.rotation.x = -Math.PI / 2; bar.position.set(CENTRE, 0.5, -1.4 - index * 0.75); bar.renderOrder = 2; stage.add(bar); return bar; });
  await tell(15, 15, { '海汊枯乾': 'wind', '暴熱的風': () => { wind(120, 26); play('wind'); windTrail((t, stream) => [at(-8, -15) + t * fit(16, 30), 1.6 + stream * 0.5 + Math.sin(t * 6) * 0.3, -2 - stream], { seconds: 4, streams: 5 }); }, '分為七條': () => { play('splash'); dry.forEach((bar, index) => later(index * 0.2, () => { bg(tween(1.6, t => { bar.material.opacity = t * 0.92; })); })); }, '不致濕腳': () => { group.forEach((person, index) => later(index * 0.4, () => { person.sp = 1.8; bg(walkTo(person, person.p.x + 0.8, -3.4 - index * 0.3)); play('wstep'); })); } });
  way((t, bend) => [lerp(at(0, -0.6), mount.p.x, t), lerp(-5.4, -12.4, t) + Math.sin(t * 5) * 0.3 * bend], { wide: 1 }).lit(1, 3);
  await tell(16, 16, { '從亞述剩下': () => { group.forEach((person, index) => { bg(walkTo(person, at(0.6 - index * 0.4, 0.6 - index * 0.6), -6.4 + index * 0.4)); }); }, '一條大道': () => { mount.shine(4, 0.8); play('horn'); }, '從埃及地上來': () => { tune([0, 4, 7, 12], 0.5); lightTree(11, { spot: [-1.6, -4.4], z: 0.2 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [aShootFromTheStump, theWolfAndTheLamb, aBannerForThePeoples, aHighwayForTheRemnant];
