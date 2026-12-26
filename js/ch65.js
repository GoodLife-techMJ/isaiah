// 以賽亞書第六十五章：我在這裡；整天燒的火；葡萄裡的酒；僕人的筵席；新天新地；樹木的日子；豺狼和羊羔
import { Actor, Beast, bg, fire, glint, later, lerp, petals, play, setMood, tween } from './kit.js';
import { arcOfLight, greatLight, lightTree } from './isaiahstage.js';
import { flowerField } from './garden.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, thing, words } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { growUp, skyCurtain } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { roofHouse } from './town.js';
import { inHands, vineyard } from './land.js';
import { grazing } from './ashheap.js';
import { smokeColumn } from './battle.js';

async function hereAmI() {
  // 上一章問：祢還要安靜多久？上帝回答了：我在這裡！我在這裡！我整天伸著手，是你們沒有回頭看
  land('dawn', 'judea', 'light', { hill: 1.2, grass: 400, flowers: 0.3, trees: ['oak', 'olive'] }); const light = heaven(at(1, 1.2), { rest: 0.5 }), stranger = folk(['cushite', [2.4, 3.8], -0.6, 'saffron'])[0], away = folk(['man', [-0.6, -2], -0.6, 'ochre'], ['lady', [-1.4, -3.4], -0.7, 'rose']); stranger.face('side'); away.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到清早的山坡');
  await tell(1, 2, { '現在求問我': () => { stranger.face('up'); play('breath'); }, '我叫他們遇見': () => { bg(walkTo(stranger, at(1.6, 2.2), -0.6, true)); play('step'); }, '我在這裡': () => { light.pulse(6); play('light'); play('horn'); heart(stranger, { power: 1.4 }).beat(); }, '整天伸手招呼': () => { light.pulse(5); arcOfLight([at(1, 1.2), 4, -1], [at(-1, -2.6), 1.6, -0.6], { high: 1, seconds: 2 }); play('harp'); }, '行不善之道': () => { away.forEach(person => { person.sp = 1.4; bg(walkTo(person, person.p.x - fit(3, 7), person.p.z, true)); }); play('low'); } }, { endHold: 3.2 }); await close();
}

async function aFireAllDayLong() {
  // 他們在花園裡拜別的神，還對別人說：你走開，不要靠近我，我比你聖潔！煙一直冒，一整天都沒有停
  land('ash', 'orchard', 'hold', { hill: 0.8, grass: 300, flowers: 0.1, trees: ['fig', 'stump'] }); const altar = thing('baalaltar', [2.4, 4], -1.6, { scale: fit(0.6, 0.7) }), smoke = smokeColumn(at(2.4, 4), -1.4, { y: 2.4, rate: 26, strength: 0.6 }), proud = folk(['priest', [1.2, 1.4], -0.7, 'purple'], ['wealthy', [3.4, 6], -0.8, 'crimson']), poor = folk(['widow', [-1, -3], -0.6, 'dim'])[0]; void altar; poor.face('side'); proud.forEach(person => person.face('side')); await arrive(CENTRE, '走進冒煙的花園');
  await tell(3, 4, { '惹我發怒': 'thunder', '在園中獻祭': 'crackle', '墳墓間': 'low', '可憎之物': 'breath' });
  await tell(5, 7, { '你站開吧': () => { proud[0].face('side', true); words(proud[0], poor, 'harsh', { count: 18 }); bg(walkTo(poor, at(-1.6, -4), -0.6, true)); play('low'); }, '整天燒著的火': () => { bg(smoke.to(1, 1)); fire(at(2.4, 4), -1.2, 1.6, 0.8, 1); play('fire'); }, '寫在我面前': 'scribble', '在山上燒香': 'wind', '量給他們': () => { heaven(at(-1.6, -4), { rest: 0.4 }).pulse(4); play('thunder'); proud.forEach(person => person.face('glum')); } }, { endHold: 2.8 }); await close();
}

