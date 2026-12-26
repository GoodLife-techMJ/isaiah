// 以賽亞書第三十八章：轉臉朝牆；退後十度；像織布捲起；活人稱謝你；無花果餅
import { Actor, T, bg, glint, groundAt, later, lerp, onUpdate, play, stage, tally, tween } from './kit.js';
import { lightTree, lightsRise } from './isaiahstage.js';
import { sickRoom } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { breathe, stirDust } from './psalmland.js';
import { nightRoom, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { harpNotes } from './elah.js';
import { templeCourt } from './temple.js';
import { quake } from './battle.js';

async function faceToTheWall() {
  // 希西家病得很重。以賽亞說：你要準備好了，因為你快要死了。王把臉轉向牆壁，一邊禱告，一邊大哭
  const king = sickRoom(), prophet = role('以賽亞', [-0.6, -1.6], { pose: 'side', z: -0.9 }); await arrive(CENTRE, '走進希西家的內室');
  await tell(1, 3, { '病得要死': () => { king.named(2.4); play('low'); }, '你當留遺命': () => { prophet.named(2.4); play('drum'); }, '不能活了': () => { prophet.sp = 1.2; later(0.8, () => bg(walkTo(prophet, at(-9, -16), -0.9, true))); play('step'); }, '轉臉朝牆': () => { king.face('up'); play('breath'); }, '存完全的心': () => { heart(king, { power: 1 }).beat(); play('heart'); }, '痛哭了': () => { weep(king, 10); play('flute'); } }, { endHold: 3 }); await close();
}

async function tenStepsBack() {
  // 以賽亞還沒走遠，就聽見上帝的話：我看見你的眼淚了。院子裡有十級階梯，太陽的影子本來一直往前走；忽然，影子一級，一級，往回退了
  land('dusk', 'salem', 'still', { hill: 1, grass: 300, flowers: 0.1, trees: ['olive', 'olive'] }); const size = fit(0.62, 0.84), spot = at(2.2, 3.6), z = -2.4, steps = new Actor('shadowstairs', spot, z, { scale: size }), left = spot - 138 / 32 * size, unit = 12 / 16 * size, shadow = { k: 8 }; void steps;
  const shades2 = Array.from({ length: 10 }, (_, index) => { const tall = (8 + 6.4 * index) / 16 * size, shade = new T.Mesh(new T.PlaneGeometry(unit * 1.02, tall + 0.14 * size), new T.MeshBasicMaterial({ color: 0x141838, transparent: true, opacity: 0, depthWrite: false })); shade.position.set(left + (4 + 12 * index + 6) / 16 * size, groundAt(spot, z) + tall / 2 + 0.04, z + 0.06); stage.add(shade); return shade; }); onUpdate(() => shades2.forEach((shade, index) => { shade.material.opacity = 0.6 * Math.max(0, Math.min(1, shadow.k - (9 - index))); }));
  const prophet = role('以賽亞', [-1.2, -2.8], { pose: 'side', z: -0.7 }); await arrive(CENTRE, '走到王宮的院子');
  await tell(4, 6, { '耶和華的話臨到': () => { heaven(prophet.p.x, { rest: 0.5 }).pulse(4); prophet.face('up'); play('light'); }, '聽見了你的禱告': 'chime', '看見了你的眼淚': () => { play('heart'); lightsRise([-1.2, -2.8], { count: 30, wide: 1.6 }); }, '加增你十五年': () => { bg(tally('加增', 0, 15, '年', 2)); play('harp'); }, '保護這城': 'horn' });
  await tell(7, 8, { '一個兆頭': 'light', '亞哈斯的日晷': () => { prophet.face('side'); glint(spot, 3, -2, '#ffe2a0', 30); play('chime'); }, '往後退十度': 'breath', '果然在日晷上': () => { bg((async () => { for (let i = 0; i < 10; i++) { const from = shadow.k; await tween(0.4, t => { shadow.k = from - 0.8 * t; }); play('chime'); } })()); bg(tally('退了', 0, 10, '度', 4)); skyTo('noon', 4); } }, { endHold: 4.4 }); await close();
}

async function likeAWeaver() {
  // 病好了以後，希西家寫了一首詩。他說：那時候，我的生命像牧人的帳棚，一下子就被拆走；像織到一半的布，忽然被剪斷。整個晚上，我像小鳥一樣唧唧地哭
  land('dusk', 'ridge', 'strings', { hill: 1, grass: 280, flowers: 0, trees: ['acacia', 'olive'], stars: 0.4 }); const tent = new Actor('tent:1', at(2.4, 4), -2.2, { scale: fit(0.8, 0.94) }), herdsman = folk(['father', [1, 1.4], -0.7, 'clay'])[0]; herdsman.face('side'); await arrive(CENTRE, '走到牧人的帳棚前');
  await tell(9, 11, { '就作詩說': 'harp', '陰間的門': () => { skyTo('night', 4, { stars: 0.6 }); play('low'); }, '不再見面': () => { play('flute'); } });
  await tell(12, 12, { '好像牧人的帳棚': () => { play('wind'); herdsman.face('bow'); bg(tween(1.6, t => { tent.mesh.scale.y = 1 - t * 0.9; }).then(() => { tent.mesh.visible = false; const roll = thing('bundle', [2.2, 3.6], -1, { scale: 0.7 }); void roll; stirDust(tent.p.x, 20, 3); })); }, '像織布的捲布': 'scribble' }, { endHold: 0.3 });
  const room = await changeScene(() => { nightRoom(CENTRE, { mood: 'still', bed: 40, lamp: at(-2.6, -5) - CENTRE, dim: 1, extras: false }); const loom = thing('webloom:4', [1.8, 3], -1.8, { scale: fit(0.42, 0.52) }), weaver = folk(['woman', [0.2, 0], -0.8, 'plum'])[0]; weaver.face('side'); standBy(CENTRE); return { loom, weaver }; });
  later(0.8, () => { play('crack'); glint(room.loom.p.x, 2.6, -1.4, '#ffe2a0', 30); bg(room.loom.tip(0.06, 0.4)); room.loom.setArt('webloom:0'); room.weaver.face('glum'); });
  await tell(13, 14, { '安靜直到天亮': 'breath', '像獅子': () => { play('roar'); quake(0.16); }, '像燕子呢喃': () => { play('bird'); [0, 1, 2].forEach(index => later(index * 0.8, () => { const bird = thing(['swallow', 'stork', 'restdove'][index], [-1 + index * 1.2, -2.4 + index * 2.4], -1, { scale: [0.5, 0.42, 0.4][index], y: fit(4.6, 4), hidden: true }); bird.show(0.6, 'bird'); breathe(bird, 0.1); later(5, () => bird.hide(1)); })); }, '為我作保': () => { heaven(at(0.2, 0), { rest: 0.4 }).pulse(4); room.weaver.face('up'); play('light'); } }, { endHold: 2.8 }); await close();
}

async function theLivingPraiseYou() {
  // 上帝把他從很深的坑裡拉上來，把他所有的罪，丟到自己的背後，再也不看。活著的人才能唱歌！爸爸把這件事，講給小孩子聽
  land('dawn', 'highland', 'psalm', { hill: 1.4, grass: 440, flowers: 0.5, trees: ['olive', 'fig'] }); const pit = thing('pit', [1.2, 1.6], -0.7, { scale: 0.8 }), man = role('希西家', [1.2, 1.6], { pose: 'glum', z: -0.6 }), light = heaven(at(1.2, 1.6), { rest: 0.4 }); void pit; const lift = { k: 0 }; onUpdate(() => { if (lift.k < 1) man.p.y = 0.05 + lift.k * 0.75; }); await arrive(CENTRE, '走到一個深坑旁邊');
  await tell(15, 18, { '給我成就了': 'harp', '悄悄而行': 'breath', '仍然存活': () => { man.named(2.2); man.face('up'); play('heart'); }, '脫離敗壞的坑': () => { light.pulse(5); play('light'); bg(tween(2, t => { lift.k = t; }).then(() => { bg(walkTo(man, at(0, -0.4), -0.5, true)); })); play('rise'); }, '扔在你的背後': () => { [0, 1, 2, 3].forEach(index => later(index * 0.2, () => { const stone = new Actor('smoothstone', man.p.x, -0.4, { y: 1.2, scale: 0.4, sink: 0, shadow: false }); stone.mat.color.set('#6c6070'); bg(tween(2.4, t => { stone.p.set(lerp(at(0, -0.4), at(7, 14), t), 1.2 + t * 7, -0.4 - t * 10); }).then(() => stone.remove())); })); play('wind'); }, '陰間不能稱謝': 'low' }, { endHold: 0.7 });
  const temple = await changeScene(() => { templeCourt(SKY.morning, { stage: 4, centre: at(3, 5), pillars: true, mood: 'strings' }); const father = role('希西家', [0, -0.6], { pose: 'side', left: true, z: -0.7 }), children = folk(['boy', [-1, -2.2], -0.6, 'sky', 0.72], ['girl', [-1.8, -3.6], -0.7, 'sun', 0.7]), harpers = folk(['singer', [1.4, 1.8], -1, 'linen'], ['singerb', [2.4, 3.4], -1.1, 'sun']); children.forEach(person => person.face('side')); harpers[0].face('harp'); harpers[1].face('flute'); standBy(CENTRE); return { father, children, harpers }; });
  await tell(19, 20, { '活人必稱謝你': () => { temple.father.face('pray'); tune([0, 4, 7, 9, 12], 0.3); }, '為父的': () => { temple.father.face('side', true); words(temple.father, temple.children[0], 'kind', { count: 22 }); temple.children.forEach(person => heart(person, { power: 1 }).beat()); play('flute'); }, '絲弦的樂器': () => { harpNotes(temple.harpers[0]); tune([0, 4, 7, 9, 7, 9, 12, 9], 0.34); play('harp'); } }, { endHold: 3 }); await close();
}

async function aCakeOfFigs() {
  // 最後才說，那天是怎麼好起來的：以賽亞叫人拿一塊無花果餅，貼在痛的地方。王坐起來了
  const king = sickRoom({ mood: 'still' }), prophet = role('以賽亞', [-0.4, -1.2], { pose: 'side', z: -0.9 }), helper = folk(['servant', [-1.6, -3.4], -0.8, 'ochre'])[0], cake = inHands(helper, 'figcake', { scale: 0.42 }); helper.face('side'); await arrive(CENTRE, '走進希西家的內室');
  await tell(21, 22, { '一塊無花果餅': () => { prophet.named(2.2); bg(walkTo(helper, at(1, 1.4), -0.7)); play('step'); }, '貼在瘡上': () => { cake.remove?.(); glint(king.p.x, 2.6, -1.4, '#ffe2a0', 40); play('pop'); }, '王必痊癒': () => { king.garb = 'azure'; king.face('down'); heart(king, { power: 1.3 }).beat(); play('harp'); }, '上耶和華的殿': () => { heaven(king.p.x, { rest: 0.4 }).pulse(5); king.face('up'); play('light'); lightTree(38, { spot: [-3, -7], z: -2.2 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [faceToTheWall, tenStepsBack, likeAWeaver, theLivingPraiseYou, aCakeOfFigs];
