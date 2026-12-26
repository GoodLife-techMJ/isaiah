// 以賽亞書第三章：所倚靠的糧和水；義人和惡人；站著審判；錫安的女子
import { bg, glint, later, play, splash } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { skyTo } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cityGate, farTown, village } from './town.js';
import { inHands, onHead, vineyard } from './land.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function theStayOfBreadAndWater() {
  // 倉房裡的糧一袋一袋不見了，水缸見了底；勇士、審判官、先知的位子一個一個空下來。有人拉住自己的弟兄：你還有一件衣服，你來作王吧
  stoneHall({ hemi: '#d8c8a8' }, { mood: 'hold', lamp: 12 }); const stores = [['grainheap', -1.4, -3.4], ['sack', -0.2, -1.6], ['waterjars', 1, 0.4], ['bread', 2.2, 2.2]].map(([name, phone, wide]) => thing(name, [phone, wide], -1.8, { scale: 0.66 })), leaders = folk(['soldier', [-1.8, -4.4], -0.7, 'iron'], ['judge', [2.6, 3.8], -0.8, 'plum'], ['elder', [3.5, 5.6], -0.9, 'wool'], ['officer', [4.4, 7.4], -0.7, 'armour']); leaders.forEach((person, index) => person.face('side', index > 0)); await arrive(CENTRE, '走進城裡的倉房');
  await tell(1, 3, { '所倚靠的糧': () => { stores.slice(0, 2).forEach((item, index) => later(index * 0.4, () => { vapour(item.p.x, 1.2, -1.6, { count: 24 }); item.hide(0.8); })); play('low'); stores[3].hide(1); }, '所仗賴的水': () => { stores[2].tip(1.3, 0.8); splash(stores[2].p.x + 0.8, -1.2, 24, 0.8); play('splash'); }, '勇士和戰士': () => { bg(walkTo(leaders[0], at(-9, -16), -0.7, true)); play('step'); }, '五十夫長': () => { leaders.slice(1).forEach((person, index) => later(index * 0.5, () => { person.sp = 2.4; bg(walkTo(person, at(10, 17), person.p.z)); })); } }, { endHold: 1 });
  const street = await changeScene(() => { village({ ...SKY.dust, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.4 }); const seat = thing('emptychair', [1.4, 2.2], -1.4, { scale: 0.8 }), child = folk(['boy', [0.4, 0.6], -0.7, 'azure', 0.72])[0], people = folk(['youth', [-1.6, -3], -0.8, 'crimson'], ['elder', [-0.7, -1.6], -0.7, 'wool'], ['man', [3.2, 5], -0.8, 'ash'], ['father', [4.2, 6.6], -0.8, 'dim']); people[0].face('side'); people[1].face('glum', true); people[2].face('side'); people[3].face('side', true); child.face('side'); standBy(CENTRE); return { seat, child, people }; });
  await tell(4, 7, { '使孩童作': () => { bg(walkTo(street.child, at(1.4, 2.2), -1.1).then(() => { street.child.face('sit'); onHead(street.child, 'crown', { scale: 0.34, dy: 1.2 }); play('pop'); })); }, '侮慢老年人': () => { street.people[0].jump?.(); play('low'); words(street.people[0], street.people[1], 'harsh', { count: 14 }); }, '你有衣服': () => { bg(walkTo(street.people[2], at(3.4, 5.6), -0.8)); play('step'); holding(street.people[3], 'mantle', { dx: 0.3, dy: 0.5, scale: 0.5 }); }, '我不作醫治': () => { street.people[3].face('glum'); play('thud'); }, '沒有糧食': 'breath' }, { endHold: 2.2 }); await close();
}

async function sayToTheRighteous() {
  // 同一條街上的兩戶人家：這一家種了樹，坐在樹下吃自己種的果子；那一家挖了坑。前面的路，被人一塊一塊拆掉了
  land('gold', 'salem', 'still', { hill: 0.8, grass: 380, flowers: 0.3, trees: ['olive', 'olive'] }); farTown(at(4, 8), -12, { scale: 0.56, seed: 6 }).ruin(); const tree = thing('grandapple:2', [-0.8, -2], -2, { scale: fit(0.5, 0.62) }), good = folk(['father', [-1, -2.4], -0.6, 'moss'], ['girl', [0, -1.2], -0.5, 'sun', 0.72]), evil = folk(['scoundrel', [2.8, 4.6], -0.7, 'ash'])[0], pit = thing('pit', [3.8, 6.2], -0.7, { scale: 0.6 }); void pit; good.forEach(person => person.face('sit')); evil.face('dig'); await arrive(CENTRE, '走到兩戶人家前面');
  await tell(8, 9, { '猶大傾倒': () => { play('crash'); quake(0.16); }, '舌頭和行為': 'low', '並不隱瞞': () => { evil.face('side', true); } });
  await tell(10, 11, { '他必享福樂': () => { for (let i = 0; i < 3; i++) later(i * 0.4, () => { const fruit = thing('applered', 0, 0, { scale: 0.4, y: 3.6 }); fruit.p.x = tree.p.x - 0.8 + i * 0.8; bg(fruit.to(fruit.p.x, 0.75, 0.6)); play('pop'); }); good.forEach(person => heart(person, { power: 0.9 }).beat()); play('chime'); }, '所結的果子': 'harp', '惡人有禍了': () => { play('drum'); evil.face('glum'); }, '受報應': () => { stirDust(evil.p.x, 24, 1.2); bg(walkTo(evil, pit.p.x, -0.7).then(() => { evil.face('sit'); play('thud'); })); } });
  await tell(12, 12, { '孩童欺壓': 'low', '我的百姓啊': () => { heaven(CENTRE, { rest: 0.4 }).pulse(3); play('flute'); }, '毀壞你': () => { quake(0.2); const gap = crackInGround(at(0.8, 0.8), 0.4, { scale: fit(0.5, 0.7) }); gap.open?.(); play('crack'); } }, { endHold: 2.8 }); await close();
}

