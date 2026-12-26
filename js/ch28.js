// 以賽亞書第二十八章：將殘之花；這裡一點；試驗過的石頭；床榻短；農夫的智慧
import { Beast, R, bg, glint, later, play, splash, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { passingShadow } from './undersun.js';
import { CENTRE, at, collapse, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { heightOf, nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { tangledThought } from './psalmstories.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, farTown } from './town.js';
import { inHands } from './land.js';
import { lieDown } from './handy.js';
import { rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { quake } from './battle.js';

async function theFadingFlower() {
  // 山谷很肥美，山上的人喝醉了，把一頂花冠當成寶貝。冰雹打下來，花冠掉在地上，一下子就枯了。後來有另一頂冠冕亮起來，是光做的，戴在剩下的人頭上
  land('harvest', 'ephraimhills', 'pipe', { hill: 1.6, grass: 460, flowers: 0.8, trees: ['olive', 'fig'] }); farTown(at(3, 7), -10, { scale: fit(0.5, 0.68), seed: 12 }); const crown = thing('wiltcrown:0', [1.8, 2.8], -0.5, { scale: fit(0.7, 0.8), y: 2.9 }), drinkers = folk(['man', [0.6, 0.8], -0.8, 'crimson'], ['wealthy', [1.8, 2.8], -0.9, 'purple'], ['youth', [2.9, 4.6], -0.8, 'sun']); drinkers.forEach(person => inHands(person, 'handbowl', { scale: 0.32 })); await arrive(CENTRE, '走進肥美的山谷');
  await tell(1, 4, { '以法蓮的酒徒': () => { sway(drinkers, 0.12, 2.2); tune([0, 4, 5, 7, 5, 4], 0.24); }, '將殘之花': () => { crown.setArt('wiltcrown:1'); play('low'); }, '像一陣冰雹': () => { skyTo('storm', 1.6); rainfall().fall(1, 0.8); bolt(at(-4, -8)); play('thunder'); for (let i = 0; i < 16; i++) later(i * 0.12, () => { glint(CENTRE + (R() - 0.5) * fit(9, 20), 0.9, -R() * 2, '#e8f4ff', 6); play('pop'); }); }, '摔落於地': () => { bg(crown.to(crown.p.x - 0.6, 0.76, 0.7).then(() => { play('thud'); stirDust(crown.p.x, 20, 1.6); })); quake(0.2); }, '踏在腳下': 'step', '初熟的無花果': () => { const fig = thing('figs', [0, -0.4], 0.1, { scale: 0.5 }); later(1.8, () => { play('pop'); fig.hide(0.4); }); } }, { endHold: 0.7 });
  const gate = await changeScene(() => { cityGate({ ...SKY.dawn }, { centre: at(2.6, 4.6), elders: 0, extras: false, mood: 'light' }); const rest = folk(['widow', [-1, -2.6], -0.7, 'dim'], ['elder', [-0.1, -1.2], -0.8, 'wool'], ['judge', [1, 0.8], -0.7, 'linen'], ['soldier', [2, 2.8], -0.6, 'armour']); rest.forEach(person => person.face('down')); standBy(CENTRE); return { rest }; });
  await tell(5, 6, { '榮冠華冕': () => { const light = thing('wiltcrown:2', [0.4, -0.3], -0.6, { scale: fit(0.7, 0.8), y: 3.6, hidden: true, glow: 0.6 }); light.show(1, 'light'); heaven(at(0.4, -0.3), { rest: 0.4 }).pulse(4); gate.rest.forEach(person => person.face('up')); breathe(light, 0.05); }, '公平之靈': () => { heart(gate.rest[2], { power: 1.2 }).beat(); play('chime'); }, '打退仇敵者': () => { gate.rest[3].face('side'); play('horn'); } }, { endHold: 3 }); await close();
}

async function aLittleHereALittleThere() {
  // 祭司和先知也喝得東倒西歪，桌上一片亂。他們笑先知說話像教小寶寶：這裡一點，那裡一點。先知說：你們不聽，那就聽外國人說話吧
  nightRoom(CENTRE, { mood: 'pipe', bed: 40, lamp: at(-2.8, -5.6) - CENTRE, dim: 1, extras: false }); thing('longtable', [1.6, 2.2], -1.7, { scale: fit(0.48, 0.62) }); const tipsy = folk(['priest', [0.4, 0], -1.9, 'linen'], ['elder', [1.6, 2], -2, 'wool'], ['priestb', [2.8, 4], -1.9, 'linen']), prophet = role('以賽亞', [-1.4, -3.4], { pose: 'side' }); ['silvercup', 'handbowl', 'silvercup'].forEach((name, index) => { const cup = thing(name, [0.6 + index, 0.6 + index * 1.6], -1.2, { scale: 0.32, y: fit(1.6, 1.8) }); cup.tip(index % 2 ? 1.4 : -1.4, 0.1); }); sway(tipsy, 0.14, 2); await arrive(CENTRE, '走進亂七八糟的屋子');
  await tell(7, 10, { '東倒西歪': 'low', '無一處乾淨': () => { play('clang'); }, '指教誰呢': () => { prophet.named(2.2); tipsy.forEach(person => person.face('side', true)); words(tipsy[1], prophet, 'harsh', { count: 18 }); }, '剛斷奶': 'pop', '命上加命': () => { for (let i = 0; i < 8; i++) later(i * 0.42, () => { play(i % 2 ? 'pop' : 'pop'); glint(at(-0.4 + i * 0.5, -1 + i), fit(4.4, 4) + (i % 2) * 0.5, -1, '#ffe2a0', 7); }); } });
  const street = await changeScene(() => { land('dust', 'salem', 'hold', { hill: 1, grass: 200, flowers: 0, trees: ['stump', 'olive'] }); const weary = folk(['mother', [-0.8, -2.2], -0.7, 'dim'], ['father', [0.2, -0.8], -0.8, 'dim'], ['man', [1.2, 0.8], -0.7, 'dim']), net = thing('huntnet', [2.8, 4.4], -0.5, { scale: 0.7 }), prophet2 = role('以賽亞', [-2, -4.6], { pose: 'side' }); weary.forEach(person => person.face('glum')); standBy(CENTRE); return { weary, net, prophet2 }; });
  await tell(11, 13, { '異邦人的嘴唇': () => { const strangers = shades([['officer', at(8, 14), -2], ['officer', at(9, 16), -2.2], ['officer', at(10, 18), -2]]); strangers.forEach((person, index) => { person.sp = 2; bg(walkTo(person, at(3.4 + index * 0.9, 5.6 + index * 1.6), person.p.z, true)); }); play('drum'); }, '得安息': () => { heaven(at(0.2, -0.8), { rest: 0.4 }).pulse(4); street.weary.forEach(person => person.face('up')); play('flute'); }, '不肯聽': () => { street.weary.forEach(person => person.face('side')); play('low'); }, '例上加例': 'pop', '仰面跌倒': () => { bg(walkTo(street.weary[2], street.net.p.x - 0.1, -0.6).then(() => { street.weary[2].face('sit'); play('thud'); stirDust(street.net.p.x, 20, 1.4); })); } }, { endHold: 2.8 }); await close();
}

async function thePreciousCornerstone() {
  // 官長們躲在一間用謊言搭的草棚裡，說洪水不會來。錫安山上，一塊石頭慢慢放下來，方方正正，亮亮的。大水沖過來，草棚不見了，石頭還在
  land('storm', 'salem', 'still', { hill: 1.2, grass: 320, flowers: 0, trees: ['olive', 'stump'] }); const hut = thing('fieldhut:0', [-1.2, -4], -1.2, { scale: fit(0.62, 0.8) }), rulers = folk(['prince', [-1.7, -5], -0.7, 'purple'], ['wealthy', [-0.8, -3.2], -0.7, 'crimson']), stone = thing('cornerstone:0', [2, 3.6], -1, { scale: fit(0.5, 0.62), y: 9, shadow: true }); stone.mesh.visible = false; rulers.forEach(person => person.face('side')); await arrive(CENTRE, '走到一間草棚旁邊');
  await tell(14, 15, { '你們這些褻慢的人': 'thunder', '與死亡立約': () => { rulers.forEach(person => person.face('down')); play('low'); }, '必不臨到我們': 'wind', '在虛假以下藏身': () => { rulers.forEach(person => person.face('sit')); play('creak'); } });
  await tell(16, 17, { '放一塊石頭': () => { stone.mesh.visible = true; play('light'); heaven(stone.p.x, { rest: 0.4 }).pulse(5); bg(stone.to(stone.p.x, 0.72, 3).then(() => { play('thud'); quake(0.2); stirDust(stone.p.x, 40, 4); stone.setArt('cornerstone:1'); })); }, '寶貴的房角石': () => { play('horn'); glint(stone.p.x, 2.4, -0.4, '#fff0c0', 60); }, '必不著急': () => { const trusting = folk(['mother', [3.6, 6.4], -0.6, 'teal'], ['boy', [4.2, 7.4], -0.4, 'sky', 0.72]); trusting.forEach(person => { person.appear(1); person.face('side', true); heart(person, { power: 1 }).beat(); }); play('harp'); }, '公平為準繩': () => { const line = thing('plumbline', [1, 1.6], -0.4, { scale: fit(0.5, 0.56), y: 1, hidden: true }); line.show(0.8, 'chime'); }, '冰雹必沖去': () => { rainfall().fall(1, 0.8); play('rain'); }, '大水必漫過': () => { play('bigsplash'); bg(collapse(hut, 1.2)); rulers.forEach(person => person.face('glum')); splash(hut.p.x, -0.6, 40, 2); } });
  await tell(18, 19, { '必然廢掉': () => { play('crack'); bolt(at(-5, -10)); }, '被他踐踏': 'step', '每早晨他必經過': () => { passingShadow({ seconds: 5, wide: fit(4, 7), deep: 2.4 }); play('drum'); }, '必受驚恐': () => { tremble(rulers, 0.06); play('low'); } }, { endHold: 2.8 }); await close();
}

async function theBedIsTooShort() {
  // 夜裡，有個人躺上一張太短的床，腳伸在外面；拉拉被子，被子也不夠寬。遠遠的山上，傳來打雷的聲音
  nightRoom(CENTRE, { mood: 'still', bed: 40, lamp: at(3.4, 6.4) - CENTRE, dim: 1, extras: false }); const bed = thing('shortbed', [1, 1.2], -1.6, { scale: fit(0.8, 0.9) }), man = folk(['man', [1, 1.2], -1.2, 'ochre'])[0]; man.face('side', true); await arrive(CENTRE, '走進一間小小的臥房');
  await tell(20, 20, { '床榻短': () => { heightOf(man, 1.9); man.p.z = -1.5; lieDown(man); play('creak'); }, '被窩窄': () => { play('breath'); tremble([man], 0.05); const cloth = thing('woolcloth:white', 0, -1.1, { scale: 0.36, y: 2.1 }); cloth.p.x = bed.p.x - 0.3; bg(tween(5, t => { cloth.p.x = bed.p.x - 0.3 + Math.sin(t * 14) * 0.5; })); } }, { endHold: 1 });
  const hills = await changeScene(() => { land('ash', 'highland', 'war', { hill: 2, grass: 260, flowers: 0, trees: ['oak', 'stump'] }); const prophet = role('以賽亞', [0, -0.8], { pose: 'up' }), hearers = folk(['prince', [1.6, 2], -0.8, 'purple'], ['man', [2.6, 3.6], -0.7, 'ochre'], ['elder', [3.5, 5.2], -0.9, 'wool']); hearers.forEach(person => person.face('side', true)); standBy(CENTRE); return { prophet, hearers }; });
  await tell(21, 22, { '必興起': () => { heaven(at(-1, -4), { rest: 0.4 }).pulse(5); play('thunder'); quake(0.24); }, '非常的工': () => { bolt(at(4, 8)); play('horn'); }, '不可褻慢': () => { hills.prophet.named(2.2); hills.prophet.face('side'); }, '更結實了': () => { [0, 1].forEach(index => tangledThought(hills.hearers[index].p.x, 1.4, { size: 0.9, colour: '#a89878' })); play('creak'); }, '滅絕的事': () => { hills.hearers.forEach(person => person.face('glum')); play('low'); } }, { endHold: 2.6 }); await close();
}

async function theWisdomOfTheFarmer() {
  // 農夫不會一直犁田。土平了就撒種：這裡種小茴香，那裡種麥子。收成了，小小的茴香用小棍子輕輕地敲，麥子才用石磨。是誰教他的呢
  land('morning', 'jezreel', 'land', { hill: 0.8, grass: 300, flowers: 0.2, trees: ['olive', 'fig'] }); const rows = furrows(at(1, 1.6), { rows: 4, wide: fit(8, 15), z0: -3.6 }); void rows; const ox = new Beast('ox', at(3, 6), -1.6, { s: 0.94, flip: true }), farmer = folk(['father', [4.2, 8], -1.5, 'ochre'])[0]; farmer.face('side', true); const plough = thing('plough', [3.7, 7.1], -1.4, { scale: 0.62, flip: true }); void plough; await arrive(CENTRE, '走到清早的田邊');
  const sprouts = Array.from({ length: fit(8, 15) }, (_, index) => { const sprout = thing('crop', [-3 + index * 0.95, -6.4 + index * 0.98], -0.9 - index % 3 * 0.8, { scale: 0.8, hidden: true }); return sprout; });
  await tell(23, 26, { '留心聽': 'chime', '常常耕地': () => { ox.sp = 1.4; farmer.sp = 1.4; bg(ox.go(at(-0.6, 0.4), -1.6)); bg(tween(2.6, t => { plough.p.x = ox.p.x + fit(0.9, 1.2); }, t => t)); bg(walkTo(farmer, at(0.8, 2.6), -1.5, true)); play('dig'); }, '拉平了地面': () => { play('step'); stirDust(CENTRE, 30, 8); }, '播種大茴香': () => { for (let i = 0; i < 26; i++) later(i * 0.06, () => glint(CENTRE + (R() - 0.5) * fit(7, 15), 1.4, -1 - R() * 2, '#f0d898', 3)); play('pop'); }, '按行列種小麥': () => { sprouts.forEach((sprout, index) => later(index * 0.16, () => { sprout.show(0.5); bg(tween(5, t => { sprout.u.uFrame.value = Math.min(2, Math.floor(t * 3)); })); if (index % 3 === 0) play('pop'); })); }, '教導他': () => { heaven(farmer.p.x, { rest: 0.4 }).pulse(4); farmer.face('up'); play('light'); } });
  const floor = await changeScene(() => { land('gold', 'jezreel', 'life', { hill: 0.8, grass: 360, flowers: 0.1, trees: ['olive', 'olive'] }); thing('threshingfloor', [1.8, 3], -1.6, { scale: fit(0.6, 0.8), y: 0.62 }); const beater = folk(['mother', [-0.6, -1.8], -0.6, 'teal'])[0], miller = folk(['maid', [3.6, 6.6], -0.6, 'rose'])[0], herbs = thing('stalk', [0.1, -0.7], -0.4, { scale: 0.6 }), mill = thing('grindmill', [2.9, 5.4], -0.4, { scale: 0.56 }); beater.face('side'); miller.face('dig', true); inHands(beater, 'threshstick', { scale: 0.5 }); standBy(CENTRE); return { beater, herbs, mill }; });
  await tell(27, 29, { '用杖打小茴香': () => { for (let i = 0; i < 5; i++) later(i * 0.5, () => { floor.beater.face(i % 2 ? 'smith' : 'side'); play('pop'); glint(floor.herbs.p.x, 1.2, -0.3, '#e8d890', 5); }); }, '用磨磨碎': () => { play('rumble'); for (let i = 0; i < 12; i++) later(i * 0.2, () => glint(floor.mill.p.x, 1.1, -0.3, '#fff4d8', 4)); }, '出於萬軍之耶和華': () => { heaven(at(1.4, 2), { rest: 0.4 }).pulse(4); play('light'); }, '智慧廣大': () => { floor.beater.face('up'); play('harp'); lightTree(28, { spot: [-2.6, -6.4], z: -2.2 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theFadingFlower, aLittleHereALittleThere, thePreciousCornerstone, theBedIsTooShort, theWisdomOfTheFarmer];
