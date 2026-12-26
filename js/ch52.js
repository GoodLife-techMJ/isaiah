// 以賽亞書第五十二章：抖下塵土；登山的腳；必不急忙；他的面貌
import { Actor, bg, glint, groundAt, later, lerp, play, setMood } from './kit.js';
import { lightTree, lightsRise } from './isaiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { toss, way } from './psalmland.js';
import { heightOf, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { inHands } from './land.js';
import { cheer } from './kingdom.js';
import { babylon } from './prophets.js';

async function shakeOffTheDust() {
  // 坐在灰塵裡的耶路撒冷，醒醒吧！她站起來，把灰塵抖掉，解開脖子上的鐵鍊，穿上最漂亮的衣服
  desolateCity('mist', 'salem', { mood: 'still', grass: 320, seed: 0 }); const zion = folk(['mother', [0.8, 0.8], -0.6, 'dim'])[0], chain = thing('bronzechain', [0.8, 0.8], -0.4, { scale: 0.4, y: 1.4 }), light = heaven(at(0.8, 0.8), { rest: 0.3 }); zion.face('sit'); await arrive(CENTRE, '走進霧裡的耶路撒冷');
  await tell(1, 2, { '興起': () => { light.pulse(5); play('horn'); }, '披上你的能力': () => { zion.face('up'); play('rise'); }, '華美的衣服': () => { zion.garb = 'purple'; glint(zion.p.x, 1.6, -0.2, '#ffe8b0', 60); play('chime'); skyTo('dawn', 5); }, '抖下塵土': () => { toss(zion.p.x, 1.2, -0.4, { count: 40 }); tremble([zion], 0.05); play('wind'); }, '頸項的鎖鍊': () => { play('clang'); bg(chain.to(chain.p.x + 0.6, 0.76, 0.5).then(() => chain.hide(1.4))); } });
  await tell(3, 6, { '無價被賣': 'low', '下到埃及': 'step', '無故欺壓': 'breath', '整天受褻瀆': () => { zion.face('glum'); play('low'); }, '必知道我的名': () => { light.pulse(5); play('light'); }, '看哪，是我': () => { zion.face('pray'); heart(zion, { power: 1.4 }).beat(); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function beautifulFeet() {
  // 很遠的山上，有一個小小的人在跑。守望的人瞇著眼睛看：他跑的樣子，是帶著好消息的樣子！他的腳都是灰塵，可是好美好美
  land('dawn', 'judea', 'hold', { hill: 2, grass: 420, flowers: 0.3, trees: ['oak', 'olive'] }); const path = way(t => [lerp(at(6, 13), at(1.6, 2.2), t), lerp(-9, -0.8, t)], { wide: 1.2, colour: '#d8bc90' }), runner = folk(['youth', [5.6, 12], -8.4, 'sky'])[0], tower = new Actor('vinetower:0', at(-1.6, -4.4), -2.2, { scale: fit(0.8, 0.9) }), watch = folk(['soldier', [-1.6, -4.4], -2.1, 'ochre'])[0], crowd = folk(['mother', [-0.4, -1.2], -0.7, 'teal'], ['elder', [0.4, 0], -0.8, 'wool'], ['boy', [-1, -2.4], -0.5, 'sky', 0.72]); void tower; heightOf(watch, groundAt(at(-1.6, -4.4), -2.2) + (118 - 26) / 16 * fit(0.8, 0.9)); watch.face('side'); crowd.forEach(person => person.face('side')); runner.sp = 3; await arrive(CENTRE, '走到望樓旁邊', { up: [4.4, 3.5] });
  await tell(7, 7, { '報佳音': () => { bg(walkTo(runner, at(1.6, 2.2), -0.8, true)); play('step'); bg(path.lit(1, 3)); }, '傳救恩': () => { play('horn'); skyTo('morning', 4); }, '作王了': () => { callOut(runner, '你的上帝作王了！', 3); runner.face('pray'); play('light'); }, '何等佳美': () => { glint(runner.p.x, 0.9, -0.6, '#ffe8b0', 60); lightsRise([1.6, 2.2], { count: 40, wide: 1.6 }); play('harp'); } });
  await tell(8, 10, { '揚起聲來': () => { watch.face('pray'); tune([0, 4, 7, 9, 12, 9, 12], 0.28); play('horn'); }, '親眼看見': () => { crowd.forEach(person => person.face('up')); }, '發起歡聲': () => { cheer([...crowd, runner], at(0.4, 0), { flowers: 50 }); }, '露出聖臂': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); }, '救恩了': () => { crowd.forEach(person => heart(person, { power: 1.2 }).beat()); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function notInHaste() {
  // 這一次離開巴比倫，不用半夜逃跑，也不用趕路。抬著聖殿器皿的人，穩穩地走；前面有光，後面也有光
  babylon({ ...SKY.gold }, { centre: at(4.6, 9.4), mood: 'psalm' }); const bearers = folk(['priest', [1.2, 2], -0.6, 'linen'], ['priestb', [2.2, 3.8], -0.6, 'linen'], ['levite', [3, 5.4], -0.8, 'linen'], ['mother', [3.9, 7], -0.6, 'teal'], ['elder', [4.8, 8.6], -0.7, 'wool']), front = heaven(at(-0.4, -1), { rest: 0.5, z: -1.4 }), back = heaven(at(5.6, 10.2), { rest: 0.5, z: -1.4 }); ['goldvessel', 'bronzebasin', 'silverbowl'].forEach((name, index) => inHands(bearers[index], name, { scale: 0.44 })); bearers.forEach(person => { person.sp = 0.9; }); await arrive(CENTRE, '走到離開的隊伍旁邊');
  await tell(11, 12, { '你們離開吧': () => { play('horn'); bearers.forEach(person => bg(walkTo(person, person.p.x - fit(2, 5), person.p.z, true))); play('step'); }, '不潔淨的物': 'low', '務要自潔': 'chime', '不致急忙': () => { play('flute'); }, '在你們前頭行': () => { front.pulse(5); play('light'); }, '作你們的後盾': () => { back.pulse(5); play('harp'); bearers.forEach(person => heart(person, { power: 1 }).beat()); } }, { endHold: 3.4 }); await close();
}

async function hisAppearance() {
  // 人群安靜下來。那位僕人走過來了，他的臉很憔悴，跟別人不一樣，好多人都嚇了一跳。國王們張開嘴，又閉上了，一句話也說不出來
  land('ash', 'judea', 'still', { hill: 1, grass: 260, flowers: 0, trees: ['olive', 'stump'] }); const servant = folk(['man', [-3.4, -8.6], -0.5, 'dim'])[0], kings = folk(['prince', [1.2, 1.6], -0.9, 'purple'], ['prince', [2.2, 3.4], -1, 'crimson'], ['princess', [3.2, 5.2], -0.9, 'azure']), crowd = folk(['man', [-1.2, -3.2], -1.4, 'ochre'], ['mother', [-0.4, -1.4], -1.5, 'teal'], ['elder', [0.4, 0.2], -1.4, 'wool']); servant.sp = 0.8; servant.face('side'); [...kings, ...crowd].forEach(person => person.face('side', true)); await arrive(CENTRE, '走到安靜的人群裡');
  await tell(13, 15, { '我的僕人': () => { bg(walkTo(servant, at(0.2, -0.4), -0.4)); play('step'); }, '高舉上升': () => { heaven(at(0.2, -0.4), { rest: 0.4 }).pulse(4); play('light'); }, '許多人因他': () => { crowd.forEach(person => person.face('glum')); setMood('silent'); play('breath'); }, '他的面貌': () => { servant.face('down'); play('low'); }, '比世人枯槁': () => { crowd.forEach((person, index) => later(index * 0.2, () => person.face('bow'))); play('flute'); }, '洗淨': () => { setMood('still'); play('splash'); glint(servant.p.x, 1.6, -0.2, '#d8f0ff', 40); }, '向他閉口': () => { kings.forEach(person => person.face('bow')); play('thud'); }, '他們要明白': () => { servant.face('up'); play('harp'); lightTree(52, { spot: [-3.4, -8.6], z: -2.6 }); } }, { endHold: 6.8 }); await close(2);
}

export const SCENES = [shakeOffTheDust, beautifulFeet, notInHaste, hisAppearance];
