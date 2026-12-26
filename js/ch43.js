// 以賽亞書第四十三章：從水中經過；從東從西；你們是見證；一件新事；塗抹過犯
import { Actor, Beast, G, bg, fire, glint, later, lerp, onUpdate, petals, play, setMood, tween } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { onHead } from './land.js';
import { templeCourt } from './temple.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function throughTheWaters() {
  // 有人從很深的水裡走過去，一道光一直在旁邊，水沒有漫過他。後來他從火裡走過去，衣服連一點焦味也沒有
  const sea = greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'flood', near: 0.9 }), walker = folk(['mother', [-1.6, -4.4], 0.2, 'teal'], ['boy', [-2.3, -5.6], 0.3, 'sky', 0.74]); walker.forEach(person => { person.sp = 0.9; person.face('side'); }); const guide = heaven(at(-1.8, -4.6), { rest: 0.5, z: -1 }); sea.rise(0.5, 1); await arrive(CENTRE, '走到大水旁邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(1, 1, { '創造你的耶和華': 'thunder', '你不要害怕': () => { guide.pulse(5); play('light'); walker.forEach(person => person.face('up')); }, '提你的名召你': () => { play('chime'); walker.forEach(person => heart(person, { power: 1.1 }).beat()); }, '你是屬我的': 'harp' });
  await tell(2, 2, { '從水中經過': () => { bg(walkTo(walker[0], at(1.4, 2.4), 0.2)); bg(walkTo(walker[1], at(0.7, 1.2), 0.3)); play('wstep'); sea.rise(1, 2); }, '必與你同在': () => { arcOfLight([at(-2, -5), 1.4, 0.4], [at(2, 3.4), 1.4, 0.4], { high: 1.6, seconds: 3 }); play('light'); }, '水必不漫過你': () => { sea.calm(3); play('splash'); } }, { endHold: 0.3 });
  const fire2 = await changeScene(() => { land('ember', 'burnt', 'hold', { hill: 0.8, grass: 40, flowers: 0, trees: ['stump', 'stump'] }); [-3.4, -1.2, 1, 3.2].forEach(dx => { fire(at(dx, dx * 2.2), -2.4, 0.8, 1.4, 1); fire(at(dx + 1, dx * 2.2 + 2.2), 0.9, 0.8, 0.7, 1); }); const family = folk(['mother', [-1, -2.6], -0.6, 'teal'], ['boy', [-1.8, -3.8], -0.5, 'sky', 0.74]); family.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + fit(2.6, 6), person.p.z)); }); heaven(at(0.6, 1.4), { rest: 0.5 }).pulse(4); play('fire'); standBy(CENTRE); return { family }; });
  await tell(3, 4, { '你的救主': () => { play('harp'); }, '作你的贖價': 'chime', '你為寶為尊': () => { fire2.family.forEach(person => { person.face('up'); glint(person.p.x, 2, -0.4, '#ffe8b0', 40); }); play('light'); }, '我愛你': () => { fire2.family.forEach(person => heart(person, { power: 1.4 }).beat()); tune([0, 4, 7, 9, 12], 0.5); } }, { endHold: 3.6 }); await close();
}

async function fromEastAndWest() {
  // 東邊來了一群，西邊也來了一群；北方，交出來！南方，不要留住！每個人的名字，都是上帝取的
  land('dawn', 'judea', 'light', { hill: 1, grass: 440, flowers: 0.4, trees: ['olive', 'olive'] }); const group = fromEveryWind(at(1, 1.2), fit(7, 12), { spacing: fit(0.84, 1.2), z: -0.8 }); await arrive(CENTRE, '走到寬闊的山坡上');
  await tell(5, 7, { '不要害怕': () => { heaven(at(1, 1.2), { rest: 0.4 }).pulse(4); play('light'); }, '從東方來': () => { bg(group.come()); play('step'); }, '不要拘留': 'horn', '從地極領回': () => { petals(30, CENTRE, 18); play('chime'); }, '稱為我名下的人': () => { group.forEach((person, index) => later(index * 0.12, () => { person.face('up'); glint(person.p.x, 2.2, -0.4, '#ffe8b0', 14); })); play('harp'); }, '所造作的': () => { group.forEach(person => heart(person, { power: 0.9 }).beat()); } }, { endHold: 3 }); await close();
}

async function youAreMyWitnesses() {
  // 萬國坐在一邊，問他們的神：誰先說過這件事？沒有人舉手。上帝對那些看不見、聽不見的人說：你們就是我的證人
  cityGate({ ...SKY.noon }, { centre: at(4.6, 9), elders: 0, extras: false, mood: 'hold' }); const nations = folk(['egypt', [2, 3.4], -0.8, 'linen'], ['persian', [2.9, 4.8], -0.9, 'azure'], ['merchant', [3.7, 6.2], -0.8, 'plum']), witness = exiles([[-1.4, -3.6], [-0.6, -2], [0.2, -0.6]]); nations.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到城門口的審判');
  await tell(8, 9, { '有眼而瞎': () => { witness.forEach(person => person.face('side')); play('step'); }, '萬國聚集': 'horn', '說給我們聽': () => { nations.forEach(person => person.face('glum')); setMood('silent'); play('breath'); } });
  await tell(10, 13, { '你們是我的見證': () => { setMood('light'); heaven(at(-0.6, -2), { rest: 0.5 }).pulse(5); witness.comfort('up'); play('light'); }, '沒有真神': 'thunder', '沒有救主': () => { nations.forEach(person => person.face('bow')); play('low'); }, '我也是': () => { witness.forEach(person => heart(person, { power: 1.1 }).beat()); play('harp'); }, '誰能阻止': () => { quake(0.16); play('horn'); } }, { endHold: 3 }); await close();
}

