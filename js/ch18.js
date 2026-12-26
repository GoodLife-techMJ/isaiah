// 以賽亞書第十八章：翅膀的響聲、蒲草船；安靜觀看；奉到錫安山
import { Actor, G, R, bg, later, lerp, onUpdate, petals, play, tween } from './kit.js';
import { holyMount, lightTree, signalFlag } from './isaiahstage.js';
import { nileRiver } from './isaiahlands.js';
import { mistBank } from './undersun.js';
import { CENTRE, at, fit, folk, land, role, sparks, thing } from './proverbstage.js';
import { shadeBeasts, skyTo } from './psalmthings.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { inHands, vineyard } from './land.js';
import { head } from './handy.js';

async function boatsOfPapyrus() {
  // 尼羅河的上游，空氣裡都是翅膀的聲音。幾條蒲草船從水面上滑過來，船上站著又高又黑的使者。山上的旗子立起來，號角響了
  const river = nileRiver(SKY.gold, { mood: 'land', near: 0.8, wide: 9 }); river.pillar.mesh.visible = false; river.stones.forEach(stone => { stone.mesh.visible = false; }); const boats = [[-7, -13, -3.4], [-9, -17, -5.4]].map(([phone, wide, z]) => { const boat = new Actor('papyrusboat', at(phone, wide), z, { y: 0, scale: fit(0.7, 0.8), sink: 0, shadow: false }), rower = folk(['cushite', [0, 0], z + 0.05, 'sun', 1])[0]; rower.face('side'); onUpdate(() => { boat.p.y = Math.sin(G.time * 1.6 + z) * 0.07; rower.p.x = boat.p.x; rower.p.y = boat.p.y + 0.9; }); boat.rower = rower; return boat; }), prophet = role('以賽亞', [-1.6, -3.8], { pose: 'side', z: 0.4 }); await arrive(CENTRE, '走到古實的河邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(1, 2, { '翅膀刷刷': () => { play('bees'); for (let i = 0; i < fit(14, 26); i++) sparks().emit({ x: CENTRE + (R() - 0.5) * fit(9, 22), y: 1.6 + R() * 4, z: -2 - R() * 4, vx: (R() - 0.5) * 2, vy: (R() - 0.5), life: 4, size: 0.1, color: '#f0e8c0', bright: 1.4, sw: 2.4 }); }, '坐蒲草船': () => { boats.forEach((boat, index) => { bg(tween(9, t => { boat.p.x = lerp(at(-7 - index * 2, -13 - index * 4), at(2.4 - index * 2, 5 - index * 5), t); })); }); play('wstep'); }, '你們快行的使者': () => { prophet.named(2.4); play('horn'); }, '高大光滑的民': 'drum', '有江河分開': 'splash' });
  const flag = signalFlag([4.4, 9], -11, { scale: fit(0.5, 0.6), y: 1, hidden: true });
  await tell(3, 3, { '一切的居民': () => { prophet.face('up'); }, '豎立大旗': () => { flag.raise(1.2); }, '吹角的時候': () => { play('horn'); later(0.8, () => play('horn')); } }, { endHold: 2.8 }); await close();
}

async function likeDewInTheHeat() {
  // 全世界都很吵，天上卻很安靜。日頭清清楚楚地照著，早晨的露水停在葡萄葉上。葡萄還沒熟，枝子就被剪下來，留給天上的鳥
  vineyard({ ...SKY.noon }, { start: CENTRE - 10, from: -9, to: 30, mood: 'still', hill: 1.2 }); const bunches = [[-0.6, -1.4], [1, 1.4], [2.6, 4.2]].map((spot, index) => thing('wildgrapes:' + (index % 2), spot, -1.4, { scale: fit(0.5, 0.6), y: 2.4 })), gardener = folk(['man', [-1.8, -4.4], -0.7, 'moss'])[0]; gardener.face('side'); await arrive(CENTRE, '走進安靜的葡萄園');
  await tell(4, 4, { '我要安靜': () => { heaven(CENTRE, { rest: 0.4 }).pulse(5); play('breath'); }, '日光中的清熱': () => { play('light'); }, '露水的雲霧': () => { const mist = mistBank(0.6, -1.2, { wide: fit(6, 11), high: 1.4, k: 0 }); mist.to?.(0.8, 2); later(4, () => mist.to?.(0, 2)); play('flute'); } });
  await tell(5, 6, { '花開已謝': () => { petals(30, CENTRE, 12); }, '用鐮刀削去': () => { inHands(gardener, 'sicklehook', { scale: 0.44 }); bg(walkTo(gardener, at(0.4, 0.8), -0.7)); bunches.forEach((bunch, index) => later(0.8 + index * 0.7, () => { play('scribble'); bg(bunch.to(bunch.p.x, 0.76, 0.5)); })); }, '蔓延的枝條': 'crack', '山間的鷙鳥': () => { [0, 1, 2].forEach(index => later(index * 0.5, () => glide('greateagle', [at(7, 13), 6 + index * 0.5, -3], [at(-7, -13), 4 + index * 0.6, -4], { seconds: 4.4, scale: 0.4 }))); play('bird'); gardener.face('up'); }, '冬天': () => { skyTo('mist', 3); shadeBeasts('fox', [[at(3.4, 6.4), -1.6]], { scale: 0.8 }); play('wind'); } }, { endHold: 2.8 }); await close();
}

async function giftsToMountZion() {
  // 很遠很遠的地方來的人，背著禮物，走過沙漠，走過河，一直走到錫安山腳下，把禮物放在地上，抬頭看
  land('dusk', 'salem', 'light', { hill: 0.8, grass: 380, flowers: 0.3, trees: ['olive', 'olive'], stars: 0.6 }); const mount = holyMount([2.8, 5.4], -9, { scale: fit(0.7, 0.9) }), tall = folk(...[0, 1, 2, 3].slice(0, fit(3, 4)).map(index => ['cushite', [-6 - index * 1.1, -11 - index * 1.8], -0.6 - index % 2 * 0.4, ['sun', 'saffron', 'crimson', 'teal'][index], 1.16])), gifts = tall.map((person, index) => head(person, ['spicejars', 'tusks', 'gemchest', 'goldchest'][index], { scale: 0.34, dy: 2.1 })); await arrive(CENTRE, '走到錫安山腳下');
  tall.forEach((person, index) => { person.sp = 2; bg(walkTo(person, at(1.4 - index * 1, 2.4 - index * 1.7), person.p.z)); });
  await tell(7, 7, { '高大光滑的民': () => { play('drum'); callOut(tall[0], '古實人', 2.4); }, '有江河分開': 'step', '將禮物奉給': () => { mount.shine(4); later(1, () => { tall.forEach((person, index) => later(index * 0.4, () => { if (gifts[index]?.mesh) gifts[index].mesh.visible = false; const box = thing(['spicejars', 'tusks', 'gemchest', 'goldchest'][index], 0, 0, { scale: 0.44, hidden: true }); box.p.x = person.p.x + 0.8; box.show(0.5, 'thud'); person.face('bow'); })); }); play('horn'); }, '安置他名的地方': () => { later(1.6, () => { tall.forEach(person => person.face('up')); play('harp'); lightTree(18, { spot: [-2, -5.4], z: -2 }); }); } }, { endHold: 8 }); await close(2);
}

export const SCENES = [boatsOfPapyrus, likeDewInTheHeat, giftsToMountZion];
