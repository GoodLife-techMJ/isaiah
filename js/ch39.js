// 以賽亞書第三十九章：寶庫裡；從哪裡來；不留下一樣
import { bg, glint, later, play } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, role, thing } from './proverbstage.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { pictureRow } from './visions.js';
import { inHands } from './land.js';
import { cedarHall, cedarPorch } from './citadel.js';

const SHELF = [['goldshield', -1.6, -4.2, 0.7], ['gemchest', -0.4, -1.6, 0.7], ['spicejars', 2.8, 4.6, 0.7], ['goldvessel', 3.6, 6.4, 0.7], ['ingots', 1.8, 2.6, 0.6]];
const treasury = (mood, sky = {}) => { cedarHall({ mood, throne: null, sky }); return SHELF.map(([name, phone, wide, scale]) => thing(name, [phone, wide], -2.1, { scale })); };

async function intoTheTreasury() {
  // 很遠的巴比倫派人送禮物來，恭喜希西家病好了。希西家好高興，把寶庫的門一扇一扇打開：你們看，這個，還有這個
  const goods = treasury('city'), king = role('希西家', [0.2, 0], { pose: 'side', z: -0.9 }), guests = [role('巴比倫的使者', [1.8, 2.8], { pose: 'side', left: true, z: -0.9 }), folk(['envoy', [2.8, 4.4], -1, 'plum'])[0]]; guests[1].face('side', true); const gift = inHands(guests[0], 'perfumejar', { scale: 0.44 }); await arrive(CENTRE, '走進希西家的寶庫');
  await tell(1, 2, { '送書信和禮物': () => { guests[0].named(2.6); play('flute'); glint(guests[0].p.x, 1.8, -0.4, '#ffe2a0', 20); }, '喜歡見使者': () => { king.named(2.2); gift.remove?.(); king.face('up'); play('chime'); }, '寶庫的金子': () => { goods.forEach((item, index) => later(index * 0.5, () => { glint(item.p.x, 2.2, -1.6, '#ffe08a', 24); play('clang'); })); guests.forEach(person => person.face('up')); }, '一切軍器': 'clang', '沒有一樣不給': () => { king.face('side'); play('low'); } }, { endHold: 3 }); await close();
}

async function whereDidTheyComeFrom() {
  // 客人剛走，以賽亞來了。他只問三個問題：他們說什麼？從哪裡來？看見了什麼？希西家說：全部都看見了
  treasury('hold', { hemiI: 0.8, keyI: 0.7 }); const king = role('希西家', [1.6, 2.4], { pose: 'side', left: true, z: -0.9 }), prophet = role('以賽亞', [-1.4, -3.4], { pose: 'side', z: -0.8, speed: 1.6 }); await arrive(CENTRE, '走進安靜下來的寶庫');
  await tell(3, 4, { '先知以賽亞來見': () => { prophet.named(2.4); bg(walkTo(prophet, at(0, -0.4), -0.8)); play('step'); }, '這些人說甚麼': 'breath', '從遠方的巴比倫': () => { king.named(2); play('flute'); const far = pictureRow(['ishtargate'], CENTRE, fit(6.6, 5), { size: 2 }); far.show(); later(4, () => far.hide()); }, '看見了甚麼': () => { prophet.face('side'); play('low'); }, '他們都看見了': () => { king.face('glum'); play('heart'); } }, { endHold: 2.8 }); await close();
}

async function nothingShallBeLeft() {
  // 以賽亞說：有一天，這些東西，還有你的子孫，都要被帶到巴比倫去。架子一格一格空了。希西家說：至少我活著的時候是平安的。門外，天慢慢黑了
  const goods = treasury('grief', { hemiI: 0.7, keyI: 0.6 }), king = role('希西家', [1.4, 2.2], { pose: 'side', left: true, z: -0.9 }), prophet = role('以賽亞', [0, -0.4], { pose: 'side', z: -0.8 }); await arrive(CENTRE, '走到兩個人旁邊');
  await tell(5, 7, { '你要聽': () => { prophet.face('up'); play('horn'); }, '日子必到': 'thunder', '不留下一樣': () => { goods.forEach((item, index) => later(index * 0.6, () => { vapour(item.p.x, 1.6, -1.8, { count: 12, drift: 0.8 }); item.hide(0.8); play('breath'); })); }, '所生的眾子': () => { const captives = shades([['youth', at(-5, -11), -0.2], ['youth', at(-6, -12.6), -0.3], ['boy', at(-7, -14.2), -0.2]]); captives.forEach(person => { person.sp = 2; bg(walkTo(person, at(11, 20), person.p.z)); }); play('step'); }, '當太監的': 'flute' }, { endHold: 0.7 });
  const porch = await changeScene(() => { cedarPorch(SKY.dusk, { mood: 'still' }); const king2 = role('希西家', [0.8, 1], { pose: 'glum', z: -0.7 }); standBy(CENTRE); return { king2 }; });
  await tell(8, 8, { '話甚好': () => { porch.king2.face('up'); play('low'); }, '太平和穩固': () => { skyTo('night', 5, { stars: 1.4 }); play('flute'); later(1, () => lightTree(39, { spot: [-2.6, -6], z: -2 })); } }, { endHold: 8 }); await close(2.6);
}

export const SCENES = [intoTheTreasury, whereDidTheyComeFrom, nothingShallBeLeft];
