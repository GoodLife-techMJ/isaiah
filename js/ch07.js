// 以賽亞書第七章：林中的樹；上池的水溝；一個兆頭；蒼蠅和蜂子；荊棘和蒺藜
import { Actor, Beast, G, R, bg, glint, later, lerp, onUpdate, play, tween, wait, wind } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { passingShadow, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { nightRoom, skyTo } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { farTown } from './town.js';
import { inHands, vineyard } from './land.js';
import { cedarPorch, palaceRoof, riverside } from './citadel.js';
import { advance, army, smokeColumn } from './battle.js';

async function likeTreesInTheWind() {
  // 兩個國的王一起帶兵上來，城攻不下，可是城裡的人都嚇壞了。王宮外面的樹被風吹得一直搖，王的心也跟著搖
  land('dust', 'salem', 'war', { hill: 0.9, grass: 320, flowers: 0, trees: ['olive', 'olive'] }); farTown(at(3.4, 7), -9, { scale: fit(0.6, 0.8), seed: 4 }); const kings = [role('亞蘭王', [-3.4, -7], { pose: 'side', label: '利汛', z: -0.9 }), role('比加', [-2.5, -5.4], { pose: 'side', z: -0.7 })], host = army('aram', fit(4, 8), at(-8, -15), { z: -1.4, spacing: fit(0.8, 1) }); await arrive(CENTRE, '走到耶路撒冷城外', { mark: at(-5.4, -8.4), reach: [6.1, 10, 8.2] });
  await tell(1, 1, { '亞蘭王利汛': () => { kings[0].named(2.4); kings[0].sp = 1.6; bg(walkTo(kings[0], at(-1, -1.4), -0.9)); play('drum'); }, '以色列王比加': () => { kings[1].named(2.4); kings[1].sp = 1.6; bg(walkTo(kings[1], at(-0.2, 0.2), -0.7)); advance(host, fit(4.4, 8)); }, '不能攻取': () => { play('thud'); kings.forEach(person => person.face('glum')); } }, { endHold: 0.8 });
  const palace = await changeScene(() => { cedarPorch({ ...SKY.storm }, { mood: 'hold' }); const king = role('亞哈斯', [1.6, 2.4], { pose: 'side', left: true }), runner = role('報信的人', [-4, -8], { pose: 'side', z: -0.5 }), men = folk(['judge', [2.8, 4.4], -0.9, 'wool'], ['counsellor', [3.7, 6], -0.8, 'plum']); men.forEach(person => person.face('side', true)); standBy(CENTRE); return { king, runner, men }; });
  await tell(2, 2, { '有人告訴': () => { palace.runner.sp = 4.4; bg(walkTo(palace.runner, at(0.2, 0.6), -0.5).then(() => palace.runner.face('bow'))); play('step'); }, '已經同盟': () => { palace.king.named(2.4); palace.king.face('glum'); play('low'); }, '就都跳動': () => { tremble([palace.king, ...palace.men], 0.05); for (let i = 0; i < 6; i++) later(i * 0.4, () => play('heart')); } }, { endHold: 0.4 });
  await changeScene(() => { land('storm', 'gopher', 'hold', { hill: 0.8, grass: 420, flowers: 0, trees: ['oak', 'oak', 'oak', 'oak'] }); const wood = [[-2.8, -6], [-0.8, -2.4], [1.2, 1.4], [3.2, 5]].map((spot, index) => thing('grandapple:1', spot, -2.4 - index % 2 * 0.8, { scale: fit(0.44, 0.56) })); wood.forEach(tree => { tree.u.uTint.value.set('#1c3020'); }); onUpdate(() => wood.forEach((tree, index) => { tree.mesh.rotation.z = Math.sin(G.time * 3.4 + index) * 0.12 + 0.06; })); standBy(CENTRE); play('wind'); wind(80, 24); later(1.4, () => wind(60, 24)); }); await wait(2.6); await close();
}

async function atTheUpperPool() {
  // 城外的水溝邊，王正在看水夠不夠。先知牽著兒子來找他：你要安靜，不要怕。那兩個王，不過是兩根快燒完、只會冒煙的木頭
  riverside({ ...SKY.gold }, { mood: 'still', wide: 1.8, near: 2.6, place: 'salem', reeds: 6 }); const king = role('亞哈斯', [1.2, 1.8], { pose: 'side', left: true, z: -0.8 }), guard = folk(['officer', [2.4, 3.8], -1, 'iron'], ['scribe', [3.3, 5.4], -0.9, 'sky']), prophet = role('以賽亞', [-5.4, -10], { pose: 'side', z: -0.6 }), son = role('小兒子', [-6.2, -11.2], { pose: 'side', z: -0.4, scale: 0.8, label: '施亞雅述' }); guard.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到上池的水溝邊');
  await tell(3, 4, { '施亞雅述': () => { bg(walkTo(prophet, at(-0.4, -0.6), -0.6)); bg(walkTo(son, at(-1.3, -1.8), -0.4)); prophet.named(2.4); later(1.4, () => son.named(2.6)); play('step'); }, '去迎接': () => { king.named(2.4); }, '謹慎安靜': () => { words(prophet, king, 'kind', { count: 26 }); play('flute'); }, '冒煙的火把頭': () => { [[2.2, 3], [3.4, 5.4]].forEach((spot, index) => later(index * 0.5, () => { const brand = thing('firebrand', spot, 0.2, { scale: fit(0.62, 0.7), hidden: true }); brand.show(0.6, 'crackle'); smokeColumn(brand.p.x, 0.1, { y: 3, rate: 9, height: 0.7, strength: 0.6 }); later(4, () => { vapour(brand.p.x, 3, 0.2, { count: 30 }); brand.u.uTint.value.set('#181414'); play('breath'); }); })); }, '不要心裡膽怯': () => { heart(king, { power: 0.8 }).beat(); play('heart'); } });
  await tell(5, 9, { '設惡謀害你': 'low', '攻破它': 'drum', '主耶和華如此說': () => { heaven(at(-0.4, -0.6), { rest: 0.4 }).pulse(3); play('light'); }, '必立不住': () => { play('thud'); }, '六十五年之內': 'horn', '你們若是不信': () => { prophet.face('side'); king.face('glum'); play('harp'); } }, { hold: 0.4, endHold: 2.4 }); await close();
}

async function theSignImmanuel() {
  // 王不肯求兆頭。先知說，主自己要給你們一個。天上最深的地方亮起一顆星，照著一戶人家：年輕的母親俯身看著搖籃裡的孩子
  palaceRoof({ ...SKY.night }, { mood: 'still', centre: CENTRE, lamps: 14 }); const king = role('亞哈斯', [1.6, 2.6], { pose: 'side', left: true, z: -0.8 }), prophet = role('以賽亞', [-0.6, -1], { pose: 'side', z: -0.6 }); await arrive(CENTRE, '走上王宮的平頂');
  await tell(10, 13, { '求一個兆頭': () => { words(prophet, king, 'good', { count: 20 }); }, '求顯在深處': 'rumble', '求顯在高處': () => { prophet.face('up'); king.face('up'); glint(CENTRE, 7, -4, '#fff0c0', 60); play('star'); }, '我不求': () => { king.face('side'); play('low'); }, '大衛家啊': () => { prophet.face('side'); play('thunder'); } }, { endHold: 0.8 });
  const nursery = await changeScene(() => { nightRoom(CENTRE, { mood: 'rest', bed: 40, lamp: at(-2.6, -5) - CENTRE, dim: 1, extras: false }); const cot = thing('cradle:1', [1.4, 1.8], -0.6, { scale: fit(0.8, 0.9) }), mother = folk(['maid', [0.2, 0.2], -0.8, 'sky'])[0]; mother.face('bow'); const light = heaven(cot.p.x, { rest: 0.2, width: 0.5 }); standBy(CENTRE); return { cot, mother, light }; });
  await tell(14, 16, { '必有童女': () => { play('harp'); nursery.light.pulse(4); }, '以馬內利': () => { callOut(nursery.cot, '以馬內利', 3.4); glint(nursery.cot.p.x, 1.8, -0.4, '#fff4c8', 70); play('chime'); play('light'); }, '　神與我們同在': () => { nursery.mother.face('pray'); }, '吃奶油與蜂蜜': () => { ['milkbowl', 'honeycomb'].forEach((name, index) => thing(name, [2.8 + index * 0.9, 3.6 + index * 1.4], -0.3, { scale: 0.5, hidden: true }).show(0.6)); }, '二王之地': () => { play('wind'); } }, { endHold: 3.4 }); await close();
}

async function fliesAndBees() {
  // 遠遠的地方響起一聲哨音，蒼蠅從埃及飛來，蜂子從亞述飛來，停滿了山谷和石頭縫。一把借來的剃刀，把整片山坡的草都剃光了
  land('dusk', 'wadi', 'war', { hill: 1.5, grass: 460, flowers: 0.1, trees: ['willow', 'olive'] }); const men = folk(['father', [-1.4, -3], -0.7, 'ochre'], ['elder', [-0.5, -1.6], -0.9, 'wool']), rock = thing('boulder:0', [2.4, 4], -2, { scale: fit(0.8, 1) }); void rock; men.forEach(person => person.face('side')); await arrive(CENTRE, '走進山谷');
  const swarm = (art, count, from, tone) => { play(tone); for (let i = 0; i < count; i++) later(R() * 2.4, () => { const bug = new Actor(art, from, -1.4 - R() * 2, { y: 3 + R() * 4, scale: art === 'fly' ? 0.4 : 0.44, sink: 0, shadow: false, flip: from < CENTRE }), goal = [at(-3 + R() * 7, -8 + R() * 17), 1 + R() * 2.4], start = [bug.p.x, bug.p.y]; bg(tween(2.6 + R(), t => { bug.p.x = lerp(start[0], goal[0], t); bug.p.y = lerp(start[1], goal[1], t) + Math.sin(t * 20 + i) * 0.24; })); }); };
  await tell(17, 19, { '亞述王攻擊你': () => { passingShadow({ seconds: 6 }); play('horn'); }, '發嘶聲': () => { play('flute'); }, '江河源頭的蒼蠅': () => { swarm('fly', fit(8, 14), at(-8, -14), 'bees'); }, '亞述地的蜂子': () => { swarm('hornet:0', fit(8, 14), at(8, 14), 'bees'); }, '荊棘籬笆': () => { men.forEach((person, index) => { person.face('glum', index === 0); }); tremble(men, 0.05); } });
  const blade = thing('razor', [-5, -9], 0.2, { scale: 0.9, y: 1.6, hidden: true });
  await tell(20, 20, { '剃頭刀': () => { blade.show(0.6, 'clang'); callOut(blade, '亞述王', 2.4); }, '剃去頭髮': () => { bg(blade.to(at(5, 9), 1.2, 3.4)); for (let i = 0; i < 9; i++) later(i * 0.36, () => { play('scribble'); stirDust(blade.p.x, 14, 1); }); }, '剃淨鬍鬚': () => { skyTo('ash', 2); play('wind'); wind(60, 22); } }, { endHold: 2.6 }); await close();
}

async function briersAndThorns() {
  // 一個人只剩一隻小母牛、兩隻羊，卻天天有奶油和蜂蜜。從前值一千銀子的葡萄園，長滿了荊棘；人要帶著弓箭才敢走進去
  land('morning', 'hebron', 'rest', { hill: 0.8, grass: 480, flowers: 0.3, trees: ['olive', 'fig'] }); const man = folk(['man', [-0.8, -2], -0.7, 'ochre'])[0], cow = new Beast('cowfat', at(1.2, 1.4), -1.1, { s: 0.72 }), ewes = [0, 1].map(index => new Beast('sheep', at(2.6 + index * 0.9, 3.8 + index * 1.5), -0.8, { s: 0.66 })); man.face('side'); await arrive(CENTRE, '走到一戶人家旁邊');
  await tell(21, 22, { '一隻母牛犢': () => { cow.jump(); play('step'); }, '兩隻母綿羊': () => { ewes.forEach(ewe => ewe.jump()); play('sheep'); }, '出的奶多': () => { thing('milkbowl', [0, -0.6], -0.2, { scale: 0.62, hidden: true }).show(0.6, 'splash'); }, '奶油與蜂蜜': () => { thing('honeycomb', [-1.6, -3.4], -0.2, { scale: 0.56, hidden: true }).show(0.6); man.face('sit'); } }, { endHold: 1 });
  const waste = await changeScene(() => { const vines = vineyard({ ...SKY.harvest }, { start: CENTRE - 10, from: -9, to: 30, mood: 'hold', hill: 0.7 }), thorns = [[-2, -5.4], [-0.6, -2.4], [0.9, 0.8], [2.4, 4], [3.8, 7]].map((spot, index) => thing('thornhedge', spot, -1 - index % 2 * 0.5, { scale: fit(0.42, 0.54), hidden: true })), hunter = folk(['youth', [-1.4, -3.6], -0.3, 'moss'])[0]; hunter.face('side'); standBy(CENTRE); return { vines, thorns, hunter }; });
  await tell(23, 25, { '值銀一千': () => { glint(CENTRE, 2.6, -2, '#ffffff', 40); play('clang'); }, '必長荊棘': () => { waste.thorns.forEach((thorn, index) => later(index * 0.3, () => thorn.show(1, 'creak'))); waste.vines.forEach(vine => { vine.u.uTint.value.set('#3c3424'); }); }, '必帶弓箭': () => { inHands(waste.hunter, 'bow', { scale: 0.56 }); }, '不敢上那裡去': () => { waste.hunter.face('side', true); bg(walkTo(waste.hunter, at(-3, -6), -0.3, true)); }, '放牛之處': () => { const ox = new Beast('ox', at(8, 14), -0.3, { s: 0.8, flip: true }); ox.sp = 3; bg(ox.go(at(1.8, 3), -0.3)); }, '踐踏之地': () => { play('sheep'); lightTree(7, { spot: [3.4, 6.6], z: -0.7 }); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [likeTreesInTheWind, atTheUpperPool, theSignImmanuel, fliesAndBees, briersAndThorns];
