// 以賽亞書第四十七章：沒有寶座；毫不憐憫；惟有我；觀天象的人
import { Actor, bg, figure, fire, glint, later, play, setMood, tweenEnv } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, land, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { heightOf, nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { onHead } from './land.js';
import { cedarHall, cedarPorch } from './citadel.js';
import { starFigure } from './ashheap.js';
import { quake } from './battle.js';

async function noThrone() {
  // 從前坐在金寶座上的王后，走下來，坐在地上的灰塵裡。她脫下頭紗，自己推石磨，自己走過冰冷的河
  cedarPorch(SKY.dust, { mood: 'dust' }); const throne = thing('ivorythrone', [2.6, 4.6], -2, { scale: fit(0.62, 0.74) }), queen = folk(['princess', [2.6, 4.6], -1.3, 'purple'])[0]; void throne; queen.face('sit'); heightOf(queen, 1.5); await arrive(CENTRE, '走進巴比倫的王宮');
  await tell(1, 2, { '下來坐在塵埃': () => { queen.sp = 1.4; heightOf(queen, 0.76); bg(walkTo(queen, at(1, 1.4), -0.7, true).then(() => { queen.face('sit'); stirDust(queen.p.x, 24, 2); play('thud'); })); play('step'); }, '沒有寶座': 'low', '要用磨磨麵': () => { thing('grindmill', [0.2, 0.2], -0.5, { scale: 0.6, hidden: true }).show(0.6, 'thud'); queen.face('dig', true); play('rumble'); }, '揭去帕子': () => { queen.garb = 'dim'; play('breath'); }, '露腿蹚河': 'wstep' });
  await tell(3, 4, { '醜陋必被看見': () => { queen.face('glum'); play('low'); }, '我要報仇': 'thunder', '以色列的聖者': () => { heaven(at(-2, -5), { rest: 0.4 }).pulse(5); play('horn'); } }, { endHold: 3 }); await close();
}

async function youShowedNoMercy() {
  // 她想起從前：被帶來的人裡面，有走不動的老人，她也叫人把很重的軛放在他肩上。她以為自己永遠都是女主人
  nightRoom(CENTRE, { mood: 'grief', bed: 40, lamp: at(3.4, 6.8) - CENTRE, dim: 1, extras: false }); const queen = folk(['princess', [2.4, 4], -0.8, 'dim'])[0]; queen.face('sit'); await arrive(CENTRE, '走進暗暗的屋子');
  await tell(5, 5, { '默然靜坐': () => { setMood('silent'); play('breath'); }, '進入暗中': () => { skyTo('deepnight', 1); play('low'); }, '列國的主母': 'flute' }, { endHold: 0.4 });
  const memory = await changeScene(() => { babylonCanal({ ...SKY.dust }, { mood: 'grief' }); const captives = exiles([[0.2, -0.4], [1.1, 1.2], [1.8, 2.4], [2.6, 4]]), yoke = onHead(captives[0], 'yoke', { scale: 0.62, dy: 1.3 }), driver = shades([['officer', at(-1, -2.6), -0.7]])[0]; captives[0].face('bow'); driver.face('side'); standBy(CENTRE); return { captives, yoke, driver }; });
  await tell(6, 7, { '我向我的百姓發怒': 'thunder', '毫不憐憫': () => { play('low'); memory.captives.slice(1).forEach(person => person.face('glum')); }, '在老年人身上': () => { play('creak'); weep(memory.captives[0], 5); play('flute'); }, '永為主母': 'horn', '也不思想': 'wind' }, { endHold: 3 }); await close();
}

async function onlyMe() {
  // 她對著鏡子說：只有我，除了我以外，沒有別人。她沒有看見，窗外的天已經整個黑了
  cedarHall({ mood: 'city', throne: null }); const queen = folk(['princess', [1.4, 2], -0.8, 'purple'])[0], mirror = thing('moon', [2.6, 4], -0.9, { scale: 0.5, y: 1.6 }), maids = folk(['maid', [0.2, -0.2], -1, 'rose'], ['lady', [-0.7, -1.8], -1.1, 'plum']), table = thing('perfumejar', [3.4, 5.4], -1, { scale: 0.6 }); void table; mirror.mat.color.set('#ffe8b0'); queen.face('side'); await arrive(CENTRE, '走進王后的房間');
  await tell(8, 8, { '專好宴樂': () => { tune([0, 4, 5, 7, 5, 4], 0.26); play('flute'); }, '惟有我': () => { queen.face('up'); glint(mirror.p.x, 2.2, -0.7, '#ffffff', 30); play('chime'); }, '喪子之事': 'breath' });
  await tell(9, 11, { '一日轉眼之間': () => { play('thunder'); quake(0.3); bg(tweenEnv({ hemiI: 0.34, keyI: 0.3 }, 1.4)); setMood('grief'); maids.forEach((person, index) => { person.sp = 3; later(index * 0.2, () => bg(walkTo(person, at(-10, -18), person.p.z, true))); }); }, '廣施符咒': 'low', '無人看見我': () => { queen.face('side', true); play('breath'); }, '惟有我，除我': () => { setMood('silent'); play('wind'); }, '禍患要臨到': () => { bg(mirror.tip(1.2, 0.6)); play('crash'); }, '忽然臨到你身': () => { queen.face('sit'); play('low'); } }, { endHold: 3 }); await close();
}

async function theStargazers() {
  // 看星星的人站起來指著天空，一個一個說預言。火從他們腳邊燒起來，像燒乾草一樣。一起做生意的人，也各自走了，沒有一個回頭
  land('deepnight', 'urland', 'still', { hill: 0.2, grass: 120, flowers: 0, trees: ['stump', 'palm'], stars: 1.8 }); new Actor('ziggurat', at(3.4, 8), -13, { y: 0.4, scale: fit(0.9, 1.1), sink: 0, shadow: false }); const seers = folk(['elder', [0.4, 0], -0.8, 'azure'], ['scribe', [1.4, 1.8], -0.9, 'plum'], ['elder', [2.4, 3.6], -0.8, 'purple']), queen = folk(['princess', [-1, -2.8], -0.6, 'dim'])[0]; seers.forEach(person => person.face('up')); queen.face('sit'); await arrive(CENTRE, '走到看星星的高臺');
  const figures = [[0, -0.6], [1.6, 3.4]].map(([phone, wide], index) => starFigure(['參星', '北斗'][index], at(phone, wide), fit(8, 5.6), {}));
  await tell(12, 13, { '站起來吧': 'horn', '施行的符咒': 'low', '或者可得強勝': 'breath', '觀天象的': () => { figures.forEach(figure => bg(figure.light(2.4))); }, '說預言的': () => { seers.forEach(person => person.face('pray')); words(seers[1], queen, 'false', { count: 20 }); } });
  await tell(14, 15, { '像碎秸被火': () => { [[-0.2, -1], [1, 1], [2, 2.8], [3, 4.8]].forEach((spot, index) => later(index * 0.3, () => { fire(at(...spot), -1.6, 0.8, 0.8, 1); play('fire'); })); skyTo('ember', 3, { stars: 0.4 }); }, '不能救自己': () => { seers.forEach((person, index) => { person.sp = 3.4; later(index * 0.2, () => bg(walkTo(person, at(11, 19), person.p.z))); }); play('step'); }, '各奔各鄉': () => { passAcross([['merchant', 'dim'], ['man', 'dim']], { speed: 3, z: 0.2 }); play('wind'); }, '無人救你': () => { queen.face('glum'); setMood('silent'); lightTree(47, { spot: [-3.4, -8.2], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [noThrone, youShowedNoMercy, onlyMe, theStargazers];
