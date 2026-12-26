// 以賽亞書第十五章：一夜之間；隨走隨哭
import { Beast, bg, later, play, wind } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { CENTRE, at, fit, folk, land, role } from './proverbstage.js';
import { way } from './psalmland.js';
import { shadeBeasts, skyTo } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { tremble, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { callOut } from './actors.js';
import { farTown, roofHouse, village } from './town.js';
import { head } from './handy.js';

async function laidWasteInANight() {
  // 夜裡，一座城的燈一盞一盞滅了，天亮的時候只剩下斷牆。屋頂上、街市上，每個人都穿著麻布在哭；哭聲從這座城，傳到那座城
  land('night', 'moabhighland', 'grief', { hill: 1, grass: 220, flowers: 0, trees: ['acacia', 'acacia'], stars: 1 }); const towns = [[-2.6, -7, 7], [2.8, 6, 13]].map(([phone, wide, seed]) => { const town = farTown(at(phone, wide), -9, { scale: fit(0.5, 0.7), seed, houses: 5 }); town.light(0.1); return town; }); await arrive(CENTRE, '走到摩押的高原');
  await tell(1, 1, { '摩押的亞珥': () => { callOut(towns[0].walls[1], '亞珥', 2.4); towns[0].dark(1.4); play('low'); later(1.6, () => towns[0].ruin()); }, '摩押的基珥': () => { callOut(towns[1].walls[1], '基珥', 2.4); towns[1].dark(1.4); play('low'); later(1.6, () => towns[1].ruin()); } }, { hold: 0.4, endHold: 1 });
  const street = await changeScene(() => { const house = roofHouse(at(2.2, 3.8), { scale: fit(0.8, 1) }); void house; village({ ...SKY.dust, place: 'moabhighland' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.6 }); const mourners = folk(['elder', [-1.4, -3.4], -0.7, 'sack'], ['widow', [-0.5, -1.8], -0.9, 'sack'], ['man', [0.4, 0], -0.7, 'sack'], ['mother', [1.4, 1.8], -0.8, 'sack'], ['youth', [2.4, 3.6], -0.7, 'sack']); mourners.forEach(person => person.face('glum')); standBy(CENTRE); return { mourners }; });
  await tell(2, 4, { '到高處去哭泣': () => { street.mourners.slice(0, 3).forEach(person => { person.face('bow'); weep(person, 6); }); play('flute'); }, '頭上光禿': 'breath', '腰束麻布': () => { street.mourners.forEach(person => person.face('sit')); }, '眼淚汪汪': () => { street.mourners.forEach(person => weep(person, 5)); play('flute'); }, '達到雅雜': () => { [0, 1, 2].forEach(index => later(index * 0.6, () => arcOfLight([street.mourners[index].p.x, 2, -0.6], [at(5, 11), 4, -8], { colour: '#a8b8d8', seconds: 1.4 }))); play('horn'); }, '人心戰兢': () => { tremble(street.mourners, 0.03); } }, { endHold: 2.6 }); await close();
}

async function weepingAsTheyGo() {
  // 一條往南邊的路，背著包袱的人一面走，一面哭。河乾了，青草枯了。說話的先知站在路邊，他也哭了
  land('scorch', 'moabplain', 'grief', { hill: 0.8, grass: 60, flowers: 0, trees: ['stump', 'acacia'] }); way((t, bend) => [at(-9, -16) + t * fit(18, 32), -0.5 + Math.sin(t * 5) * 0.4 * bend], { wide: 1.3, colour: '#b89468' }); const prophet = role('以賽亞', [-1.8, -4], { pose: 'side', z: -1.6 }), walkers = folk(['mother', [-6, -11], -0.5, 'dim'], ['boy', [-6.8, -12.2], -0.4, 'dim', 0.72], ['elder', [-7.8, -13.8], -0.6, 'sack'], ['father', [-8.8, -15.4], -0.4, 'dim'], ['girl', [-9.6, -16.8], -0.5, 'dim', 0.72]); [0, 3].forEach(index => head(walkers[index], 'basketwide', { scale: 0.36 })); await arrive(CENTRE, '走到往瑣珥的路上');
  walkers.forEach((person, index) => { person.sp = 1.2; bg(walkTo(person, at(3.4 - index * 0.9, 5.4 - index * 1.5), person.p.z)); });
  await tell(5, 6, { '我心為摩押悲哀': () => { prophet.named(2.6); prophet.face('glum'); weep(prophet, 6); play('heart'); }, '隨走隨哭': () => { walkers.forEach(person => weep(person, 7)); play('flute'); }, '成為乾涸': () => { const bed = crackInGround(at(1.6, 2.4), 0.9, { scale: fit(0.5, 0.7) }); bed.open?.(1); play('crack'); }, '一無所有': () => { wind(60, 22); play('wind'); } });
  await tell(7, 9, { '運過柳樹河': () => { const donkey = new Beast('donkey', at(-7, -13), -1.2, { s: 0.84 }); donkey.sp = 2; bg(donkey.go(at(8, 14), -1.2)); play('step'); }, '遍聞摩押的四境': () => { play('horn'); later(0.8, () => play('flute')); }, '充滿了血': () => { skyTo('ember', 3); play('low'); }, '叫獅子來': () => { shadeBeasts('lion', [[at(4.4, 9), -3]], { scale: 1 }); play('roar'); walkers.forEach(person => person.face('side', true)); later(1, () => lightTree(15, { spot: [-0.6, -1.6], z: -2 })); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [laidWasteInANight, weepingAsTheyGo];
