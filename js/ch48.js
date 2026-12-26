// 以賽亞書第四十八章：頸項是鐵的；苦難的爐；鋪張諸天；平安如河水；從巴比倫出來
import { Actor, R, bg, fire, glint, glow, later, play, setMood, tween, tweenEnv } from './kit.js';
import { arcOfLight, lightTree, lightsRise } from './isaiahstage.js';
import { babylonCanal, exiles } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, sparks, thing, words } from './proverbstage.js';
import { tune } from './psalmthings.js';
import { skyCurtain } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { insideTheCave } from './wild.js';
import { riverside } from './citadel.js';
import { babylon } from './prophets.js';
import { greatSea } from './wonders.js';
import { mounted, quake } from './battle.js';

async function neckOfIron() {
  // 先知把話說完了，大家卻把頭轉過去，脖子硬硬的，額頭像銅一樣。上帝說：我早就告訴你們了，免得你們說，是我的偶像做的
  babylonCanal({ ...SKY.gold }, { mood: 'hold' }); const people2 = folk(['wealthy', [1.2, 1.4], -0.6, 'purple'], ['man', [2.1, 3], -0.7, 'ochre'], ['lady', [3, 4.6], -0.6, 'rose'], ['youth', [3.8, 6.2], -0.7, 'moss']), prophet = folk(['elder', [-0.6, -1.8], -0.5, 'wool'])[0], idol = thing('woodidol:2', [2.6, 3.8], -1.8, { scale: 0.6 }); prophet.face('side'); people2.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到河邊的人群');
  await tell(1, 4, { '當聽我言': () => { words(prophet, people2[1], 'good', { count: 18 }); play('horn'); }, '不憑公義': 'low', '從古時說明': 'star', '事便成就': 'chime', '頸項是鐵的': () => { people2.forEach((person, index) => later(index * 0.2, () => { person.face('side'); play('clang'); glint(person.p.x, 1.6, -0.4, '#d8e0ec', 12); })); }, '額是銅的': () => { people2.forEach(person => glint(person.p.x, 2, -0.4, '#f0b060', 10)); play('clang'); } });
  await tell(5, 8, { '我的偶像所行': () => { glint(idol.p.x, 2, -1.6, '#ffe2a0', 16); play('low'); }, '將新事': () => { heaven(prophet.p.x, { rest: 0.4 }).pulse(4); play('light'); }, '我早已知道': 'breath', '從來未曾開通': () => { people2.forEach(person => person.face('glum')); play('thud'); }, '稱為悖逆': 'low' }, { endHold: 2.8 }); await close();
}

async function furnaceOfAffliction() {
  // 爐子裡的火燒得通紅。工匠把黑黑的東西撥開，慢慢地等；火裡面，有一點亮亮的，那就是祂揀選的人
  insideTheCave({ mouth: 40, mood: 'hold', light: 0.9 }); const oven = thing('furnace', [1.8, 2.8], -1.8, { scale: fit(0.9, 1.1) }), flames = [-0.5, 0, 0.5].map(dx => fire(oven.p.x + dx, -1.4, 1, 0.8, 1)), refiner = folk(['mason', [0.4, 0.4], -0.8, 'ash'])[0]; void flames; glow(oven.p.x, 2, -0.6, () => 1, { c: '#ff9040', dist: 14, k: 26 }); refiner.face('side'); await arrive(CENTRE, '走進有火爐的石洞');
  await tell(9, 11, { '暫且忍怒': 'breath', '我熬煉你': () => { refiner.face('dig'); play('fire'); glint(oven.p.x, 1.6, -0.8, '#ffb060', 40); }, '苦難的爐': () => { const gem = new Actor('smoothstone', oven.p.x, -0.9, { y: 1.2, scale: 0.4, sink: 0, shadow: false }); gem.mat.color.set('#fff0c0'); bg(tween(3, t => { gem.p.y = 1.2 + t * 1.8; glint(gem.p.x, gem.p.y, -0.8, '#ffffff', 1); })); play('light'); }, '我揀選你': () => { heart(refiner, { power: 1.2 }).beat(); play('harp'); }, '必行這事': 'horn', '歸給假神': 'thunder' }, { endHold: 3.2 }); await close();
}

async function hisRightHandSpreadTheSky() {
  // 祂叫一聲，天和地就一起站好了。祂又叫了一個人，讓他的路走得順利。沒有一句話，是偷偷躲在暗處說的
  land('night', 'mizpah', 'night', { hill: 1.4, grass: 340, flowers: 0.1, trees: ['oak', 'cypress'], stars: 0.6 }); const curtain = skyCurtain(CENTRE, { colour: '#5870c0', power: 0.4 }), group = folk(['elder', [0, -0.8], -0.6, 'wool'], ['mother', [0.9, 0.8], -0.7, 'teal'], ['boy', [1.6, 2], -0.5, 'sky', 0.74]); group.forEach(person => person.face('up')); await arrive(CENTRE, '走到夜裡的山坡');
  await tell(12, 13, { '也是末後的': 'thunder', '立了地的根基': () => { quake(0.16, 2); play('rumble'); }, '鋪張諸天': () => { bg(curtain.open(1, 3)); play('wind'); }, '便都立住': () => { bg(tweenEnv({ stars: 1.8 }, 1.6)); play('star'); play('chime'); } });
  await tell(14, 16, { '聚集而聽': 'horn', '向巴比倫': () => { const rider = mounted('cyrus', 'coloured', at(-8, -16), -2, { beast: 'horse', sp: 3 }); bg(rider.go(at(12, 22))); play('step'); }, '道路就必亨通': 'flute', '在隱密處說話': 'breath', '他的靈來': () => { arcOfLight([at(-6, -14), 9, -8], [at(0.6, 0), 2, -0.6], { high: 1, seconds: 2.4 }); play('light'); group.forEach(person => heart(person, { power: 0.9 }).beat()); } }, { endHold: 3 }); await close();
}

