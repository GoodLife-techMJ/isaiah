// 以賽亞書第三十五章：玫瑰開花；跳躍像鹿；聖路
import { R, bg, glint, groundAt, later, lerp, onUpdate, petals, play, setMood } from './kit.js';
import { holyMount, lightTree } from './isaiahstage.js';
import { flowerField, gazelle } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, sparks, thing, words } from './proverbstage.js';
import { way } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';

async function theDesertBlossoms() {
  // 還是同一片沙漠，可是有一朵花開了，又一朵，接著一整片都開了。一個沒有力氣的老人，手慢慢舉起來；發抖的膝蓋，也站穩了
  land('dust', 'negev', 'still', { hill: 0.7, grass: 60, flowers: 0, trees: ['stump', 'acacia'] }); const flowers = flowerField({ kinds: ['rose', 'white'], count: fit(120, 220), depth: [-5.4, -1.2], size: [0.3, 0.5], open: 0, grown: 0 }), weak = folk(['elder', [0.4, 0], -0.4, 'dim'])[0], afraid = folk(['maid', [1.6, 2], -0.5, 'dim'], ['boy', [2.4, 3.2], -0.4, 'dim', 0.74]); weak.face('bow'); afraid.forEach(person => person.face('glum')); await arrive(CENTRE, '走進乾旱的曠野');
  await tell(1, 2, { '必然歡喜': 'chime', '像玫瑰開花': () => { bg(flowers.grow(1, 2.4)); later(1.4, () => bg(flowers.bloom(1, 3.4))); play('rise'); skyTo('morning', 5); setMood('life'); }, '樂上加樂': () => { petals(60, CENTRE, 18, ['#ffd0dc', '#ffffff', '#ffe8a8']); tune([0, 4, 7, 9, 12, 9, 12], 0.3); }, '看見耶和華的榮耀': () => { heaven(CENTRE, { rest: 0.5 }).pulse(5); play('light'); } });
  await tell(3, 4, { '軟弱的手': () => { weak.face('pray'); heart(weak, { power: 1.2 }).beat(); play('heart'); }, '膝穩固': () => { weak.face('up'); play('rise'); }, '不要懼怕': () => { bg(walkTo(weak, at(1, 1), -0.4)); words(weak, afraid[0], 'kind', { count: 20 }); play('flute'); }, '他必來拯救': () => { afraid.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('horn'); } }, { endHold: 3 }); await close();
}

async function leapLikeADeer() {
  // 看不見的人睜開眼睛，聽不見的人轉過頭。拄著拐杖的人把拐杖一丟，跟著小鹿一起跳！沙漠裡，水一直冒出來
  land('morning', 'elim', 'pipe', { hill: 0.7, grass: 320, flowers: 0.5, trees: ['palm', 'palm'] }); const pool = thing('stonepool', [2.6, 5], -1.8, { scale: fit(0.7, 1), hidden: true }), blind = folk(['elder', [-1.4, -4], -0.6, 'dim'])[0], deaf = folk(['girl', [-0.5, -2.4], -0.5, 'dim', 0.74])[0], lame = folk(['man', [0.6, -0.4], -0.4, 'dim'])[0], mute = folk(['youth', [1.6, 1.8], -0.5, 'dim'])[0], stick = holding(lame, 'crutch', { scale: 0.6 }), deer = gazelle([3.4, 6.6], -0.8, { flip: true }); lame.face('glum'); await arrive(CENTRE, '走到棕樹旁邊');
  await tell(5, 6, { '瞎子的眼': () => { blind.face('up'); blind.garb = 'wool'; glint(blind.p.x, 1.9, -0.3, '#ffffff', 50); play('light'); }, '聾子的耳': () => { deaf.face('side'); deaf.garb = 'sun'; glint(deaf.p.x, 1.4, -0.3, '#ffe8b0', 40); play('chime'); }, '跳躍像鹿': () => { stick.remove?.(); lame.garb = 'ochre'; lame.face('pray'); const home = lame.p.x; let jump = 0; onUpdate(dt => { jump += dt; lame.p.y = groundAt(lame.p.x, lame.p.z) + Math.abs(Math.sin(jump * 4)) * 0.7; lame.p.x = home + Math.sin(jump * 0.9) * fit(0.6, 1.1); }); deer.leap([[at(2, 3.6)], [at(3.4, 6.4)], [at(2.2, 4)], [at(3.6, 7)]]); play('pop'); }, '必能歌唱': () => { mute.garb = 'sky'; mute.face('up'); tune([0, 2, 4, 7, 9, 12, 9, 12], 0.26); heart(mute, { power: 1.2 }).beat(); }, '必有水發出': () => { pool.show(1.4, 'bigsplash'); }, '必有河湧流': () => { for (let i = 0; i < 40; i++) later(i * 0.06, () => sparks().emit({ x: pool.p.x + (R() - 0.5) * 2, y: 1, z: -1.4, vx: (R() - 0.5) * 2, vy: 2 + R() * 1.4, life: 0.9, size: 0.08, color: '#b8ecff', bright: 1.8 })); play('splash'); } });
  await tell(7, 7, { '變為水池': 'splash', '青草、蘆葦': () => { [1.4, 1.9, 3.8].forEach((phone, index) => { const reed = thing('reeds:' + (1 + index % 2), [phone, [3, 3.8, 7][index]], -1.2 - index * 0.2, { scale: 0.8, hidden: true }); reed.show(0.8); }); play('rise'); } }, { endHold: 2.8 }); await close();
}

