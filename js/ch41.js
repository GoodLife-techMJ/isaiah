// 以賽亞書第四十一章：東方興起一人；我與你同在；打糧的新器具；沙漠的樹；偶像都是風
import { Actor, R, bg, glint, later, petals, play, setMood, tween, waterfall, wind } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { growUp, lightsAround } from './psalmseasons.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { greatSea } from './wonders.js';
import { mounted, quake } from './battle.js';
import { stoneHall } from './palace.js';

async function oneFromTheEast() {
  // 太陽升起來的那邊，有一個人騎著馬來了，一路上，城一座一座打開。海島上的人很害怕，趕快叫木匠和銀匠，把神像釘得更牢一點
  const sea = greatSea({ ...SKY.dawn }, { centre: CENTRE, mood: 'war', near: 0.9 }); sea.waves.forEach(wave => { wave.mesh.visible = false; }); const islanders = folk(['man', [-0.6, -1.6], 0.2, 'teal'], ['woman', [0.3, -0.2], 0.1, 'plum'], ['elder', [1.2, 1.2], 0.2, 'wool']); islanders.forEach(person => person.face('side')); await arrive(CENTRE, '走到海島的岸邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(1, 4, { '當在我面前靜默': () => { setMood('silent'); play('breath'); }, '從東方興起一人': () => { setMood('war'); sunrise(5); const rider = mounted('cyrus', 'coloured', at(10, 18), 0.1, { beast: 'horse', sp: 3.4, flip: true }); bg(rider.go(at(4, 7))); play('horn'); play('step'); }, '如灰塵': () => { stirDust(at(3, 6), 40, 4); play('wind'); }, '坦然前行': 'step', '就是我─耶和華': () => { heaven(CENTRE, { rest: 0.5 }).pulse(5); play('light'); islanders.forEach(person => person.face('up')); }, '末後的同在': 'harp' });
  await tell(5, 7, { '都害怕': () => { tremble(islanders, 0.06); play('low'); }, '壯膽吧': () => { islanders[0].face('side'); words(islanders[0], islanders[1], 'good', { count: 14 }); }, '木匠勉勵銀匠': () => { const idol = thing('woodidol:2', [2.2, 3], 0.2, { scale: fit(0.62, 0.74), hidden: true }), smith = folk(['mason', [2.9, 4.2], 0.2, 'ash'])[0]; idol.show(0.5); smith.face('smith', true); for (let i = 0; i < 5; i++) later(i * 0.4, () => play('clang')); later(3, () => { bg(tween(2, t => { idol.mesh.rotation.z = Math.sin(t * 16) * 0.09; })); play('creak'); }); }, '免得偶像動搖': 'thud' }, { endHold: 2.8 }); await close();
}

async function fearNot() {
  // 從很遠很遠的地方被領回來的人，牽著一道光走路。有聲音對他說：不要害怕，因為我與你同在。圍著他的影子，一個一個找不到了
  land('night', 'steppe', 'hold', { hill: 0.8, grass: 340, flowers: 0.1, trees: ['stump', 'acacia'], stars: 1.4 }); const man = folk(['father', [0.8, 0.8], -0.5, 'dim'])[0], child = folk(['boy', [0, -0.6], -0.4, 'dim', 0.74])[0], foes = shades([['officer', at(2.8, 4.6), -1], ['scoundrel', at(3.7, 6.4), -1.2], ['officer', at(-1.8, -4.6), -1.4], ['scoundrel', at(-2.6, -6), -1.2]]); [man, child].forEach(person => person.face('glum')); foes.forEach((person, index) => person.face('side', index < 2)); await arrive(CENTRE, '走到害怕的人旁邊');
  await tell(8, 9, { '我朋友亞伯拉罕': 'star', '從地極所領': () => { arcOfLight([at(-8, -16), 6, -10], [man.p.x, 1.4, -0.5], { high: 3, seconds: 2.6 }); play('light'); }, '並不棄絕你': () => { heart(man, { power: 1 }).beat(); play('heart'); } });
  await tell(10, 13, { '你不要害怕': () => { heaven(at(0.4, 0.2), { rest: 0.6 }).pulse(6); man.face('up'); child.face('up'); play('harp'); setMood('light'); }, '公義的右手': () => { man.garb = 'ochre'; child.garb = 'sky'; lightsAround(man, { count: 6 }); play('light'); }, '抱愧蒙羞': () => { foes.forEach(person => person.face('glum')); play('low'); }, '也找不著': () => { foes.forEach((person, index) => later(index * 0.4, () => person.leave(1))); play('wind'); }, '攙扶你的右手': () => { man.sp = child.sp = 1.2; bg(walkTo(man, at(2, 3), -0.5)); bg(walkTo(child, at(1.2, 1.6), -0.4)); play('step'); }, '我必幫助你': () => { skyTo('dawn', 4); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function aNewThreshingSledge() {
  // 小小的蟲子從地上爬過去。上帝說：你這小蟲，我要讓你變成一塊有尖牙的打糧板。它拖過山，山就碎了，風把碎屑都吹走
  land('gold', 'twomountains', 'war', { hill: 2.2, grass: 260, flowers: 0, trees: ['stump', 'olive'] }); const worm = thing('leech', [-0.6, -1.8], 0.2, { scale: 0.7 }), hills = [[1.4, 2], [2.8, 4.8], [4.4, 8]].map(spot => thing('boulder:0', spot, -1.4, { scale: fit(0.56, 0.7) })), board = thing('threshboard', [-0.6, -1.8], -0.9, { scale: fit(0.8, 0.94), hidden: true }); await arrive(CENTRE, '走到大山的前面');
  await tell(14, 16, { '你這蟲雅各': () => { bg(worm.to(worm.p.x + 0.5, worm.p.y, 2)); play('step'); }, '不要害怕': () => { heaven(worm.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '打糧的新器具': () => { worm.hide(0.4); board.show(1, 'clang'); glint(board.p.x, 1.6, -0.6, '#ffe2a0', 50); play('horn'); }, '打得粉碎': () => { bg(board.to(at(4.6, 9), board.p.y, 4)); hills.forEach((hill, index) => later(0.7 + index * 1, () => { play('crash'); quake(0.2, 0.8); stirDust(hill.p.x, 50, 3); bg(tween(0.6, t => { hill.mesh.scale.y = 1 - t; }).then(() => { hill.mesh.visible = false; })); })); }, '風要吹去': () => { chaffWind(CENTRE, { seconds: 4 }); wind(90, 24); play('wind'); }, '為喜樂': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); tune([0, 4, 7, 12], 0.3); play('harp'); } }, { endHold: 3 }); await close();
}

async function treesInTheDesert() {
  // 找不到水的人，嘴唇都裂開了。光禿禿的山上，水沖下來；沙漠裡一棵一棵種下香柏、皂莢、番石榴、野橄欖。大家看了都說：這是上帝做的
  land('scorch', 'paran', 'still', { hill: 1.2, grass: 40, flowers: 0, trees: [] }); const thirsty = exiles([[-0.8, -2.2], [0.1, -0.8], [0.9, 0.4]]), pool = thing('stonepool', [2.4, 4], -1.4, { scale: fit(0.7, 0.94), hidden: true }), trees = [['veg:cedar', -3.8, -10], ['veg:acacia', -2, -5], ['tree:olive', 0.6, 1], ['veg:pine', 3.6, 6.6], ['veg:cedar', 5, 10.4]].map(([kind, phone, wide], index) => { const tree = new Actor(kind, at(phone, wide), -3.4 - index % 2 * 0.7, { scale: fit(0.72, 0.9), sway: 0.02 }); tree.mesh.visible = false; return tree; }); await arrive(CENTRE, '走到沒有水的地方');
  await tell(17, 18, { '尋求水卻沒有': () => { thirsty[0].face('sit'); play('flute'); }, '必應允他們': () => { heaven(at(0, -0.8), { rest: 0.5 }).pulse(4); thirsty.forEach(person => person.face('up')); play('light'); }, '開江河': () => { waterfall(at(3.2, 7), -7, fit(1, 1.6), 5); play('bigsplash'); }, '變為水池': () => { pool.show(1.4, 'splash'); }, '變為湧泉': () => { for (let i = 0; i < 40; i++) later(i * 0.05, () => sparks().emit({ x: pool.p.x + (R() - 0.5) * 1.6, y: 1, z: -1.2, vx: (R() - 0.5) * 2, vy: 2.4 + R(), life: 0.9, size: 0.08, color: '#b8ecff', bright: 1.8 })); thirsty.comfort('side'); } });
  await tell(19, 20, { '種上香柏樹': () => { trees.forEach((tree, index) => later(index * 0.8, () => { bg(growUp(tree, 1.6)); play('rise'); stirDust(tree.p.x, 14, 1.4); })); skyTo('morning', 5); }, '一同栽植': () => { petals(40, CENTRE, 18, ['#c8f0a0', '#fff4c0', '#ffffff']); play('chime'); }, '耶和華的手所做的': () => { thirsty.forEach(person => { person.face('pray'); heart(person, { power: 1 }).beat(); }); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function theirImagesAreWind() {
  // 神像排成一排，坐在審判的位子上。有人問它們：說說看，以後會發生什麼事？沒有一個回答。風吹過來，它們空空地響
  stoneHall({ hemiI: 0.86, keyI: 0.76 }, { lamp: at(-2.6, -5), mood: 'hold' }); const idols = ['woodidol:2', 'idol', 'goldcalf', 'baal'].slice(0, fit(3, 4)).map((name, index) => thing(name, [0.6 + index * 1.3, 0.8 + index * 2], -1.6, { scale: [0.9, 0.8, 0.8, 0.62][index] })), asker = role('以賽亞', [-1.2, -2.8], { pose: 'side' }); await arrive(CENTRE, '走進放神像的大廳');
  await tell(21, 24, { '呈上你們的案件': () => { asker.face('side'); play('horn'); }, '將來必遇的事': 'breath', '或降福，或降禍': () => { idols.forEach(idol => glint(idol.p.x, 2.6, -1.4, '#ffe2a0', 8)); }, '一同觀看': () => { setMood('silent'); }, '你們屬乎虛無': () => { play('low'); } });
  await tell(25, 29, { '從北方興起一人': 'horn', '窯匠踹泥': 'step', '誰也沒有指明': 'wind', '一位報好信息': () => { heaven(asker.p.x, { rest: 0.4 }).pulse(4); asker.face('up'); play('light'); }, '沒有謀士': 'breath', '偶像都是風': () => { wind(80, 20); play('wind'); idols.forEach((idol, index) => later(index * 0.5, () => { vapour(idol.p.x, 2, -1.4, { count: 14, drift: 1.4 }); bg(idol.tip(1.4, 0.9)); play('thud'); })); }, '都是虛的': () => { lightTree(41, { spot: [-2.8, -6.6], z: -2 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [oneFromTheEast, fearNot, aNewThreshingSledge, treesInTheDesert, theirImagesAreWind];