async function heStandsToJudge() {
  // 葡萄園裡一串葡萄也沒有了。長老和首領站成一排，背後堆著從窮人家裡拿來的東西；光從上面照下來，照得清清楚楚
  vineyard({ ...SKY.harvest }, { start: CENTRE - 10, from: -9, to: 30, mood: 'hold', hill: 0.6 }); const elders = folk(['judge', [1.4, 2.2], -0.9, 'crimson'], ['elder', [2.4, 3.8], -0.8, 'plum'], ['prince', [3.4, 5.4], -0.9, 'purple']), poor = folk(['widow', [-1.6, -3.4], -0.7, 'dim'], ['man', [-0.7, -2], -0.9, 'sack'], ['boy', [-2.3, -4.6], -0.6, 'dim', 0.72]), loot = [['basketwide', 2, 3.2], ['sack', 3, 4.8], ['quilt', 4.2, 6.8]].map(([name, phone, wide]) => thing(name, [phone, wide], -1.8, { scale: 0.6 })); elders.forEach(person => person.face('side', true)); poor.forEach(person => person.face('side')); await arrive(CENTRE, '走進被吃光的葡萄園');
  await tell(13, 15, { '站著審判': () => { heaven(CENTRE, { rest: 0.4 }).pulse(4); play('light'); play('thunder'); }, '長老和首領': () => { elders.forEach((person, index) => later(index * 0.25, () => person.face('down'))); }, '吃盡葡萄園': () => { elders[0].face('glum'); play('low'); }, '都在你們家中': () => { loot.forEach((item, index) => later(index * 0.3, () => { item.u.uLit.value = 0.3; glint(item.p.x, 1.4, -1.5, '#ffe2a0', 20); play('pop'); })); }, '為何壓制': () => { elders.forEach(person => person.face('bow')); }, '搓磨貧窮人': () => { poor.forEach(person => person.face('up')); poor.forEach(person => heart(person, { power: 0.7 }).beat()); play('heart'); } }, { endHold: 3 }); await close();
}

const ORNAMENTS = [['armlet', '腳釧'], ['goldring', '耳環'], ['shawl', '蒙臉的帕子'], ['goldnecklace', '足鍊'], ['perfumejar', '香盒'], ['nosering', '鼻環'], ['mantle', '外套'], ['jewelbag', '荷包']];
async function theDaughtersOfZion() {
  // 錫安的女子慢慢走過大街，腳上的鈴鐺一步一響。到了那一天，首飾一樣一樣掉下來，城門空了，她坐在地上，手裡只剩一條繩子
  cityGate({ ...SKY.gold }, { centre: CENTRE + fit(2.4, 4.4), mood: 'city' }); const women = folk(['lady', [-3, -6], -0.7, 'purple'], ['princess', [-4.2, -7.8], -1, 'crimson'], ['maid', [-5.4, -9.6], -0.8, 'sun']); women.forEach(person => { person.sp = 1.1; person.face('side'); }); await arrive(CENTRE, '走到城門口的大街');
  await tell(16, 17, { '錫安的女子': () => { women.forEach((person, index) => bg(walkTo(person, at(1.8 - index * 1.1, 2.8 - index * 2), person.p.z))); for (let i = 0; i < 9; i++) later(i * 0.6, () => play('chime')); }, '腳下玎璫': () => { women.forEach(person => glint(person.p.x, 0.9, 0, '#ffe08c', 12)); }, '頭長禿瘡': () => { women.forEach(person => person.face('glum')); play('low'); skyTo('dusk', 4); } });
  const falling = ORNAMENTS.map(([art, words], index) => ({ words, drop: () => { const item = thing(art, 0, 0.2 + (index % 3) * 0.24, { scale: 0.4, y: 2.1 }); item.p.x = women[index % 3].p.x + (index % 2 ? 0.5 : -0.5); bg(item.to(item.p.x + (index % 2 ? 0.3 : -0.3), 0.78, 0.5)); play(index % 2 ? 'clang' : 'pop'); } }));
  await tell(18, 23, Object.fromEntries(falling.map(({ words, drop }) => [words, drop])), { hold: 0.3 });
  await tell(24, 26, { '代替馨香': () => { women.slice(1).forEach(person => bg(walkTo(person, at(11, 18), person.p.z))); play('wind'); }, '繩子代替': () => { women[0].garb = 'sack'; women[0].face('glum'); inHands(women[0], 'rope', { scale: 0.4 }); }, '倒在刀下': 'drum', '必悲傷': () => { skyTo('ash', 3); play('horn'); }, '坐在地上': () => { women[0].face('sit'); stirDust(women[0].p.x, 14, 1); later(1, () => lightTree(3, { spot: [-1.6, -3.4], z: -2.4 })); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [theStayOfBreadAndWater, sayToTheRighteous, heStandsToJudge, theDaughtersOfZion];
