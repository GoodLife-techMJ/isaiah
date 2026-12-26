// 以賽亞書第五十三章：乾地的嫩芽；如羊走迷；像羊羔；心滿意足
import { Actor, Beast, bg, glint, later, lerp, plant, play, setMood, tween } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { passAcross } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { cord, stirDust } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { onHead } from './land.js';
import { quake } from './battle.js';

async function aRootOutOfDryGround() {
  // 又乾又裂的地上，冒出一株很小很小的芽，沒有人停下來看它。路邊有一個人，長得很平常，大家經過的時候，都把臉轉開
  land('scorch', 'dryfarm', 'still', { hill: 0.6, grass: 20, flowers: 0, trees: ['stump', 'stump'] }); const sprout = thing('rootsprout:0', [0.6, 0.6], -0.3, { scale: fit(0.8, 0.9) }), servant = folk(['man', [2.4, 4], -0.8, 'dim'])[0]; servant.face('down'); await arrive(CENTRE, '走到乾掉的田裡');
  await tell(1, 2, { '有誰信呢': 'breath', '向誰顯露': 'wind', '生長如嫩芽': () => { sprout.setArt('rootsprout:1'); glint(sprout.p.x, 1.4, -0.1, '#d8ffa8', 24); play('chime'); }, '出於乾地': () => { stirDust(sprout.p.x, 12, 1.4); play('low'); }, '羨慕他': () => { passAcross([['wealthy', 'purple'], ['lady', 'rose'], ['youth', 'moss']], { speed: 2.6, gap: 1.4, z: 0.3 }); play('step'); } });
  await tell(3, 3, { '被人厭棄': () => { servant.face('glum'); play('flute'); }, '常經憂患': 'low', '掩面不看': () => { const passing = folk(['man', [5, 10], -0.2, 'ochre'], ['woman', [6, 11.6], -0.3, 'plum']); passing.forEach(person => { person.sp = 2; bg(walkTo(person, at(-9, -17), person.p.z, true)); }); play('step'); }, '也不尊重他': () => { setMood('silent'); play('wind'); } }, { endHold: 3.4 }); await close();
}

async function likeSheepGoneAstray() {
  // 他背著一個好重好重的包袱，走得很慢。我們以為那是他自己的；後來才看見，上面寫的是我們的名字。羊一隻一隻走散了，各走各的路
  land('dusk', 'ridge', 'grief', { hill: 1.4, grass: 260, flowers: 0, trees: ['stump', 'olive'] }); const servant = folk(['man', [-1, -3], -0.6, 'dim'])[0], load = onHead(servant, 'sack', { scale: 0.74, dy: 1.44 }), others = folk(['man', [1.6, 2.4], -1, 'ochre'], ['mother', [2.5, 4], -1.1, 'teal'], ['youth', [3.4, 5.6], -1, 'moss']); load.mat.color.set('#5c5060'); servant.sp = 0.6; servant.face('side'); others.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到背著重擔的人旁邊');
  await tell(4, 5, { '擔當我們的憂患': () => { bg(walkTo(servant, at(0.6, 0.4), -0.6)); play('step'); }, '背負我們的痛苦': () => { others.forEach((person, index) => later(index * 0.4, () => { const stone = new Actor('smoothstone', person.p.x, -0.6, { y: 1.4, scale: 0.36, sink: 0, shadow: false }); stone.mat.color.set('#5c5060'); bg(tween(1.6, t => { stone.p.x = lerp(person.p.x, servant.p.x, t); stone.p.y = 1.4 + Math.sin(t * Math.PI) * 1.2 + t * 0.6; }).then(() => { stone.remove(); play('thud'); })); })); }, '以為他受責罰': 'low', '哪知他': () => { others.forEach(person => person.face('down')); play('breath'); }, '為我們的罪孽壓傷': () => { servant.face('bow'); play('thud'); }, '我們得平安': () => { others.forEach((person, index) => later(index * 0.3, () => { heart(person, { power: 1.2 }).beat(); person.face('up'); })); play('harp'); }, '我們得醫治': () => { heaven(at(2.4, 4), { rest: 0.4 }).pulse(4); play('light'); } }, { endHold: 0.7 });
  const hills = await changeScene(() => { land('mist', 'wadi', 'still', { hill: 1.8, grass: 340, flowers: 0, trees: ['stump', 'acacia'] }); const flock2 = [[-1.4, -4, -1.2], [0, -0.6, -2.4], [1.4, 2.2, -0.8], [2.6, 5, -2], [3.6, 8, -1.2]].map(([phone, wide, z], index) => new Beast('sheep', at(phone, wide), z, { s: 0.8, flip: index % 2 === 0 })); standBy(CENTRE); return { flock2 }; });
  await tell(6, 6, { '如羊走迷': () => { hills.flock2.forEach((sheep, index) => { sheep.sp = 1.2; bg(sheep.go(sheep.p.x + (index % 2 ? 1 : -1) * fit(3, 7), sheep.p.z - 0.6 + index % 3 * 0.5)); }); play('step'); }, '偏行己路': 'wind', '歸在他身上': () => { const alone = folk(['man', [0.8, 0.8], -0.5, 'dim'])[0]; alone.appear(1.4); alone.face('bow'); play('thud'); later(0.6, () => play('low')); } }, { endHold: 3.6 }); await close();
}

