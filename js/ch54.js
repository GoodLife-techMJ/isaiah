// 以賽亞書第五十四章：擴張帳幕；永遠的慈愛；挪亞的洪水；藍寶石根基；造鐵匠的主
import { Actor, bg, fire, glint, later, lerp, petals, play, setMood, tween, wind } from './kit.js';
import { lightTree, lightsRise } from './isaiahstage.js';
import { rainbow } from './garden.js';
import { CENTRE, at, fit, folk, heart, land, raise, thing } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { arrowsBreak } from './psalmstories.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo, weep } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, roofHouse } from './town.js';
import { cheer, rainfall } from './kingdom.js';
import { quake } from './battle.js';

async function enlargeYourTent() {
  // 沒有小孩的女人，坐在小小的帳棚前面。上帝說：唱歌吧！把帳棚拉大，繩子放長，釘子釘牢，因為你的孩子會多得坐不下
  land('morning', 'beer', 'life', { hill: 0.8, grass: 380, flowers: 0.3, trees: ['acacia', 'palm'] }); let tent = thing('broadtent:0', [1.8, 3], -2.4, { scale: fit(0.74, 0.86) }); const woman = folk(['woman', [0, -0.8], -0.6, 'plum'])[0]; woman.face('sit'); await arrive(CENTRE, '走到一頂小帳棚前');
  const grow = size => { const x = at(1.4, 2.4), old = tent; tent = new Actor('broadtent:' + size, x, -2.4, { scale: size === 2 ? fit(0.62, 0.92) : fit(0.74, 0.9) }); old.mesh.visible = false; bg(tween(0.9, t => { tent.mesh.scale.x = lerp(0.6, 1, t); })); play('rise'); stirDust(x, 24, 6); };
  await tell(1, 1, { '不生養的': () => { play('breath'); }, '發聲歌唱': () => { woman.face('up'); tune([0, 4, 7, 9, 12], 0.3); play('flute'); }, '兒女更多': () => { heart(woman, { power: 1.2 }).beat(); play('chime'); } });
  await tell(2, 3, { '要擴張': () => grow(1), '放長你的繩子': () => { play('creak'); }, '堅固你的橛子': () => { for (let i = 0; i < 4; i++) later(i * 0.3, () => play('thud')); }, '向左向右開展': () => { grow(2); const kids = folk(['boy', [-5, -11], -0.4, 'sky', 0.72], ['girl', [-6, -12.6], -0.5, 'sun', 0.7], ['youth', [7, 13], -0.6, 'moss'], ['maid', [8, 14.6], -0.4, 'rose'], ['boy', [9, 16], -0.5, 'teal', 0.74]); kids.forEach((person, index) => { person.sp = 3.2; bg(walkTo(person, at([-1, -1.8, 1, 1.9, 2.8][index], [-2.6, -4, 0.8, 2.4, 4][index]), person.p.z, index > 1)); }); play('step'); }, '有人居住': () => { cheer([woman], at(0, 0), { flowers: 40 }); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function everlastingKindness() {
  // 她以為自己被丟下了，一個人坐在門口。上帝說：我只轉過臉一下下，可是我要用永遠的愛，把你帶回來
  land('dusk', 'bethlehem', 'grief', { hill: 1, grass: 320, flowers: 0.1, trees: ['olive', 'olive'], stars: 0.5 }); const house = roofHouse(at(2.6, 4.6), { scale: fit(0.8, 1) }), woman = folk(['widow', [0.8, 1.2], -0.6, 'dim'])[0]; void house; woman.face('sit'); await arrive(CENTRE, '走到一個人坐的門口');
  await tell(4, 6, { '不要懼怕': () => { heaven(woman.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '忘記幼年的羞愧': 'breath', '造你的': () => { woman.face('up'); play('chime'); }, '全地之': 'horn', '心中憂傷': () => { weep(woman, 4); play('flute'); } });
  await tell(7, 8, { '不過片時': () => { skyTo('night', 1.4, { stars: 0.4 }); play('low'); }, '施大恩': () => { skyTo('dawn', 4); play('light'); setMood('light'); }, '永遠的慈愛': () => { woman.garb = 'rose'; woman.face('up'); lightsAround(woman, { count: 8 }); heart(woman, { power: 1.6 }).beat(); lightsRise([0.8, 1.2], { count: 50, wide: 2.4 }); play('harp'); tune([0, 4, 7, 9, 12], 0.5); } }, { endHold: 3.6 }); await close();
}

async function likeTheWatersOfNoah() {
  // 雨停了，水退了，天上出現一道彩虹。大山就算會搬家，小山就算會走路，祂的愛，也不會離開你
  land('storm', 'zagros', 'still', { hill: 2, grass: 420, flowers: 0.2, trees: ['oak', 'cypress'] }); const rain = rainfall(); rain.fall(0.7, 0.2); const family = folk(['father', [-0.6, -1.8], -0.6, 'ochre'], ['mother', [0.3, -0.4], -0.7, 'teal'], ['girl', [1, 0.8], -0.5, 'sun', 0.72]), hills = [[2.6, 5], [4.4, 9]].map((spot, index) => thing('boulder:0', spot, -3 - index, { scale: fit(0.9, 1.2) })); await arrive(CENTRE, '走到雨裡的山上');
  await tell(9, 9, { '挪亞的洪水': () => { play('rain'); play('bigsplash'); }, '不再使': () => { rain.fall(0, 2.4); skyTo('morning', 4); }, '不再向你發怒': () => { const bow = rainbow(at(0.4, 0), -1, -13, fit(8, 13), {}); bg(bow.form(4)); family.forEach(person => person.face('up')); play('chime'); play('light'); } });
  await tell(10, 10, { '大山可以挪開': () => { quake(0.24, 2.4); hills.forEach((hill, index) => bg(hill.to(hill.p.x + (index ? 1 : -1) * fit(0.8, 1.6), hill.p.y, 2.4))); play('rumble'); }, '必不離開你': () => { family.forEach(person => heart(person, { power: 1.4 }).beat()); play('harp'); }, '平安的約': () => { petals(40, CENTRE, 18); play('flute'); } }, { endHold: 3.6 }); await close();
}

async function foundationsOfSapphire() {
  // 被風吹來吹去的城，誰也不來安慰。上帝親手把彩色的石頭一塊一塊排好：藍的作根基，紅的作城門。孩子們都有上帝當老師
  land('dust', 'salem', 'still', { hill: 1, grass: 280, flowers: 0.1, trees: ['olive', 'olive'] }); const wall = thing('jewelwall', [2, 3.6], -2.8, { scale: fit(0.72, 1.06), hidden: true }), gust = folk(['widow', [-0.4, -1.4], -0.6, 'dim'])[0]; gust.face('glum'); wind(60, 18); await arrive(CENTRE, '走到風裡的廢城');
  await tell(11, 12, { '被風飄蕩': () => { wind(70, 20); play('wind'); }, '以彩色': () => { ['#3468d8', '#d02c50', '#30b080', '#e0a828'].forEach((colour, index) => later(index * 0.3, () => glint(at(1 + index * 0.8, 1.6 + index * 1.6), 1.6, -2.4, colour, 30))); play('chime'); }, '以藍寶石': () => { wall.mesh.visible = true; wall.u.uBirth.value = 1; bg(raise(wall, 5)); play('light'); skyTo('morning', 5); }, '以紅寶石': 'chime', '以紅玉': () => { glint(at(2, 3.6), 2, -2.4, '#ff7088', 40); play('chime'); }, '四圍的邊界': () => { gust.garb = 'plum'; gust.face('up'); heart(gust, { power: 1.2 }).beat(); play('harp'); } });
  await tell(13, 14, { '受耶和華的教訓': () => { const kids = folk(['boy', [0.4, 0], -0.5, 'sky', 0.72], ['girl', [1.1, 1.2], -0.6, 'sun', 0.7], ['boy', [1.8, 2.4], -0.5, 'teal', 0.74]); kids.forEach(person => { person.appear(0.8); person.face('sit'); }); heaven(at(1.1, 1.2), { rest: 0.4 }).pulse(4); play('flute'); }, '大享平安': 'harp', '必不臨近你': 'thud' }, { endHold: 3.4 }); await close();
}

async function noWeaponShallProsper() {
  // 鐵匠吹著炭火，打出一把又一把的刀。可是上帝說，連這個鐵匠也是我造的。刀砍過來，碰到一圈光，就斷了
  land('ember', 'ephraimhills', 'war', { hill: 1.2, grass: 240, flowers: 0, trees: ['stump', 'oak'] }); const city = farTown(at(3, 6.4), -7, { scale: fit(0.56, 0.74), wings: 2, seed: 44 }), forge = thing('anvil', [-1.6, -4.6], -0.8, { scale: 0.7 }), coals = fire(at(-2.4, -6), -1.2, 0.9, 0.8, 1), smith = folk(['mason', [-0.9, -3.4], -0.9, 'ash'])[0]; void coals; void city; smith.face('smith', true); await arrive(CENTRE, '走到打鐵的人旁邊');
  await tell(15, 16, { '聚集攻擊你': () => { play('drum'); }, '吹噓炭火': () => { for (let i = 0; i < 5; i++) later(i * 0.4, () => { play('clang'); glint(forge.p.x, 1.7, -0.5, '#ffb060', 12); }); play('fire'); }, '是我所造': () => { smith.face('up'); heaven(smith.p.x, { rest: 0.3 }).pulse(3); play('light'); } });
  await tell(17, 17, { '必不利用': () => { arrowsBreak([at(-4, -10), 4, -3], [at(1, 2), 2.4, -4.6], fit(5, 9)); play('crack'); }, '用舌攻擊': 'low', '僕人的產業': () => { skyTo('dawn', 4); wingsOfLight(at(3, 6.4), -5, { wide: fit(4.4, 7), high: fit(5.6, 5) }); play('harp'); lightTree(54, { spot: [-3.4, -9], z: -2.6 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [enlargeYourTent, everlastingKindness, likeTheWatersOfNoah, foundationsOfSapphire, noWeaponShallProsper];
