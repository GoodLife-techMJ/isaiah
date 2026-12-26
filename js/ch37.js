// 以賽亞書第三十七章：披上麻布；書信來了；展開書信；原路轉回去；往下扎根；拔營回去
import { Actor, R, bg, fade, glint, later, lerp, petals, play, setMood, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing } from './proverbstage.js';
import { cord, stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { arrowsBreak } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { callOut, heaven } from './actors.js';
import { farTown, home } from './town.js';
import { inHands, vineyard } from './land.js';
import { saulsCamp } from './kingdom.js';
import { palaceRoof } from './citadel.js';
import { goldenHall, templeCourt } from './temple.js';
import { army, mounted, quake } from './battle.js';
import { stoneHall } from './palace.js';

async function inSackcloth() {
  // 希西家也撕開衣服，穿上麻布，走進聖殿。他叫人去找以賽亞：請你為剩下的人禱告。以賽亞說：不要怕
  templeCourt(SKY.storm, { stage: 4, centre: at(3, 4), pillars: true, mood: 'grief' }); const king = role('希西家', [-0.6, -1.4], { pose: 'side', garb: 'sack', speed: 1.2 }); await arrive(CENTRE, '走到聖殿的院子');
  await tell(1, 2, { '披上麻布': () => { king.named(2.4); king.face('glum'); play('crack'); }, '進了耶和華的殿': () => { bg(walkTo(king, at(2.4, 3.2), -1.8)); play('step'); }, '先知以賽亞': 'chime' }, { endHold: 0.6 });
  const house = await changeScene(() => { home({ ...SKY.gold }, { centre: CENTRE, family: false, table: false, day: true, mood: 'hold' }); const prophet = role('以賽亞', [1.8, 2.8], { pose: 'side', left: true, z: -0.9 }), men = [role('以利亞敬', [-0.2, -0.4], { pose: 'side', z: -0.9, garb: 'sack' }), role('舍伯那', [-1.1, -1.9], { pose: 'side', z: -1.1, garb: 'sack' })], elder = folk(['priest', [-2, -3.4], -0.8, 'sack'])[0]; elder.face('side'); standBy(CENTRE); return { prophet, men }; });
  await tell(3, 4, { '急難、責罰': () => { house.men[0].face('bow'); play('flute'); }, '沒有力量生產': 'heart', '揚聲禱告': () => { house.men.forEach(person => person.face('pray')); play('breath'); } });
  await tell(5, 7, { '去見以賽亞': 'step', '以賽亞對他們說': () => { house.prophet.named(2.4); play('chime'); }, '不要懼怕': () => { heaven(at(1.8, 2.8), { rest: 0.4 }).pulse(4); house.men.forEach(person => person.face('up')); play('light'); }, '他要聽見風聲': 'wind' }, { endHold: 2.8 }); await close();
}

async function theLetterComes() {
  // 亞述王又派人送信來，信上說：不要被你的上帝騙了，看看那些被我滅掉的國家，他們的神救得了他們嗎？
  saulsCamp({ ...SKY.dust, place: 'shephelah' }, { place: 'shephelah', tents: fit(3, 5) }); setMood('war'); const seat = thing('throne', [3, 5], -2.2, { scale: 0.86 }), king = role('亞述王', [3, 5], { pose: 'sit', z: -1.4 }), runners = folk(['assyrian', [0.8, 1.2], -0.9, 'iron'], ['assyrianb', [-0.2, -0.4], -1.1, 'crimson']); void seat; runners.forEach(person => person.face('side')); await arrive(CENTRE, '走進亞述王的營');
  await tell(8, 10, { '攻打立拿': 'drum', '古實王特哈加': () => { king.named(2.4); play('horn'); }, '打發使者去': () => { inHands(runners[0], 'openletter', { scale: 0.3 }); play('scribble'); }, '欺哄你說': 'low' });
  await tell(11, 13, { '盡行滅絕': () => { play('thunder'); quake(0.16); }, '何曾拯救': () => { const row = pictureRow(['idol', 'idol', 'idol', 'idol'].slice(0, fit(3, 4)), CENTRE, fit(6.4, 4.8), { size: 1.2 }); row.show(); later(4, () => row.hide()); play('drum'); }, '都在哪裡呢': () => { runners.forEach(person => { person.sp = 3; bg(walkTo(person, at(-11, -19), person.p.z, true)); }); play('step'); } }, { endHold: 2.8 }); await close();
}

async function spreadBeforeTheLord() {
  // 希西家讀完信，走進聖殿，把信在上帝面前一點一點攤開：上帝啊，求祢自己看
  goldenHall({ centre: CENTRE, door: 'shut' }); setMood('still'); const king = role('希西家', [1.8, 2.6], { pose: 'side', left: true, garb: 'sack', speed: 1.4, z: -1 }), light = heaven(CENTRE, { rest: 0.3 }), rolled = thing('bookroll', [1.2, 1.8], -0.6, { scale: 0.6, y: 1.6 }); await arrive(CENTRE, '走進安靜的聖殿');
  await tell(14, 15, { '接過書信來': 'scribble', '在耶和華面前展開': () => { king.named(2.2); king.face('bow'); bg(rolled.to(CENTRE, 0.8, 1.2).then(() => { rolled.hide(0.3); const sheet = thing('openletter', [0, 0], -0.4, { scale: fit(0.56, 0.66), hidden: true }); sheet.show(1.4, 'chime'); glint(CENTRE, 1.4, -0.2, '#fff0c8', 40); })); play('breath'); }, '禱告說': () => { king.face('pray'); play('harp'); } });
  await tell(16, 17, { '坐在二基路伯上': () => { light.pulse(5); play('light'); }, '創造天地': 'star', '側耳而聽': 'breath', '睜眼而看': () => { glint(CENTRE, 1.6, -0.3, '#fff0c8', 50); heart(king, { power: 1.3 }).beat(); play('heart'); } });
  await tell(18, 20, { '都扔在火裡': 'fire', '是木頭、石頭': 'thud', '求你救我們': () => { king.face('bow'); play('flute'); }, '惟有你是耶和華': () => { light.pulse(6); play('harp'); } }, { endHold: 3 }); await close();
}

async function backByTheWayYouCame() {
  // 以賽亞把回答送來了。你說你爬上最高的山，砍光了黎巴嫩的樹；上帝說：你坐下、你出門、你發脾氣，我全都知道。我要讓你從原來的路走回去
  palaceRoof({ ...SKY.night }, { mood: 'hold', centre: CENTRE }); const prophet = role('以賽亞', [1, 1.2], { pose: 'up' }), king = role('希西家', [-0.6, -1.4], { pose: 'side', garb: 'sack' }), maid = folk(['maid', [2.4, 3.6], -0.8, 'linen'])[0]; await arrive(CENTRE, '走上夜裡的屋頂');
  await tell(21, 23, { '你既然求我': () => { prophet.named(2.4); prophet.face('side', true); heaven(at(1, 1.2), { rest: 0.4 }).pulse(4); play('light'); }, '向你搖頭': () => { maid.face('side'); bg(tween(2, t => { maid.a.mesh.rotation.z = Math.sin(t * 18) * 0.06; })); play('chime'); }, '以色列的聖者': 'thunder' }, { endHold: 0.6 });
  const forest = await changeScene(() => { land('storm', 'cedars', 'war', { hill: 1.8, grass: 260, flowers: 0, trees: [] }); const trees = [[-3.2, -7], [0.2, -1], [2.6, 4.6], [4.8, 9.6]].map(([phone, wide], index) => new Actor('veg:cedar', at(phone, wide), -3 - index % 2, { scale: fit(0.8, 1) })), car = new Actor('chariot', at(-4, -9), -0.9, { scale: 0.62 }), king2 = role('亞述王', [-3.2, -7.6], { pose: 'side', z: -0.7 }); standBy(CENTRE); return { trees, car, king2 }; });
  await tell(24, 27, { '戰車上山頂': () => { forest.king2.named(2.4); forest.king2.sp = 1.6; bg(walkTo(forest.king2, at(1, 1.4), -0.7)); bg(tween(3, t => { forest.car.p.x = lerp(at(-4, -9), at(0, 0), t); })); play('rumble'); }, '要砍伐': () => { [1, 2].forEach((which, index) => later(index * 0.7, () => { const tree = forest.trees[which]; bg(tween(1, t => { tree.mesh.rotation.z = (which === 1 ? -1.4 : 1.4) * t * t; }).then(() => { stirDust(tree.p.x, 30, 4); play('thud'); })); play('crack'); })); }, '踏乾埃及': 'step', '我早先所做的': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '像野草': 'wind' });
  await tell(28, 29, { '我都知道': () => { forest.king2.face('up'); play('breath'); }, '鉤上你的鼻子': () => { const cordEnd = () => [forest.king2.p.x, forest.king2.p.y + 1.3, forest.king2.p.z + 0.1]; cord(() => [at(-7, -14), 6, -1], cordEnd, { thick: 0.05, slack: 0.4, colour: '#ffe2a0' }); play('clang'); }, '從原路轉回去': () => { forest.king2.sp = 2; bg(walkTo(forest.king2, at(-11, -19), -0.7, true)); play('step'); } }, { endHold: 2.8 }); await close();
}

async function rootDownwardFruitUpward() {
  // 上帝給他們一個記號：今年吃自己長出來的，明年也是，第三年就可以種、可以收了。剩下的人像一棵樹，根往下扎，果子往上結
  vineyard({ ...SKY.dawn }, { start: CENTRE - 10, from: -9, to: 30, mood: 'rest' }); const family = folk(['father', [-0.6, -1.6], -0.7, 'ochre'], ['mother', [0.4, 0], -0.8, 'teal'], ['boy', [1.1, 1.2], -0.5, 'sky', 0.72]), sprouts = Array.from({ length: fit(8, 15) }, (_, index) => thing('crop', [-3.4 + index * 0.95, -6.8 + index * 1], -0.1 - index % 2 * 0.4, { scale: 0.8 })); await arrive(CENTRE, '走進清早的田');
  await tell(30, 32, { '一個證據': 'light', '自生的': () => { sprouts.forEach((sprout, index) => later(index * 0.1, () => { bg(tween(5, t => { sprout.u.uFrame.value = Math.min(3, Math.floor(t * 4)); })); })); play('rise'); }, '栽植葡萄園': () => { family.forEach(person => person.face('side')); play('chime'); }, '往下扎根': () => { play('rumble'); for (let i = 0; i < 30; i++) later(i * 0.05, () => glint(CENTRE + (R() - 0.5) * fit(8, 17), 0.8, -0.6, '#e8c890', 3)); }, '向上結果': () => { petals(40, CENTRE, 18, ['#ffe8a0', '#c8f0a0', '#ffffff']); family.forEach(person => person.face('up')); play('harp'); }, '熱心必成就': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); } }, { endHold: 0.7 });
  const city = await changeScene(() => { land('dusk', 'salem', 'still', { hill: 1, grass: 420, flowers: 0.2, trees: ['olive', 'olive'], stars: 0.6 }); farTown(at(2.2, 4.4), -7.6, { scale: fit(0.62, 0.84), wings: 2, seed: 44 }).light(1); standBy(CENTRE); return {}; }); void city;
  await tell(33, 35, { '不得來到這城': () => { arrowsBreak([at(-7, -14), 4, -3], [at(-0.6, -0.6), 2.4, -4], fit(4, 7)); play('wind'); }, '從那條路回去': 'step', '必保護拯救這城': () => { wingsOfLight(at(2.2, 4.4), -5, { wide: fit(5, 9), high: fit(6, 5.4) }); play('light'); play('harp'); } }, { endHold: 3 }); await close();
}

