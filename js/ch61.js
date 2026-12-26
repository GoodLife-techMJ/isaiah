// 以賽亞書第六十一章：傳好信息；華冠和灰塵；重修荒城；立永約；拯救的衣服
import { Actor, Beast, bg, glint, glow, later, petals, play, setMood } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { desolateCity, exiles } from './isaiahlands.js';
import { flowerField, rainbow } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, raise, thing, words } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { prisonCell } from './psalmstories.js';
import { growUp } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { onHead } from './land.js';

async function goodNewsToTheHumble() {
  // 有一個人說：上帝的靈在我身上。祂叫我去告訴窮人好消息，把傷心的人包好，打開監牢的門，對裡面的人說：你們自由了
  village({ ...SKY.dawn, place: 'gilead' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 5.8 }); const servant = folk(['man', [0, -0.8], -0.6, 'linen'])[0], poor = exiles([[1.6, 2.4], [2.5, 4], [3.3, 5.6]]), light = heaven(at(0, -0.8), { rest: 0.5 }); servant.face('up'); await arrive(CENTRE, '走進清早的村子');
  await tell(1, 1, { '耶和華的靈': () => { light.pulse(5); arcOfLight([at(-4, -10), 9, -5], [servant.p.x, 2.2, -0.5], { high: 1, seconds: 2 }); play('light'); }, '用膏膏我': () => { glint(servant.p.x, 2.4, -0.4, '#ffe2a0', 40); play('chime'); }, '傳好信息給謙卑': () => { servant.face('side'); words(servant, poor[0], 'kind', { count: 24 }); play('flute'); }, '醫好傷心的人': () => { bg(walkTo(servant, at(0.8, 1), -0.6)); poor.comfort('up'); poor.forEach(person => heart(person, { power: 1.2 }).beat()); play('heart'); }, '出監牢': () => { play('creak'); play('clang'); } }, { endHold: 0.4 });
  const prison = await changeScene(() => { prisonCell(CENTRE, { mood: 'light', light: 1 }); const captives = exiles([[0.8, 0.8], [1.7, 2.4]]); captives.forEach(person => person.face('sit')); const servant2 = folk(['man', [-0.6, -2], -0.6, 'linen'])[0]; servant2.face('side'); glow(at(0, -1), 2, 0, () => 1, { c: '#ffe8b0', dist: 16, k: 11 }); standBy(CENTRE); return { captives }; });
  await tell(2, 2, { '恩年': () => { prison.captives.comfort('up'); play('horn'); heaven(CENTRE, { rest: 0.4 }).pulse(4); }, '安慰一切悲哀': () => { prison.captives.forEach(person => heart(person, { power: 1.4 }).beat()); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function aCrownForAshes() {
  // 她頭上本來是灰，現在是一頂花冠；臉上本來是眼淚，現在抹上了油；身上本來是麻布，現在是一件漂亮的衣服。她站得直直的，像一棵樹
  land('ash', 'salem', 'grief', { hill: 1, grass: 340, flowers: 0.2, trees: ['olive', 'stump'] }); const woman = folk(['widow', [1, 1.2], -0.6, 'sack'])[0], ashes = onHead(woman, 'ashmound', { scale: 0.14, dy: 1.86 }), light = heaven(at(1, 1.2), { rest: 0.3 }); woman.face('sit'); await arrive(CENTRE, '走到坐在灰塵裡的人旁邊');
  await tell(3, 3, { '賜華冠': () => { light.pulse(5); setMood('light'); play('light'); ashes.remove?.(); woman.face('down'); const crown = thing('wiltcrown:0', [1, 1.2], -0.5, { scale: 0.3, y: 5, hidden: true }); crown.show(0.6); bg(crown.to(crown.p.x, 2.5, 1.6)); }, '代替灰塵': () => { petals(30, at(1, 1.2), 6); play('chime'); }, '喜樂油': () => { glint(woman.p.x, 2, -0.3, '#ffd878', 40); play('pop'); }, '讚美衣': () => { woman.garb = 'rose'; skyTo('morning', 4); play('flute'); }, '公義樹': () => { [[-2.4, -6.4], [3.2, 6], [4.4, 10]].forEach((spot, index) => { const tree = new Actor('veg:oak', at(...spot), -2.8 - index * 0.5, { scale: fit(0.6, 0.76) }); tree.mesh.visible = false; later(index * 0.5, () => { bg(growUp(tree, 1.8)); play('rise'); }); }); }, '叫他得榮耀': () => { woman.face('up'); heart(woman, { power: 1.6 }).beat(); play('harp'); } }, { endHold: 3.8 }); await close();
}

async function rebuildingTheRuins() {
  // 倒了好久好久的城，一塊石頭一塊石頭疊回去。外國來的朋友幫忙牧羊、種葡萄；大家手上都有加倍的好東西
  desolateCity('morning', 'ephraimhills', { mood: 'life', grass: 380, seed: 1 }); const team = folk(['mason', [-0.6, -1.8], -0.6, 'ash'], ['father', [0.6, 0.2], -0.7, 'ochre'], ['youth', [1.8, 2.4], -0.6, 'moss'], ['cushite', [3, 5], -0.7, 'saffron']), walls = [[0, -1.6], [3.2, 6.6]].map(([phone, wide]) => { const wall = new Actor('courtwall', at(phone, wide), -2, { y: 0.72, scale: fit(0.42, 0.56), sink: 0, shadow: false }); wall.mesh.visible = false; return wall; }); team.forEach((person, index) => person.face(index % 2 ? 'dig' : 'smith')); await arrive(CENTRE, '走到正在重蓋的城');
  await tell(4, 5, { '重修歷代荒涼': () => { walls.forEach((wall, index) => later(index * 0.7, () => bg(raise(wall, 2)))); for (let i = 0; i < 5; i++) later(i * 0.4, () => play('clang')); }, '牧放你們的羊群': () => { [0, 1].forEach(index => { const sheep = new Beast('sheep', at(7 + index, 14 + index * 1.8), 0.1, { s: 0.8, flip: true }); sheep.sp = 2.4; bg(sheep.go(at(3.4 + index * 0.8, 6.4 + index * 1.6), 0.1)); }); play('step'); }, '修理葡萄園': () => { thing('melonvine', [-1.8, -4.6], -0.2, { scale: 0.6, hidden: true }).show(0.8, 'rise'); } });
  await tell(6, 7, { '耶和華的祭司': () => { team.forEach(person => person.face('up')); heaven(at(0.8, 0.8), { rest: 0.4 }).pulse(4); play('horn'); }, '加倍的好處': () => { ['basketwide', 'figs', 'cluster', 'bread'].slice(0, fit(3, 4)).forEach((name, index) => { const good = thing(name, [-0.2 + index * 1, -0.8 + index * 1.6], 0, { scale: 0.44, hidden: true }); later(index * 0.3, () => good.show(0.5, 'pop')); }); }, '永遠之樂': () => { team.forEach(person => heart(person, { power: 1.2 }).beat()); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function aLastingCovenant() {
  // 上帝喜歡公平，討厭搶東西。祂跟他們立了一個永遠的約。以後不管走到哪一個國家，別人一看就知道：這是上帝賜福的人
  land('dusk', 'mamre', 'psalm', { hill: 1, grass: 420, flowers: 0.3, trees: ['oak', 'oak'], stars: 0.8 }); const people2 = folk(['elder', [0, -0.8], -0.6, 'wool'], ['father', [0.9, 0.8], -0.7, 'azure'], ['mother', [1.8, 2.4], -0.6, 'teal'], ['boy', [2.5, 3.6], -0.5, 'sky', 0.74]), strangers = folk(['egyptw', [-5, -12], -0.3, 'linen'], ['persian', [-6, -13.6], -0.4, 'crimson']); await arrive(CENTRE, '走到大橡樹下');
  await tell(8, 9, { '喜愛公平': () => { thing('scales', [-1.2, -3], -0.8, { scale: 0.66, hidden: true }).show(0.8, 'chime'); }, '立永約': () => { const bow = rainbow(at(0.6, 0.6), -1, -13, fit(8, 13), {}); bg(bow.form(4)); play('light'); people2.forEach(person => person.face('up')); }, '被人認識': () => { strangers.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(-1.4 - index * 0.8, -2 - index * 1.4), person.p.z)); }); play('step'); }, '賜福的後裔': () => { strangers.forEach(person => person.face('side')); people2.forEach(person => heart(person, { power: 1.1 }).beat()); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function garmentsOfSalvation() {
  // 祂替我穿上新衣服，像新郎戴著漂亮的帽子，像新娘戴著亮亮的首飾。花園裡，種子一顆一顆鑽出來；公義和讚美，也要這樣在萬國長出來
  land('morning', 'orchard', 'psalm', { hill: 0.8, grass: 480, flowers: 0.5, trees: ['fig', 'cypress'] }); const groom = folk(['youth', [0.4, 0], -0.6, 'dim'])[0], bride = folk(['maid', [1.4, 1.6], -0.6, 'dim'])[0], flowers = flowerField({ kinds: ['white', 'rose'], count: fit(110, 200), depth: [-5, -1.4], open: 0, grown: 0 }); await arrive(CENTRE, '走進花園');
  await tell(10, 10, { '大大歡喜': () => { tune([0, 4, 7, 9, 12, 9, 12], 0.26); play('flute'); }, '拯救為衣': () => { [groom, bride].forEach(person => glint(person.p.x, 1.6, -0.3, '#ffe8b0', 50)); groom.garb = 'azure'; bride.garb = 'linen'; play('chime'); }, '新郎戴上華冠': () => { groom.face('side'); onHead(groom, 'garland', { scale: 0.34 }); }, '新婦佩戴': () => { bride.face('side', true); onHead(bride, 'wiltcrown:0', { scale: 0.24 }); [groom, bride].forEach(person => heart(person, { power: 1.5 }).beat()); play('harp'); } });
  await tell(11, 11, { '百穀發芽': () => { bg(flowers.grow(1, 2.4)); play('rise'); }, '所種的發生': () => { bg(flowers.bloom(1, 3)); play('chime'); }, '在萬民中發出': () => { petals(70, CENTRE, 22); heaven(CENTRE, { rest: 0.4 }).pulse(5); play('light'); lightTree(61, { spot: [-3.2, -8.6], z: -2.6 }); } }, { endHold: 7 }); await close(2);
}

export const SCENES = [goodNewsToTheHumble, aCrownForAshes, rebuildingTheRuins, aLastingCovenant, garmentsOfSalvation];
