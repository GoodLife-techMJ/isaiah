// 以賽亞書第五十章：無人答應；受教者；好像堅石；行在暗中
import { Actor, bg, glint, later, play, setMood } from './kit.js';
import { lightTree } from './isaiahstage.js';
import { wander } from './isaiahlands.js';
import { CENTRE, at, fit, folk, heart, land, thing, words } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, village } from './town.js';
import { torchFor } from './battle.js';

async function nobodyAnswered() {
  // 門敲了，沒有人開；叫了一聲，沒有人答應。是上帝的手太短，救不到嗎？祂說一句話，大海就乾了；祂給天空，穿上黑色的麻布
  village({ ...SKY.dusk, place: 'bethlehem' }, { start: CENTRE - 14, well: null, mood: 'grief', spacing: 5.8 }); const light = heaven(at(0.6, 0.6), { rest: 0.4 }); await arrive(CENTRE, '走進沒有人的街上');
  await tell(1, 2, { '休書在哪裡': () => { const paper = thing('sealedletter', [1.6, 2.4], -0.4, { scale: 0.5, hidden: true }); paper.show(0.6, 'scribble'); }, '哪一個債主': 'low', '無人等候': () => { light.pulse(3); play('thud'); later(0.6, () => play('thud')); }, '無人答應': () => { setMood('silent'); play('wind'); }, '豈是縮短': () => { light.pulse(5); play('light'); }, '拯救之力': 'thunder' }, { endHold: 0.4 });
  const seabed = await changeScene(() => { land('scorch', 'seabed', 'hold', { hill: 0.4, grass: 0, flowers: 0, trees: [] }); const boat = new Actor('papyrusboat', at(2, 3.4), -1.4, { scale: fit(0.8, 1), sink: 0.1 }); boat.mesh.rotation.z = 0.2; [[-1, -3], [0.4, 0.4], [3.4, 6.4]].forEach((spot, index) => thing('seafish:' + index % 3, spot, -0.5, { scale: 0.4 })); standBy(CENTRE); return { boat }; }); void seabed;
  later(0.4, () => play('wind'));
  await tell(3, 3, { '黑暗為衣服': () => { skyTo('deepnight', 3, { stars: 0 }); play('low'); }, '麻布為遮蓋': 'breath' }, { endHold: 3 }); await close();
}

async function likeOneBeingTaught() {
  // 每天早晨，祂輕輕叫醒那位僕人的耳朵。他聽完了，就走到一個很累很累的人旁邊坐下，說了一句話。那個人就抬起頭來
  land('dawn', 'orchard', 'rest', { hill: 0.8, grass: 480, flowers: 0.4, trees: ['fig', 'olive'] }); const servant = folk(['man', [-0.4, -1.4], -0.6, 'linen'])[0], weary = folk(['widow', [2.2, 3.4], -0.6, 'dim'])[0], light = heaven(at(-0.4, -1.4), { rest: 0.3 }); servant.face('sit'); weary.face('sit'); await arrive(CENTRE, '走到清早的樹下');
  await tell(4, 5, { '受教者的舌頭': () => { light.pulse(3); play('light'); }, '扶助疲乏的人': () => { servant.sp = 1.3; bg(walkTo(servant, at(1.3, 2.1), -0.6).then(() => { servant.face('side'); words(servant, weary, 'kind', { count: 20 }); play('flute'); later(1.6, () => { weary.face('up'); weary.garb = 'plum'; heart(weary, { power: 1.2 }).beat(); play('heart'); }); })); play('step'); }, '每早晨提醒': () => { sunrise(5); play('bird'); }, '像受教者一樣': () => { glint(servant.p.x, 2, -0.4, '#ffe8b0', 30); play('chime'); }, '沒有退後': () => { servant.face('up'); play('harp'); } }, { endHold: 3.4 }); await close();
}

async function faceLikeFlint() {
  // 有人打他，他沒有還手；有人羞辱他，他沒有把臉遮起來。他站在那裡，像一塊很硬的石頭，因為他知道，有人站在他旁邊
  cityGate({ ...SKY.storm }, { centre: at(4, 8), elders: 0, extras: false, mood: 'still' }); const servant = folk(['man', [0.6, 0.4], -0.6, 'linen'])[0], mockers = shades([['officer', at(1.8, 2.6), -0.9], ['scoundrel', at(2.6, 4), -0.7], ['scoundrel', at(-0.8, -2.2), -0.9]]), light = heaven(servant.p.x, { rest: 0.2 }); servant.face('down'); mockers.forEach((person, index) => person.face('side', index < 2)); await arrive(CENTRE, '走到城門口');
  await tell(6, 6, { '人打我的背': () => { servant.face('bow'); play('drum'); }, '我由他拔': 'low', '我並不掩面': () => { servant.face('down'); play('breath'); } });
  await tell(7, 9, { '必幫助我': () => { light.pulse(5); play('light'); }, '好像堅石': () => { servant.face('up'); play('thud'); glint(servant.p.x, 1.6, -0.3, '#ffffff', 30); }, '不致蒙羞': 'harp', '誰與我爭論': () => { mockers.forEach(person => person.face('glum')); }, '為蛀蟲所咬': () => { const coat = thing('mothcoat', [2.4, 3.6], -0.4, { scale: 0.5, y: 1, hidden: true }); coat.show(0.8, 'breath'); mockers.forEach((person, index) => later(index * 0.4, () => person.leave(1.2))); later(2, () => coat.hide(1.4)); play('wind'); } }, { endHold: 3.2 }); await close();
}

async function walkingInTheDark() {
  // 走在黑黑的路上，一盞燈也沒有。一個人停下來，伸出手，靠著上帝的名走。旁邊那些人自己點了好多火把，跳舞，跑來跑去，然後一個一個累倒了
  land('deepnight', 'seir', 'still', { hill: 1.2, grass: 260, flowers: 0, trees: ['acacia', 'stump'], stars: 0.2 }); const walker = folk(['mother', [-0.4, -1.6], -0.4, 'azure'])[0], others = shades([['man', at(1.8, 3), -1.2], ['youth', at(2.8, 4.8), -1.4], ['man', at(3.6, 6.4), -1.2]], { colour: '#8c6048' }), torches = others.map(person => torchFor(person, {})); walker.face('side'); others.forEach(person => person.face('side')); await arrive(CENTRE, '走到很黑的路上');
  await tell(10, 10, { '行在暗中': () => { walker.sp = 0.8; bg(walkTo(walker, at(0.4, 0.2), -0.4)); play('step'); }, '沒有亮光': () => { setMood('silent'); play('breath'); }, '倚靠耶和華的名': () => { setMood('still'); heaven(at(0.4, 0.2), { rest: 0.4 }).pulse(3); walker.face('up'); heart(walker, { power: 1.2 }).beat(); play('harp'); } });
  await tell(11, 11, { '你們點火': () => { play('fire'); others.forEach(person => glint(person.p.x, 2.2, -1, '#ff9040', 20)); wander(others, { reach: 0.8, speed: 1.4 }); }, '所點的火把': 'crackle', '悲慘之中': () => { torches.forEach(torch => { torch.mesh.visible = false; }); others.forEach(person => person.face('sit')); play('low'); walker.face('side'); lightTree(50, { spot: [-3, -7.4], z: -2.4 }); } }, { endHold: 6.4 }); await close(2);
}

export const SCENES = [nobodyAnswered, likeOneBeingTaught, faceLikeFlint, walkingInTheDark];