async function heReturnedHome() {
  // 夜裡，一道光走過亞述的營。清早有人起來一看，營裡靜悄悄的。西拿基立就帶著剩下的人，從原來的路回去了
  saulsCamp({ ...SKY.deepnight, place: 'salem', hemiI: 0.72 }, { place: 'salem', tents: fit(4, 6) }); setMood('still'); const sentries = army('assyria', fit(3, 6), at(-1, -3), { spacing: fit(1.5, 1.9), z: -1 }), light = heaven(CENTRE, { rest: 0.1, width: 1.2 }); await arrive(CENTRE, '走到夜裡的營邊');
  await tell(36, 36, { '耶和華的使者出去': () => { light.pulse(5); play('light'); setMood('silent'); bg(fade(0.94, 1.8)); }, '十八萬五千人': () => { sentries.forEach(person => { person.a.mesh.visible = false; person.weapon?.remove?.(); }); }, '清早有人起來': () => { skyTo('dawn', 0.2); bg(fade(0, 3)); play('wind'); } }, { endHold: 1.4 });
  await tell(37, 37, { '就拔營回去': () => { const king = mounted('assyrianking', 'crimson', at(3.6, 6), -0.8, { beast: 'horse', sp: 2.4, flip: true }); callOut(king.rider, '西拿基立', 2.4); bg(king.go(at(-13, -23))); play('step'); } }, { endHold: 0.6 });
  const shrine = await changeScene(() => { stoneHall({ hemi: '#c0a8a8' }, { mood: 'grief', lamp: at(1.6, 2) }); new Actor('baal', at(2.6, 4), -2.8, { scale: 0.94 }); const king = role('亞述王', [1.2, 1.8], { pose: 'bow', z: -1.2 }); standBy(CENTRE); return { king }; });
  await tell(38, 38, { '廟裡叩拜': 'low', '用刀殺了他': () => { bg(fade(1, 1)); play('drum'); later(1.8, () => { shrine.king.a.mesh.visible = false; bg(fade(0, 2)); }); }, '接續他作王': () => { play('horn'); lightTree(37, { spot: [-2.4, -5.4], z: -2 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [inSackcloth, theLetterComes, spreadBeforeTheLord, backByTheWayYouCame, rootDownwardFruitUpward, heReturnedHome];
