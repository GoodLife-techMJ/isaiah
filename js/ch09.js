// 以賽亞書第九章：大光；折斷重軛；有一嬰孩；桑樹和香柏；頭和尾；旋轉的煙柱
import { Actor, bg, fire, glint, later, lerp, play, tween } from './kit.js';
import { greatLight, lightTree, lightsRise } from './isaiahstage.js';
import { CENTRE, at, collapse, fit, folk, heart, land, thing } from './proverbstage.js';
import { arcOfLight, stirDust } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut, heaven } from './actors.js';
import { wheatRows } from './land.js';
import { cheer } from './kingdom.js';
import { riverside } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { whirlwind } from './prophets.js';

async function aGreatLight() {
  // 加利利的湖邊，天全黑著。一群人在黑暗中摸著走，手拉著手。湖的那一邊亮了一點，越來越大，照到每一個人的臉上
  riverside({ ...SKY.deepnight, stars: 0.2, hemiI: 0.66 }, { mood: 'still', wide: 9, near: 0.8, place: 'gilead', reeds: 8 }); const light = greatLight(at(1.4, 2.4), { z: -14, wide: fit(20, 40), high: fit(16, 13), y: 0.6 }), group = folk(['elder', [-5, -9], 0.3, 'dim'], ['mother', [-5.8, -10.2], 0.4, 'dim'], ['boy', [-6.4, -11], 0.5, 'dim', 0.72], ['man', [-7.1, -12.2], 0.3, 'dim'], ['widow', [-7.9, -13.4], 0.4, 'dim']); group.forEach(person => { person.sp = 1.1; person.face('side'); person.a.mat.color.set('#707890'); }); await arrive(CENTRE, '走到黑暗的湖邊', { lane: 2, up: [4.2, 3.4], pitch: 11 });
  group.forEach((person, index) => bg(walkTo(person, at(2.4 - index * 0.9, 3.6 - index * 1.4), person.p.z))); play('step');
  await tell(1, 1, { '不再見幽暗': 'breath', '被藐視': 'low', '沿海的路': 'splash', '得著榮耀': () => { light.to(0.36, 4); play('star'); } });
  await tell(2, 2, { '行走的百姓': () => { group.forEach(person => person.face('up')); }, '看見了大光': () => { light.to(1.05, 5); skyTo('dawn', 6); play('light'); play('horn'); }, '死蔭之地': 'harp', '有光照耀': () => { group.forEach((person, index) => later(index * 0.2, () => { bg(tween(2, t => { person.a.mat.color.setRGB(lerp(0.44, 1, t), lerp(0.47, 1, t), lerp(0.56, 1, t)); })); heart(person, { power: 0.9 }).beat(); })); tune([0, 4, 7, 12, 7, 12], 0.4); } }, { endHold: 4 }); await close();
}

async function theYokeIsBroken() {
  // 收割的季節，大家又跳又笑。肩膀上壓了很久的重軛，啪的一聲斷成兩半。打仗穿的靴子和衣服，全都丟進火裡當柴燒
  land('harvest', 'wheat', 'psalm', { hill: 0.6, grass: 420, flowers: 0.2, trees: ['olive', 'fig'] }); wheatRows(CENTRE - 14, CENTRE + 16, { z: -3 }); const group = folk(['father', [-0.6, -1.2], -0.7, 'ochre'], ['mother', [0.4, 0.4], -0.8, 'teal'], ['youth', [1.4, 2], -0.7, 'moss'], ['maid', [2.4, 3.6], -0.9, 'rose'], ['boy', [3.2, 5], -0.6, 'sky', 0.72]); await arrive(CENTRE, '走進麥田裡');
  await tell(3, 3, { '國民繁多': () => { group.forEach(person => person.face('up')); play('chime'); }, '收割的歡喜': () => { cheer(group, CENTRE, { flowers: 40 }); }, '像人分擄物': 'cymbal' });
  const yoke = thing('carriedyoke:0', [-0.6, -1.2], -0.5, { scale: 0.62, y: 2.5, hidden: true });
  await tell(4, 5, { '所負的重軛': () => { yoke.show(0.6, 'thud'); group[0].face('bow'); }, '折斷': () => { yoke.setArt('carriedyoke:1'); play('crack'); glint(yoke.p.x, 3, -0.3, '#fff0c0', 50); bg(yoke.to(yoke.p.x, 0.75, 0.6)); group[0].face('up'); }, '在米甸的日子': 'horn', '所穿戴的盔甲': () => { ['mailcoat', 'bronzehelm', 'shield'].forEach((name, index) => { const item = thing(name === 'shield' ? 'bigshield' : name, [3.4 + index * 0.4, 5.4 + index * 0.6], 0.2, { scale: 0.44, y: 3.4 }); later(index * 0.2, () => bg(item.to(item.p.x, 0.76, 0.6))); }); play('clang'); }, '當作火柴': () => { const spot = at(3.8, 6); [-0.5, 0, 0.5].forEach(dx => fire(spot + dx, 0.4, 1.1, 0.9, 1)); play('fire'); group.forEach(person => person.face('side')); } }, { endHold: 3 }); await close();
}

