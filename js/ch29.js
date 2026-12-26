// 以賽亞書第二十九章：亞利伊勒；如夢景；封住的書卷；心卻遠離；聾子聽見
import { Actor, bg, glint, later, petals, play, setMood, tween, wind } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { mistBank, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing } from './proverbstage.js';
import { stirDust, torchHost } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { callOut, heaven, holding } from './actors.js';
import { bonfire, farTown, home } from './town.js';
import { inHands } from './land.js';
import { cheer } from './kingdom.js';
import { dozing } from './wild.js';
import { bolt } from './citadel.js';
import { templeCourt } from './temple.js';
import { dance } from './choir.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';
import { tentsBehind } from './gathering.js';

async function ariel() {
  // 城裡年年過節，燈火很亮。忽然城外圍滿了敵人的營火。地底下傳來很小很小的聲音，像從灰塵裡說話
  land('dusk', 'salem', 'pipe', { hill: 1, grass: 360, flowers: 0.1, trees: ['olive', 'olive'], stars: 0.8 }); const city = farTown(at(2.4, 4.6), -8.6, { scale: fit(0.62, 0.84), wings: 2, seed: 44 }); city.light(1); const dancers = folk(['maid', [-0.4, -1.2], -0.8, 'rose'], ['youth', [0.6, 0.4], -0.7, 'moss'], ['mother', [1.6, 2], -0.8, 'teal'], ['boy', [2.4, 3.4], -0.5, 'sky', 0.72]); dance(dancers, 0.14); await arrive(CENTRE, '走到過節的城外');
  await tell(1, 2, { '亞利伊勒': 'horn', '節期照常周流': () => { cheer(dancers, at(1, 1), { flowers: 30 }); tune([0, 4, 7, 9, 7, 4], 0.26); }, '困難': () => { setMood('hold'); play('thunder'); skyTo('night', 2, { stars: 0.4 }); dancers.forEach(person => person.face('glum')); }, '仍以她': () => { heaven(at(2.4, 4.6), { z: -8, rest: 0.4 }).pulse(3); play('harp'); } });
  await tell(3, 4, { '四圍安營': () => { torchHost({ count: fit(120, 240), inner: fit(4, 7), outer: fit(12, 24), size: 0.36 }).gather(1, 2); play('drum'); }, '築壘攻擊': () => { quake(0.2); play('crash'); }, '從地中說話': () => { setMood('silent'); play('breath'); for (let i = 0; i < 5; i++) later(i * 0.8, () => vapour(at(-1 + i * 0.8, -2 + i * 1.6), 0.9, 0, { count: 10, high: 0.3 })); }, '低低微微': () => { play('breath'); dancers.forEach(person => person.face('bow')); } }, { endHold: 2.8 }); await close();
}

async function likeADreamInTheNight() {
  // 敵人多得像灰塵；一陣雷、一陣大風，全都飛走了，好像作了一場夢。有個餓著肚子的兵夢見滿桌的餅，醒過來，手裡什麼也沒有
  land('storm', 'ridge', 'war', { hill: 1.2, grass: 200, flowers: 0, trees: ['stump', 'acacia'] }); const host = shades(Array.from({ length: fit(7, 14) }, (_, index) => ['officer', at(-2.6 + index * 0.95, -6 + index * 1.05), -1.4 - index % 3 * 0.6]), { colour: '#4c4858' }); host.forEach(person => person.face('side')); await arrive(CENTRE, '走到大軍的前面');
  await tell(5, 6, { '像細塵': () => { host.forEach((person, index) => later(index * 0.1, () => stirDust(person.p.x, 10, 0.8))); play('wind'); }, '忽然臨到': 'breath', '用雷轟': () => { bolt(at(-3, -6)); bolt(at(4, 8)); play('thunder'); quake(0.3, 2.4); }, '旋風': () => { wind(120, 28); play('wind'); }, '吞滅的火焰': () => { glint(CENTRE, 5, -5, '#ff9040', 80); play('fire'); }, '討罪': () => { host.forEach((person, index) => later(index * 0.06, () => person.leave(0.8))); } }, { endHold: 0.6 });
  const camp = await changeScene(() => { land('deepnight', 'ridge', 'still', { hill: 1.2, grass: 260, flowers: 0, trees: ['stump', 'acacia'], stars: 1.4 }); tentsBehind(at(0.6, 1), { count: fit(3, 5), z: -4.6 }); bonfire(at(-1.8, -4.4), -1.2, 0.7); const soldier = folk(['soldier', [1, 1.4], -0.7, 'iron'])[0]; soldier.face('sit'); dozing(soldier); standBy(CENTRE); return { soldier }; });
  await tell(7, 8, { '必如夢景': 'star', '夢中吃飯': () => { const food = pictureRow(['bread', 'figs', 'cluster'], at(1, 1.4), fit(5.4, 4.6), { size: 1.3 }); food.show(); play('flute'); later(3.4, () => { food.hide(); camp.soldier.dozing = false; camp.soldier.face('down'); play('breath'); }); }, '夢中喝水': () => { camp.soldier.face('sit'); camp.soldier.dozing = true; const cup = pictureRow(['waterjug', 'handbowl'], at(1, 1.4), fit(5.4, 4.6), { size: 1.3 }); cup.show(); play('splash'); later(3.4, () => { cup.hide(); camp.soldier.dozing = false; camp.soldier.face('glum'); play('low'); }); }, '攻擊錫安山': 'horn' }, { endHold: 2.8 }); await close();
}

