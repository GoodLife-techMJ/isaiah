// 以賽亞書第二十四章：地必空虛；歡樂止息；從海那裡；好像吊床；錫安山作王
import { Actor, bg, later, onUpdate, play, refs, rig, setMood, tween, wind } from './kit.js';
import { arcOfLight, holyMount, lightTree, lightsRise } from './isaiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, market, role, thing } from './proverbstage.js';
import { moonByNight, stirDust, sunrise } from './psalmland.js';
import { heightOf, shades, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { prisonCell } from './psalmstories.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { village } from './town.js';
import { rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function theEarthEmptied() {
  // 大地像一塊布被翻過來。主人和僕人、買的和賣的、祭司和百姓，站在同一片空地上，看起來都一樣。田裂了，葉子掉光了
  market('dust', 'goodland', 'grief', { stalls: [0, 1, 2, 3] }); const pairs = folk(['priest', [-1.8, -4.4], -0.7, 'linen'], ['man', [-1, -3], -0.8, 'ochre'], ['wealthy', [0, -0.8], -0.7, 'purple'], ['servant', [0.8, 0.6], -0.8, 'ash'], ['merchant', [1.8, 2.8], -0.7, 'plum'], ['mother', [2.6, 4.2], -0.8, 'teal']); pairs.forEach((person, index) => person.face('side', index % 2 === 1)); await arrive(CENTRE, '走進空了的市場');
  await tell(1, 3, { '使地空虛': () => { quake(0.24, 2.4); play('rumble'); }, '將居民分散': () => { wind(80, 24); play('wind'); }, '祭司也怎樣': () => { pairs.slice(0, 2).forEach(person => person.face('down')); }, '主人也怎樣': () => { pairs.slice(2, 4).forEach(person => person.face('down')); }, '賣物的也怎樣': () => { pairs.slice(4).forEach(person => person.face('down')); }, '出利的也怎樣': () => { pairs.forEach(person => { person.garb = 'dim'; person.face('glum'); }); play('low'); } }, { hold: 0.4, endHold: 0.8 });
  const field = await changeScene(() => { land('scorch', 'dryfarm', 'grief', { hill: 0.7, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); const tree = thing('seasontree:2', [2.2, 3.8], -1.8, { scale: fit(0.8, 0.94) }), gap = crackInGround(at(0.4, 0.6), 0.3, { scale: fit(0.7, 1) }); standBy(CENTRE); return { tree, gap }; });
  await tell(4, 6, { '悲哀衰殘': () => { field.tree.setArt('seasontree:3'); wind(50, 20); play('wind'); }, '背了永約': () => { play('thunder'); field.gap.open?.(); }, '被火焚燒': () => { skyTo('ember', 3); play('crackle'); }, '剩下的人稀少': () => { passAcross([['elder', 'dim']], { speed: 1.4, z: -0.4 }); play('flute'); } }, { endHold: 2.8 }); await close();
}

async function theMirthIsStilled() {
  // 鼓停了，琴也停了。家家戶戶把門關起來，街上只有一個空杯子在滾。城門倒在地上，沒有人去扶
  village({ ...SKY.dusk, place: 'nodcity' }, { start: CENTRE - 14, well: null, mood: 'pipe', spacing: 5.6 }); const players = folk(['singer', [-0.4, -1], -0.7, 'sun'], ['singerb', [0.6, 0.6], -0.8, 'crimson'], ['youth', [1.6, 2.4], -0.7, 'moss'], ['lady', [2.6, 4.2], -0.8, 'rose']); players[0].face('harp'); players[1].face('flute'); tune([0, 4, 5, 7, 5, 4], 0.3); await arrive(CENTRE, '走進還有音樂的街上');
  await tell(7, 9, { '新酒悲哀': () => { players.slice(2).forEach(person => person.face('glum')); play('low'); }, '擊鼓之樂止息': () => { players[1].face('glum'); setMood('silent'); play('drum'); }, '彈琴之樂': () => { players[0].face('glum'); play('harp'); }, '必以為苦': () => { const cup = thing('handbowl', [1.8, 2.8], 0.1, { scale: 0.5, y: 1.6 }); bg(cup.to(cup.p.x + 0.4, 0.76, 0.4).then(() => { play('clang'); cup.tip(1.4, 0.2); bg(tween(3, t => { cup.p.x += 0.02 * (1 - t); })); })); } });
  await tell(10, 12, { '各家關門閉戶': () => { players.forEach((person, index) => { person.sp = 2.4; later(index * 0.2, () => bg(walkTo(person, at(9, 16), person.p.z))); }); for (let i = 0; i < 4; i++) later(i * 0.6, () => play('thud')); }, '變為昏暗': () => { skyTo('deepnight', 3, { stars: 0.3 }); play('breath'); }, '城中只有荒涼': () => { wind(40, 20); play('wind'); }, '拆毀淨盡': () => { const door = thing('gateleaves', [2.6, 4.6], -1, { scale: 0.5 }); bg(door.tip(1.4, 1)); play('crash'); stirDust(door.p.x, 30, 2); } }, { endHold: 2.8 }); await close();
}

async function voicesFromTheSea() {
  // 樹上只剩兩三顆果子，可是海的那一邊有歌聲。東邊的人唱，海島上的人也唱：榮耀歸於義人。先知聽著，卻一直掉眼淚
  const sea = greatSea({ ...SKY.dawn }, { centre: CENTRE, mood: 'psalm', near: 0.9 }); sea.calm(0.1); const isles = [[-2.6, -8], [3.4, 8.4]].map(([phone, wide], index) => { const isle = new Actor('boulder:0', at(phone, wide), -8 - index, { y: -0.4, scale: fit(0.7, 0.9), sink: 0, shadow: false }); return isle; }), lamps = isles.map(isle => folk(['man', [0, 0], isle.p.z + 0.1, 'linen', 0.8])[0]), prophet = role('以賽亞', [0.8, 1.4], { pose: 'up', z: 0.2 }); lamps.forEach((person, index) => { person.p.x = isles[index].p.x; heightOf(person, 1.9); person.face('down'); }); await arrive(CENTRE, '走到清早的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(13, 15, { '打過的橄欖樹': 'low', '揚起聲來': () => { lamps.forEach((person, index) => later(index * 0.7, () => { arcOfLight([person.p.x, 3.6, person.p.z], [prophet.p.x, 2.4, 0], { high: 2, seconds: 2 }); person.face('up'); })); tune([0, 4, 7, 9, 12, 9], 0.36); play('horn'); }, '在東方榮耀': () => { sunrise(5); play('light'); }, '在眾海島': () => { lightsRise(0, { count: 60, wide: fit(9, 20), z: -4, seconds: 4 }); play('harp'); } });
  await tell(16, 16, { '從地極有人歌唱': () => { prophet.named(2.2); play('flute'); }, '榮耀歸於義人': 'chime', '我消滅了': () => { prophet.face('glum'); weep(prophet, 6); play('heart'); }, '大行詭詐': 'low' }, { endHold: 2.8 }); await close();
}

async function swayingLikeAHammock() {
  // 逃出了可怕的聲音，掉進坑裡；從坑裡爬上來，又被網纏住。山在搖，樹在搖，整個大地像一張吊床，晃過來，晃過去
  land('storm', 'twomountains', 'war', { hill: 2, grass: 220, flowers: 0, trees: ['oak', 'stump'] }); const man = folk(['man', [-1.2, -3.2], -0.5, 'ochre'])[0], pit = thing('pit', [0.8, 1], -0.5, { scale: 0.62 }), net = thing('huntnet', [2.6, 4.4], -0.5, { scale: 0.6 }), bed = thing('netbed', [2.8, 7], -3, { scale: fit(0.8, 1), y: 2 }); man.face('side'); await arrive(CENTRE, '走到搖動的山下');
  await tell(17, 18, { '恐懼、陷坑': () => { play('thunder'); man.sp = 3.4; bg(walkTo(man, pit.p.x, -0.5).then(() => { man.face('sit'); play('thud'); stirDust(pit.p.x, 16, 1); })); }, '被網羅纏住': () => { man.face('side'); bg(walkTo(man, net.p.x - 0.2, -0.6).then(() => { man.face('glum'); play('creak'); })); }, '天上的窗戶': () => { bolt(at(-4, -8)); rainfall().fall(0.9, 1); play('rain'); }, '根基也震動': () => { quake(0.36, 3); } });
  await tell(19, 20, { '盡都崩裂': () => { crackInGround(at(1.6, 2.6), 0.6, { scale: fit(0.8, 1.2) }).open?.(); play('crash'); }, '大大地震動': () => { quake(0.4, 3); }, '東倒西歪': () => { let sway = 0; onUpdate(dt => { sway += dt; bed.mesh.rotation.z = Math.sin(sway * 1.4) * 0.22; bed.p.x = at(2.8, 7) + Math.sin(sway * 1.4) * 0.8; man.a.mesh.rotation.z = Math.sin(sway * 1.4 + 0.6) * 0.16; }); bg(tween(7, t => { rig.shake = 0.1 * Math.sin(t * Math.PI); })); play('rumble'); }, '好像吊床': () => { play('creak'); later(1.2, () => play('creak')); later(2.4, () => play('creak')); }, '不能復起': 'low' }, { endHold: 3 }); await close();
}

async function reigningOnMountZion() {
  // 地上的王一個一個被關進牢裡。天上的月亮和太陽都不好意思地躲起來，因為錫安山上的光，比它們更亮
  prisonCell(CENTRE, { mood: 'grief', light: 0.7 }); const kings = shades([['prince', at(-0.6, -1.4), -0.8], ['prince', at(0.6, 0.8), -1], ['prince', at(1.8, 3), -0.8]], { colour: '#585068' }); kings.forEach(person => person.face('sit')); await arrive(CENTRE, '走進石頭的牢房');
  await tell(21, 22, { '高處的眾軍': 'thunder', '地上的列王': () => { kings.forEach(person => person.face('glum')); play('low'); }, '囚在監牢裡': () => { play('clang'); play('creak'); }, '多日之後': 'breath' }, { endHold: 0.6 });
  const zion = await changeScene(() => { land('night', 'salem', 'light', { hill: 1, grass: 360, flowers: 0.2, trees: ['olive', 'olive'], stars: 1.4 }); moonByNight(0.1); const mount = holyMount([1.8, 3.4], -8.6, { scale: fit(0.8, 1) }), elders = folk(['elder', [-0.6, -1.6], -0.7, 'wool'], ['elder', [-1.5, -3], -0.8, 'linen'], ['judge', [-2.4, -4.6], -0.7, 'wool']); elders.forEach(person => person.face('up')); standBy(CENTRE); return { mount, elders }; });
  await tell(23, 23, { '月亮要蒙羞': () => { bg(tween(3, t => { refs.sky.u.moonOn.value = 1 - t; })); play('star'); }, '日頭要慚愧': 'low', '必在錫安山': () => { zion.mount.shine(4, 1.2); play('horn'); }, '必有榮耀': () => { skyTo('glory', 4); zion.elders.forEach(person => { person.face('pray'); heart(person, { power: 1 }).beat(); }); play('harp'); later(1, () => lightTree(24, { spot: [4.6, 9], z: -2 })); } }, { endHold: 7.4 }); await close(2);
}

export const SCENES = [theEarthEmptied, theMirthIsStilled, voicesFromTheSea, swayingLikeAHammock, reigningOnMountZion];
