// 以賽亞書第五十八章：垂頭像葦子；分餅給人；早晨的光；澆灌的園子；安息日
import { Actor, R, bg, later, play, setMood } from './kit.js';
import { greatLight, lightTree } from './isaiahstage.js';
import { flowerField } from './garden.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, raise, role, sparks, thing, words } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { home, village } from './town.js';
import { inHands, onHead } from './land.js';
import { templeCourt } from './temple.js';

async function headsBowedLikeReeds() {
  // 他們穿麻布，撒灰，把頭低得像彎掉的蘆葦：上帝啊，我們餓著肚子，祢怎麼沒看見？可是一轉身，就跟別人打架，逼工人不停做工
  templeCourt(SKY.gold, { stage: 4, centre: at(3, 5.4), pillars: true, mood: 'hold' }); const fasting = folk(['wealthy', [-0.4, -1.4], -0.6, 'sack'], ['judge', [0.6, 0.2], -0.7, 'sack'], ['man', [1.5, 1.8], -0.6, 'sack']), worker = folk(['youth', [3, 5], -0.9, 'dim'])[0], prophet = role('以賽亞', [-2, -4.8], { pose: 'side' }); fasting.forEach(person => person.face('bow')); worker.face('dig'); await arrive(CENTRE, '走進聖殿的院子');
  await tell(1, 3, { '大聲喊叫': () => { prophet.named(2.2); prophet.face('up'); play('horn'); }, '天天尋求我': 'breath', '你為何不看見': () => { fasting.forEach(person => person.face('up')); play('flute'); }, '為你們做苦工': () => { fasting[2].face('side'); words(fasting[2], worker, 'harsh', { count: 18 }); play('dig'); vapour(worker.p.x, 1.4, 0, { count: 10 }); } });
  await tell(4, 5, { '互相爭競': () => { fasting[0].face('side'); fasting[1].face('side', true); tremble(fasting.slice(0, 2), 0.08); play('clang'); }, '聽聞於上': 'thunder', '垂頭像葦子': () => { const reed = thing('bentreed:0', [2.2, 3], -0.3, { scale: 0.66, hidden: true }); reed.show(0.8, 'breath'); fasting.forEach(person => person.face('bow')); }, '所悅納的日子嗎': () => { prophet.face('glum'); play('low'); } }, { endHold: 2.8 }); await close();
}

