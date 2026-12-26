// 以賽亞書第三十四章：天被捲起；以東的河水；貓頭鷹的城；耶和華的書
import { Actor, Beast, R, bg, fire, glint, later, onUpdate, petals, play, setMood, tween } from './kit.js';
import { arcOfLight, batsFly, lightTree } from './isaiahstage.js';
import { desolateCity, wander } from './isaiahlands.js';
import { CENTRE, at, fit, folk, land, sparks, thing } from './proverbstage.js';
import { cord, way } from './psalmland.js';
import { birdFlight, skyTo } from './psalmthings.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands } from './land.js';
import { bolt } from './citadel.js';
import { quake, smokeColumn } from './battle.js';

async function theSkyRolledUp() {
  // 各國的人都被叫來聽。天上的星星像乾掉的葉子，一片一片往下掉；整片天空，像一卷書，從兩頭慢慢捲起來
  land('deepnight', 'steppe', 'still', { hill: 0.8, grass: 60, flowers: 0, trees: ['stump', 'stump'], stars: 1.8 }); const crowd = folk(['egypt', [-0.8, -2.4], -0.7, 'linen'], ['cushite', [0.1, -0.8], -0.8, 'saffron'], ['persian', [1, 0.8], -0.7, 'azure'], ['merchant', [1.9, 2.4], -0.8, 'plum'], ['mother', [2.8, 4], -0.7, 'teal']); crowd.forEach(person => person.face('up')); await arrive(CENTRE, '走到星空下的曠野');
  const scroll = thing('openscroll', [0.6, 0.6], -8, { scale: fit(1, 1.6), y: fit(6, 3.6), hidden: true }); scroll.mat.color.set('#98a8f0'); scroll.mat.transparent = true;
  await tell(1, 4, { '都應當聽': 'horn', '向萬國發忿恨': () => { play('thunder'); quake(0.24); crowd.forEach(person => person.face('bow')); }, '必然拋棄': 'low', '都要消沒': () => { crowd.forEach(person => person.face('up')); for (let i = 0; i < 46; i++) later(i * 0.12, () => sparks().emit({ x: CENTRE + (R() - 0.5) * fit(12, 30), y: 8 + R() * 4, z: -8 + R() * 5, vx: (R() - 0.5) * 0.6, vy: -1.6 - R(), life: 3.6, size: 0.12, color: '#d8e0ff', bright: 1.8 })); play('star'); }, '好像書卷': () => { scroll.show(1.4, 'scribble'); later(3, () => { bg(tween(2.6, t => { scroll.mesh.scale.x = 1 - t * 0.86; }).then(() => scroll.hide(0.8))); play('wind'); skyTo('ash', 3, { stars: 0 }); }); }, '葡萄樹的葉子': () => { petals(60, CENTRE, 24, ['#a87038', '#c89048', '#7c5028', '#d8a858']); play('flute'); } }, { endHold: 2.8 }); await close();
}

async function riversOfPitch() {
  // 天上有一道光，像一把很長的刀，指著以東的山。河變成黑黑的油，地燒起來，煙一直往上，往上，再也沒有人從這裡經過
  land('blaze', 'blazing', 'war', { hill: 1.4, grass: 0, flowers: 0, trees: ['stump', 'stump'] }); way(t => [at(-9, -17) + t * fit(18, 34), -1.6 + Math.sin(t * 8) * 0.7], { wide: 1.8, colour: '#1c1418', gold: '#ff7028', power: 1 }); const plumes = [[-3.4, -8], [1.6, 3], [4.6, 10]].map(spot => smokeColumn(at(...spot), -6, { y: 1.6, rate: 14, strength: 0.4, height: 1.4 })); const herd2 = [0, 1].map(index => new Beast('wildox', at(1 + index * 1.8, 1.4 + index * 3), -3.2, { s: 0.7, flip: true })); void herd2; await arrive(CENTRE, '走到以東的山下');
  await tell(5, 7, { '我的刀在天上': () => { arcOfLight([at(-6, -14), 12, -10], [at(2, 4), 2, -6], { high: 0.4, seconds: 1.6, size: 0.24 }); play('thunder'); bolt(at(2, 4)); quake(0.24); }, '有獻祭的事': 'low', '要一同下來': () => { herd2.forEach(beast => { beast.sp = 3; bg(beast.go(at(-10, -19), beast.p.z)); }); play('rumble'); } });
  await tell(8, 10, { '報仇之日': 'horn', '變為石油': () => { [-3.4, -1.4, 0.8, 2.8, 4.6].forEach((dx, index) => later(index * 0.4, () => { fire(at(dx, dx * 2), -1.6 + Math.sin(index) * 0.4, 0.8, 0.9, 1); play('fire'); })); }, '塵埃要變為硫磺': 'crackle', '煙氣永遠上騰': () => { plumes.forEach(plume => bg(plume.to(1, 2))); play('wind'); }, '無人經過': () => { setMood('grief'); play('breath'); } }, { endHold: 3 }); await close();
}

