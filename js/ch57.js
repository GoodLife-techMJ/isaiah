// 以賽亞書第五十七章：義人安歇；青翠樹下；一口氣吹去；痛悔的心；翻騰的海
import { bg, glint, later, play, setMood, tweenEnv, wind } from './kit.js';
import { lightTree, lightsRise } from './isaiahstage.js';
import { passAcross, riseToHeaven, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { stirDust, way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';

async function theRighteousAtRest() {
  // 一個好人走了，沒有幾個人注意到。他安安靜靜地睡了，像走了一天路的人，終於躺到自己的床上
  land('dusk', 'hebron', 'rest', { hill: 1, grass: 420, flowers: 0.4, trees: ['oak', 'olive'], stars: 0.6 }); thing('headstone', [1.8, 2.8], -1, { scale: 0.8 }); const child = folk(['girl', [0.6, 0.4], -0.6, 'sun', 0.76])[0]; child.face('side'); inHands(child, 'lily:0', { scale: 0.36 }); await arrive(CENTRE, '走到大樹下的墳旁邊');
  await tell(1, 2, { '無人放在心上': () => { passAcross([['man', 'ochre'], ['woman', 'plum']], { speed: 2.6, z: 0.4 }); play('step'); }, '無人思念': () => { child.face('bow'); play('flute'); }, '免了將來的禍患': 'low', '平安': () => { heaven(at(1.8, 2.8), { rest: 0.5 }).pulse(4); play('light'); }, '安歇': () => { child.face('up'); play('harp'); lightsRise([1.8, 2.8], { count: 30, wide: 1.6 }); } }, { endHold: 3.4 }); await close();
}

async function underTheGreenTrees() {
  // 山谷裡有好多光滑的石頭，高山上有好多小祭壇。有人走了好遠好遠，去求那些假的神，累得要命，還是說：我不累
  land('storm', 'wadi', 'hold', { hill: 1.8, grass: 280, flowers: 0, trees: ['oak', 'oak', 'acacia'] }); [[-1.4, -4], [0.2, -0.6], [3.4, 6.4]].forEach((spot, index) => thing('smoothstone', spot, -0.4 - index * 0.2, { scale: 0.7 })); const altar = thing('houseshrine', [2, 3.2], -1.8, { scale: 0.8 }), idol = thing('idol', [3, 5], -1.6, { scale: 0.6 }), traveller = folk(['merchant', [-5, -11], -0.5, 'plum'])[0]; void altar; void idol; inHands(traveller, 'perfumejar', { scale: 0.36 }); traveller.sp = 1; await arrive(CENTRE, '走進有大樹的山谷');
  await tell(3, 5, { '都要前來': 'thunder', '向誰戲笑': 'low', '虛謊的種類': 'breath', '在山谷間': () => { setMood('silent'); play('wind'); } });
  await tell(6, 10, { '光滑石頭': () => { setMood('hold'); glint(at(0.2, -0.6), 1, 0, '#d8e0ec', 14); play('pop'); }, '澆了奠祭': 'splash', '高而又高的山': 'low', '立起你的紀念': 'creak', '往遠方去': () => { bg(walkTo(traveller, at(1, 1.2), -0.5)); play('step'); }, '路遠疲倦': () => { traveller.face('glum'); vapour(traveller.p.x, 1.6, 0, { count: 10 }); play('breath'); }, '不覺疲憊': () => { play('low'); } }, { endHold: 2.8 }); await close();
}

async function oneBreathBlowsThemAway() {
  // 害怕的時候，他把神像抱了一大堆。上帝說：那就讓它們救你吧！輕輕一口氣，全都吹走了。靠著上帝的人，還站在山上
  land('dust', 'ridge', 'dust', { hill: 1.4, grass: 200, flowers: 0, trees: ['stump', 'olive'] }); const man = folk(['wealthy', [0.6, 0.4], -0.6, 'purple'])[0], idols = ['idol', 'woodidol:2', 'goldcalf', 'carvedimage'].map((name, index) => thing(name, [1.4 + index * 0.8, 1.8 + index * 1.4], -0.6 - index % 2 * 0.3, { scale: [0.5, 0.44, 0.44, 0.5][index] })), faithful = folk(['widow', [-1.2, -3.2], -0.6, 'teal'])[0]; man.face('side'); faithful.face('up'); await arrive(CENTRE, '走到一堆神像旁邊');
  await tell(11, 12, { '你怕誰': 'thunder', '不記念我': () => { man.face('glum'); play('low'); }, '閉口不言': () => { setMood('silent'); play('breath'); } });
  await tell(13, 13, { '拯救你吧': 'horn', '把他們颳散': () => { wind(110, 28); play('wind'); idols.forEach((idol, index) => later(index * 0.2, () => { bg(idol.to(at(9 + index, 16 + index * 2), 3 + index, 2.4)); idol.tip(4, 2.4); })); }, '一口氣': 'breath', '投靠我的': () => { heaven(faithful.p.x, { rest: 0.5 }).pulse(5); heart(faithful, { power: 1.3 }).beat(); play('light'); }, '我的聖山': () => { skyTo('gold', 3); play('harp'); } }, { endHold: 3 }); await close();
}

async function theContriteHeart() {
  // 祂住在最高最高的地方，也住在一個掉眼淚的人旁邊。石頭從路上搬開了；平安給遠的人，也給近的人
  land('night', 'mizpah', 'still', { hill: 1, grass: 380, flowers: 0.2, trees: ['oak', 'olive'], stars: 1.6 }); const path = way(t => [at(-9, -16) + t * fit(18, 32), -1.8], { wide: 1.8 }), rocks = [[-0.6, -2.4], [2.6, 5]].map(spot => thing('boulder:0', spot, -1.7, { scale: fit(0.34, 0.42) })), sad = folk(['man', [0.8, 0.8], -0.6, 'dim'])[0], light = heaven(at(0.8, 0.8), { rest: 0.1 }); sad.face('sit'); await arrive(CENTRE, '走到夜裡的路上');
  await tell(14, 15, { '預備道路': 'dig', '絆腳石': () => { rocks.forEach((rock, index) => { bg(rock.to(rock.p.x + (index ? 1 : -1) * 2, rock.p.y, 1.4)); }); play('thud'); play('rumble'); }, '至高至聖': () => { play('star'); bg(tweenEnv({ stars: 2 }, 2)); }, '謙卑的人同居': () => { riseToHeaven(sad.p.x, { seconds: 4, count: 40 }); light.pulse(6); bg(light.to(0.6, 3)); play('light'); }, '痛悔人的心甦醒': () => { sad.face('up'); heart(sad, { power: 1.4 }).beat(); play('heart'); play('harp'); } });
  await tell(16, 19, { '必不永遠相爭': 'breath', '隨心背道': () => { sad.face('glum'); play('low'); }, '也要醫治他': () => { light.pulse(5); sad.garb = 'ochre'; play('chime'); }, '再得安慰': () => { sad.face('up'); play('flute'); }, '歸與遠處的人': () => { bg(path.lit(1, 3)); const near = folk(['mother', [-1, -2.6], -0.7, 'teal'], ['elder', [2.6, 4.6], -0.7, 'wool'], ['cushite', [3.5, 6.4], -0.6, 'saffron']); near.forEach((person, index) => { later(index * 0.4, () => { person.appear(1); person.face('up'); heart(person, { power: 1 }).beat(); }); }); skyTo('dawn', 5); tune([0, 4, 7, 9, 12], 0.5); } }, { endHold: 3.4 }); await close();
}

async function likeTheTossingSea() {
  // 另一邊的海，一整夜翻來翻去，靜不下來，把泥巴都捲到岸上
  const sea = greatSea({ ...SKY.storm }, { centre: CENTRE, mood: 'flood', near: 0.9 }); sea.rise(0.8, 1); await arrive(CENTRE, '走到翻騰的海邊', { lane: 2, up: [4.4, 3.5], pitch: 12 });
  await tell(20, 21, { '翻騰的海': () => { sea.rise(1.1, 2); play('bigsplash'); bolt(at(4, 9)); }, '污穢和淤泥': () => { thing('mire', [1.8, 3], 0.6, { scale: 0.4 }); play('splash'); stirDust(at(1.8, 3), 20, 3); }, '必不得平安': () => { play('thunder'); play('low'); lightTree(57, { spot: [-3.2, -8], z: 0 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theRighteousAtRest, underTheGreenTrees, oneBreathBlowsThemAway, theContriteHeart, likeTheTossingSea];