async function aNewThing() {
  // 從前，海水分開，戰車沉在水底。上帝說：不要一直想以前的事了，看，我要做一件新的事！沙漠裡，路出現了，河也出現了，連野狗和鴕鳥都跑來喝水
  const sea = greatSea({ ...SKY.dusk }, { centre: CENTRE, mood: 'sea', near: 0.9 }); const car = new Actor('chariot', at(2, 3.4), -4, { y: 0, scale: 0.6, sink: 0, shadow: false }); onUpdate(() => { car.p.y = -0.1 + Math.sin(G.time) * 0.08; }); sea.calm(0.1); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(14, 17, { '到巴比倫去': 'horn', '喜樂的船': () => { const boat = new Actor('ship', at(-6, -14), -5, { y: 0, scale: fit(0.4, 0.52), sink: 0, shadow: false }); bg(tween(9, t => { boat.p.x = lerp(at(-6, -14), at(8, 16), t); }, t => t)); }, '你們的君王': 'thunder', '在滄海中開道': () => { arcOfLight([at(-5, -11), 0.6, -2], [at(5, 11), 0.6, -6], { high: 1, seconds: 2.4 }); play('light'); play('bigsplash'); }, '不再起來': () => { bg(tween(3, t => { car.mat.opacity = 1 - t; car.mesh.position.y -= t * 0.02; })); car.mat.transparent = true; play('low'); }, '熄滅的燈火': 'breath' }, { endHold: 0.4 });
  const desert = await changeScene(() => { land('scorch', 'moabplain', 'life', { hill: 0.9, grass: 60, flowers: 0, trees: ['acacia', 'stump'] }); const path = way(t => [at(-9, -16) + t * fit(18, 32), -3 + Math.sin(t * 4) * 0.4], { wide: 1.8, shown: 0, colour: '#ecd8b0' }), pool = thing('stonepool', [1.8, 3], -1.3, { scale: fit(0.8, 1.1), hidden: true }), drinkers = exiles([[-0.8, -2.4], [0, -1]]); standBy(CENTRE); return { path, pool, drinkers }; });
  await tell(18, 19, { '不要記念': 'breath', '一件新事': () => { heaven(CENTRE, { rest: 0.5 }).pulse(6); play('light'); play('horn'); skyTo('morning', 5); }, '在曠野開道路': () => { bg(desert.path.unroll(1, 3)); later(1.4, () => desert.path.lit(1, 3)); play('rise'); }, '在沙漠開江河': () => { desert.pool.show(1.4, 'bigsplash'); } });
  await tell(20, 21, { '野地的走獸': () => { const fox = new Beast('fox', at(8, 15), -0.7, { s: 0.9, flip: true }), ostrich = new Beast('bigostrich', at(9.4, 17), -1.8, { s: 0.6, flip: true }); [fox, ostrich].forEach(beast => { beast.sp = 3; }); bg(fox.go(at(3, 5), -0.7)); bg(ostrich.go(at(3.8, 6.8), -1.8)); play('step'); }, '我的選民喝': () => { desert.drinkers.comfort('bow'); play('splash'); }, '述說我的美德': () => { desert.drinkers.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('harp'); } }, { endHold: 3 }); await close();
}

async function blottingOut() {
  // 你沒有來找我，沒有帶羊來，也沒有買香草來；你只帶來了你的罪，壓得好重。可是上帝說：為了我自己，我把它擦掉了，我不再記得
  templeCourt(SKY.dusk, { stage: 4, centre: at(3, 5.4), pillars: true, mood: 'grief' }); const man = folk(['man', [0, -0.6], -0.6, 'dim'])[0], load = onHead(man, 'sack', { scale: 0.62, dy: 1.5 }); load.mat.color.set('#6c6070'); man.face('glum'); await arrive(CENTRE, '走進空空的院子');
  await tell(22, 24, { '並沒有求告我': 'wind', '作燔祭': 'low', '買菖蒲': 'breath', '罪惡服勞': () => { man.face('bow'); play('thud'); }, '罪孽厭煩': () => { play('flute'); } });
  await tell(25, 25, { '塗抹你的過犯': () => { heaven(man.p.x, { rest: 0.6 }).pulse(6); play('light'); later(0.6, () => { vapour(man.p.x, 2.4, 0, { count: 30, drift: 0.6, high: 0.8 }); load.remove?.(); man.garb = 'linen'; man.face('up'); }); }, '不記念你的罪惡': () => { heart(man, { power: 1.4 }).beat(); play('harp'); } });
  await tell(26, 28, { '一同辯論': 'chime', '始祖犯罪': 'low', '成為咒詛': () => { skyTo('night', 4, { stars: 0.8 }); play('thunder'); }, '成為辱罵': () => { man.face('glum'); play('flute'); lightTree(43, { spot: [-3, -7.2], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [throughTheWaters, fromEastAndWest, youAreMyWitnesses, aNewThing, blottingOut];