const NAMES = ['奇妙策士', '全能的上帝', '永在的父', '和平的君'];
async function untoUsAChildIsBorn() {
  // 最安靜的夜裡，一個孩子睡在搖籃裡。天上四顆星一顆一顆亮起來，每一顆都是他的名字。空著的大衛寶座，被晨光照亮
  land('night', 'bethlehem', 'still', { hill: 0.9, grass: 380, flowers: 0.3, trees: ['olive', 'olive'], stars: 1.6 }); const cot = thing('cradle:1', [0.6, 0.8], -0.6, { scale: fit(0.8, 0.9) }), people = folk(['maid', [-0.6, -1], -0.8, 'sky'], ['father', [1.9, 2.8], -0.8, 'ochre'], ['elder', [-1.7, -3], -0.7, 'wool']); people[0].face('bow'); people[1].face('side', true); people[2].face('side'); const light = heaven(cot.p.x, { rest: 0.24, width: 0.6 }); await arrive(CENTRE, '走到一點燈光旁邊');
  const signs = NAMES.map((name, index) => { const x = CENTRE + fit((index % 2 ? 1.6 : -1.6), (index - 1.5) * 4), y = fit(8.6 - Math.floor(index / 2) * 2, 6.2 + (index % 3 ? 0.6 : 0)); return () => { glint(x, y, -3, '#fff4c8', 70); arcOfLight([x, y + 1.6, -3], [cot.p.x, 1.7, -0.5], { high: 0.6, seconds: 2 }); const star = thing('lightorb', 0, -3, { scale: 0.7, y: y - 0.4, hidden: true, glow: 0.4 }); star.p.x = x; star.show(0.8, 'star'); callOut({ p: { x, y: y - 1.9, z: -3 } }, name, 9); }; });
  await tell(6, 6, { '有一嬰孩': () => { light.pulse(4); play('harp'); glint(cot.p.x, 1.8, -0.4, '#fff4c8', 60); }, '賜給我們': () => { people.forEach(person => person.face('pray')); }, '擔在他的肩頭': () => { const crown = thing('goldcrown', [0.6, 0.8], -0.4, { scale: 0.4, y: 3.2, hidden: true, glow: 0.3 }); crown.show(1, 'chime'); }, '奇妙策士': signs[0], '全能的': signs[1], '永在的父': signs[2], '和平的君': () => { signs[3](); play('horn'); } }, { endHold: 2 });
  const hall = await changeScene(() => { ivoryHouse({ throne: at(1.6, 2.6), mood: 'light', centre: CENTRE }); const group = folk(['widow', [-1.2, -2.6], -0.7, 'teal'], ['boy', [-0.4, -1.4], -0.6, 'sun', 0.72], ['elder', [-2.2, -4], -0.8, 'wool']); group.forEach(person => person.face('side')); standBy(CENTRE); return { group, light: heaven(at(1.6, 2.6), { rest: 0.4 }) }; });
  await tell(7, 7, { '加增無窮': () => { hall.light.pulse(4); play('light'); }, '大衛的寶座上': () => { glint(at(1.6, 2.6), 3, -2, '#ffe2a0', 60); play('horn'); }, '公平公義': () => { hall.group.forEach(person => person.face('up')); play('chime'); }, '直到永遠': () => { lightsRise([1.6, 2.6], { count: 50, wide: 6 }); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function cedarsForSycamores() {
  // 北方的城牆塌了，他們說：沒關係，我們用更好的石頭蓋；桑樹被砍了，就換成香柏樹。可是東邊和西邊，都有敵人張著口走過來
  land('gold', 'south', 'city', { hill: 0.8, grass: 360, flowers: 0.2, trees: ['olive', 'olive'] }); const wall = new Actor('gardenwall:1', at(1, 1), -1.8, { scale: fit(0.5, 0.62) }), fig = thing('mulberry', [3.2, 6], -2, { scale: 0.86 }), builders = folk(['mason', [-0.8, -2.2], -0.7, 'ash'], ['cutter', [2, 3.8], -0.7, 'moss'], ['prince', [-1.8, -4], -0.9, 'crimson']); builders.forEach(person => person.face('side')); await arrive(CENTRE, '走進北方的城');
  await tell(8, 10, { '一言入於雅各家': () => { arcOfLight([at(-6, -12), 8, -4], [CENTRE, 1.4, -1], { high: 1, seconds: 1.6 }); play('light'); }, '驕傲自大': () => { builders[2].face('down'); play('horn'); }, '磚牆塌了': () => { bg(collapse(wall, 1)); }, '鑿石頭建築': () => { builders[0].face('smith'); play('clang'); const fresh = thing('courtwall', [1, 1], -1.8, { scale: fit(0.34, 0.44), hidden: true }); fresh.show(1.2, 'thud'); }, '桑樹砍了': () => { builders[1].face('smith'); play('crack'); bg(fig.tip(1.4, 1).then(() => fig.hide(0.6))); }, '換香柏樹': () => { const cedar = thing('lebanoncedar', [3.4, 6.4], -2.2, { scale: fit(0.5, 0.62), hidden: true }); later(0.4, () => cedar.show(1.2, 'rise')); } });
  const east = shades(Array.from({ length: fit(3, 5) }, (_, i) => ['soldier', at(8 + i, 14 + i * 1.2), -0.9 - i % 2 * 0.5])), west = shades(Array.from({ length: fit(3, 4) }, (_, i) => ['soldier', at(-8 - i, -14 - i * 1.2), -1.2 - i % 2 * 0.4]));
  await tell(11, 12, { '激動以色列的仇敵': 'drum', '東有亞蘭人': () => { east.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(4 + index * 0.6, 7 + index * 1), person.p.z, true)); }); play('step'); }, '西有非利士人': () => { west.forEach((person, index) => { person.sp = 2.4; bg(walkTo(person, at(-3 - index * 0.5, -6.4 - index * 0.9), person.p.z)); }); }, '張口要吞吃': () => { builders.forEach(person => person.face('glum')); skyTo('storm', 2.6); play('roar'); }, '還未轉消': 'thunder' }, { endHold: 2.8 }); await close();
}