async function cityOfOwls() {
  // 從前的王宮長滿了刺。貓頭鷹坐在門上面，烏鴉在牆頭叫，鴕鳥、野狗、野山羊走來走去。有一條量地的線，掛在空空的城中間
  desolateCity('dusk', 'seir', { mood: 'still', seed: 0 }); const line = thing('plumbline', [1.4, 2], -1, { scale: fit(0.62, 0.7), y: 1.4, hidden: true }), owls = [[-0.6, -2.6], [2.8, 5.4]].map(spot => new Actor('owl', at(...spot), -2, { y: 2.6, scale: 0.7, sink: 0, shadow: false })), thorns = [[0.4, 0.2], [3.6, 7.4]].map(spot => thing('thornhedge', spot, -1.4, { scale: 0.54, hidden: true })); await arrive(CENTRE, '走進沒有人的王宮');
  await tell(11, 13, { '箭豬': () => { wander([new Beast('hedgehog', at(-1.6, -4), -0.4, { s: 0.9 })], { reach: 0.7, speed: 0.4 }); play('step'); }, '貓頭鷹、烏鴉': () => { owls.forEach(owl => glint(owl.p.x, 3.2, -1.8, '#ffe2a0', 16)); play('bird'); }, '空虛的準繩': () => { line.show(1, 'creak'); let clock = 0; onUpdate(dt => { clock += dt; line.mesh.rotation.z = Math.sin(clock * 1.2) * 0.06; }); }, '那裡卻無一個': 'wind', '要長荊棘': () => { thorns.forEach((thorn, index) => later(index * 0.4, () => thorn.show(0.8, 'creak'))); }, '鴕鳥的居所': () => { const ostrich = new Beast('bigostrich', at(6, 13), -1.2, { s: 0.7, flip: true }); ostrich.sp = 2; bg(ostrich.go(at(2.2, 4), -1.2)); play('step'); } });
  await tell(14, 15, { '和豺狼相遇': () => { const fox = new Beast('fox', at(-5, -11), -0.7, { s: 0.9 }); fox.sp = 2; bg(fox.go(at(-0.6, -1.6), -0.7)); }, '伴偶對叫': () => { const goats = [new Beast('wildgoat', at(0.6, 0.8), -2.4, { s: 0.8 }), new Beast('wildgoat', at(1.7, 2.6), -2.5, { s: 0.8, flip: true })]; void goats; play('bird'); }, '夜間的怪物': () => { skyTo('night', 3, { stars: 1 }); batsFly(6, {}); play('low'); }, '箭蛇': () => { thing('snakehole:1', [-2.6, -6.4], 0, { scale: 0.56, hidden: true }).show(0.6); }, '鷂鷹': () => { birdFlight([at(7, 14), 6, -4], [at(-7, -14), 5, -4], { seconds: 5, scale: 0.8 }); play('bird'); } }, { endHold: 2.8 }); await close();
}

async function noneOfThemMissing() {
  // 有人坐下來，慢慢讀耶和華的書。草地上，一隻也不少，一隻也沒有落單：狐狸兩隻，山羊兩隻，鴿子兩隻。連荒涼的地方，上帝也替牠們分好了家
  land('dawn', 'steppe', 'rest', { hill: 0.8, grass: 420, flowers: 0.2, trees: ['acacia', 'stump'] }); const reader = folk(['scribe', [-1.6, -4.2], -0.6, 'azure'])[0]; reader.face('sit'); inHands(reader, 'bookroll', { scale: 0.5 }); const pairs = [['fox', 0.2, -0.8, -1, 0.9], ['wildgoat', 1.8, 2.4, -1.4, 0.84], ['bigostrich', 3.6, 6, -1.8, 0.56]].slice(0, 3).flatMap(([kind, phone, wide, z, s]) => [new Beast(kind, at(phone, wide), z, { s }), new Beast(kind, at(phone + 0.9, wide + 1.5), z - 0.1, { s, flip: true })]); await arrive(CENTRE, '走到讀書的人旁邊');
  await tell(16, 17, { '耶和華的書': () => { reader.face('sit'); play('scribble'); glint(at(-1.6, -4.2), 1.6, -0.4, '#ffe8b0', 24); }, '無一缺少': () => { pairs.forEach((beast, index) => later(index * 0.2, () => { glint(beast.p.x, 1.4, beast.p.z + 0.2, '#ffe2a0', 10); play('pop'); })); }, '將他們聚集': () => { heaven(at(1.8, 2.6), { rest: 0.4 }).pulse(4); play('light'); }, '給他們分地': () => { [1.5, 3.2].forEach((phone, index) => { const spot = at(phone, [1.4, 4.8][index]); cord(() => [spot, 0.9, 0.4], () => [spot, 0.9, -4], { thick: 0.05 }); }); play('chime'); }, '住在其間': () => { play('harp'); lightTree(34, { spot: [-3.4, -8.4], z: -2.4 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [theSkyRolledUp, riversOfPitch, cityOfOwls, noneOfThemMissing];
