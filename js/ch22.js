// 以賽亞書第二十二章：都上房頂；兩道城牆；吃喝快樂；在高處鑿墳；肩上的鑰匙
import { Actor, bg, glint, later, lerp, play, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { tangledThought } from './psalmstories.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { cheer } from './kingdom.js';
import { cedarHall, palaceRoof } from './citadel.js';
import { quake } from './battle.js';

async function goneUpToTheHousetops() {
  // 全城的人都跑到屋頂上看，又叫又跳，像過節一樣。先知一個人蹲在街上哭：不要來安慰我
  palaceRoof({ ...SKY.gold }, { mood: 'city', centre: CENTRE }); const crowd = folk(['man', [0, -0.4], -0.8, 'crimson'], ['woman', [0.9, 1], -1, 'sun'], ['youth', [1.8, 2.4], -0.8, 'moss'], ['lady', [2.7, 4], -1, 'purple'], ['merchant', [3.6, 5.6], -0.8, 'plum']), prophet = role('以賽亞', [-1.4, -3.4], { pose: 'glum', z: -0.4, garb: 'sack' }); await arrive(CENTRE, '走上擠滿人的屋頂');
  await tell(1, 4, { '都上房頂': () => { cheer(crowd, at(2, 3), { flowers: 20 }); play('cymbal'); }, '歡樂的邑': () => { play('flute'); }, '一同逃跑': () => { const runners = shades([['officer', at(-8, -15), -2.4], ['officer', at(-9, -17), -2.6]]); runners.forEach(person => { person.sp = 5; bg(walkTo(person, at(11, 19), person.p.z)); }); play('step'); }, '我要痛哭': () => { prophet.named(2.6); prophet.face('sit'); weep(prophet, 8); play('flute'); }, '安慰我': () => { crowd[0].face('side', true); play('heart'); } }, { endHold: 2.8 }); await close();
}

async function betweenTheTwoWalls() {
  // 敵人的戰車排滿了山谷。城裡的人忙著數房子、拆房子、補城牆，在兩道牆中間挖出一個大水池。每個人都低著頭做工，沒有一個人往上看
  land('storm', 'salem', 'war', { hill: 1, grass: 300, flowers: 0, trees: ['olive', 'olive'] }); const walls = [[-3.4, -8.4, -5.4], [3.4, 5, -5.4], [-1, -1.8, -3.4], [4.4, 8.8, -3.4]].map(([phone, wide, z], index) => new Actor('courtwall', at(phone, wide), z - index * 0.02, { y: 0.7, scale: fit(0.5, 0.62), sink: 0, shadow: false })), chariots = [0, 1, 2].map(index => new Actor('chariot', at(3 + index * 1.6, 7 + index * 2.4), -9.4, { y: 1.6, scale: 0.5, sink: 0, shadow: false })), workers = folk(['mason', [-0.6, -1.8], -0.6, 'ash'], ['man', [0.6, 0.6], -0.7, 'ochre'], ['youth', [1.8, 3], -0.6, 'moss'], ['father', [3, 5.2], -0.7, 'clay']); void walls; void chariots; workers.forEach((person, index) => person.face(index % 2 ? 'dig' : 'smith')); await arrive(CENTRE, '走到兩道城牆中間');
  await tell(5, 8, { '潰亂': 'thunder', '城被攻破': () => { quake(0.24); play('crash'); }, '坐戰車的': 'step', '遍滿戰車': 'drum', '林庫內的軍器': () => { const rack = thing('goldshield', [-1.8, -4.6], -0.8, { scale: 0.6, hidden: true }); rack.show(0.6, 'clang'); } });
  const pool = thing('stonepool', [1.4, 2], -1.6, { scale: fit(0.84, 1.06), hidden: true });
  await tell(9, 11, { '破口很多': () => { workers.forEach((person, index) => later(index * 0.2, () => { play('clang'); person.face('smith'); })); }, '數點耶路撒冷': () => { [0, 1, 2].forEach(index => later(index * 0.5, () => play('pop'))); }, '修補城牆': () => { [0, 1].forEach(index => { const block = thing('smoothstone', [0, 0], -0.4, { scale: 0.7, y: 1.2 }); block.p.x = workers[index].p.x; bg(block.to(at(-1 + index * 5, -1.8 + index * 10), 4.2, 1.2).then(() => { block.hide(0.2); play('thud'); })); }); }, '挖一個聚水池': () => { pool.show(1.6, 'splash'); workers.forEach(person => person.face('dig')); }, '卻不仰望': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '從古定這事': () => { play('flute'); } }, { endHold: 3 }); await close();
}

async function letUsEatAndDrink() {
  // 上帝叫人安靜下來哭一哭，他們卻殺牛宰羊，把酒杯倒滿：反正明天就要死了，今天快樂就好
  nightRoom(CENTRE, { mood: 'pipe', bed: 40, lamp: at(-3, -6) - CENTRE, dim: 1, extras: false }); thing('longtable', [1.4, 1.8], -1.6, { scale: fit(0.5, 0.62) }); const guests = folk(['wealthy', [0.2, -0.4], -1.9, 'purple'], ['man', [1.3, 1.4], -2, 'crimson'], ['youth', [2.4, 3.4], -1.9, 'sun'], ['lady', [3.4, 5.4], -0.9, 'rose']), prophet = role('以賽亞', [-1.4, -3.6], { pose: 'glum', garb: 'sack', z: -0.6 }); await arrive(CENTRE, '走進吵鬧的屋子');
  await tell(12, 14, { '哭泣哀號': () => { prophet.named(2.2); prophet.face('pray'); play('flute'); }, '倒歡喜快樂': () => { guests.forEach(person => inHands(person, 'handbowl', { scale: 0.32 })); tune([0, 4, 5, 7, 5, 4], 0.2); play('cymbal'); }, '宰牛殺羊': () => { thing('bread', [1.4, 2], -1.2, { scale: 0.5, y: 2.2 }); play('pop'); }, '因為明天要死了': () => { guests.forEach(person => person.face('up')); play('low'); }, '斷不得赦免': () => { skyTo('deepnight', 1); play('thunder'); quake(0.16); guests.forEach(person => person.face('glum')); } }, { endHold: 2.8 }); await close();
}

async function hewingATombOnHigh() {
  // 掌管銀庫的舍伯那，在高高的石壁上替自己鑿一座漂亮的墳墓。先知仰起頭問：你在這裡做什麼？忽然一陣風，他像一顆球一樣滾到遠遠的平地上
  land('noon', 'ridge', 'hold', { hill: 1.8, grass: 120, flowers: 0, trees: ['stump', 'olive'] }); const cliff = thing('opentomb', [2.4, 4], -2.4, { scale: fit(0.84, 1) }), steward = role('舍伯那', [0.8, 1.2], { pose: 'smith', garb: 'purple', z: -0.8 }), chariot = thing('chariot', [4.4, 8.4], -1.4, { scale: 0.62 }), prophet = role('以賽亞', [-1.4, -3.4], { pose: 'side' }); void cliff; void chariot; await arrive(CENTRE, '走到一面石壁下');
  await tell(15, 16, { '家宰舍伯那': () => { steward.named(2.6); }, '你在這裡做甚麼': () => { prophet.named(2.2); prophet.face('up'); steward.face('side', true); play('horn'); }, '鑿墳墓': () => { steward.face('smith'); for (let i = 0; i < 4; i++) later(i * 0.5, () => { play('clang'); glint(at(1.6, 2.4), 1.8, -0.6, '#fff0c0', 8); }); }, '安身之所': 'thud' });
  await tell(17, 19, { '緊緊纏裹': () => { play('wind'); steward.face('bow'); const ring = tangledThought(steward.p.x, 1.6, { size: 1.4, colour: '#d8d0c0' }); void ring; }, '好像拋球': () => { const ball = thing('smoothstone', 0, -0.2, { scale: 0.9, y: 1.2 }); ball.p.x = steward.p.x; steward.a.mesh.visible = false; bg(tween(2.6, t => { ball.p.x = lerp(steward.p.x, at(8, 15), t); ball.p.y = 0.8 + Math.abs(Math.sin(t * 12)) * 2 * (1 - t); ball.mesh.rotation.z = -t * 20; }, t => t)); play('bigsplash'); for (let i = 0; i < 4; i++) later(i * 0.6, () => play('thud')); }, '榮耀的車': 'low', '從你的原位撤下': () => { const robe = thing('mantle', [0.8, 1.2], -0.4, { scale: 0.6, hidden: true }); robe.show(0.6, 'breath'); prophet.face('side'); } }, { endHold: 3 }); await close();
}

async function theKeyOnHisShoulder() {
  // 王把外袍披在以利亞敬身上，把一把很大的金鑰匙放在他的肩頭。他是牆上釘牢的釘子，全家的杯子和酒瓶都掛在他身上；可是再牢的釘子，也有斷的一天
  cedarHall({ mood: 'light', throne: at(4.6, 8.4) }); const king = role('希西家', [2.8, 4.6], { pose: 'side', left: true, z: -1 }), man = role('以利亞敬', [0.4, 0.6], { pose: 'side', z: -0.7 }), crowd = folk(['mother', [-1.2, -2.8], -0.8, 'teal'], ['boy', [-1.8, -4], -0.6, 'sky', 0.72], ['elder', [-2.6, -5.2], -0.9, 'wool']); crowd.forEach(person => person.face('side')); await arrive(CENTRE, '走進王宮的大廳');
  const key = thing('davidkey', [2.4, 4], -0.3, { scale: fit(0.6, 0.66), y: 3, hidden: true, glow: 0.3 });
  await tell(20, 22, { '以利亞敬來': () => { man.named(2.6); man.face('bow'); play('horn'); }, '將你的外袍': () => { bg(walkTo(king, at(1.5, 2.2), -0.9, true)); man.garb = 'purple'; man.face('down'); play('chime'); }, '繫緊': 'pop', '家的父': () => { crowd.forEach(person => heart(person, { power: 0.8 }).beat()); }, '大衛家的鑰匙': () => { key.show(0.8, 'light'); later(0.8, () => bg(key.to(man.p.x + 0.1, 1.5, 1.6))); glint(key.p.x, 3.6, 0, '#ffe2a0', 50); }, '他開': () => { play('creak'); glint(man.p.x, 2, 0, '#fff4c0', 40); }, '他關': 'thud' }, { endHold: 0.8 });
  const peg = thing('wallpeg:0', [-1, -2.4], -2.4, { scale: fit(0.9, 1), y: fit(4.2, 3.8), hidden: true });
  await tell(23, 25, { '像釘子釘在': () => { peg.show(0.6, 'thud'); later(0.5, () => play('thud')); }, '榮耀的寶座': 'harp', '都掛在他身上': () => { peg.setArt('wallpeg:1'); play('clang'); later(0.4, () => play('clang')); }, '從杯子到酒瓶': 'pop', '必壓斜': () => { peg.setArt('wallpeg:2'); play('crack'); [0, 1, 2].forEach(index => { const cup = thing(index % 2 ? 'waterjug' : 'silvercup', 0, -1.8, { scale: 0.36, y: 3.8 }); cup.p.x = peg.p.x - 1 + index; bg(cup.to(cup.p.x, 0.76, 0.5).then(() => { cup.tip(1.4, 0.2); play('crash'); })); }); }, '必被剪斷': () => { lightTree(22, { spot: [4.4, 7.6], z: -2.6 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [goneUpToTheHousetops, betweenTheTwoWalls, letUsEatAndDrink, hewingATombOnHigh, theKeyOnHisShoulder];
