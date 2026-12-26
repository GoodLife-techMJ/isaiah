// 以賽亞書第二十章：脫下鞋，赤腳行走三年；不過是如此
import { bg, later, play } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { CENTRE, at, fit, folk, land, role, thing, words } from './proverbstage.js';
import { shades, skyTo } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { farTown, standAt, village } from './town.js';
import { advance, army, quake } from './battle.js';

async function barefootForThreeYears() {
  // 亞述的將軍打下了海邊的亞實突。先知脫下外衣，把鞋子放在路邊，赤著腳，穿著裡面的白衣，走過市場，走過冬天，走過夏天
  land('gold', 'philistia', 'war', { hill: 0.5, grass: 320, flowers: 0, trees: ['palm', 'palm'] }); const town = farTown(at(3, 6.4), -8, { scale: fit(0.62, 0.84), seed: 15 }), general = role('軍長', [-0.6, -1.6], { pose: 'side', label: '他珥探', garb: 'clay' }), host = army('assyria', fit(4, 7), at(-6, -11), { z: -1.4, spacing: fit(0.8, 1.1) }); await arrive(CENTRE, '走到亞實突城外');
  await tell(1, 1, { '撒珥根': 'horn', '他珥探': () => { general.named(2.4); advance(host, fit(3.6, 7)); play('step'); }, '將城攻取': () => { play('crash'); town.ruin(); quake(0.24); } }, { endHold: 0.6 });
  const street = await changeScene(() => { village({ ...SKY.gold, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'still', spacing: 5.6 }); const prophet = role('以賽亞', [-1.2, -3], { pose: 'down', garb: 'sack' }), watchers = folk(['merchant', [2, 3.6], -0.9, 'crimson'], ['woman', [2.8, 5], -1.1, 'teal'], ['boy', [3.4, 6], -0.8, 'sky', 0.72]); watchers.forEach(person => person.face('side', true)); standBy(CENTRE); return { prophet, watchers }; });
  await tell(2, 3, { '腰間的麻布': () => { street.prophet.named(2.4); heaven(street.prophet.p.x, { rest: 0.3 }).pulse(3); play('light'); }, '脫下你腳上的鞋': () => { const shoes = thing('sandals', [-0.4, -1.8], 0.2, { scale: 0.56, hidden: true }); shoes.show(0.5); street.prophet.garb = 'linen'; street.prophet.face('down'); }, '赤腳行走': () => { street.prophet.sp = 1; bg(walkTo(street.prophet, at(4, 7), -0.4)); play('step'); street.watchers.forEach((person, index) => later(1 + index * 0.6, () => person.face('side', index === 0))); }, '三年': () => { skyTo('mist', 1.6); snowfall({ width: fit(12, 26), centre: CENTRE }).fall(0.6, 1); later(2, () => { skyTo('scorch', 1.6); play('flute'); }); }, '預兆奇蹟': 'horn' }, { endHold: 3 }); await close();
}

async function suchIsOurHope() {
  // 一長排被抓走的埃及人和古實人，赤著腳走過沙灘。海邊的居民站在高處看著：我們以為可以靠他們的，原來也不過是這樣
  land('dust', 'coast', 'grief', { hill: 0.8, grass: 120, flowers: 0, trees: ['palm', 'palm'] }); const watchers = folk(['elder', [-1.4, -3.6], -2.2, 'wool'], ['merchant', [-0.4, -2], -2.4, 'plum'], ['mother', [0.6, -0.4], -2.2, 'teal'], ['youth', [1.6, 1.2], -2.4, 'moss']); watchers.forEach(person => { standAt(person, 0.75); person.face('down'); }); const captives = folk(...Array.from({ length: fit(5, 8) }, (_, index) => [index % 2 ? 'cushite' : 'egypt', [-7 - index * 0.9, -13 - index * 1.4], -0.4 - index % 2 * 0.2, 'linen', index % 4 === 3 ? 0.8 : 1])), guards = shades([['soldier', at(-6, -11.6), -0.7], ['soldier', at(-11.6, -25), -0.6]]); captives.forEach(person => { person.sp = 1.4; person.face('glum'); }); await arrive(CENTRE, '走到海邊的高處');
  [...captives, ...guards].forEach(person => { person.sp = 1.5; bg(walkTo(person, person.p.x + fit(11, 20), person.p.z)); });
  await tell(4, 5, { '擄去埃及人': 'step', '掠去古實人': 'drum', '無論老少': () => { play('flute'); }, '驚惶羞愧': () => { watchers.forEach(person => person.face('glum')); play('low'); } });
  await tell(6, 6, { '沿海一帶': () => { play('splash'); }, '不過是如此': () => { words(watchers[1], watchers[2], 'many', { count: 14 }); watchers.forEach((person, index) => person.face('side', index % 2 === 0)); }, '我們怎能逃脫': () => { watchers.forEach(person => person.face('up')); skyTo('dusk', 3); play('wind'); lightTree(20, { spot: [3.4, 6.4], z: -2 }); } }, { endHold: 5.8 }); await close(2);
}

export const SCENES = [barefootForThreeYears, suchIsOurHope];