async function theHolyWay() {
  // 一條大路亮起來，從沙漠一直通到錫安。路上沒有獅子，連最會迷路的人也不會走丟。大家唱著歌走回家；憂愁和嘆氣，像兩個影子，轉身跑掉了
  land('dawn', 'mizpah', 'light', { hill: 0.8, grass: 420, flowers: 0.6, trees: ['palm', 'olive'] }); const mount = holyMount([2.8, 5.8], -10, { scale: fit(0.7, 0.86) }), path = way(t => [lerp(at(-8, -15), at(2.8, 5.8), t), lerp(0.2, -8.6, t ** 1.6)], { wide: fit(1.4, 1.8), shown: 0 }); await arrive(CENTRE, '走到大路的開頭');
  await tell(8, 9, { '一條大道': () => { bg(path.unroll(1, 3)); later(1, () => path.lit(1, 3)); play('rise'); }, '不致失迷': () => { const lost = folk(['boy', [-4, -9], -0.2, 'sky', 0.74])[0]; lost.sp = 1.6; bg(walkTo(lost, at(-0.6, -1.8), -0.4)); play('step'); }, '沒有獅子': () => { play('breath'); }, '贖民在那裡行走': 'flute' });
  const singers2 = folk(['father', [-6, -13], 0.1, 'ochre'], ['mother', [-6.9, -14.4], -0.2, 'teal'], ['singerb', [-7.8, -15.8], 0.1, 'sun'], ['elder', [-8.7, -17.2], -0.2, 'wool'], ['maid', [-9.6, -18.6], 0.1, 'rose']);
  await tell(10, 10, { '必歸回': () => { singers2.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(1.6 - index * 0.9, 3 - index * 1.4), -0.4 - index % 2 * 0.3)); }); play('step'); }, '歌唱來到錫安': () => { tune([0, 4, 7, 9, 7, 9, 12, 9], 0.34); mount.shine(4, 1); }, '永樂': () => { singers2.forEach((person, index) => later(index * 0.2, () => { person.face('pray'); heart(person, { power: 1.2 }).beat(); })); petals(50, CENTRE, 18); play('harp'); }, '憂愁歎息': () => { const gone = shades([['widow', at(-1.8, -5), -1.6], ['man', at(-2.6, -6.4), -1.8]]); gone.forEach(person => { person.sp = 4; bg(walkTo(person, at(-11, -20), person.p.z, true)); later(1.4, () => person.leave(1.4)); }); play('wind'); lightTree(35, { spot: [-2.8, -8], z: -2.6 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [theDesertBlossoms, leapLikeADeer, theHolyWay];
