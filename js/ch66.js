// 以賽亞書第六十六章：我的座位；城中的聲音；一日而生；母親的安慰；火中降臨；萬民歸來；長存的天地
import { Actor, Beast, bg, glint, later, lerp, petals, play, setMood, tween } from './kit.js';
import { greatLight, holyMount, lightTree, lightsRise } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { birdFlight, skyTo, tune } from './psalmthings.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, sway, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, village } from './town.js';
import { bolt, riverside } from './citadel.js';
import { whirlwind } from './prophets.js';
import { dance } from './choir.js';
import { mounted, quake, smokeColumn } from './battle.js';

async function heavenIsMyThrone() {
  // 整個天空是祂的座位，整片大地是祂放腳的地方。你們要替祂蓋多大的房子呢？祂的光沒有停在大房子上，停在一個跪著發抖的人身上
  land('gold', 'judea', 'still', { hill: 1, grass: 420, flowers: 0.3, trees: ['oak', 'olive'] }); const city = new Actor('radiantcity:1', at(2.4, 5), -8, { y: 0.6, scale: fit(0.5, 0.66), sink: 0, shadow: false }), humble = folk(['widow', [0, -0.8], -0.6, 'dim'])[0], light = heaven(at(2.4, 5), { rest: 0.4, z: -6 }); void city; humble.face('bow'); await arrive(CENTRE, '走到寬闊的天空下');
  await tell(1, 2, { '天是我的座位': () => { skyTo('glory', 4); play('horn'); }, '地是我的腳凳': () => { quake(0.12, 2); play('rumble'); }, '何等的殿宇': () => { light.pulse(3); play('chime'); }, '我手所造的': 'star', '我所看顧的': () => { bg(light.to(0, 2)); const near = heaven(humble.p.x, { rest: 0.6 }); near.pulse(6); play('light'); }, '戰兢的人': () => { humble.face('up'); humble.garb = 'plum'; heart(humble, { power: 1.6 }).beat(); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function aVoiceFromTheCity() {
  // 有人殺牛獻祭，心裡想的卻是別的神；他們把真心聽話的人趕出門。上帝對被趕出來的人說：聽好，丟臉的會是他們。城裡傳來好大的聲音
  cityGate({ ...SKY.dusk }, { centre: at(2.6, 4.8), elders: 0, extras: false, mood: 'hold' }); const outcast = folk(['mother', [0.4, 0], -0.5, 'dim'], ['boy', [-0.4, -1.4], -0.4, 'dim', 0.74]), proud = folk(['priest', [2.2, 3.8], -1.6, 'purple'], ['wealthy', [3.2, 5.6], -1.6, 'crimson']); outcast.forEach(person => person.face('glum')); proud.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到城門外面');
  await tell(3, 4, { '假冒為善': 'low', '稱頌偶像': 'breath', '無人答應': () => { play('wind'); }, '我所不喜悅的': 'thunder' });
  await tell(5, 6, { '趕出你們': () => { outcast.forEach(person => person.face('sit')); play('thud'); play('creak'); }, '蒙羞的究竟': () => { heaven(outcast[0].p.x, { rest: 0.5 }).pulse(5); outcast.forEach(person => person.face('up')); play('light'); }, '喧嘩的聲音': () => { quake(0.26, 2.6); play('rumble'); play('horn'); }, '施行報應': () => { bolt(at(4, 9)); play('thunder'); proud.forEach(person => person.face('glum')); } }, { endHold: 3 }); await close();
}

async function bornInOneDay() {
  // 早上，院子裡還空空的；晚上，到處都是小孩子的笑聲。一個國家，怎麼可能一天就生出來？誰聽過這種事呢
  village({ ...SKY.dawn, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 5.8 }); const zion = folk(['mother', [0.6, 0.4], -0.5, 'plum'])[0]; zion.face('down'); await arrive(CENTRE, '走進清早的院子');
  await tell(7, 9, { '就生出男孩': () => { const cot = thing('cradle:1', [1.6, 2.2], -0.4, { scale: 0.7, hidden: true }); cot.show(0.8, 'pop'); zion.face('side'); heart(zion, { power: 1.4 }).beat(); play('heart'); }, '一日而生': () => { setMood('life'); skyTo('noon', 3); const KIDS = [['boy', 'sky'], ['girl', 'sun'], ['boy', 'moss'], ['girl', 'rose'], ['boy', 'teal'], ['girl', 'azure'], ['boy', 'ochre'], ['girl', 'saffron']].slice(0, fit(6, 8)), kids = folk(...KIDS.map(([kind, garb], index) => [kind, [-1.8 + index * 0.8 + (index > 2 ? 0.8 : 0), -4.4 + index * 1.4 + (index > 2 ? 1.2 : 0)], -0.2 - index % 3 * 0.4, garb, 0.7])); kids.forEach((person, index) => { person.a.u.uBirth.value = 0.001; later(index * 0.24, () => { person.appear(0.5); person.face('down'); play('pop'); }); }); later(2.6, () => dance(kids, 0.16)); tune([0, 4, 7, 4, 7, 12, 7, 12], 0.26); }, '生下兒女': () => { zion.face('up'); play('flute'); }, '誰曾看見': () => { heaven(zion.p.x, { rest: 0.4 }).pulse(5); play('light'); }, '不生呢': 'harp' }, { endHold: 3.4 }); await close();
}

async function asAMotherComforts() {
  // 平安像一條大江，慢慢地流過來。媽媽把哭累的孩子抱在膝上，輕輕地搖。上帝說：我也是這樣，安慰你們
  riverside({ ...SKY.gold }, { mood: 'rest', wide: 9, near: 0.8, place: 'jordan', reeds: 8, grass: 480 }); const mother = folk(['mother', [0.8, 0.8], 0.1, 'teal'])[0], child = folk(['boy', [1.5, 1.9], 0.2, 'dim', 0.7])[0], mourners = exiles([[-0.6, -1.8], [2.8, 4.4]], { z: 0 }); mother.face('sit'); child.face('glum'); await arrive(CENTRE, '走到大江旁邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(10, 11, { '一同歡喜快樂': () => { mourners.comfort('up'); play('flute'); }, '樂上加樂': () => { mourners.forEach(person => heart(person, { power: 1.1 }).beat()); }, '滿心喜樂': 'chime' });
  await tell(12, 14, { '好像江河': () => { lightsRise(0, { count: 70, wide: fit(9, 22), z: -4, seconds: 5 }); play('splash'); play('harp'); }, '搖弄在膝上': () => { bg(walkTo(child, at(1.2, 1.4), 0.2, true).then(() => child.face('sit'))); sway([mother, child], 0.05, 1.4); }, '母親怎樣安慰': () => { heaven(at(1, 1.1), { rest: 0.6 }).pulse(6); child.garb = 'sky'; [mother, child].forEach(person => heart(person, { power: 1.6 }).beat()); play('heart'); play('light'); tune([0, 4, 7, 4, 0, 4, 7, 9, 7], 0.6); }, '像嫩草一樣': () => { petals(30, CENTRE, 16, ['#c8f0a0', '#e8ffd0']); play('rise'); }, '發惱恨': 'low' }, { endHold: 4 }); await close();
}

async function comingInFire() {
  // 遠遠的天邊，火光和旋風一起來了，戰車的聲音像打雷。祂說：時候要到了，我要把萬國萬族都叫來，讓他們看見我的榮耀
  land('blaze', 'steppe', 'war', { hill: 0.8, grass: 140, flowers: 0, trees: ['stump', 'stump'] }); const storm = whirlwind(at(4, 9), { z: -6, colour: '#ffb070', high: 12 }), watchers = folk(['elder', [-0.6, -2], -0.6, 'wool'], ['mother', [0.3, -0.6], -0.7, 'teal'], ['youth', [1.1, 0.8], -0.6, 'moss']); watchers.forEach(person => person.face('side')); await arrive(CENTRE, '走到紅色的天空下');
  await tell(15, 17, { '在火中降臨': () => { greatLight(at(3, 7), { z: -13, wide: fit(18, 32), high: fit(13, 10), colour: '#ff9050', core: '#ffe0b0' }).to(1, 3); play('fire'); }, '像旋風': () => { storm.to(1, 2); play('wind'); play('rumble'); }, '施行審判': () => { watchers.forEach(person => person.face('bow')); bolt(at(4, 9)); play('thunder'); quake(0.24); }, '分別為聖': 'low', '一同滅絕': () => { storm.to(0, 3); play('breath'); } });
  await tell(18, 18, { '時候將到': 'horn', '看見我的榮耀': () => { skyTo('glory', 4); setMood('light'); watchers.forEach(person => person.face('up')); const nations = folk(['cushite', [2.2, 3], -0.8, 'saffron'], ['persian', [3, 4.6], -0.7, 'azure'], ['egyptw', [3.8, 6.2], -0.8, 'linen']); nations.forEach((person, index) => { person.a.u.uBirth.value = 0.001; later(index * 0.4, () => { person.appear(1); person.face('up'); }); }); play('light'); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function fromAllNationsTheyCome() {
  // 有人騎馬，有人坐車，有人坐轎子，有人騎騾子，有人騎駱駝，從每一個國家，把弟兄姊妹送回聖山。上帝還從他們中間，選出新的祭司
  land('morning', 'salem', 'psalm', { hill: 0.9, grass: 440, flowers: 0.6, trees: ['olive', 'olive'] }); const mount = holyMount([2.8, 5.8], -9.4, { scale: fit(0.74, 0.92) }), rider = mounted('persian', 'azure', at(-6, -13), -1.6, { beast: 'horse', sp: 2.2 }), camel = new Beast('camel', at(-8, -16.6), -2.2, { s: 0.92 }), mule = new Beast('donkey', at(-9.4, -19), -0.8, { s: 0.9 }), litter = new Actor('bridallitter', at(-11.4, -23), -1.4, { scale: fit(0.4, 0.5), y: 0.9, sink: 0, shadow: false }), priest = folk(['priest', [1.6, 2.4], -0.7, 'linen'])[0]; camel.sp = 2.2; mule.sp = 2.2; priest.face('side', true); await arrive(CENTRE, '走到往聖山的大路');
  await tell(19, 20, { '顯神蹟': 'light', '沒有聽見我名聲': 'splash', '傳揚在列國中': () => { birdFlight([at(-4, -9), 4, -3], [at(8, 16), 8, -6], { seconds: 4 }); play('bird'); play('horn'); }, '從列國中送回': () => { bg(rider.go(at(1, 1))); bg(camel.go(at(-0.6, -2.4), -2.2)); bg(mule.go(at(-1.8, -5), -0.8)); bg(tween(9, t => { litter.p.x = lerp(at(-11.4, -23), at(-2.6, -8.4), 1 - (1 - t) ** 2); }, t => t)); play('step'); play('rumble'); }, '聖山耶路撒冷': () => { mount.shine(4, 1); play('light'); }, '獻給耶和華': 'harp' });
  await tell(21, 21, { '取人為祭司': () => { const chosen = folk(['cushite', [0.4, 0], -0.4, 'saffron'], ['persian', [2.6, 4], -0.6, 'azure']); chosen.forEach((person, index) => { person.appear(0.8); person.face('down'); later(1.2 + index * 0.4, () => { person.garb = 'linen'; glint(person.p.x, 1.6, -0.2, '#ffe8b0', 40); heart(person, { power: 1.3 }).beat(); play('chime'); }); }); play('horn'); } }, { endHold: 3.6 }); await close();
}

async function theyShallRemain() {
  // 最後一幕。樹墩子上的那棵樹，從第一章長到現在，有六十六片葉子了。今天，它開花了。每一個月初，每一個安息日，所有的人都來到這裡。只有很遠很遠的地方，還有一點煙
  land('dawn', 'salem', 'light', { hill: 0.7, grass: 500, flowers: 0.9, trees: [] }); const mount = holyMount([3.2, 7], -11, { scale: fit(0.6, 0.76) }), glow3 = greatLight(at(0.4, 0), { z: -14, wide: fit(22, 44), high: fit(16, 12) }), group = fromEveryWind(at(0.6, 0.6), fit(8, 13), { spacing: fit(0.84, 1.24), z: -0.4 }), far = smokeColumn(at(-5, -15), -15, { y: 1.4, rate: 8, strength: 0 }); await arrive(CENTRE, '走到那棵樹的前面', { up: [4.2, 3.4] });
  lightTree(66, { spot: [0.6, 0.6], z: -3.4, scale: fit(0.68, 0.8) });
  await tell(22, 23, { '新天新地': () => { bg(glow3.to(1, 4)); mount.shine(4, 0.9); skyTo('morning', 5); play('light'); play('horn'); }, '必照樣長存': () => { play('harp'); petals(50, CENTRE, 20, ['#ffd0e0', '#ffffff', '#fff0f4']); }, '月朔、安息日': () => { bg(group.come()); play('step'); }, '在我面前下拜': () => { group.forEach((person, index) => later(index * 0.1, () => { person.face('bow'); })); tune([0, 4, 7, 9, 12, 16], 0.6); } });
  await tell(24, 24, { '出去觀看': () => { bg(far.to(0.7, 2)); play('low'); }, '不死的': () => { setMood('still'); group.forEach(person => person.face('side', true)); play('wind'); }, '憎惡他們': () => { bg(far.to(0, 6)); later(2, () => { setMood('light'); group.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); petals(90, CENTRE, 24, ['#ffd0e0', '#ffffff', '#fff0f4', '#ffe8a8']); tune([0, 4, 7, 9, 12, 14, 16, 19], 0.6); play('harp'); }); } }, { endHold: 11 }); await close(3);
}

export const SCENES = [heavenIsMyThrone, aVoiceFromTheCity, bornInOneDay, asAMotherComforts, comingInFire, fromAllNationsTheyCome, theyShallRemain];