async function peaceLikeARiver() {
  // 要是你一直聽我的話，你的平安就會像河水，安安靜靜，流也流不完；你的子孫就會像海邊的沙，數也數不清
  riverside({ ...SKY.dawn }, { mood: 'rest', wide: 9, near: 0.8, place: 'jordan', reeds: 10, grass: 460 }); const teacher = folk(['father', [0.8, 0.8], 0.1, 'azure'])[0], child = folk(['boy', [0, -0.6], 0.2, 'sky', 0.74])[0]; child.face('side'); teacher.face('side', true); await arrive(CENTRE, '走到安靜的河邊', { lane: 2, up: [4.2, 3.4], pitch: 12 });
  await tell(17, 18, { '教訓你': () => { words(teacher, child, 'kind', { count: 20 }); play('flute'); }, '當行的路': () => { child.face('up'); play('chime'); }, '平安就如河水': () => { heaven(at(0.4, 0.2), { rest: 0.4 }).pulse(4); lightsRise(0, { count: 60, wide: fit(9, 20), z: -4, seconds: 4 }); play('harp'); setMood('light'); }, '如海浪': 'splash' }, { endHold: 0.6 });
  const shore = await changeScene(() => { const sea = greatSea({ ...SKY.gold }, { centre: CENTRE, mood: 'rest', near: 0.9 }); sea.calm(0.1); const kids = folk(['girl', [-0.6, -1.8], 0.4, 'sun', 0.72], ['boy', [0.2, -0.4], 0.3, 'sky', 0.7], ['maid', [1.1, 1], 0.2, 'rose']); kids[1].face('bow'); standBy(CENTRE, { lane: 2, up: [4.2, 3.4], pitch: 12 }); return { sea, kids }; });
  await tell(19, 19, { '多如海沙': () => { for (let i = 0; i < 60; i++) later(i * 0.04, () => glint(CENTRE + (R() - 0.5) * fit(9, 22), 0.9, 0.4 + R() * 1.4, '#ffe8b0', 3)); play('chime'); }, '必不剪除': () => { shore.kids.forEach(person => { person.face('up'); heart(person, { power: 1 }).beat(); }); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function outOfBabylon() {
  // 出來吧！從巴比倫出來！大家唱著歌往外走。沙漠裡不會口渴，因為磐石裂開，水流出來了
  babylon({ ...SKY.dawn }, { centre: at(4, 8), mood: 'psalm' }); const people2 = exiles([[1.4, 2.4], [2.2, 3.8], [2.8, 5], [3.6, 6.4], [4.4, 7.8], [5.2, 9.2]], { z: -0.4 }); people2.forEach(person => { person.sp = 1.5; bg(walkTo(person, person.p.x - fit(3, 6), person.p.z, true)); }); await arrive(CENTRE, '走到巴比倫的城門外');
  await tell(20, 20, { '從巴比倫出來': () => { play('horn'); people2.comfort('side', 0.15); }, '歡呼的聲音': () => { tune([0, 4, 7, 9, 12, 9, 12], 0.28); people2.forEach(person => person.face('pray')); }, '宣揚到地極': 'chime' }, { endHold: 0.6 });
  const desert = await changeScene(() => { land('scorch', 'horeb', 'hold', { hill: 1, grass: 30, flowers: 0, trees: ['acacia'] }); const rock = thing('boulder:0', [2.2, 3.8], -1.8, { scale: fit(0.86, 1.1) }), pool = thing('stonepool', [1, 1.6], -0.8, { scale: fit(0.5, 0.66), hidden: true }), walkers = folk(['father', [-1.4, -4], -0.6, 'ochre'], ['mother', [-0.6, -2.6], -0.7, 'teal'], ['boy', [0.1, -1.2], -0.5, 'sky', 0.72]); walkers.forEach(person => person.face('side')); standBy(CENTRE); return { rock, pool, walkers }; });
  await tell(21, 22, { '並不乾渴': 'breath', '從磐石而流': () => { play('crack'); quake(0.2); arcOfLight([desert.rock.p.x, 2.6, -1.4], [desert.pool.p.x, 1, -0.7], { high: 0.8, seconds: 1, colour: '#b8ecff', size: 0.2 }); later(0.8, () => desert.pool.show(1, 'bigsplash')); }, '水就湧出': () => { for (let i = 0; i < 50; i++) later(i * 0.05, () => sparks().emit({ x: desert.rock.p.x - 0.8, y: 2.2, z: -1, vx: -1.4 - R(), vy: 0.6, life: 0.9, size: 0.1, color: '#b8ecff', bright: 1.8 })); desert.walkers.forEach(person => heart(person, { power: 1 }).beat()); play('splash'); }, '必不得平安': () => { play('low'); lightTree(48, { spot: [4.4, 9], z: -2.2 }); } }, { endHold: 6.2 }); await close(2);
}

export const SCENES = [neckOfIron, furnaceOfAffliction, hisRightHandSpreadTheSky, peaceLikeARiver, outOfBabylon];