async function theSealedBook() {
  // 大家昏昏沉沉，站著也睡著。有人把一卷封住的書交給識字的人，他說：封住了，我不能念。又交給不識字的人，他說：我不識字
  stoneHall({ hemiI: 0.8, keyI: 0.7 }, { lamp: at(3.6, 6.6), mood: 'still' }); const sleepy = folk(['elder', [2.6, 4.6], -1.6, 'wool'], ['priest', [3.5, 6.4], -1.7, 'linen']), scribe = folk(['scribe', [0.6, 0.6], -0.8, 'sky'])[0], farmer = folk(['man', [1.8, 2.8], -0.7, 'clay'])[0], bearer = folk(['youth', [-1.2, -3.2], -0.7, 'moss'])[0], book = inHands(bearer, 'lawscroll:1', { scale: 0.5 }); sleepy.forEach(person => { person.face('sit'); dozing(person); }); bearer.face('side'); scribe.face('side', true); farmer.face('side', true); await arrive(CENTRE, '走進放書卷的大廳');
  await tell(9, 10, { '等候驚奇': 'breath', '東倒西歪': () => { sway([scribe, farmer, bearer], 0.1, 1.6); play('low'); }, '沉睡的靈': () => { [scribe, farmer].forEach(person => { person.face('glum'); }); mistBank([1.4, 2], -0.6, { wide: fit(6, 11), high: 0.8, every: 1.6 }); play('wind'); }, '封閉你們的眼': 'drum' });
  await tell(11, 12, { '如封住的書卷': () => { bearer.face('side'); play('scribble'); }, '交給識字的': () => { bg(walkTo(bearer, at(-0.4, -0.7), -0.7)); scribe.face('side', true); }, '因為是封住了': () => { scribe.face('glum'); play('thud'); }, '交給不識字的': () => { bg(walkTo(bearer, at(1, 1.5), -0.4)); farmer.face('side', true); play('step'); }, '我不識字': () => { farmer.face('glum'); play('low'); } }, { endHold: 2.8 }); void book; await close();
}

async function withTheirLips() {
  // 院子裡的人舉著手，嘴巴一直動；可是一顆一顆心從他們身上飄出去，飄得好遠。陶器轉過頭來，對窯匠說：你不會做
  templeCourt(SKY.gold, { stage: 4, centre: at(2, 3.6), pillars: true, mood: 'hold' }); const crowd = folk(['man', [-1, -2.6], -0.7, 'ochre'], ['mother', [0, -1], -0.8, 'teal'], ['wealthy', [1, 0.8], -0.7, 'purple'], ['elder', [2, 2.6], -0.8, 'wool']); crowd.forEach(person => person.face('pray')); await arrive(CENTRE, '走進聖殿的院子');
  await tell(13, 14, { '用嘴唇尊敬我': () => { crowd.forEach((person, index) => later(index * 0.2, () => vapour(person.p.x, 1.9, 0, { count: 12, drift: 0.2 }))); play('harp'); }, '心卻遠離': () => { crowd.forEach((person, index) => later(index * 0.3, () => { const soul = new Actor('hearttablet', person.p.x, -0.3, { y: 1.4, scale: 0.36, sink: 0, shadow: false }); play('pop'); bg(tween(5, t => { soul.p.x = person.p.x + t * fit(7, 13); soul.p.y = 1.4 + t * 5; soul.p.z = -0.3 - t * 6; }).then(() => soul.remove())); })); crowd.forEach(person => person.face('glum')); }, '人的吩咐': 'low', '奇妙的事': () => { heaven(at(1, 1.4), { rest: 0.4 }).pulse(4); play('light'); } }, { endHold: 0.7 });
  const shop = await changeScene(() => { home({ hemiI: 0.86, keyI: 0.76 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 24, lamps: [at(-3, -6), at(3.6, 7)] }); const wheel = thing('potterswheel', [1.4, 2], -0.8, { scale: fit(0.8, 0.94) }), potter = folk(['father', [0.4, 0.4], -0.9, 'clay'])[0], pots = ['clayjar', 'waterjars', 'gourds'].slice(0, 2).map((name, index) => thing(name, [2.8 + index * 0.9, 4.8 + index * 1.8], -1.2, { scale: 0.62 })); void pots; potter.face('side'); standBy(CENTRE); return { wheel, potter }; });
  await tell(15, 16, { '誰看見我們': () => { play('breath'); glint(at(-2.8, -5.6), 2.6, -1, '#ffe2a0', 20); }, '看窯匠如泥': () => { shop.potter.face('smith'); play('scribble'); }, '他沒有製作我': () => { bg(tween(1.6, t => { shop.wheel.mesh.rotation.z = Math.sin(t * 14) * 0.08; })); play('creak'); shop.potter.face('side'); }, '他沒有聰明': 'low' }, { endHold: 2.8 }); await close();
}