async function headAndTail() {
  // 帶路的人走在最前面，手指著錯的方向，後面的人一個跟著一個。高高的棕枝和低低的蘆葦，一天之內都被剪下來
  land('dusk', 'jordanbank', 'hold', { hill: 0.5, grass: 420, flowers: 0, trees: ['palm', 'palm'] }); const palm = thing('datepalm:0', [3, 5.4], -2, { scale: fit(0.6, 0.72) }), reed = thing('veg:papyrus', [1.8, 3.2], -1, { scale: 0.8 }), leaders = folk(['elder', [-0.6, -1.4], -0.7, 'crimson'], ['prophetb', [0.4, 0], -0.8, 'plum']), followers = folk(['youth', [-1.7, -3.2], -0.8, 'moss'], ['widow', [-2.4, -4.4], -0.7, 'dim'], ['boy', [-3, -5.4], -0.6, 'dim', 0.72]); [...leaders, ...followers].forEach(person => person.face('side')); await arrive(CENTRE, '走到河邊的小路');
  await tell(13, 15, { '沒有尋求': () => { heaven(at(-3, -7), { rest: 0.3 }).pulse(3); play('breath'); }, '一日之間': 'thunder', '剪除頭與尾': () => { play('crack'); palm.tip(1.4, 1.2); later(1, () => { play('thud'); stirDust(palm.p.x + 2, 24, 2); }); }, '棕枝與蘆葦': () => { reed.tip(-1.4, 0.8); }, '就是頭': () => { callOut(leaders[0], '頭', 2); }, '就是尾': () => { callOut(leaders[1], '尾', 2); play('low'); } });
  await tell(16, 17, { '走錯了路': () => { const gap = crackInGround(at(3.4, 6), 0.2, { scale: fit(0.5, 0.7) }); gap.open?.(); [...leaders, ...followers].forEach((person, index) => { person.sp = 1.4; bg(walkTo(person, person.p.x + fit(1.8, 3.4), person.p.z)); void index; }); play('step'); }, '孤兒寡婦': () => { followers[1].face('glum'); followers[2].face('glum'); play('flute'); }, '愚妄的話': 'say3', '還未轉消': () => { play('thunder'); skyTo('storm', 2); } }, { endHold: 2.6 }); await close();
}

