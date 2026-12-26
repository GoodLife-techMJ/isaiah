// 以賽亞書第三十六章：攻取堅固城；上池的水溝旁；壓傷的葦杖；坐在城上的人；並不回答一句
import { Actor, Beast, bg, glint, later, lerp, play, setMood, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { upperPool } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { farTown } from './town.js';
import { army, quake, smokeColumn } from './battle.js';

async function theFortifiedCities() {
  // 亞述的攻城車推到城牆下，煙從城裡冒出來。猶大一座又一座堅固的城，全都被拿走了
  land('dust', 'shephelah', 'war', { hill: 1, grass: 160, flowers: 0, trees: ['stump', 'olive'] }); const city = farTown(at(3, 6.4), -7, { scale: fit(0.62, 0.84), wings: 2, seed: 52 }), engine = new Actor('siegetower', at(-0.6, -2), -2.6, { scale: fit(0.7, 0.86) }), host = army('assyria', fit(4, 9), at(-3, -7), { spacing: fit(0.9, 1), z: -1 }); await arrive(CENTRE, '走到拉吉城外');
  await tell(1, 1, { '希西家王十四年': 'horn', '亞述王西拿基立': () => { host.forEach(person => { person.sp = 1.2; bg(walkTo(person, person.p.x + fit(1.4, 2.6), person.p.z)); }); play('step'); }, '一切堅固城': () => { bg(tween(2.4, t => { engine.p.x = lerp(at(-0.6, -2), at(0.8, 1.6), t); })); play('rumble'); }, '將城攻取': () => { play('crash'); quake(0.28); city.ruin(); smokeColumn(at(3, 6.4), -6.6, { y: 2.6, rate: 22, strength: 0.9 }); } }, { endHold: 3 }); await close();
}

async function besideTheUpperPool() {
  // 還記得第七章嗎？以賽亞就在這條水溝旁邊，叫亞哈斯王要安靜。現在站在同一個地方的，是亞述的大官
  upperPool(SKY.dust); const speaker = role('拉伯沙基', [-1.4, -2.8], { pose: 'side', z: -1 }), guards = folk(['assyrian', [-2.2, -4.4], -1.3, 'iron'], ['assyrianb', [-3, -5.8], -1, 'crimson']), ours = [role('以利亞敬', [5, 9], { left: true, pose: 'side', z: -1 }), role('舍伯那', [6, 10.4], { left: true, pose: 'side', z: -1.3 }), role('約亞', [7, 11.8], { left: true, pose: 'side', z: -1 })]; guards.forEach(person => person.face('side')); await arrive(CENTRE, '走到上池的水溝旁');
  await tell(2, 3, { '拉伯沙基率領大軍': () => { speaker.named(2.6); play('horn'); quake(0.18, 2); }, '上池的水溝旁': 'splash', '以利亞敬': () => { ours.forEach((person, index) => { person.sp = 2; bg(walkTo(person, at(1.2 + index * 0.95, 1.6 + index * 1.5), person.p.z, true)); }); later(1.6, () => ours[0].named(2.4)); play('step'); }, '舍伯那': () => ours[1].named(2.4), '史官約亞': () => ours[2].named(2.4) }, { endHold: 2.8 }); await close();
}

async function theBrokenReed() {
  // 他大聲問：你到底倚靠誰？埃及嗎？那只是一根裂開的蘆葦，扶著它，手會被刺破。我送你兩千匹馬，你有兩千個人會騎嗎？
  upperPool(SKY.dust, { mood: 'hold' }); const speaker = role('拉伯沙基', [-0.6, -1.6], { pose: 'side', z: -1 }), ours = [role('以利亞敬', [1.4, 1.8], { left: true, pose: 'side', z: -1 }), role('舍伯那', [2.4, 3.4], { left: true, pose: 'side', z: -1.3 }), role('約亞', [3.4, 5], { left: true, pose: 'side', z: -1 })]; folk(['assyrian', [-1.6, -3.4], -1.3, 'iron'], ['assyrianb', [-2.5, -5], -1, 'crimson']).forEach(person => person.face('side')); await arrive(CENTRE, '走到說話的人旁邊');
  await tell(4, 7, { '亞述大王如此說': () => { speaker.named(2.4); play('drum'); }, '你到底倚靠誰': 'low', '壓傷的葦杖': () => { const reed = thing('reedpipe', [0.4, 0.2], -0.2, { scale: 0.8, y: 2.6, hidden: true }); reed.show(0.6); later(1.2, () => { reed.tip(0.9, 0.3); play('crack'); glint(reed.p.x, 3, 0, '#ffe2a0', 14); later(2.4, () => reed.hide(0.8)); }); }, '我們倚靠耶和華': () => { ours.forEach(person => heart(person, { power: 0.9 }).beat()); play('harp'); }, '在這壇前': 'chime' });
  await tell(8, 10, { '二千匹馬': () => { [0, 1, 2].forEach(index => { const horse = new Beast('horse', at(-8 - index * 1.4, -15 - index * 2), -2.6 - index * 0.4, { s: 0.94 }); horse.sp = 5; bg(horse.go(at(12, 21), horse.p.z)); }); play('rumble'); }, '最小的軍長': 'low', '豈沒有耶和華': 'thunder', '你上去攻擊': () => { ours.forEach(person => person.face('glum')); play('drum'); } }, { endHold: 2.8 }); await close();
}

async function thoseWhoSitOnTheWall() {
  // 以利亞敬小聲說：請用亞蘭話講，不要讓城上的人聽見。拉伯沙基反而抬起頭，用大家都聽得懂的話喊：不要聽希西家的！上帝救不了你們
  const watchers = upperPool(SKY.gold, { mood: 'hold' }), speaker = role('拉伯沙基', [-0.6, -1.6], { pose: 'side', z: -1 }), ours = [role('以利亞敬', [1.4, 1.8], { left: true, pose: 'side', z: -1 }), role('舍伯那', [2.4, 3.4], { left: true, pose: 'side', z: -1.3 }), role('約亞', [3.4, 5], { left: true, pose: 'side', z: -1 })]; await arrive(CENTRE, '走到城牆下');
  await tell(11, 13, { '求你用亞蘭言語': () => { ours[0].named(2.2); ours[0].face('bow'); play('breath'); }, '坐在城上': () => { speaker.face('up'); watchers.forEach(person => person.face('glum')); play('low'); }, '用猶大言語大聲': () => { words(speaker, watchers[Math.floor(watchers.length / 2)], 'harsh', { count: 30 }); play('horn'); quake(0.16); } });
  await tell(14, 17, { '不要被希西家': 'low', '必要拯救我們': 'chime', '自己葡萄樹和無花果樹': () => { const row = pictureRow(['cluster', 'figs', 'waterjug'], CENTRE, fit(6.6, 5), { size: 1.5 }); row.show(); play('flute'); later(5, () => row.hide()); }, '糧食和葡萄園': 'pop' });
  await tell(18, 20, { '哪一個救他本國': 'drum', '哈馬和亞珥拔': () => { [0, 1, 2].forEach(index => later(index * 0.5, () => { const idol = thing('idol', [-2.6 - index * 0.7, -6 - index * 1.5], -0.2, { scale: 0.5 }); idol.tip(1.4, 0.4); play('thud'); })); }, '難道耶和華': () => { play('thunder'); watchers.forEach(person => person.face('up')); } }, { endHold: 2.8 }); await close();
}

async function theyAnsweredNotAWord() {
  // 城牆上，好幾百個人，沒有一個人出聲。只有風的聲音。三個人撕開衣服，走回希西家那裡去
  const watchers = upperPool(SKY.dusk, { mood: 'still' }), speaker = role('拉伯沙基', [-1.4, -3], { pose: 'side', z: -1 }), ours = [role('以利亞敬', [1, 1], { left: true, pose: 'side', z: -1 }), role('舍伯那', [2, 2.6], { left: true, pose: 'side', z: -1.3 }), role('約亞', [3, 4.2], { left: true, pose: 'side', z: -1 })]; void speaker; await arrive(CENTRE, '走到安靜的城牆下');
  await tell(21, 21, { '百姓靜默不言': () => { setMood('silent'); watchers.forEach(person => person.face('down')); ours.forEach(person => person.face('down')); play('wind'); }, '不要回答他': 'breath' }, { endHold: 1.4 });
  await tell(22, 22, { '都撕裂衣服': () => { play('crack'); ours.forEach(person => { person.garb = 'sack'; person.face('glum'); }); }, '希西家那裡': () => { ours.forEach((person, index) => { person.sp = 1.6; later(index * 0.2, () => bg(walkTo(person, at(5 + index, 9 + index * 1.5), person.p.z))); }); play('step'); }, '告訴了他': () => { lightTree(36, { spot: [-3, -7.6], z: -2.4 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theFortifiedCities, besideTheUpperPool, theBrokenReed, thoseWhoSitOnTheWall, theyAnsweredNotAWord];
