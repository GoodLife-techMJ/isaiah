// 以賽亞書第十六章：隱藏被趕散的人；西比瑪的葡萄；三年之內
import { Beast, R, bg, glint, later, onUpdate, play, wind } from './kit.js';
import { arcOfLight, lightTree } from './isaiahstage.js';
import { passingShadow, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing } from './proverbstage.js';
import { sunset } from './psalmland.js';
import { birdFlight, skyTo, tune } from './psalmthings.js';
import { walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { inHands, vineyard } from './land.js';
import { harpNotes } from './elah.js';
import { arkTent, riverside } from './citadel.js';

async function hideTheOutcasts() {
  // 渡口擠滿了逃難的人，像從窩裡掉出來的小鳥。有人撐開一塊布，讓他們躲在影子裡。遠遠的錫安，有一個空的寶座慢慢亮起來
  riverside({ ...SKY.noon }, { mood: 'hold', wide: 4, near: 1, place: 'moabhills', reeds: 8 }); const refugees = folk(['mother', [0.6, 1], -0.2, 'dim'], ['girl', [1.4, 2.2], -0.1, 'dim', 0.72], ['elder', [2.2, 3.4], -0.3, 'sack'], ['youth', [3, 4.8], -0.1, 'dim']), lamb = new Beast('sheep', at(-2, -5), -0.2, { s: 0.6 }); refugees.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到亞嫩渡口', { lane: 2, up: [4.2, 3.4], pitch: 11 });
  await tell(1, 2, { '羊羔奉給': () => { lamb.sp = 2; bg(lamb.go(at(-0.4, -1), -0.2)); play('sheep'); }, '像遊飛的鳥': () => { [0, 1, 2, 3].forEach(index => birdFlight([at(6, 11) + index, 2 + index * 0.6, -2], [at(-7, -13), 5 + index * 0.5, -4], { seconds: 3 + index * 0.4, scale: 0.7 })); play('bird'); refugees.forEach(person => person.face('glum')); }, '拆窩的雛': 'breath' });
  const cloth = thing('suncanopy', [1.8, 2.8], -0.9, { scale: fit(0.8, 1), hidden: true }), host = folk(['father', [-6, -11], -0.2, 'azure'])[0];
  await tell(3, 4, { '行公平': () => { bg(walkTo(host, at(-0.6, -0.8), -0.2)); play('step'); }, '你的影子': () => { cloth.show(1, 'rise'); passingShadow({ seconds: 6 }); }, '不可顯露逃民': () => { refugees.forEach(person => person.face('sit')); }, '和你同居': () => { inHands(host, 'bread', { scale: 0.44 }); heart(refugees[0], { power: 1 }).beat(); play('heart'); }, '歸於無有': 'thunder' }, { endHold: 0.8 });
  const throne = await changeScene(() => { arkTent({ ark: at(9, 18), mood: 'light', light: 0.9 }); const seat = thing('ivorythrone', [1.6, 2.6], -2, { scale: fit(0.62, 0.74) }), group = folk(['widow', [-1.4, -3], -0.7, 'teal'], ['girl', [-0.7, -1.8], -0.5, 'sun', 0.72]); group.forEach(person => person.face('side')); standBy(CENTRE); return { seat, group, light: heaven(at(1.6, 2.6), { rest: 0.3 }) }; });
  await tell(5, 5, { '寶座因慈愛堅立': () => { throne.light.pulse(4); throne.seat.u.uLit.value = 0.2; play('light'); play('harp'); }, '誠誠實實': () => { glint(throne.seat.p.x, 2.6, -1.8, '#ffe2a0', 60); play('chime'); }, '尋求公平': () => { throne.group.forEach(person => person.face('up')); throne.group.forEach(person => heart(person, { power: 1 }).beat()); }, '速行公義': 'horn' }, { endHold: 3 }); await close();
}

async function vinesOfSibmah() {
  // 西比瑪的葡萄樹，枝子長得很遠，伸過了鹽海；現在折斷了。踹酒的人不唱歌，酒池是乾的。先知的心像琴一樣，為他們輕輕地響
  const vines = vineyard({ ...SKY.gold, place: 'moabhills' }, { start: CENTRE - 10, from: -9, to: 30, mood: 'hold', hill: 0.8 }), press = thing('winepress', [2.2, 3.6], -0.7, { scale: 0.7 }), treaders = folk(['man', [1.8, 3], -0.8, 'moss'], ['youth', [2.8, 4.4], -0.9, 'sun']), proud = folk(['prince', [0, -0.6], -0.8, 'crimson'])[0], prophet = role('以賽亞', [-1.6, -3.6], { pose: 'side', z: -0.5 }); void press; proud.face('down'); await arrive(CENTRE, '走進西比瑪的葡萄園');
  await tell(6, 8, { '極其驕傲': () => { play('horn'); proud.face('up'); }, '是虛空的': () => { vapour(proud.p.x, 2, -0.6, { count: 24 }); proud.face('glum'); play('breath'); }, '葡萄餅': () => { thing('raisincakes', [0.8, 0.8], -0.1, { scale: 0.6, hidden: true }).show(0.6); }, '都衰殘了': () => { vines.forEach((vine, index) => later(index * 0.12, () => { vine.u.uTint.value.set('#4c3c24'); })); skyTo('dust', 3); play('wind'); }, '美好的枝子': 'crack', '直探過鹽海': () => { arcOfLight([at(-2, -4), 2.6, -3], [at(6, 13), 2.4, -8], { high: 1.4, seconds: 2, colour: '#b8e080' }); } });
  await tell(9, 11, { '以眼淚澆灌': () => { prophet.named(2.4); prophet.face('glum'); weep(prophet, 7); play('flute'); }, '交戰吶喊': 'drum', '奪去了歡喜': () => { treaders.forEach(person => person.face('glum')); }, '必無歌唱': 'low', '踹出酒來': () => { treaders.forEach(person => person.face('sit')); play('thud'); }, '哀鳴如琴': () => { prophet.face('harp'); harpNotes(prophet); tune([7, 5, 3, 2, 0, 3], 0.6, 0.6); heart(prophet, { power: 1 }).beat(); } }, { endHold: 3 }); await close();
}

async function withinThreeYears() {
  // 高高的山上，摩押人在祭壇前面跪了一整天，一直跪到太陽下山，沒有人回答。路邊的沙漏翻過來，沙子一粒一粒往下掉：三年
  land('gold', 'bashan', 'still', { hill: 1.6, grass: 260, flowers: 0, trees: ['oak', 'stump'] }); const altar = thing('baalaltar', [2.2, 3.6], -1.8, { scale: fit(0.66, 0.8) }), group = folk(['priest', [0.8, 1.4], -0.8, 'plum'], ['prince', [0, -0.2], -0.7, 'crimson'], ['man', [-0.8, -1.8], -0.9, 'ochre']); void altar; group.forEach(person => person.face('pray')); await arrive(CENTRE, '走上摩押的高處');
  await tell(12, 12, { '高處疲乏': () => { sunset(6); skyTo('dusk', 5); group.forEach((person, index) => later(index * 0.6, () => person.face('bow'))); play('breath'); }, '也不蒙應允': () => { play('wind'); wind(40, 18); group.forEach(person => person.face('glum')); } });
  const glass = thing('hourglass:0', [-1.6, -3.8], -0.2, { scale: fit(0.8, 0.9), hidden: true });
  await tell(13, 14, { '從前論摩押': 'low', '三年之內': () => { glass.show(0.8, 'pop'); glint(glass.p.x, 2.4, 0, '#ffe8a0', 30); let grains = 0; onUpdate(dt => { grains += dt; if (R() < dt * 14) sparks().emit({ x: glass.p.x, y: 2, z: 0, vx: 0, vy: -1, life: 0.7, size: 0.05, color: '#ffe8a0', bright: 1.4 }); }); }, '雇工的年數': 'thud', '必被藐視': () => { group.slice(1).forEach((person, index) => { person.sp = 1.6; bg(walkTo(person, at(9 + index, 16), person.p.z)); }); glass.setArt('hourglass:1'); }, '甚少無幾': () => { skyTo('night', 3, { stars: 0.8 }); lightTree(16, { spot: [-3, -6.6], z: -2.4 }); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [hideTheOutcasts, vinesOfSibmah, withinThreeYears];