async function likeALamb() {
  // 一隻小羊，被人牽著走，一聲也沒有叫。後來，小羊不見了，路上只剩一條繩子。遠遠的石壁上，有一塊石頭，關上了
  land('ash', 'moriah', 'still', { hill: 1.4, grass: 240, flowers: 0, trees: ['olive', 'stump'] }); const lamb = new Beast('sheep', at(-0.4, -1.8), -0.6, { s: 0.66 }), leader = shades([['man', at(0.8, 0.4), -0.7]], { colour: '#6c6470' })[0], rope = cord(() => [leader.p.x - 0.2, 1.3, -0.6], () => [lamb.p.x + 0.5, 1.2, -0.5], { thick: 0.05, slack: 0.3 }); lamb.sp = 0.7; leader.sp = 0.7; leader.face('side'); void rope; await arrive(CENTRE, '走到一隻小羊旁邊');
  await tell(7, 8, { '卻不開口': () => { setMood('silent'); play('breath'); }, '像羊羔': () => { bg(walkTo(leader, at(3.4, 6), -0.7)); bg(lamb.go(at(2.2, 4), -0.6)); play('step'); }, '手下無聲': 'wind', '他被奪去': () => { bg(tween(2.4, t => { lamb.a.mesh.material.opacity = 1 - t; })); lamb.a.mesh.material.transparent = true; later(2.4, () => { lamb.a.mesh.visible = false; }); leader.leave(2.4); play('low'); }, '是因我百姓': () => { play('flute'); } }, { endHold: 1 });
  const garden = await changeScene(() => { land('dusk', 'judea', 'still', { hill: 1.2, grass: 340, flowers: 0.1, trees: ['olive', 'cypress'] }); const tomb = thing('opentomb', [2.2, 3.8], -2.4, { scale: fit(0.76, 0.96) }), stone = thing('boulder:0', [4.4, 8], -1.2, { scale: fit(0.5, 0.62) }), woman = folk(['widow', [-0.4, -1.4], -0.6, 'plum'])[0]; woman.face('glum'); standBy(CENTRE); return { tomb, stone, woman }; });
  await tell(9, 9, { '沒有詭詐': 'breath', '與財主同葬': () => { bg(garden.stone.to(at(2.2, 3.8), garden.stone.p.y, 2.4)); bg(tween(2.4, t => { garden.stone.mesh.rotation.z = t * 3; })); play('rumble'); later(2.4, () => { play('thud'); quake(0.14); setMood('silent'); weep(garden.woman, 6); }); } }, { endHold: 4 }); await close(2);
}

async function heShallBeSatisfied() {
  // 夜很長。然後，天亮了。那株小小的芽結了好多籽，落在地上，又長出一大片。他看見了，心裡滿滿的，好滿足。剛才背著的包袱，已經不見了
  land('deepnight', 'dryfarm', 'still', { hill: 0.6, grass: 60, flowers: 0, trees: ['olive', 'olive'], stars: 0.6 }); const sprout = thing('rootsprout:1', [0.6, 0.6], -0.6, { scale: fit(0.84, 0.94) }), light = heaven(at(0.6, 0.6), { rest: 0.2 }); await arrive(CENTRE, '走回那株嫩芽旁邊');
  const more = Array.from({ length: fit(7, 13) }, (_, index) => thing('rootsprout:2', [-3 + index * 0.95, -7 + index * 1.15], -1.4 - index % 3 * 0.8, { scale: 0.7, hidden: true })), servant = folk(['man', [1.6, 2.4], -0.5, 'linen'])[0]; servant.a.u.uBirth.value = 0.001;
  await tell(10, 10, { '將他壓傷': () => { play('low'); sprout.mesh.rotation.z = 0.5; }, '贖罪祭': 'flute', '必看見後裔': () => { skyTo('dawn', 6); bg(tween(2, t => { sprout.mesh.rotation.z = 0.5 * (1 - t); })); light.pulse(6); play('light'); setMood('light'); later(1.4, () => { sprout.setArt('rootsprout:2'); play('chime'); }); }, '延長年日': () => { more.forEach((plant, index) => later(index * 0.24, () => { plant.show(0.6); if (index % 3 === 0) play('pop'); })); }, '亨通': 'harp' });
  const saved = folk(['cushite', [-1.9, -3.4], -0.5, 'saffron'], ['mother', [-1.1, -2.2], -0.6, 'teal'], ['elder', [3.2, 5.4], -0.6, 'wool'], ['persian', [4, 7], -0.5, 'azure'], ['boy', [-0.4, -1], -0.4, 'sky', 0.72]); saved.forEach(person => { person.a.u.uBirth.value = 0.001; });
  await tell(11, 12, { '便心滿意足': () => { servant.appear(2); servant.face('down'); light.pulse(6); heart(servant, { power: 1.8 }).beat(); play('light'); tune([0, 4, 7, 9, 12, 16], 0.5); skyTo('gold', 4); }, '得稱為義': () => { saved.forEach((person, index) => later(index * 0.3, () => { person.appear(1); person.face('up'); heart(person, { power: 1 }).beat(); play('pop'); })); }, '與位大的同分': 'horn', '將命傾倒': () => { play('flute'); }, '擔當多人的罪': 'low', '為罪犯代求': () => { servant.face('pray'); play('harp'); later(0.6, () => lightTree(53, { spot: [4.8, 10.4], z: -2.8 })); } }, { endHold: 8 }); await close(2.6);
}

export const SCENES = [aRootOutOfDryGround, likeSheepGoneAstray, likeALamb, heShallBeSatisfied];
