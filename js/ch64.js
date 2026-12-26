// 以賽亞書第六十四章：裂天而降；葉子枯乾；泥和窯匠；聖殿荒廢
import { bg, fire, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { exiles } from './isaiahlands.js';
import { seasonTree, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { burntCity } from './wild.js';
import { bolt } from './citadel.js';
import { quake, smokeColumn } from './battle.js';

async function rendTheHeavens() {
  // 真希望祢把天撕開，從上面下來！讓山搖動，像火燒著乾柴，像水燒開了一直滾！從來沒有人聽過、看過，有別的神像祢一樣
  land('storm', 'horeb', 'war', { hill: 2, grass: 60, flowers: 0, trees: ['acacia', 'stump'] }); const prayer = folk(['man', [0, -0.8], -0.6, 'sack'], ['widow', [0.9, 0.8], -0.7, 'dim']), slit = greatLight(at(1, 2), { z: -11, wide: fit(8, 13), high: fit(20, 15), y: 2 }), pot = thing('pot:1', [2.8, 5], -0.6, { scale: 0.7 }); prayer.forEach(person => person.face('pray')); await arrive(CENTRE, '走到大山的前面');
  await tell(1, 2, { '裂天而降': () => { bolt(at(1, 2)); play('thunder'); bg(slit.to(1, 1.6)); play('light'); }, '在你面前震動': () => { quake(0.34, 3); play('rumble'); }, '火燒乾柴': () => { fire(at(2.8, 5), -0.8, 0.8, 1, 1); play('fire'); }, '將水燒開': () => { for (let i = 0; i < 8; i++) later(i * 0.24, () => vapour(pot.p.x, 1.8, -0.4, { count: 6, drift: 0.3, high: 0.6 })); play('crackle'); }, '發顫': 'horn' });
  await tell(3, 4, { '不能逆料': 'thunder', '山嶺在你面前': () => { quake(0.24, 2); play('rumble'); }, '未曾聽見': () => { setMood('still'); play('breath'); bg(slit.to(0.3, 3)); }, '等候他的人': () => { prayer.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function weAllFadeLikeALeaf() {
  // 我們都像一片葉子，慢慢乾掉，風一吹，就不知道飛到哪裡去了。連最好的衣服，看起來也是髒髒的
  land('dusk', 'autumn', 'grief', { hill: 0.9, grass: 280, flowers: 0, trees: ['oak', 'olive'] }); const tree = seasonTree(at(2, 3.4), -1.8, { stage: 2 }), group = folk(['father', [-0.6, -1.8], -0.6, 'dim'], ['mother', [0.3, -0.4], -0.7, 'dim'], ['youth', [1, 0.9], -0.5, 'dim']); group.forEach(person => person.face('glum')); await arrive(CENTRE, '走到秋天的樹下');
  await tell(5, 7, { '我們仍犯罪': 'low', '還能得救嗎': () => { group[0].face('up'); play('breath'); }, '污穢的衣服': () => { group.forEach(person => person.face('down')); play('low'); }, '漸漸枯乾': () => { wind(40, 16); play('wind'); tree.turn(3); petals(60, CENTRE, 20, ['#c87830', '#e0a040', '#a05828', '#d89048']); }, '把我們吹去': () => { wind(100, 26); petals(70, CENTRE, 24, ['#c87830', '#e0a040', '#a05828']); play('wind'); }, '無人求告': () => { setMood('silent'); play('breath'); }, '因罪孽消化': 'flute' }, { endHold: 3 }); await close();
}

async function weAreTheClay() {
  // 可是，上帝啊，祢是我們的爸爸。我們是泥土，祢是做陶器的人。輪子轉呀轉，歪掉的，祢再捏一次
  home({ hemiI: 0.92, keyI: 0.82 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [at(-3, -6), at(3.8, 7.6)] }); const wheel = thing('potterswheel', [1.4, 2], -0.8, { scale: fit(0.96, 1.1) }), child = folk(['girl', [0.2, -0.4], -0.6, 'sun', 0.8])[0], light = heaven(at(1.4, 2), { rest: 0.5, z: -1.2 }); wheel.mesh.scale.x = 1.2; child.face('side'); await arrive(CENTRE, '走進有轉輪的屋子');
  await tell(8, 9, { '仍是我們的父': () => { heart(child, { power: 1.3 }).beat(); child.face('up'); play('heart'); }, '你是窯匠': () => { child.face('side'); light.pulse(6); play('light'); bg(tween(4, t => { wheel.mesh.scale.x = 1.2 - t * 0.2 + Math.sin(t * 30) * 0.03 * (1 - t); wheel.mesh.rotation.z = Math.sin(t * 24) * 0.04 * (1 - t); })); play('scribble'); }, '你手的工作': () => { glint(wheel.p.x, 2.6, -0.6, '#ffe8b0', 60); play('chime'); }, '永遠記念罪孽': 'breath', '都是你的百姓': () => { child.face('pray'); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function ourHolyHouse() {
  // 漂亮的聖殿，祖先在這裡唱歌的地方，被火燒掉了。他們坐在黑黑的石頭上問：上帝啊，祢還要安靜多久呢
  burntCity({ ...SKY.dusk, place: 'salem' }, { centre: at(2, 3), mood: 'grief' }); thing('templeruin', [2.4, 4.2], -2.6, { scale: fit(0.74, 0.9) }); smokeColumn(at(3, 5.6), -2.6, { y: 2.2, rate: 12, strength: 0.7 }); const mourners = exiles([[-0.8, -2.2], [0.1, -0.6], [1, 1]]); mourners.forEach((person, index) => person.face(index ? 'sit' : 'glum')); await arrive(CENTRE, '走進燒過的聖殿');
  await tell(10, 12, { '變為曠野': () => { wind(40, 16); play('wind'); }, '成為荒場': 'low', '讚美你的所在': () => { tune([4, 3, 0, 3, 0], 0.6); play('harp'); }, '被火焚燒': () => { play('crackle'); weep(mourners[1], 6); }, '還忍得住嗎': () => { mourners.forEach(person => person.face('up')); play('flute'); }, '深受苦難嗎': () => { setMood('silent'); skyTo('night', 4, { stars: 1.6 }); play('breath'); lightTree(64, { spot: [-3.2, -8], z: -2.4 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [rendTheHeavens, weAllFadeLikeALeaf, weAreTheClay, ourHolyHouse];
