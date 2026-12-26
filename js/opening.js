// 開場畫面：聖殿裡很暗，書名是一塊一塊還沒點著的炭。點一下，撒拉弗從壇上夾起一塊紅炭，飛到第一個字；火從左邊燒到右邊，四個字都亮了。章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { refs, shared, stage, texOf } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { art, newCanvas } from './art.js';
import { Actor, fire, glint, glow, later } from './kit.js';
import { cast } from './actors.js';
import { letterDots } from './ashheap.js';
import { goldenHall } from './temple.js';
import { sparks } from './proverbstage.js';
import { seraphim } from './isaiahstage.js';

const TITLE = BOOK.name, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 燒亮的書名 ═════════
const CELL = 20;
// 一個點一塊炭：.kindle(秒) 從左邊燒到右邊
function titleInCoals(text) {
  const { dots, width, height } = letterDots([text]), sheet = newCanvas(CELL * 2, CELL), pen = sheet.getContext('2d'); [0, 1].forEach(lit => pen.drawImage(art('titlecoal:' + lit), lit * CELL, 1));
  const uniforms = { lit: { value: 0 }, uTime: shared.uTime }, shape = new T.PlaneGeometry(1.42, 1.42), about = new Float32Array(dots.length * 2), material = new T.ShaderMaterial({ uniforms: { ...uniforms, sheet: { value: texOf(sheet, { mip: false }) } }, vertexShader: 'attribute vec2 about;uniform float lit;varying vec2 vAt;varying float vLit,vSeed;void main(){vLit=clamp((lit*1.4-about.x)*5.-.6+(about.y-.5)*.8,0.,1.);vSeed=about.y;vAt=uv;float size=1.+.22*sin(vLit*3.14159);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*size,1.);}', fragmentShader: 'uniform sampler2D sheet;uniform float uTime;varying vec2 vAt;varying float vLit,vSeed;void main(){vec4 cold=texture2D(sheet,vec2(vAt.x*.5,vAt.y)),hot=texture2D(sheet,vec2(vAt.x*.5+.5,vAt.y));if(max(cold.a,hot.a)<.5)discard;float beat=.88+.12*sin(uTime*(2.+vSeed*2.)+vSeed*30.);vec3 c=mix(cold.rgb,hot.rgb*beat*1.12,vLit)+vec3(1.,.7,.3)*sin(vLit*3.14159)*.5;gl_FragColor=vec4(c,1.);}' });
  const blocks = new T.InstancedMesh(shape, material, dots.length), place = new T.Object3D(), group = new T.Group(); dots.forEach(([dx, dy], index) => { place.position.set(dx, dy, 0); place.updateMatrix(); blocks.setMatrixAt(index, place.matrix); about.set([(dx + width / 2) / width, (index * 0.618) % 1], index * 2); }); shape.setAttribute('about', new T.InstancedBufferAttribute(about, 2)); blocks.frustumCulled = false; blocks.renderOrder = 3; group.add(blocks); stage.add(group);
  return { group, dots, width, height, uniforms, kindle: (seconds = 3.4) => bg(tween(seconds, t => { uniforms.lit.value = t; }, t => t)) };
}
// 書名後面一片很暗的煙，牆上的花紋退到後面，字才看得清楚（6:4 殿充滿了煙雲）
function darkSmoke(z, low) {
  const uniforms = { uTime: shared.uTime, thick: { value: 0.86 }, low: { value: low } }, cloth = new T.Mesh(new T.PlaneGeometry(60, 30), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vAt;void main(){vAt=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uTime,thick,low;varying vec2 vAt;void main(){vec2 p=floor(vAt*8.)/8.;float drift=sin(p.x*.7+uTime*.2+sin(p.y*.9-uTime*.13)*1.6)*.5+.5;float a=smoothstep(low-1.6,low+1.6,p.y+15.+drift*.7)*thick*(.9+.1*drift);gl_FragColor=vec4(mix(vec3(.030,.022,.030),vec3(.085,.050,.036),drift*.6),a);}' }));
  cloth.position.set(MIDDLE, 15, z); cloth.renderOrder = 2; stage.add(cloth); return uniforms;
}
const DIM = { hemiI: 0.42, keyI: 0.34, bloom: 0.2 }, WARM = { hemiI: 0.62, keyI: 0.5, bloom: 0.3 };
export function openingScene() {
  start(); const tall = view.portrait, low = view.h < 480, lift = tall ? (view.h < 680 ? 0.05 : 0) : low ? 0.17 : 0.04, FAR = -3.4; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  goldenHall({ centre: MIDDLE, door: 'shut', furnished: false, lamps: [], light: 0.2 }); bg(tweenEnv(DIM, 0.01)); setMood('still');
  const altar = new Actor('goldaltar', MIDDLE, -1.6, { scale: tall ? 0.8 : 0.9 }), ember = fire(MIDDLE, -1.5, 1.9, 0.5, 0.7), warmth = glow(MIDDLE, 2.2, -0.6, () => warmth.k, { c: '#ff9c50', dist: 16, k: 16 }); warmth.k = 0.5; void altar; void ember;
  spawn(MIDDLE - (tall ? 1.9 : 3.2), 1.6, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift }); const prophet = cast('以賽亞', MIDDLE + (tall ? 1.9 : 3.2), { z: 1.4, face: 'bow' }); prophet.a.flip = true;
  // 書名多大、多高：上面留給瀏海，下面不要碰到兩個人的頭
  const title = titleInCoals(TITLE), top = (parseFloat(getComputedStyle($('cover')).paddingTop) || 20) + (tall ? 26 : 8), bottom = spot(3.1, 1.6).py - lift * view.h, room = bottom - top, u = spot(4, FAR).u, unit = Math.min(view.w * (tall ? 0.86 : 0.56) / title.width, room * (tall ? 0.6 : 0.8) / title.height) / u; let y = 4; for (let i = 0; i < 6; i++) y += (spot(y, FAR).py - lift * view.h - (top + room * (tall ? 0.5 : 0.48))) / u; title.group.position.set(MIDDLE, y, FAR); title.group.scale.setScalar(unit); const heights = title.dots.map(([, dy]) => dy); title.group.position.y = y - (Math.min(...heights) + Math.max(...heights)) / 2 * unit;
  darkSmoke(FAR - 0.6, y - title.height * unit * (tall ? 1.1 : 0.9)); const left = MIDDLE - title.width * unit / 2, halo = glow(MIDDLE, y, FAR + 2, () => halo.k, { c: '#ff8c40', dist: 18, k: 20 }); halo.k = 0;
  dawn(1.6); later(1, () => play('crackle')); let burning = false;
  const reveal = () => { if (burning) return; burning = true; const wings = seraphim([[0, 1.6, -1]], { scale: tall ? 0.5 : 0.62 }), being = wings[0], coal = new Actor('livecoal:1', MIDDLE, -0.8, { y: 2, scale: 0.5, sink: 0, shadow: false, birth: 0.001 }); being.p.x = MIDDLE; being.high = tall ? 1.8 : 1.6; wings.appear(0.8); play('light'); prophet.face('up');
    onUpdate(() => { coal.p.set(being.p.x + 0.1, being.p.y - 0.1, being.p.z + 0.2); }); later(0.4, () => { bg(coal.birth(0.3)); play('fire'); }); const place = (x, high, seconds) => { const from = [being.p.x, being.high]; return bg(tween(seconds, t => { const k = t * t * (3 - 2 * t); being.p.x = lerp(from[0], x, k); being.high = lerp(from[1], high, k); being.p.z = lerp(-1, FAR + 0.9, k); })); };
    later(0.7, () => place(left - (tall ? 0 : 0.6), y - (tall ? 1.4 : 1.8), 1).then(() => { title.kindle(3); play('fire'); glint(left, y, FAR + 0.6, '#ffe0a0', 40); bg(tween(3, t => { being.p.x = lerp(left, MIDDLE + title.width * unit / 2 + (tall ? 0 : 0.6), t); }, t => t)); bg(tweenEnv(WARM, 3.4)); bg(tween(3, t => { halo.k = t; warmth.k = 0.5 + t * 0.5; })); for (let i = 0; i < 8; i++) later(i * 0.36, () => play(i % 2 ? 'crackle' : 'chime')); later(2.6, () => { coal.remove(); setMood('light'); play('horn'); prophet.face('pray'); bg(tween(1.4, t => { being.u.uBirth.value = Math.max(0.001, 1 - t); })); glint(MIDDLE, y, FAR + 0.6, '#ffe2a0', 60); }); }));
    onUpdate(dt => { const reach = title.uniforms.lit.value; if (reach > 0 && R() < dt * 26) sparks().emit({ x: left + R() * title.width * unit * Math.min(1, reach * 1.3), y: y + (R() - 0.3) * title.height * unit, z: FAR + 0.4, vx: (R() - 0.5) * 0.3, vy: 0.5 + R() * 0.7, life: 2, size: 0.05 + R() * 0.05, color: R() < 0.5 ? '#ffb050' : '#ff7a30', bright: 1.8 }); }); };
  return { reveal, enter: () => { reveal(); if (low) bg(tween(0.6, t => { prophet.a.u.uBirth.value = Math.max(0.001, 1 - t); prophet.a.mesh.visible = t < 1; })); return dock({ y: y - title.height * unit * (tall ? 0.5 : 0), z: FAR, w: title.width * unit * 1.12, h: title.height * unit * (tall ? 2.2 : 1.3) }, 1.9); } };
}