async function theDeafShallHear() {
  // 山變成了田，田裡長滿了樹。聽不見的孩子忽然轉過頭；看不見的人放下手杖，看見的第一樣東西是光。老雅各數著他的兒孫，再也不臉紅了
  land('mist', 'cedars', 'life', { hill: 1.2, grass: 460, flowers: 0.5, trees: ['cedar', 'cedar', 'olive', 'fig'] }); const deaf = folk(['boy', [0, -0.6], -0.6, 'sky', 0.76])[0], blind = folk(['elder', [1.6, 2.2], -0.7, 'dim'])[0], poor = folk(['widow', [2.6, 4], -0.8, 'dim'], ['man', [-1, -2.6], -0.8, 'clay']), staff = holding(blind, 'crutch', { scale: 0.6 }); deaf.face('down'); await arrive(CENTRE, '走到霧裡的樹林');
  await tell(17, 19, { '變為肥田': () => { skyTo('morning', 4); petals(40, CENTRE, 18, ['#c8f0a0', '#fff4c0', '#a8e088']); play('rise'); }, '聾子必聽見': () => { play('chime'); glint(deaf.p.x, 1.5, -0.4, '#ffe8b0', 40); deaf.face('side'); tune([0, 4, 7], 0.4); heart(deaf, { power: 1.2 }).beat(); }, '瞎子的眼': () => { play('light'); later(0.4, () => { staff.remove?.(); blind.face('up'); glint(blind.p.x, 1.9, -0.4, '#ffffff', 60); heart(blind, { power: 1.2 }).beat(); }); }, '增添歡喜': () => { poor.forEach(person => person.face('up')); play('harp'); }, '必因以色列的聖者': () => { heaven(at(1, 1.4), { rest: 0.4 }).pulse(4); } });
  await tell(20, 21, { '已歸無有': () => { const gone = shades([['scoundrel', at(4, 7.6), -1.6], ['scoundrel', at(4.8, 9), -1.8]]); gone.forEach(person => person.leave(2)); play('wind'); }, '定無罪的為有罪': 'low' }, { endHold: 0.6 });
  const family = await changeScene(() => { land('gold', 'hebron', 'psalm', { hill: 1, grass: 440, flowers: 0.4, trees: ['oak', 'olive'] }); const grandfather = folk(['elder', [0.6, 0.6], -0.9, 'wool'])[0], children = folk(['father', [1.7, 2.4], -0.8, 'ochre'], ['mother', [2.6, 4], -0.9, 'teal'], ['girl', [-0.4, -1], -0.5, 'sun', 0.7], ['boy', [-1.1, -2.4], -0.6, 'sky', 0.72], ['maid', [3.4, 5.6], -0.7, 'rose'], ['youth', [-1.8, -4], -0.8, 'moss']); children.forEach(person => person.face('side', person.p.x > grandfather.p.x)); standBy(CENTRE); return { grandfather, children }; });
  await tell(22, 24, { '必不再羞愧': () => { callOut(family.grandfather, '雅各', 2.6); family.grandfather.face('up'); play('harp'); }, '我手的工作': () => { family.children.forEach((person, index) => later(index * 0.2, () => heart(person, { power: 0.9 }).beat())); play('heart'); }, '敬畏以色列的': () => { family.children.forEach(person => person.face('pray')); heaven(at(0.6, 0.6), { rest: 0.4 }).pulse(4); play('light'); }, '必得明白': () => { play('chime'); lightTree(29, { spot: [-3, -7], z: -2.6 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [ariel, likeADreamInTheNight, theSealedBook, withTheirLips, theDeafShallHear];
