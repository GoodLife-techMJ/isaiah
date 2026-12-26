// 以賽亞書第六章：高高的寶座；紅炭；請差遣我；樹墩子
import { bg, fire, glint, glow, later, onUpdate, play, wind } from './kit.js';
import { lightTree, lightsRise, robeOfLight, seraphim } from './isaiahstage.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { gloryCloud, goldenHall } from './temple.js';
import { quake } from './battle.js';

async function highAndLiftedUp() {
  // 王死了，殿裡很暗，先知一個人跪在門口。忽然一片發亮的衣裳從高處垂下來，鋪滿了聖殿。六個翅膀的撒拉弗在光的兩旁，彼此呼喊；門檻震動，煙雲滿了
  goldenHall({ centre: CENTRE, mood: 'still', light: 0.5, furnished: true, lamps: [at(-3.4, -6.4), at(3.4, 6.4)] }); const prophet = role('以賽亞', [-0.8, -1.8], { pose: 'side', z: -0.7 }), robe = robeOfLight(CENTRE + 0.4), cloud = gloryCloud(CENTRE, { width: fit(9, 17), high: 4 }), wings = seraphim([[[-1.9, -4.4], 4], [[2.7, 5.2], 4.2], [[-2.4, -7], 6.6], [[3, 7.6], 6.8]].slice(0, 4)); await arrive(CENTRE, '走進聖殿的門');
  await tell(1, 1, { '烏西雅王崩': () => { prophet.named(2.6); prophet.face('glum'); play('low'); }, '我見主坐在': () => { robe.fall(6); play('light'); play('harp'); prophet.face('up'); }, '遮滿聖殿': () => { glint(CENTRE, 3, -3, '#fff0c0', 60); } });
  await tell(2, 4, { '撒拉弗侍立': () => { wings.appear(1.6); play('chime'); }, '遮臉': 'breath', '飛翔': () => { wings.forEach((_, index) => { const being = wings[index]; wings.go(index, [being.p.x, being.high + 0.5, being.p.z], 1.2); }); }, '聖哉': () => { wings.sing(0.6); play('horn'); }, '充滿全地': () => { wings.sing(0.6); play('horn'); robe.cloth.material.opacity = 1; glint(CENTRE, 5, -3, '#ffffff', 80); }, '門檻的根基': () => { quake(0.24, 2.4); prophet.face('bow'); }, '充滿了煙雲': () => { cloud.to(0.7, 2); play('wind'); } }, { endHold: 3 }); await close();
}