async function shareYourBread() {
  // 上帝喜歡的禁食，是這樣的：把綁人的繩子解開，把肩上的軛折斷；把自己的餅分一半，給餓的人；開門讓沒有家的人進來；看見有人冷，把外衣給他
  village({ ...SKY.dusk, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'hold', spacing: 5.8 }); lampOn([3.2, 5.8], -2.2, { lit: true }); const giver = folk(['father', [1.8, 2.6], -0.7, 'azure'])[0], bound = folk(['youth', [0.6, 0.4], -0.6, 'dim'])[0], hungry = folk(['widow', [-1.4, -4], -0.6, 'dim'], ['boy', [-2.1, -5.2], -0.5, 'dim', 0.72]), yoke = onHead(bound, 'yoke', { scale: 0.6, dy: 1.3 }); giver.face('side', true); bound.face('bow'); hungry.forEach(person => person.face('glum')); await arrive(CENTRE, '走進傍晚的街上');
  await tell(6, 6, { '我所揀選的禁食': () => { heaven(at(1.2, 1.4), { rest: 0.4 }).pulse(4); play('light'); }, '軛上的索': () => { bg(walkTo(giver, at(1.3, 1.6), -0.6, true)); play('step'); }, '折斷一切的軛': () => { yoke.remove?.(); play('crash'); const half = thing('yoke', [0.2, -0.2], -0.3, { scale: 0.5 }); half.tip(0.5, 0.3); bound.garb = 'moss'; bound.face('up'); heart(bound, { power: 1.3 }).beat(); setMood('light'); } });
  await tell(7, 7, { '把你的餅分給': () => { hungry.forEach((person, index) => { person.sp = 1.8; bg(walkTo(person, at(-0.4 - index * 0.7, -1 - index * 1.1), person.p.z)); }); later(1.4, () => { hungry.forEach(person => { inHands(person, 'bread', { scale: 0.4 }); play('pop'); }); }); }, '接到你家中': () => { play('creak'); giver.face('side'); hungry.forEach((person, index) => bg(walkTo(person, at(2.2 - index * 0.7, 3.6 - index * 1.1), -0.9))); play('step'); }, '給他衣服': () => { hungry[0].garb = 'plum'; hungry[1].garb = 'sky'; play('chime'); }, '顧恤自己': () => { [giver, ...hungry].forEach(person => heart(person, { power: 1.2 }).beat()); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function lightLikeTheDawn() {
  // 那時候，你的光就會像早晨一樣亮起來。你叫一聲，祂就說：我在這裡！連最黑的地方，也變得像中午
  land('deepnight', 'judea', 'still', { hill: 1.2, grass: 420, flowers: 0.4, trees: ['oak', 'olive'], stars: 0.8 }); const giver = folk(['father', [0.6, 0.4], -0.6, 'azure'], ['widow', [1.6, 2], -0.7, 'plum'], ['boy', [-0.2, -0.8], -0.5, 'sky', 0.74]), dawn = greatLight(at(1, 3), { z: -13, wide: fit(18, 36), high: fit(14, 11) }); giver.forEach(person => person.face('up')); await arrive(CENTRE, '走到天亮前的山坡');
  await tell(8, 9, { '早晨的光': () => { bg(dawn.to(0.6, 4)); sunrise(5); skyTo('dawn', 4); play('light'); play('bird'); }, '速速發明': 'chime', '作你的後盾': 'horn', '耶和華必應允': () => { giver[0].face('pray'); play('breath'); }, '我在這裡': () => { heaven(at(0.6, 0.4), { rest: 0.6 }).pulse(6); heart(giver[0], { power: 1.5 }).beat(); play('harp'); } });
  await tell(10, 10, { '發憐憫': () => { giver.forEach(person => heart(person, { power: 1 }).beat()); play('heart'); }, '在黑暗中發現': 'light', '變如正午': () => { skyTo('noon', 3); bg(dawn.to(1, 3)); play('horn'); giver.forEach(person => person.face('pray')); } }, { endHold: 3.2 }); await close();
}

async function aWateredGarden() {
  // 乾掉的地方，有了泉水，變成花園。倒了好多年的牆，有人一塊一塊補起來；大家叫他：補破口的人
  land('scorch', 'ridge', 'still', { hill: 1, grass: 60, flowers: 0, trees: ['stump', 'olive'] }); const pool = thing('stonepool', [0.8, 0.8], -1.6, { scale: fit(0.6, 0.8), hidden: true }), flowers = flowerField({ kinds: ['rose', 'white', 'purple'], count: fit(120, 220), depth: [-5, -0.8], open: 0, grown: 0 }), builder = folk(['mason', [-1.2, -3.2], -0.5, 'ash'], ['father', [2.8, 5], -0.6, 'ochre'], ['maid', [1.9, 3], -0.4, 'rose']); builder.forEach(person => person.face('down')); await arrive(CENTRE, '走到乾乾的空地');
  await tell(11, 11, { '時常引導你': () => { heaven(at(0.8, 0.8), { rest: 0.4 }).pulse(4); play('light'); }, '骨頭強壯': () => { builder.forEach(person => heart(person, { power: 1 }).beat()); play('heart'); }, '澆灌的園子': () => { pool.show(1.2, 'splash'); skyTo('morning', 4); bg(flowers.grow(1, 2)); later(1, () => bg(flowers.bloom(1, 3))); play('rise'); setMood('life'); }, '不絕的泉源': () => { for (let i = 0; i < 50; i++) later(i * 0.06, () => sparks().emit({ x: pool.p.x + (R() - 0.5) * 1.4, y: 1.1, z: -1.3, vx: (R() - 0.5) * 2, vy: 2.6 + R(), life: 0.9, size: 0.08, color: '#b8ecff', bright: 1.8 })); play('bigsplash'); } });
  const walls = [[-3.6, -8.4], [3.8, 9]].map(([phone, wide]) => { const wall = new Actor('courtwall', at(phone, wide), -3.4, { y: 0.72, scale: fit(0.46, 0.62), sink: 0, shadow: false }); wall.mesh.visible = false; return wall; });
  await tell(12, 12, { '久已荒廢之處': () => { builder.forEach((person, index) => person.face(index % 2 ? 'smith' : 'dig')); play('dig'); }, '累代的根基': () => { walls.forEach((wall, index) => later(index * 0.6, () => { bg(raise(wall, 1.8)); })); for (let i = 0; i < 4; i++) later(i * 0.4, () => play('thud')); }, '補破口的': () => { callOut(builder[0], '補破口的', 2.6); builder[0].face('up'); play('horn'); }, '與人居住的': () => { builder.forEach(person => person.face('up')); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function theSabbathADelight() {
  // 安息日到了，把工作放下，不急著走自己的路。一家人坐在一起，點上燈，心裡好高興
  home({ hemiI: 0.96, keyI: 0.86 }, { centre: CENTRE, table: true, family: false, mood: 'rest', door: 24, lamps: [at(-2.8, -5.4), at(3.6, 7)] }); const family = folk(['mother', [0, -0.6], -0.6, 'teal'], ['father', [1.4, 2], -0.7, 'azure'], ['girl', [2.3, 3.6], -0.5, 'sun', 0.72], ['boy', [-0.9, -2.2], -0.5, 'sky', 0.7], ['crone', [3.2, 5.2], -0.7, 'wool']); family.forEach(person => person.face('down')); await arrive(CENTRE, '走進安息日的家裡');
  await tell(13, 14, { '掉轉': 'step', '為可喜樂的': () => { family.forEach((person, index) => later(index * 0.2, () => heart(person, { power: 1.1 }).beat())); tune([0, 4, 7, 9, 7, 4], 0.4); }, '為可尊重的': 'chime', '自己的私話': 'breath', '以耶和華為樂': () => { family.forEach(person => person.face('up')); heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); }, '乘駕地的高處': 'horn', '雅各的產業': () => { play('harp'); lightTree(58, { spot: [-3.2, -7.6], z: -2.2 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [headsBowedLikeReeds, shareYourBread, lightLikeTheDawn, aWateredGarden, theSabbathADelight];
