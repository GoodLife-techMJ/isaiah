// 以賽亞書第五十六章：守公平；永遠的名；萬民的殿；啞巴狗
import { Beast, bg, glint, later, petals, play, setMood } from './kit.js';
import { holyMount, lightTree } from './isaiahstage.js';
import { vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, thing } from './proverbstage.js';
import { tune } from './psalmthings.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { inHands, pastureLand } from './land.js';
import { templeCourt } from './temple.js';

async function keepJustice() {
  // 安息日的早晨，店都關著，天平收起來了。大家安安靜靜地走路，見了面，輕輕點個頭
  village({ ...SKY.morning, place: 'bethlehem' }, { start: CENTRE - 14, well: null, mood: 'rest', spacing: 5.8 }); const scale2 = thing('scales', [2.6, 4.4], -1, { scale: 0.7 }), family = folk(['father', [-0.6, -1.8], -0.5, 'azure'], ['mother', [0.3, -0.4], -0.6, 'teal'], ['girl', [1, 0.8], -0.4, 'sun', 0.72]), light = heaven(at(0.2, -0.4), { rest: 0.4 }); void scale2; family.forEach(person => person.face('side')); await arrive(CENTRE, '走進安息日的街上');
  await tell(1, 2, { '守公平': () => { glint(at(2.6, 4.4), 2, -0.8, '#ffe2a0', 24); play('chime'); }, '救恩臨近': () => { light.pulse(5); play('light'); }, '謹守安息日': () => { family.forEach(person => person.face('up')); play('flute'); }, '便為有福': () => { family.forEach(person => heart(person, { power: 1.1 }).beat()); play('harp'); } }, { endHold: 3 }); await close();
}

async function anEverlastingName() {
  // 沒有孩子的太監低著頭說：我是一棵枯掉的樹。上帝在殿的牆上，留了一個位置給他，寫著他的名字，比有兒有女還要好，永遠擦不掉
  templeCourt(SKY.dusk, { stage: 4, centre: at(3.2, 5.6), pillars: true, mood: 'still' }); const foreigner = folk(['cushite', [-0.8, -2.2], -0.6, 'saffron'])[0], eunuch = folk(['officer', [0.8, 0.6], -0.6, 'dim'])[0], tree = thing('seasontree:3', [2, 2.8], -1.6, { scale: fit(0.5, 0.62) }); foreigner.face('glum'); eunuch.face('glum'); await arrive(CENTRE, '走到兩個不敢進去的人旁邊');
  await tell(3, 3, { '分別出來': () => { foreigner.face('side', true); play('low'); }, '我是枯樹': () => { glint(tree.p.x, 2.6, -1.4, '#c8a878', 14); play('wind'); } });
  await tell(4, 5, { '持守我約': () => { eunuch.face('up'); play('breath'); }, '在我殿中': () => { heaven(at(0.8, 0.6), { rest: 0.5 }).pulse(5); play('light'); }, '有名號': () => { const plate = thing('tablets', [-0.4, -1], -1.9, { scale: 0.6, y: 1.8, hidden: true, glow: 0.3 }); plate.show(1, 'scribble'); glint(plate.p.x, 2.6, -1.6, '#ffe8b0', 40); }, '永遠的名': () => { tree.setArt('seasontree:0'); eunuch.garb = 'azure'; petals(30, at(2, 2.8), 6, ['#ffd0dc', '#ffffff']); [eunuch, foreigner].forEach(person => { person.face('up'); heart(person, { power: 1.3 }).beat(); }); play('harp'); } }, { endHold: 3.2 }); await close();
}

async function aHouseForAllPeoples() {
  // 山上的殿，門開得大大的。各國的人都走上來，用自己的話禱告；好多不一樣的聲音，合成一首歌。上帝說：還有人，我還要再去找
  land('gold', 'salem', 'psalm', { hill: 0.9, grass: 420, flowers: 0.5, trees: ['olive', 'olive'] }); const mount = holyMount([2.4, 5], -8.8, { scale: fit(0.8, 1) }), group = fromEveryWind(at(0.6, 0.4), fit(7, 11), { spacing: fit(0.84, 1.16), z: -0.9 }); await arrive(CENTRE, '走到聖山腳下');
  await tell(6, 7, { '外邦人': () => { bg(group.come()); play('step'); }, '到我的聖山': () => { mount.shine(4, 1); play('light'); }, '殿中喜樂': () => { group.forEach(person => person.face('pray')); tune([0, 4, 7, 9, 7, 9, 12], 0.32); }, '萬民禱告的殿': () => { group.forEach((person, index) => later(index * 0.15, () => { heart(person, { power: 1 }).beat(); vapour(person.p.x, 2, 0, { count: 4, drift: 0.1, high: 0.4 }); })); play('harp'); } });
  await tell(8, 8, { '招聚別人': () => { const late = folk(['persian', [-6, -13], -0.4, 'azure'], ['widow', [-7, -14.6], -0.5, 'plum'], ['boy', [-7.8, -16], -0.4, 'moss', 0.74]); late.forEach((person, index) => { person.sp = 3; bg(walkTo(person, at(-2.6 - index * 0.5, -5.4 - index * 0.9), person.p.z)); }); play('step'); play('horn'); } }, { endHold: 3.2 }); await close();
}

async function silentDogs() {
  // 羊圈旁邊，看門的狗躺著睡覺，野獸走過來了，牠們也不叫。牧人只顧著自己喝酒：明天也會跟今天一樣好
  pastureLand({ ...SKY.night, place: 'fields' }, { start: CENTRE - 10, sheep: fit(4, 7), centre: at(1.6, 3), mood: 'hold' }); const dogs = [[-1, -2.8], [0.2, -0.6]].map(spot => thing('mutedog:0', spot, -0.4, { scale: 0.86 })), keepers = folk(['father', [3, 5.4], -0.5, 'clay'], ['man', [3.9, 7], -0.6, 'ochre']); keepers.forEach(person => { person.face('sit'); inHands(person, 'handbowl', { scale: 0.32 }); }); lampOn([3.5, 6.2], -1.2, { lit: true }); await arrive(CENTRE, '走到夜裡的羊圈');
  await tell(9, 10, { '林中的諸獸': () => { const wolf = new Beast('wolf', at(-7, -13), -2.2, { s: 0.94 }); wolf.sp = 1.6; bg(wolf.go(at(-1.6, -4.4), -2.2)); play('low'); }, '啞巴狗': () => { dogs[0].setArt('mutedog:1'); play('breath'); }, '不能叫喚': () => { setMood('silent'); play('wind'); }, '貪睡': () => { dogs[0].setArt('mutedog:0'); play('breath'); } });
  await tell(11, 12, { '不知飽足': 'low', '偏行己路': 'step', '我去拿酒': () => { setMood('pipe'); keepers.forEach(person => person.face('up')); play('clang'); }, '極大之日': () => { play('flute'); lightTree(56, { spot: [-3.4, -9], z: -2.6 }); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [keepJustice, anEverlastingName, aHouseForAllPeoples, silentDogs];