async function theLiveCoal() {
  // 先知伏在地上：我完了，我的嘴唇不乾淨。一位撒拉弗飛到壇前，用火剪夾起一塊燒紅的炭，輕輕碰了他的嘴。光從他心裡亮起來
  goldenHall({ centre: CENTRE, mood: 'still', light: 0.56, furnished: false }); const altar = thing('bronzealtar', [2.6, 4.4], -1.8, { scale: fit(0.5, 0.6) }), flames = [-0.6, 0, 0.6].map(dx => fire(altar.p.x + dx, -1.7, 2.7, 0.5, 1)), robe = robeOfLight(CENTRE + 0.4), prophet = role('以賽亞', [0, -0.6], { pose: 'bow', z: -0.5 }), wings = seraphim([[[-2, -4.6], 4.4], [[3.4, 7], 4.6]]); void flames; robe.fall(0.1); wings.appear(0.6); await arrive(CENTRE, '走到先知身旁');
  await tell(5, 5, { '禍哉': () => { play('low'); quake(0.12); }, '嘴唇不潔的人': () => { prophet.named(2.4); tremble([prophet], 0.03); }, '眼見大君王': () => { heaven(CENTRE + 0.4, { rest: 0.4 }).pulse(3); play('light'); } });
  const tongs = thing('coaltongs', [2.6, 4.4], -0.8, { scale: 0.5, y: 3.2, hidden: true }), coal = thing('livecoal:1', [2.6, 4.4], -0.7, { scale: 0.42, y: 3.3, hidden: true }), lamp = glow(coal.p.x, 3, 0.4, () => (coal.mesh.visible ? 1 : 0), { c: '#ff9040', dist: 8, k: 9 }); onUpdate(() => { lamp.x = coal.p.x; if (lamp.p) lamp.p.x = coal.p.x; });
  await tell(6, 7, { '飛到我跟前': () => { bg(wings.go(0, [at(1.9, 3.4), 3.4, -1.2], 1.6)); play('wind'); }, '手裡拿著紅炭': () => { tongs.show(0.4, null); coal.show(0.4, 'crackle'); glint(coal.p.x, 3.5, -0.5, '#ffb050', 40); }, '用火剪': () => { const x = prophet.p.x + 0.7; bg(wings.go(0, [x + 0.7, 2.6, -1], 1.8)); coal.to(x, 1.7, 1.8); tongs.to(x + 0.6, 1.6, 1.8); prophet.face('side'); }, '將炭沾我的口': () => { coal.to(prophet.p.x + 0.26, 1.62, 0.6); play('fire'); glint(prophet.p.x + 0.3, 1.8, 0, '#ffd080', 50); }, '你的罪孽便除掉': () => { coal.hide(0.6); tongs.hide(0.8); heart(prophet, { power: 1.2 }).beat(); play('chime'); play('light'); lightsRise([0, -0.6], { count: 40, wide: 1.6 }); }, '赦免了': () => { prophet.face('up'); bg(wings.go(0, [at(-2, -4.6), 4.4, -3], 2)); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function hereAmISendMe() {
  // 有聲音從光裡問：我可以差遣誰呢？先知站起來，往前走一步：我在這裡。殿門打開，外面是一整座不肯聽的城
  goldenHall({ centre: CENTRE, mood: 'light', light: 0.62, furnished: false }); const robe = robeOfLight(CENTRE + 0.8), prophet = role('以賽亞', [-1, -2.4], { pose: 'down', z: -0.6 }), wings = seraphim([[[-2.2, -5.4], 4.6], [[3.2, 6.8], 4.6]]), light = heaven(CENTRE + 0.8, { rest: 0.3 }); robe.fall(0.1); wings.appear(0.4); await arrive(CENTRE, '走到先知後面');
  await tell(8, 8, { '主的聲音': () => { light.pulse(3); play('light'); prophet.face('up'); }, '誰肯為我們去': () => { wings.sing(0.4); play('breath'); }, '我在這裡': () => { prophet.named(3); bg(walkTo(prophet, at(0.4, 0.4), -0.6)); prophet.rest = ['up', false]; play('horn'); heart(prophet, { power: 1.3 }).beat(); }, '請差遣我': () => { glint(prophet.p.x, 2, 0, '#fff0b0', 60); play('chime'); } }, { endHold: 2 });
  const street = await changeScene(() => { village({ ...SKY.gold, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'city', spacing: 5.4 }); const prophet = role('以賽亞', [-1.4, -3], { pose: 'side' }), crowd = folk(['merchant', [0.4, 0.2], -0.8, 'crimson'], ['woman', [1.3, 1.7], -1, 'teal'], ['judge', [2.2, 3.2], -0.8, 'plum'], ['youth', [3.1, 4.8], -1, 'moss'], ['lady', [4, 6.4], -0.8, 'purple']); crowd.forEach((person, index) => person.face('side', index % 2 === 0)); standBy(CENTRE); return { prophet, crowd }; });
  await tell(9, 10, { '去告訴這百姓': () => { street.prophet.named(2.2); words(street.prophet, street.crowd[1], 'good', { count: 22 }); }, '卻不明白': () => { street.crowd.forEach((person, index) => later(index * 0.2, () => person.face('up'))); play('low'); }, '卻不曉得': () => { words(street.prophet, street.crowd[3], 'good', { count: 22 }); }, '耳朵發沉': () => { street.crowd.forEach((person, index) => later(index * 0.2, () => person.face('glum'))); play('thud'); }, '便得醫治': () => { street.prophet.face('pray'); play('flute'); } }, { endHold: 2.6 }); await close();
}

async function theStumpRemains() {
  // 要到什麼時候呢？城空了，屋子沒有人，路上只有風。一大片樹林都被砍倒，剩下一個樹墩子。夜裡，樹墩子旁邊有一點光
  village({ ...SKY.dust, place: 'burnt' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.8 }); const prophet = role('以賽亞', [-0.4, -1], { pose: 'up', z: -0.6 }), leaving = folk(['father', [1.4, 2.4], -0.9, 'dim'], ['mother', [2.2, 3.6], -0.8, 'dim'], ['boy', [2.9, 4.6], -0.7, 'dim', 0.72], ['elder', [3.6, 6], -1, 'dim']); leaving.forEach(person => person.face('side')); await arrive(CENTRE, '走進空空的城');
  await tell(11, 12, { '這到幾時為止': () => { prophet.named(2.4); play('breath'); }, '無人居住': () => { leaving.forEach((person, index) => later(index * 0.4, () => { person.sp = 1.5; bg(walkTo(person, at(10, 17), person.p.z)); })); play('step'); }, '極其荒涼': () => { wind(70, 22); play('wind'); }, '遷到遠方': 'low' }, { endHold: 1 });
  const wood = await changeScene(() => { land('dusk', 'gopher', 'rest', { hill: 0.8, grass: 320, flowers: 0, trees: ['oak', 'oak', 'oak', 'oak'], stars: 0.7 }); const trees = [[-2.4, -5.4], [0.2, -0.6], [3.6, 6.6]].map((spot, index) => thing('walnuttree', spot, -2.6 - index % 2 * 0.6, { scale: fit(0.5, 0.6) })), prophet = role('以賽亞', [-1.2, -3], { pose: 'side', z: -0.5 }); standBy(CENTRE); return { trees, prophet }; });
  await tell(13, 13, { '十分之一': 'low', '栗樹': () => { wood.trees.forEach((tree, index) => later(index * 0.7, () => { play('crack'); bg(tree.tip(index % 2 ? -1.4 : 1.4, 1.4).then(() => { play('thud'); stirDust(tree.p.x, 24, 2); tree.hide(1); thing('oldstump:0', 0, tree.p.z, { scale: 0.7 }).p.x = tree.p.x; })); })); }, '樹墩子卻仍存留': () => { skyTo('night', 3, { stars: 1.2 }); play('flute'); }, '聖潔的種類': () => { lightTree(6, { spot: [1.4, 2], z: -1.8, scale: fit(0.72, 0.86) }); later(1, () => { bg(walkTo(wood.prophet, at(0, -0.2), -0.5)); }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [highAndLiftedUp, theLiveCoal, hereAmISendMe, theStumpRemains];