async function wickednessBurnsLikeFire() {
  // 一點火落在荊棘裡，燒進了樹林，煙一圈一圈地往上捲。城裡的人搶來搶去，誰也吃不飽。火燒過的地上，只有樹墩子旁邊還是綠的
  land('blaze', 'gopher', 'war', { hill: 0.7, grass: 120, flowers: 0, trees: ['oak', 'oak', 'oak', 'oak'] }); const bushes = [[-0.6, -2], [1, 1.4], [2.6, 4.6]].map((spot, index) => thing('thornhedge', spot, -1.4 - index % 2 * 0.5, { scale: fit(0.44, 0.54) })), men = folk(['man', [-2, -4.4], -0.6, 'ash'], ['youth', [3.6, 6.8], -0.6, 'dim']); men[0].face('side'); men[1].face('side', true); await arrive(CENTRE, '走到樹林邊上');
  const smoke = whirlwind(at(1.2, 1.8), { z: -3, colour: '#6c5c58', spark: '#ff9040', bright: 0.7, high: 10 });
  await tell(18, 19, { '像火焚燒': () => { bushes.forEach((bush, index) => later(index * 0.4, () => { fire(bush.p.x, bush.p.z + 0.2, 1.3, 1, 1); play('fire'); bush.u.uTint.value.set('#1c100c'); })); }, '就成為煙柱': () => { smoke.to(1, 2.4); play('wind'); }, '地都燒遍': () => { [-4, -2.4, 4.2].forEach((dx, index) => fire(at(dx, dx * 2), -2.4 - index * 0.3, 1.1, 0.8, 1)); play('crackle'); } });
  await tell(20, 21, { '右邊搶奪': () => { men[0].sp = 3; bg(walkTo(men[0], at(0.6, 1), -0.5)); men[1].sp = 3; bg(walkTo(men[1], at(1.5, 2.2), -0.5, true)); play('drum'); }, '仍不飽足': () => { men.forEach(person => person.face('glum')); }, '攻擊猶大': 'low', '還未轉消': () => { smoke.to(0, 2.4); skyTo('night', 3, { stars: 0.6 }); play('wind'); }, '仍伸不縮': () => { lightTree(9, { spot: [-1.4, -3], z: -1.6 }); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [aGreatLight, theYokeIsBroken, untoUsAChildIsBorn, cedarsForSycamores, headAndTail, wickednessBurnsLikeFire];