async function blessingInTheCluster() {
  // 一串葡萄，好多顆都壞了，可是還有幾顆甜的。有人說：不要丟，裡面有福氣！上帝也是這樣，留下了一些人；羊和牛，又有草地可以躺下來
  vineyard({ ...SKY.gold }, { start: CENTRE - 10, from: -9, to: 30, mood: 'rest' }); const bunch = thing('wildgrapes:0', [1, 1.2], -0.6, { scale: fit(0.8, 0.94), y: 1.4 }), picker = folk(['maid', [0, -0.8], -0.7, 'rose'])[0], grower = folk(['father', [2.2, 3.4], -0.7, 'ochre'])[0]; picker.face('side'); grower.face('side', true); await arrive(CENTRE, '走進葡萄園');
  await tell(8, 8, { '葡萄中尋得新酒': () => { glint(bunch.p.x, 2.4, -0.4, '#b878e0', 24); play('pop'); }, '不要毀壞': () => { grower.face('up'); words(grower, picker, 'good', { count: 16 }); play('chime'); }, '福在其中': () => { bunch.setArt('wildgrapes:1'); heaven(bunch.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '全然毀滅': 'breath' }, { endHold: 0.5 });
  const plain = await changeScene(() => { land('morning', 'pasture', 'life', { hill: 0.7, grass: 500, flowers: 0.7, trees: ['oak', 'olive'] }); const herd2 = grazing(['sheep', 'cowfat', 'sheep', 'cowfat', 'sheep'], [[at(-1.4, -4), -0.8], [at(0, -0.8), -1.6], [at(1.2, 1.8), -0.7], [at(2.6, 5), -1.8], [at(3.6, 8), -0.9]]); const chosen = folk(['elder', [0.6, 0.4], -0.5, 'wool'], ['boy', [1.4, 1.8], -0.4, 'sky', 0.74]); standBy(CENTRE); return { herd2, chosen }; });
  await tell(9, 10, { '領出後裔': () => { plain.chosen.forEach(person => { person.face('up'); heart(person, { power: 1.1 }).beat(); }); play('horn'); }, '羊群的圈': 'flute', '牛群躺臥': 'breath', '尋求我的民': 'harp' }, { endHold: 3 }); await close();
}

async function myServantsShallEat() {
  // 一張桌子，擺給「好運氣」的神，盤子是空的；另一張桌子，擺給聽話的人，坐得滿滿的，大家一直笑。同一個晚上，兩邊的聲音，很不一樣
  land('dusk', 'hebron', 'hold', { hill: 1, grass: 400, flowers: 0.2, trees: ['oak', 'olive'], stars: 0.8 }); thing('longtable', [-0.6, -3], -1.4, { scale: fit(0.36, 0.5) }); thing('longtable', [2.8, 5], -1.4, { scale: fit(0.4, 0.56) }); const dark = folk(['wealthy', [-1.2, -4.2], -1.8, 'purple'], ['man', [-0.4, -2.4], -1.9, 'ash']), servants = folk(['father', [1.8, 3], -1.8, 'ochre'], ['mother', [2.5, 4.4], -1.9, 'teal'], ['boy', [3.2, 5.6], -1.8, 'sky', 0.8], ['elder', [3.9, 7], -1.9, 'wool']); thing('idol', [-0.6, -3.2], -1.1, { scale: 0.36, y: fit(1.5, 1.7) }); dark.forEach(person => person.face('down')); servants.forEach(person => person.face('down')); await arrive(CENTRE, '走到兩張桌子旁邊');
  await tell(11, 12, { '給時運擺筵席': () => { glint(at(-0.6, -3.2), 2.2, -1, '#ffe2a0', 14); play('clang'); }, '我呼喚': () => { heaven(at(-0.6, -3), { rest: 0.3 }).pulse(4); play('breath'); }, '沒有聽從': () => { dark.forEach(person => person.face('side', true)); play('low'); } });
  await tell(13, 16, { '必得吃': () => { ['bread', 'figs', 'cluster'].forEach((name, index) => thing(name, [2.1 + index * 0.6, 3.8 + index * 1.1], -1, { scale: 0.32, y: fit(1.5, 1.7) })); lampOn([3.6, 6.8], -0.9, { lit: true }); play('pop'); }, '必得喝': () => { servants.forEach((person, index) => { if (index % 2) inHands(person, 'silvercup', { scale: 0.32 }); }); play('splash'); }, '高興歡呼': () => { servants.forEach(person => { person.face('up'); heart(person, { power: 1.2 }).beat(); }); tune([0, 4, 7, 9, 12, 9], 0.28); }, '憂傷哀號': () => { dark.forEach(person => person.face('glum')); play('low'); }, '另起別名': 'chime', '已經忘記': () => { skyTo('night', 3, { stars: 1.8 }); play('star'); play('harp'); } }, { endHold: 3 }); await close();
}

async function newHeavensAndANewEarth() {
  // 看哪！祂在造新的天，新的地！從前那些難過的事，想都想不起來了。再也聽不到有人哭，再也聽不到有人喊救命
  land('deepnight', 'judea', 'still', { hill: 0.9, grass: 480, flowers: 0, trees: [], stars: 0.4 }); const flowers = flowerField({ kinds: ['rose', 'white', 'purple'], count: fit(170, 300), depth: [-6, -0.9], open: 0, grown: 0 }), curtain = skyCurtain(CENTRE, { colour: '#88b8f8', power: 0.5 }), glow3 = greatLight(at(0.6, 0.6), { z: -14, wide: fit(22, 46), high: fit(16, 12) }), trees = [['veg:oak', -3.8, -10], ['tree:olive', 3.2, 6.4], ['veg:cedar', 5, 12]].map(([kind, phone, wide], index) => { const tree = new Actor(kind, at(phone, wide), -3.6 - index * 0.4, { scale: fit(0.74, 0.94), sway: 0.02 }); tree.mesh.visible = false; return tree; }); await arrive(CENTRE, '走進還沒有顏色的地方');
  await tell(17, 17, { '新天新地': () => { setMood('light'); play('light'); play('horn'); bg(curtain.open(1, 3)); bg(glow3.to(1, 4)); skyTo('dawn', 4); later(1.4, () => bg(flowers.grow(1, 3))); later(2.6, () => bg(flowers.bloom(1, 4))); trees.forEach((tree, index) => later(2 + index * 0.6, () => { bg(growUp(tree, 2)); play('rise'); })); }, '不再被記念': () => { play('chime'); bg(curtain.fade(3)); } });
  const people2 = folk(['widow', [0.4, 0], -0.6, 'plum'], ['father', [1.4, 1.6], -0.7, 'ochre'], ['girl', [-0.4, -1.4], -0.5, 'sun', 0.72], ['elder', [2.3, 3.2], -0.6, 'wool']); people2.forEach(person => { person.a.u.uBirth.value = 0.001; });
  await tell(18, 19, { '永遠歡喜快樂': () => { people2.forEach((person, index) => later(index * 0.3, () => { person.appear(1); person.face('up'); })); skyTo('morning', 3); tune([0, 4, 7, 9, 12, 14, 16], 0.4); }, '因我的百姓快樂': () => { heaven(CENTRE, { rest: 0.4 }).pulse(6); }, '哭泣的聲音': () => { people2.forEach(person => heart(person, { power: 1.4 }).beat()); petals(80, CENTRE, 24); play('harp'); } }, { endHold: 4.4 }); await close();
}

async function daysOfATree() {
  // 一個很老很老的爺爺，坐在他小時候種的樹下。他自己蓋房子，自己住；自己種葡萄，自己吃。他還沒開口，上帝就已經答應了
  land('gold', 'hebron', 'rest', { hill: 0.9, grass: 480, flowers: 0.6, trees: ['fig'] }); const house = roofHouse(at(3, 5.6), { scale: fit(0.8, 1) }), tree = new Actor('veg:oak', at(0.4, 0), -2.4, { scale: fit(0.9, 1.1), sway: 0.015 }), grandfather = folk(['elder', [0.4, 0.2], -0.7, 'wool'])[0], kids = folk(['boy', [1.4, 1.8], -0.5, 'sky', 0.72], ['girl', [-0.6, -1.6], -0.6, 'sun', 0.7], ['mother', [2.2, 3.4], -0.8, 'teal']); void house; tree.mesh.scale.setScalar(0.3); grandfather.face('sit'); kids[0].face('side', true); kids[1].face('side'); await arrive(CENTRE, '走到一棵樹下');
  await tell(20, 22, { '壽數不滿': 'breath', '自己居住': () => { glint(at(3, 5.6), 3, -3, '#ffe8b0', 30); play('creak'); }, '吃其中的果子': () => { [kids[0], kids[1]].forEach(person => inHands(person, 'cluster', { scale: 0.3 })); play('pop'); }, '像樹木的日子': () => { bg(tween(5, t => { tree.mesh.scale.setScalar(lerp(0.3, 1, t)); })); play('rise'); play('flute'); }, '長久享用': 'chime' });
  await tell(23, 24, { '賜福的後裔': () => { [grandfather, ...kids].forEach(person => heart(person, { power: 1.2 }).beat()); play('heart'); }, '我就應允': () => { heaven(at(0.4, 0.2), { rest: 0.5 }).pulse(6); grandfather.face('up'); play('light'); }, '我就垂聽': 'harp' }, { endHold: 3.4 }); await close();
}

async function wolfAndLambTogether() {
  // 還記得第十一章嗎？豺狼和小羊，在同一塊草地上吃草；獅子學牛，嚼著乾草。整座聖山，沒有誰會傷害誰
  land('morning', 'eden', 'rest', { hill: 0.8, grass: 500, flowers: 1, trees: ['fig', 'palm'] }); const pairs = [new Beast('wolf', at(-0.6, -2), -0.8, { s: 1 }), new Beast('sheep', at(0.4, -0.2), -0.7, { s: 0.7, flip: true }), new Beast('lion', at(1.9, 2.8), -1.2, { s: 1.06 }), new Beast('cowfat', at(3.4, 5.6), -1.3, { s: 0.96, flip: true })], hay = thing('drybush', [2.6, 4.2], -0.8, { scale: 0.5 }), child = folk(['girl', [1.1, 1.2], -0.3, 'sun', 0.72])[0]; void hay; child.face('sit'); await arrive(CENTRE, '走進聖山的草地');
  await tell(25, 25, { '與羊羔同食': () => { pairs.slice(0, 2).forEach(beast => glint(beast.p.x, 1.6, -0.6, '#ffe8b0', 16)); play('chime'); }, '獅子必吃草': () => { play('breath'); glint(hay.p.x, 1.4, -0.6, '#e8d890', 16); }, '塵土必作': 'low', '不傷人': () => { heart(child, { power: 1.4 }).beat(); child.face('up'); play('heart'); }, '耶和華說的': () => { petals(50, CENTRE, 20); play('harp'); lightTree(65, { spot: [-3.2, -8.4], z: -2.6 }); } }, { endHold: 7.6 }); await close(2);
}

export const SCENES = [hereAmI, aFireAllDayLong, blessingInTheCluster, myServantsShallEat, newHeavensAndANewEarth, daysOfATree, wolfAndLambTogether];
