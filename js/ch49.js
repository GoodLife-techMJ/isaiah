// 以賽亞書第四十九章：磨亮的箭；歸回的路；刻在掌上；地方太窄；肩上扛來
import { Actor, bg, glint, later, lerp, onUpdate, petals, play, setMood, tween } from './kit.js';
import { greatLight, lightTree, signalFlag } from './isaiahstage.js';
import { desolateCity, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { breathe, way } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { cheer } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { quake } from './battle.js';

async function aPolishedArrow() {
  // 那位僕人說話了：我還沒出生，祂就叫我的名字。祂把我磨得很亮，像一枝箭，藏在箭袋裡。我以為我都白做了；祂說，這樣還太少，我要你把光帶到地的盡頭
  land('dawn', 'coast', 'still', { hill: 0.7, grass: 420, flowers: 0.2, trees: ['oak', 'olive'] }); const servant = folk(['man', [0.6, 0.2], -0.6, 'linen'])[0], light = heaven(at(0.6, 0.2), { rest: 0.4 }); servant.face('up'); await arrive(CENTRE, '走到海邊的草地');
  await tell(1, 3, { '眾海島': 'horn', '提我的名': () => { light.pulse(4); play('light'); }, '口如快刀': () => { play('clang'); }, '磨亮的箭': () => { const arrow = new Actor('arrow', at(1.8, 2.4), -0.4, { y: fit(3.6, 3), scale: 1, sink: 0, shadow: false, birth: 0.001, edge: '#fff0c0' }); bg(tween(1, t => { arrow.u.uBirth.value = Math.max(0.001, t); })); glint(arrow.p.x, arrow.p.y, -0.2, '#ffffff', 40); play('chime'); later(2.4, () => { bg(tween(1.2, t => { arrow.p.x = lerp(at(1.8, 2.4), servant.p.x, t); arrow.p.y = lerp(fit(3.6, 3), 1.5, t); arrow.mesh.scale.setScalar(1 - t * 0.8); }).then(() => arrow.remove())); }); }, '必因你得榮耀': 'harp' });
  await tell(4, 6, { '勞碌是徒然': () => { servant.face('glum'); play('flute'); }, '我的賞賜': () => { servant.face('up'); play('breath'); }, '雅各歸向他': 'chime', '尚為小事': () => { light.pulse(5); play('light'); }, '外邦人的光': () => { const rays = greatLight(at(0.6, 0.2), { z: -13, wide: fit(18, 36), high: fit(14, 11) }); rays.to(1, 3); lightsAround(servant, { count: 8 }); play('horn'); skyTo('glory', 4); }, '直到地極': () => { heart(servant, { power: 1.4 }).beat(); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function theRoadHome() {
  // 對坐在黑暗裡的人說：出來吧！山變成大路，路邊有吃的，有泉水，太陽也不燙。從北邊、從西邊、從很遠的秦國，大家都走回來了
  insideTheCave({ mouth: at(5, 9.4), mood: 'grief', light: 0.6 }); const captives = exiles([[0, -0.8], [0.9, 0.8], [1.8, 2.4]]); captives.forEach(person => person.face('sit')); await arrive(CENTRE, '走進暗暗的石洞');
  await tell(7, 9, { '被人所藐視': 'low', '首領也要下拜': 'horn', '我應允了你': () => { heaven(at(0.8, 0.8), { rest: 0.5 }).pulse(5); play('light'); }, '出來吧': () => { captives.comfort('side'); captives.forEach((person, index) => { person.sp = 1.6; later(0.6 + index * 0.3, () => bg(walkTo(person, at(4 + index, 8 + index * 1.4), -0.6))); }); play('step'); setMood('light'); }, '顯露吧': 'chime', '必有食物': 'pop' }, { endHold: 0.5 });
  const road2 = await changeScene(() => { land('morning', 'gilead', 'psalm', { hill: 1.4, grass: 460, flowers: 0.5, trees: ['palm', 'oak'] }); const path = way(t => [at(-9, -16) + t * fit(18, 32), -2 + Math.sin(t * 5) * 0.5], { wide: 2, colour: '#ecd8b0' }), group = fromEveryWind(at(0.8, 0.8), fit(7, 11), { spacing: fit(0.84, 1.2), z: -1 }); thing('stonepool', [3.4, 7], -1.6, { scale: fit(0.5, 0.7) }); standBy(CENTRE); return { path, group }; });
  await tell(10, 13, { '不飢不渴': 'flute', '水泉旁邊': 'splash', '成為大道': () => { bg(road2.path.lit(1, 3)); play('light'); }, '從遠方來': () => { bg(road2.group.come()); play('step'); }, '從秦': 'chime', '發聲歌唱': () => { tune([0, 4, 7, 9, 12, 9, 12, 14], 0.3); cheer(road2.group, at(0.8, 0.8), { flowers: 50 }); }, '安慰他的百姓': () => { road2.group.forEach(person => heart(person, { power: 1 }).beat()); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function engravedOnMyPalms() {
  // 錫安哭著說：上帝把我忘記了。媽媽會忘記懷裡的寶寶嗎？就算她忘了，我也不會忘記你。看，你的城牆，我一筆一筆刻在手上，每天都看著
  desolateCity('dusk', 'salem', { mood: 'grief', grass: 300, seed: 2 }); const woman = folk(['widow', [0.4, 0], -0.6, 'dim'])[0]; woman.face('sit'); await arrive(CENTRE, '走到坐在地上的人旁邊');
  await tell(14, 15, { '離棄了我': () => { weep(woman, 6); play('flute'); }, '忘記了我': 'low', '吃奶的嬰孩': () => { const mother = folk(['mother', [2.2, 3.6], -0.7, 'teal'])[0], baby = thing('cradle:1', [3, 4.8], -0.5, { scale: 0.56, hidden: true }); baby.show(0.8); mother.appear(1); mother.face('side'); heart(mother, { power: 1 }).beat(); play('heart'); }, '我卻不忘記你': () => { heaven(woman.p.x, { rest: 0.6 }).pulse(6); woman.face('up'); setMood('light'); play('light'); } });
  await tell(16, 18, { '銘刻在我掌上': () => { const plan = thing('cityoutline', [1, 1], -3, { scale: fit(0.84, 1.2), y: fit(4.4, 2.8), hidden: true, glow: 0.3 }); plan.show(2.6, 'scribble'); breathe(plan, 0.05); glint(at(1, 1), fit(5.4, 4.6), -2.8, '#ffe8b0', 80); play('harp'); }, '急速歸回': () => { const children = folk(['boy', [-6, -13], -0.3, 'sky', 0.74], ['girl', [-7, -14.4], -0.4, 'sun', 0.72], ['youth', [-8, -16], -0.3, 'moss']); children.forEach((person, index) => { person.sp = 3.6; bg(walkTo(person, at(-0.4 - index * 0.8, -1 - index * 1.2), person.p.z)); }); play('step'); }, '舉目向四方': () => { woman.face('side', true); }, '像新婦一樣': () => { woman.garb = 'linen'; woman.face('up'); heart(woman, { power: 1.4 }).beat(); petals(50, CENTRE, 16); skyTo('gold', 4); } }, { endHold: 4 }); await close();
}

async function tooNarrow() {
  // 空空的院子，一下子擠滿了小孩：這裡太窄了，請給我地方住！媽媽看傻了：這些孩子，是從哪裡來的呢
  village({ ...SKY.morning, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'life', spacing: 5.8 }); const mother = folk(['mother', [0.6, 0.4], -0.5, 'plum'])[0]; mother.face('down'); await arrive(CENTRE, '走進安靜的院子');
  const KIDS = [['boy', 'sky'], ['girl', 'sun'], ['youth', 'moss'], ['maid', 'rose'], ['boy', 'teal'], ['girl', 'plum'], ['youth', 'ochre'], ['boy', 'clay'], ['girl', 'azure'], ['maid', 'saffron']].slice(0, fit(7, 10));
  await tell(19, 21, { '顯為太窄': () => { const crowd = folk(...KIDS.map(([kind, garb], index) => [kind, [index % 2 ? 8 + index : -7 - index, index % 2 ? 14 + index * 1.4 : -13 - index * 1.4], -0.3 - index % 3 * 0.4, garb, kind === 'youth' || kind === 'maid' ? 0.94 : 0.72])); crowd.forEach((person, index) => { person.sp = 3.4; const side = index % 2 ? 1 : -1; bg(walkTo(person, mother.p.x + side * (0.9 + Math.floor(index / 2) * fit(0.8, 1.1)), person.p.z, side > 0)); }); play('step'); play('pop'); }, '地方居住': () => { cheer([mother], mother.p.x, { flowers: 20 }); tune([0, 4, 7, 4, 7, 12], 0.24); }, '誰給我生這些': () => { mother.face('up'); heart(mother, { power: 1.3 }).beat(); play('heart'); }, '這些在哪裡呢': () => { heaven(mother.p.x, { rest: 0.4 }).pulse(4); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function carriedOnShoulders() {
  // 大旗一舉，遠方的人把孩子抱在懷裡、扛在肩上，送回來了。連國王也跪下來。勇士搶走的，怎麼要得回來？上帝說：可以
  land('gold', 'judea', 'light', { hill: 1.2, grass: 420, flowers: 0.4, trees: ['olive', 'oak'] }); const flag = signalFlag([2.8, 5.2], -2.6, { y: 0.8, hidden: true }), carriers = folk(['cushite', [-5, -11], -0.6, 'saffron'], ['persian', [-6.2, -13], -0.8, 'azure'], ['egypt', [-7.4, -15], -0.6, 'linen']), kids = carriers.map((person, index) => { const child = new Actor(`human:${index % 2 ? 'girl' : 'boy'}:side:${['sky', 'sun', 'rose'][index]}`, person.p.x, person.p.z + 0.05, { scale: 0.56, sink: 0, shadow: false }); onUpdate(() => { child.p.set(person.p.x - 0.05, person.p.y + 1.36, person.p.z + 0.04); child.frame(0); }); return child; }), zion = folk(['mother', [1.6, 2.4], -0.7, 'plum'])[0]; void kids; zion.face('side', true); await arrive(CENTRE, '走到山坡上');
  await tell(22, 23, { '豎立大旗': () => { flag.raise(1.6); play('horn'); }, '懷中抱來': () => { carriers.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(0.4 - index * 0.95, 0.4 - index * 1.7), person.p.z)); }); play('step'); }, '肩上扛來': () => { tune([0, 4, 7, 9, 12], 0.3); heart(zion, { power: 1.4 }).beat(); }, '向你下拜': () => { const kings = folk(['prince', [3, 4.6], -0.6, 'purple'], ['princess', [3.8, 6], -0.7, 'crimson']); kings.forEach(person => { person.appear(0.8); person.face('bow'); }); play('low'); }, '不致羞愧': 'harp' });
  await tell(24, 26, { '豈能奪回': 'breath', '也可以奪回': () => { heaven(CENTRE, { rest: 0.5 }).pulse(5); play('thunder'); quake(0.2); }, '拯救你的兒女': () => { carriers.forEach(person => heart(person, { power: 1 }).beat()); play('light'); }, '好像喝甜酒': 'low', '雅各的大能者': () => { play('horn'); lightTree(49, { spot: [-3.4, -8.4], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [aPolishedArrow, theRoadHome, engravedOnMyPalms, tooNarrow, carriedOnShoulders];
