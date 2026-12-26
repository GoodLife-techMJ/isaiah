// 以賽亞書第十三章：淨光的山；不發光的天；追趕的鹿；無人居住
import { Beast, bg, glint, later, play, wind } from './kit.js';
import { lightTree, signalFlag } from './isaiahstage.js';
import { desolateCity } from './isaiahlands.js';
import { hoard, passAcross, passingShadow } from './undersun.js';
import { CENTRE, at, fit, folk, land, role, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { shadeBeasts, shades, skyTo } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { village } from './town.js';
import { babylon } from './prophets.js';
import { advance, army, quake } from './battle.js';

async function bannerOnTheBareHill() {
  // 一座一棵樹也沒有的山，山頂立起大旗。山後面全是人的聲音，一隊一隊，從天邊走過來
  land('dust', 'zagros', 'war', { hill: 1.8, grass: 60, flowers: 0, trees: ['stump', 'stump'] }); const flag = signalFlag([1.6, 2.6], -2.6, { hidden: true }), prophet = role('以賽亞', [-1.4, -3], { pose: 'side', z: -0.6 }), hosts = [0, 1].map(row => army('assyria', fit(5, 10), at(8, 14), { faceLeft: true, z: -1.4 - row * 1.4, spacing: fit(0.8, 1.1), garb: row ? 'ash' : 'clay' })); await arrive(CENTRE, '走到光光的山下');
  await tell(1, 2, { '論巴比倫': () => { prophet.named(2.4); play('low'); }, '豎立大旗': () => { flag.raise(1.4); }, '揚聲招手': () => { prophet.face('up'); play('horn'); }, '貴冑的門': 'drum' });
  await tell(3, 5, { '我招呼我的勇士': () => { hosts.forEach(host => advance(host, fit(-7, -12))); play('step'); }, '多人的聲音': () => { play('roar'); stirDust(at(4, 8), 70, 8); }, '點齊軍隊': () => { play('drum'); later(0.6, () => play('drum')); }, '從天邊來': () => { passingShadow({ seconds: 5 }); play('thunder'); }, '毀滅這全地': () => { quake(0.24); prophet.face('glum'); } }, { endHold: 2.4 }); await close();
}

async function lightsGoOut() {
  // 白天忽然像晚上。太陽暗了，月亮沒有出來，星星一顆一顆熄掉；城裡的人互相看著，誰也說不出話
  village({ ...SKY.dusk, place: 'shinar' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const crowd = folk(['man', [-1.2, -3], -0.7, 'ochre'], ['woman', [-0.2, -1.2], -0.9, 'teal'], ['merchant', [0.8, 0.8], -0.7, 'plum'], ['mother', [1.8, 2.8], -0.9, 'rose'], ['elder', [2.8, 4.8], -0.7, 'wool']); crowd.forEach((person, index) => person.face('side', index > 2)); await arrive(CENTRE, '走進傍晚的街道');
  await tell(6, 8, { '要哀號': 'horn', '耶和華的日子': 'thunder', '人手都必軟弱': () => { crowd.forEach((person, index) => later(index * 0.2, () => person.face('glum'))); }, '必驚惶悲痛': () => { tremble(crowd, 0.04); play('heart'); }, '彼此驚奇相看': () => { crowd.forEach((person, index) => person.face('side', index % 2 === 1)); } });
  await tell(9, 10, { '使這地荒涼': () => { wind(60, 24); play('wind'); }, '眾星群宿': () => { skyTo('night', 1.6, { stars: 1.4 }); play('star'); later(1.8, () => { skyTo('deepnight', 2, { stars: 0, hemiI: 0.6, keyI: 0.5 }); play('low'); }); }, '日頭一出': () => { crowd.forEach(person => person.face('up')); }, '也不放光': () => { play('breath'); } }, { endHold: 3 }); await close();
}

async function likeAHuntedGazelle() {
  // 地在搖。鹿一群一群從山上逃下來，羊沒有人招聚，每個人都往自己的老家跑。畫面上只有腳印和灰塵
  land('ash', 'ridge', 'war', { hill: 1.2, grass: 220, flowers: 0, trees: ['acacia', 'stump'] }); const deer = [0, 1, 2].map(index => new Beast('doe', at(-7 - index * 1.3, -13 - index * 2), -1.6 - index % 2 * 0.7, { s: 0.8 })), sheep = [0, 1, 2, 3].map(index => new Beast('sheep', at(-0.6 + index * 1.1, -1 + index * 2), -0.6 - index % 2 * 0.6, { s: 0.62 })), gold = hoard([3.4, 6], -1, { stage: 2, scale: 0.42 }); await arrive(CENTRE, '走上震動的山坡');
  await tell(11, 13, { '狂妄止息': 'low', '比精金還少': () => { gold.to(1); play('pop'); }, '更少': () => { gold.to(0); }, '天震動': () => { play('thunder'); }, '使地搖撼': () => { quake(0.36, 3); play('rumble'); sheep.forEach((beast, index) => later(index * 0.1, () => beast.jump())); } });
  await tell(14, 14, { '被追趕的鹿': () => { deer.forEach((beast, index) => { beast.sp = 6; later(index * 0.4, () => bg(beast.go(at(10, 18), beast.p.z))); }); play('step'); }, '無人收聚的羊': () => { sheep.forEach((beast, index) => { beast.sp = 2.6; bg(beast.go(beast.p.x + (index % 2 ? 1 : -1) * fit(4, 9), beast.p.z)); }); play('sheep'); }, '各逃到本土': () => { passAcross([['father', 'dim'], ['mother', 'dim'], ['boy', 'dim'], ['elder', 'dim']], { speed: 3.4, gap: 0.7, shade: true }); } });
  await tell(15, 18, { '凡被仇敵追上的': () => { skyTo('deepnight', 2, { stars: 0 }); play('drum'); }, '房屋必被搶奪': 'crash', '激動米底亞人': () => { play('horn'); const host = shades(Array.from({ length: fit(4, 8) }, (_, index) => ['soldier', at(8 + index * 0.9, 14 + index * 1.2), -2 - index % 2 * 0.6])); host.forEach(person => { person.sp = 2; bg(walkTo(person, person.p.x - fit(5, 9), person.p.z, true)); }); }, '也不喜愛金子': () => { play('clang'); }, '不憐憫': () => { play('low'); }, '也不顧惜': 'wind' }, { hold: 0.5, endHold: 2.4 }); await close();
}

async function neverInhabited() {
  // 藍色的城門從前是列國最美的，現在門開著，沒有人進出。鴕鳥住在大殿裡，野山羊在寶座前面跳，夜裡只有貓頭鷹在叫
  babylon({ ...SKY.gold }, { centre: at(1, 1.6), mood: 'hold' }); const lords = folk(['prince', [-1, -3], -0.8, 'azure'], ['lady', [0, -1.6], -0.9, 'purple']); lords.forEach(person => person.face('down')); await arrive(CENTRE, '走到巴比倫的城門');
  await tell(19, 19, { '列國的榮耀': () => { play('horn'); glint(at(1, 1.6), 5, -4, '#a8c8ff', 60); }, '所多瑪': () => { play('thunder'); quake(0.3); lords.forEach(person => person.leave(1.2)); } }, { endHold: 0.6 });
  const waste = await changeScene(() => { const city = desolateCity('dusk', 'urland', { seed: 1 }); const goats = [0, 1, 2].map(index => new Beast('wildgoat', at(0.6 + index * 1.2, 0.4 + index * 2.2), -1 - index % 2 * 0.7, { s: 0.72 })), birds = [[-1.8, -5], [3.6, 8]].map(spot => new Beast('bigostrich', at(...spot), -1.8, { s: 0.8 })); standBy(CENTRE); return { city, goats, birds }; });
  await tell(20, 22, { '永無人煙': 'wind', '支搭帳棚': () => { wind(50, 22); }, '走獸臥在那裡': () => { shadeBeasts('fox', [[at(-2.6, -7), -2.8], [at(4.4, 10), -2.6]], { scale: 0.9 }); play('low'); }, '鴕鳥住在那裡': () => { waste.birds.forEach(bird => { bird.sp = 1.6; bg(bird.go(bird.p.x + 1.4, bird.p.z)); }); play('bird'); }, '在那裡跳舞': () => { for (let i = 0; i < 4; i++) waste.goats.forEach((goat, index) => later(i * 0.7 + index * 0.24, () => goat.jump())); }, '豺狼必在它宮中': () => { skyTo('night', 3, { stars: 1 }); play('roar'); const owl = thing('owl', [1.4, 5.4], -2.4, { scale: 0.5, y: 3.2, hidden: true }); owl.show(0.6, 'bird'); }, '必不長久': () => { lightTree(13, { spot: [-1.6, -4], z: -1.4 }); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [bannerOnTheBareHill, lightsGoOut, likeAHuntedGazelle, neverInhabited];
