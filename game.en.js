const VER={"i_c_ryo_b.webp": "f43f0eab", "i_c_ryo_bn.webp": "2a664288", "i_c_ryo_h.webp": "44824d19", "i_c_ryo_hn.webp": "d0f15ee8", "i_c_ryo_o.webp": "103f6cf8", "i_doll.webp": "5c240c66", "i_end1.webp": "7fa98582", "i_end10.webp": "156ee7bf", "i_end11.webp": "eb6715e6", "i_end12.webp": "d2f6c552", "i_end2.webp": "8c2f205e", "i_end3.webp": "ac87f8c5", "i_end4.webp": "e35a9a8f", "i_end5.webp": "eaa8ea82", "i_end6.webp": "2cd92842", "i_end7.webp": "670a59c5", "i_end8.webp": "78c3198e", "i_end9.webp": "bf78558f", "i_h_body.webp": "78ef0b7f", "i_h_bodyn.webp": "70e59231", "i_h_head.webp": "09ea7387", "i_h_head_m.webp": "b78d48ee", "i_h_head_s.webp": "820cc82f", "i_h_headn.webp": "4214b2b6", "i_h_lash.webp": "36bd54f5", "i_hand.webp": "90c36345", "i_m_desk.webp": "5328bd21", "i_m_land.webp": "560829e5", "i_m_ryo.webp": "f4bb6164", "i_m_sayo.webp": "7ade6d90", "i_m_spill.webp": "419748ed", "i_office.webp": "d174e6dc", "i_photo1.webp": "cf0e32e8", "i_photo_back.webp": "63c9ee48", "i_photo_dark.webp": "cc4e61ce", "i_photo_empty.webp": "a151b8de", "i_photo_gone.webp": "60aeaafd", "i_photo_two.webp": "965a7b04", "i_poster1.webp": "c6307aac", "i_poster1_x.webp": "db513974", "i_poster2.webp": "173b82bd", "i_poster2_x.webp": "b1026ad2", "i_poster3.webp": "dfd61e50", "i_poster3_x.webp": "5a3eff28", "i_story1.webp": "8ee732a4", "i_story2.webp": "04213777", "i_story3.webp": "75d02bb3", "i_story4.webp": "cf70117e", "i_tex_ceil.webp": "9bc883ca", "i_tex_door.webp": "63e64126", "i_tex_floor.webp": "49f8dc3f", "i_tex_wall.webp": "8f178596", "i_title.webp": "d45b6aa2", "i_win_day.webp": "0d3ec58c", "i_win_face.webp": "c582f078", "i_win_night.webp": "317d16e3", "i_yard_night.webp": "8879b2f0", "s_v02.mp3": "c561eb56", "s_v03.mp3": "e728a8b3", "s_v04.mp3": "d711ae6c", "s_v05.mp3": "a401f4b6", "s_v06.mp3": "127f0e1b", "s_v07.mp3": "26a40dc4", "s_v08.mp3": "755af0aa", "s_v09.mp3": "03a6f2a9", "s_v10.mp3": "9898d287", "s_v11.mp3": "7e6e3cc5", "s_v12.mp3": "b4599f89", "s_v13.mp3": "94a547ff", "s_v14.mp3": "63344a4e", "s_v15.mp3": "d8effdbe", "s_v16.mp3": "db3e4ae7", "s_v17.mp3": "a52351ec", "s_v18.mp3": "c33b0abe", "s_v19.mp3": "07b440dc", "s_v20.mp3": "f16f429b", "s_v21.mp3": "0854965e", "s_v22.mp3": "2bfcc66e", "s_v23.mp3": "efb34ad3", "s_v24.mp3": "14b0c667", "s_v25.mp3": "dcf3e6ad", "s_v26.mp3": "f71d9945", "s_v27.mp3": "7015a894", "s_v28.mp3": "b978b33a", "s_v29.mp3": "896ad518", "s_v30.mp3": "ec5bf45a", "s_v31.mp3": "f25ff421", "girl3d.bin": "37a1e2b1", "cast3d.bin": "ab90037a", "three.module.min.js": "512c8b83", "LICENSE-rocketbox.md": "3adc53e2", "e_poster1.webp": "82667db3", "e_poster1_x.webp": "241f089b", "e_poster2.webp": "40895cc0", "e_poster2_x.webp": "c0239c41", "e_poster3.webp": "5e0c16e4", "e_poster3_x.webp": "64834120"};
{const P=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText']){const o=P[k];P[k]=function(t,x,y,m){const w=this.canvas.width*.9;return m===undefined&&this.textAlign==='center'&&x>w*.4&&x<w*.7&&this.measureText(t).width>w&&!this.canvas.isConnected?o.call(this,t,x,y,w):m===undefined?o.call(this,t,x,y):o.call(this,t,x,y,m)}}}
/* 降りられない二階 — 3D版 */
const THREE = window.THREE_SRC
  ? await import(URL.createObjectURL(new Blob([window.THREE_SRC], { type: 'text/javascript' })))
  : await import('./three.module.min.js?v=512c8b83');

const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const pick = a => a[Math.floor(Math.random() * a.length)];
const STORE = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } } };
const IMGDATA = window.IMGDATA || null, SNDDATA = window.SNDDATA || null;
const MINCHO = '"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif', GOTH = '"Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif';

/* ================= 素材 ================= */
const IM = {};
const NEED = [];
const PHV = ['photo_dark', 'photo_back', 'photo_gone', 'photo_two', 'photo_empty']; let PHP = null;
const LATE = ['story1', 'story2', 'story3', 'story4', 'end1', 'end2', 'end3', 'end4', 'end5', 'end6', 'end7', 'end8', 'end9', 'end10', 'end11', 'end12', 'm_desk', 'm_spill', 'm_land', 'm_ryo', 'm_sayo', 'office'];
const OPT = ['h_body', 'h_head', 'h_head_s', 'h_head_m', 'win_day', 'win_night', 'yard_night', 'h_bodyn', 'h_headn', 'h_lash', 'doll', 'photo1', 'hand', 'win_face', 'tex_wall', 'tex_floor', 'tex_ceil', 'tex_door', 'poster1', 'poster2', 'poster3', 'poster1_x', 'poster2_x', 'poster3_x', 'title'];
function loadImg(n) {
  return new Promise(r => {
    const src = IMGDATA ? IMGDATA[n] : ((/^poster/.test(n) ? 'e_' : 'i_') + n + '.webp?v=' + VER[(/^poster/.test(n) ? 'e_' : 'i_') + n + '.webp']); if (!src) return r();
    let k = 0; const go = () => { const i = new Image(); i.onload = () => { IM[n] = i; r() }; i.onerror = () => { if (IMGDATA || ++k > 3) r(); else setTimeout(go, 600 * k * k) }; i.src = src }; go();
  })
}
let VP = null; const VO = {}; const VLIST = ['v02', 'v03', 'v04', 'v05', 'v06', 'v07', 'v08', 'v09', 'v10', 'v11', 'v12', 'v13', 'v14', 'v15', 'v16', 'v17', 'v18', 'v19', 'v20', 'v21', 'v22', 'v23', 'v24', 'v25', 'v26', 'v27', 'v28', 'v29', 'v30', 'v31'];
async function loadVoices() {
  await Promise.all(VLIST.map(async v => {
    try {
      let ab;
      if (SNDDATA) { if (!SNDDATA[v]) return; const b = atob(SNDDATA[v].split(',')[1]); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++)u[i] = b.charCodeAt(i); ab = u.buffer }
      else { const r = await fetch('s_' + v + '.mp3?v=' + VER['s_' + v + '.mp3']); if (!r.ok) return; ab = await r.arrayBuffer() }
      VO[v] = await new Promise((ok, ng) => AC.decodeAudioData(ab, ok, ng));
    } catch (e) { }
  }))
}

/* ================= 音 ================= */
let AC = null, master, revIn, NB, humG, ambG, droneG;
function initAudio() {
  if (AC) { if (AC.state !== 'running') AC.resume(); return }
  AC = new (window.AudioContext || window.webkitAudioContext)();
  const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(AC.destination);
  master = AC.createGain(); master.gain.value = SET.mute ? 0 : .9 * SET.vol; master.connect(comp);
  const rev = AC.createConvolver(); rev.buffer = makeIR(2.2, 3); revIn = AC.createGain(); revIn.connect(rev);
  const rg = AC.createGain(); rg.gain.value = .5; rev.connect(rg); rg.connect(master);
  NB = AC.createBuffer(1, AC.sampleRate * 3, AC.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++)d[i] = Math.random() * 2 - 1;
  startAmb(); (VP = loadVoices());
  const un = () => { if (AC.state !== 'running') AC.resume() }; document.addEventListener('touchend', un, { passive: true }); document.addEventListener('visibilitychange', un);
}
function makeIR(sec, dec) {
  const n = AC.sampleRate * sec | 0, b = AC.createBuffer(2, n, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, dec) * (i < AC.sampleRate * .01 ? 0 : 1) } for (let k = 0; k < 7; k++) { const p = (AC.sampleRate * (.013 + k * .019 + c * .003)) | 0; if (p < n) d[p] += (.55 - k * .07) * (k % 2 ? -1 : 1) } } return b
}
function route(node, { pan = 0, wet = .3, vol = 1 } = {}) {
  const g = AC.createGain(); g.gain.value = vol; node.connect(g); let o = g;
  if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); o = p }
  o.connect(master); if (wet > 0) { const w = AC.createGain(); w.gain.value = wet; o.connect(w); w.connect(revIn) } return g
}
function noise(t, dur, { f = 1000, q = 1, type = 'bandpass', vol = .3, a = .004, pan = 0, wet = .3, rate = 1 } = {}) {
  const n = AC.createBufferSource(); n.buffer = NB; n.playbackRate.value = rate; const bf = AC.createBiquadFilter(); bf.type = type; bf.frequency.value = f; bf.Q.value = q;
  const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
  n.connect(bf); bf.connect(g); route(g, { pan, wet }); n.start(t, Math.random() * 2, dur + .05); return { bf, g }
}
function tone(t, dur, { f = 440, f2 = null, type = 'sine', vol = .2, a = .005, pan = 0, wet = .3 } = {}) {
  const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0005, t + dur);
  o.connect(g); route(g, { pan, wet }); o.start(t); o.stop(t + dur + .05); return o
}
function startAmb() {
  humG = AC.createGain(); humG.gain.value = 0; route(humG, { wet: .1 });
  [[100, .008], [200, .005], [300, .002]].forEach(([f, v]) => { const o = AC.createOscillator(); o.frequency.value = f; const g = AC.createGain(); g.gain.value = v; o.connect(g); g.connect(humG); o.start() });
  const bz = AC.createBufferSource(); bz.buffer = NB; bz.loop = true; const bf = AC.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 3400; bf.Q.value = 3;
  const bg = AC.createGain(); bg.gain.value = .004; bz.connect(bf); bf.connect(bg); bg.connect(humG); bz.start();
  ambG = AC.createGain(); ambG.gain.value = 0; route(ambG, { wet: 0 });
  const rn = AC.createBufferSource(); rn.buffer = NB; rn.loop = true; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 240;
  const rg = AC.createGain(); rg.gain.value = .05; rn.connect(lp); lp.connect(rg); rg.connect(ambG); rn.start();
  const wn = AC.createBufferSource(); wn.buffer = NB; wn.loop = true; wn.playbackRate.value = .5; const wf = AC.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 380; wf.Q.value = .8;
  const wg = AC.createGain(); wg.gain.value = .025; wn.connect(wf); wf.connect(wg); wg.connect(ambG); wn.start();
  const lfo = AC.createOscillator(); lfo.frequency.value = .06; const lg = AC.createGain(); lg.gain.value = .02; lfo.connect(lg); lg.connect(wg.gain); lfo.start();
  droneG = AC.createGain(); droneG.gain.value = 0; route(droneG, { wet: .6 });
  [41.2, 43.65, 61.7].forEach(f => { const o = AC.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(droneG); o.start() });
}
function ambOn(on, hum = 1) { if (!AC) return; const t = AC.currentTime; ambG.gain.setTargetAtTime(on ? 1 : 0, t, .4); humG.gain.setTargetAtTime(on ? hum : 0, t, .2); if (!on) droneG.gain.setTargetAtTime(0, t, .3) }
const SFX = {
  /* さきの足音：室内用スリッパでビニル床を歩く音 */
  step(vol = 1, pan = 0) {
    const t = AC.currentTime, p = rnd(.92, 1.08);
    noise(t, .05, { f: 900 * p, q: .7, type: 'lowpass', vol: .32 * vol, pan, wet: .18 });
    noise(t + .012, .06, { f: 2600 * p, q: 1.4, vol: .06 * vol, pan, wet: .12 });
    tone(t, .07, { f: 95 * p, f2: 55, vol: .22 * vol, pan, wet: .05 });
  },
  /* 寮生のスリッパ（ぱたぱた） */
  slipper(vol = 1, pan = 0) {
    const t = AC.currentTime, p = rnd(.95, 1.1);
    noise(t, .045, { f: 1500 * p, q: .9, vol: .3 * vol, pan, wet: .3 }); noise(t + .03, .05, { f: 700 * p, q: .7, vol: .18 * vol, pan, wet: .3 });
  },
  wet(vol = 1, pan = 0) { const t = AC.currentTime; noise(t, .12, { f: 1900, q: 2, vol: .22 * vol, pan, wet: .5 }); tone(t + .01, .08, { f: 900, f2: 260, vol: .08 * vol, pan, wet: .5 }) },
  knock(vol = 1, pan = 0) { const t = AC.currentTime; tone(t, .16, { f: 150, f2: 70, vol: .55 * vol, pan, wet: .55 }); noise(t, .07, { f: 650, q: 2, vol: .35 * vol, pan, wet: .55 }) },
  bang(vol = 1, pan = 0) { const t = AC.currentTime; tone(t, .4, { f: 90, f2: 40, vol: .8 * vol, pan, wet: .7 }); noise(t, .25, { f: 400, q: .7, vol: .6 * vol, pan, wet: .7 }); noise(t, .12, { f: 2600, q: 3, vol: .25 * vol, pan, wet: .5 }) },
  heart(vol = 1) { const t = AC.currentTime; tone(t, .14, { f: 62, f2: 40, vol: .6 * vol, wet: .05 }); tone(t + .2, .16, { f: 55, f2: 38, vol: .45 * vol, wet: .05 }) },
  crackle(pan = 0) { const t = AC.currentTime; for (let i = 0; i < 5; i++)noise(t + i * rnd(.01, .04), .02, { f: rnd(3000, 6000), q: 4, vol: rnd(.05, .12), pan, wet: .1 }) },
  click(pan = 0) { const t = AC.currentTime; noise(t, .03, { f: 2500, q: 3, vol: .25, pan, wet: .4 }); tone(t, .05, { f: 180, f2: 90, vol: .2, pan, wet: .4 }) },
  creak(pan = 0, vol = 1) {
    const t = AC.currentTime; const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(rnd(160, 220), t); o.frequency.linearRampToValueAtTime(rnd(90, 130), t + 1.1);
    const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 9; const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12 * vol, t + .25); g.gain.linearRampToValueAtTime(0, t + 1.2);
    const lf = AC.createOscillator(); lf.frequency.value = 23; const lg = AC.createGain(); lg.gain.value = 40; lf.connect(lg); lg.connect(o.frequency); lf.start(t); lf.stop(t + 1.3);
    o.connect(f); f.connect(g); route(g, { pan, wet: .5 }); o.start(t); o.stop(t + 1.3)
  },
  /* 息切れ：吐く「ゼェ」と吸う「ヒッ」。のどの響き（フォルマント）をノイズに付け、かすれを混ぜる */
  gasp(vol = 1, out = true) {
    const t = AC.currentTime, d = out ? rnd(.4, .5) : rnd(.26, .33), g = AC.createGain(), pk = (out ? .5 : .3) * vol;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + d * (out ? .16 : .6)); if (out) g.gain.linearRampToValueAtTime(pk * .55, t + d * .5); g.gain.linearRampToValueAtTime(0, t + d);
    const n = AC.createBufferSource(); n.buffer = NB; const am = AC.createGain(); am.gain.value = out ? .72 : .9; const lf = AC.createOscillator(); lf.type = 'triangle'; lf.frequency.setValueAtTime(rnd(48, 58), t); lf.frequency.linearRampToValueAtTime(rnd(30, 38), t + d); const lg = AC.createGain(); lg.gain.value = out ? .28 : .08; lf.connect(lg); lg.connect(am.gain); n.connect(am);
    for (const [f, q, v, f2] of out ? [[620, 3, 1, 520], [1350, 4, .8, 1180], [2700, 4, .42, 2500], [4200, 2, .14, 3900]] : [[900, 2.5, .45, 1050], [1900, 4, .75, 2250], [3300, 4, .6, 3600]]) { const b = AC.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f * rnd(.96, 1.04), t); b.frequency.linearRampToValueAtTime(f2, t + d); const w = AC.createGain(); w.gain.value = v; am.connect(b); b.connect(w); w.connect(g) }
    if (out) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(rnd(235, 260), t); o.frequency.linearRampToValueAtTime(rnd(175, 195), t + d); const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 1.6; const w = AC.createGain(); w.gain.value = .055; o.connect(f); f.connect(w); w.connect(g); o.start(t); o.stop(t + d + .05) }
    route(g, { pan: 0, wet: .06 }); lf.start(t); lf.stop(t + d + .05); n.start(t, Math.random(), d + .05); return d
  },
  ink(vol = 1, pan = 0) { const t = AC.currentTime; const n = noise(t, .34, { f: 1500, q: .7, vol: .13 * vol, a: .05, pan, wet: .15 }); n.bf.frequency.linearRampToValueAtTime(3200, t + .3); noise(t, .05, { f: 420, q: 1, vol: .16 * vol, pan, wet: .15 }) },
  flap(vol = 1, pan = 0) { const t = AC.currentTime; noise(t, .03, { f: 2100, q: 1.2, vol: .3 * vol, pan, wet: .12 }); tone(t, .04, { f: 240, f2: 120, vol: .16 * vol, pan, wet: .1 }) },
  punch(vol = 1, pan = 0) { const t = AC.currentTime; noise(t, .05, { f: 900, q: .8, vol: .5 * vol, pan, wet: .2 }); tone(t, .14, { f: 120, f2: 55, vol: .55 * vol, pan, wet: .2 }); noise(t + .09, .05, { f: 3000, q: 2, vol: .16 * vol, pan, wet: .2 }); tone(t + .1, .35, { f: 1960, vol: .035 * vol, pan, wet: .5 }) },
  gatan(vol = 1, pan = 0) { const t = AC.currentTime; for (const [d, v] of [[0, .6], [.11, 1], [.2, .5]]) { noise(t + d, .1, { f: 480, q: .8, vol: .5 * v * vol, pan, wet: .3 }); tone(t + d, .16, { f: 130, f2: 60, vol: .5 * v * vol, pan, wet: .3 }) } noise(t + .24, .2, { f: 2600, q: 3, vol: .1 * vol, pan, wet: .3 }) },
  smear(vol = 1, pan = 0) { const t = AC.currentTime; for (let i = 0; i < 3; i++) { const n = noise(t + i * .3, .34, { f: 700, q: .6, vol: .2 * vol, a: .1, pan, wet: .25 }); n.bf.frequency.linearRampToValueAtTime(300, t + i * .3 + .3) } },
  breath(pan = 0, vol = 1) {
    const t = AC.currentTime; const n = AC.createBufferSource(); n.buffer = NB; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 850; f.Q.value = .6;
    const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09 * vol, t + .9); g.gain.linearRampToValueAtTime(.02 * vol, t + 1.3); g.gain.linearRampToValueAtTime(.11 * vol, t + 1.8); g.gain.linearRampToValueAtTime(0, t + 3);
    n.connect(f); f.connect(g); route(g, { pan, wet: .15 }); n.start(t, 0, 3.1)
  },
  sting(big = 1) {
    const t = AC.currentTime; const sh = AC.createWaveShaper(); const cu = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cu[i] = Math.tanh(x * 4) } sh.curve = cu;
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(4200, t + .18); lp.frequency.exponentialRampToValueAtTime(800, t + 1.4);
    const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5 * big, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + 1.8);
    [55, 58.3, 61.7, 82.4, 110.6, 164].forEach(f => { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 2, t); o.frequency.exponentialRampToValueAtTime(f, t + .5); o.connect(sh); o.start(t); o.stop(t + 1.9) });
    sh.connect(lp); lp.connect(g); route(g, { wet: .4 }); noise(t, .5, { f: 900, q: .4, vol: .5 * big, wet: .4 })
  },
  scream() {
    const t = AC.currentTime; const src = AC.createOscillator(); src.type = 'sawtooth'; src.frequency.setValueAtTime(420, t); src.frequency.linearRampToValueAtTime(610, t + .25); src.frequency.linearRampToValueAtTime(380, t + 1.3);
    const vib = AC.createOscillator(); vib.frequency.value = 8.5; const vg = AC.createGain(); vg.gain.value = 28; vib.connect(vg); vg.connect(src.frequency);
    const sum = AC.createGain();[[850, 7, 1], [1300, 7, .8], [2900, 9, .5], [3600, 10, .3]].forEach(([f, q, v]) => { const b = AC.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = AC.createGain(); g.gain.value = v * 3; src.connect(b); b.connect(g); g.connect(sum) });
    const sh = AC.createWaveShaper(); const cu = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cu[i] = Math.tanh(x * 2.5) } sh.curve = cu;
    const g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55, t + .03); g.gain.setValueAtTime(.55, t + .9); g.gain.exponentialRampToValueAtTime(.001, t + 1.5);
    sum.connect(sh); sh.connect(g); route(g, { wet: .35 }); src.start(t); vib.start(t); src.stop(t + 1.6); vib.stop(t + 1.6); noise(t, 1.2, { f: 3200, q: 1.2, vol: .25, wet: .3 })
  },
  shutter() { const t = AC.currentTime; for (let i = 0; i < 26; i++)noise(t + i * .07, .06, { f: rnd(500, 1400), q: 2, vol: .12, wet: .5 }); tone(t, 2, { f: 70, f2: 50, vol: .2, wet: .5 }) },
  chime() { const t = AC.currentTime;[[659, 0], [523, .55], [587, 1.1], [392, 1.65]].forEach(([f, d]) => { tone(t + d, 1.4, { f, vol: .09, wet: .5 }); tone(t + d, 1, { f: f * 2, vol: .025, wet: .5 }) }) },
  pen() { const t = AC.currentTime; const n = noise(t, .25, { f: 3500, q: .8, vol: .06, a: .03, wet: .1 }); n.bf.frequency.linearRampToValueAtTime(5200, t + .2) },
  bird() { const t = AC.currentTime; for (let i = 0; i < 3; i++)tone(t + i * .16, .1, { f: rnd(3200, 4200), f2: rnd(2400, 3000), vol: .04, wet: .6 }) },
  rattle(vol = 1, pan = 0) { const t = AC.currentTime; for (let i = 0; i < 9; i++) { const tt = t + i * rnd(.045, .085); noise(tt, .035, { f: rnd(2200, 3400), q: 5, vol: rnd(.12, .25) * vol, pan, wet: .35 }); if (i % 3 == 0) tone(tt, .06, { f: 240, f2: 150, vol: .12 * vol, pan }) } },
  drip(vol = 1, pan = 0) { const t = AC.currentTime; tone(t, .09, { f: rnd(1200, 1700), f2: 500, vol: .07 * vol, pan, wet: .6 }) },
  clink(vol = 1, pan = 0) { const t = AC.currentTime; tone(t, .12, { f: rnd(2600, 3200), vol: .06 * vol, pan, wet: .4 }); tone(t, .1, { f: rnd(4800, 5600), vol: .03 * vol, pan, wet: .4 }) },
  static_(pan = 0, dur = 2) { const t = AC.currentTime; noise(t, dur, { f: 3000, q: .3, vol: .05, a: .2, pan, wet: .2 }) },
};
/* 3D位置の音：カメラから見た左右と距離 */
function spatial(x, z) { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz) || .01; const pan = (dx * Math.cos(P.yaw) - dz * Math.sin(P.yaw)) / d; return { pan: clamp(pan, -1, 1) * .85, vol: clamp(1.6 / (d + .6), 0, 1.2), d } }
function playVoice(id, { pan = 0, wet = .35, vol = 1, rate = 1, lp = 0, hp = 0, delay = 0 } = {}) {
  if (!AC || !VO[id]) return 0; const s = AC.createBufferSource(); s.buffer = VO[id]; s.playbackRate.value = rate; let n = s;
  if (hp) { const f = AC.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; n.connect(f); n = f }
  if (lp) { const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; n.connect(f); n = f }
  route(n, { pan, wet, vol }); s.start(AC.currentTime + delay); return VO[id].duration / rate
}

/* ================= 描画の準備 ================= */
const cv = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x020304);
scene.fog = new THREE.FogExp2(0x020304, .075);
const camera = new THREE.PerspectiveCamera(72, 1, .05, 70); camera.rotation.order = 'YXZ';
scene.add(new THREE.AmbientLight(0x26303c, .45));
const fx = $('fx'), fc = fx.getContext('2d');
/* 縦画面では、左右の壁（異変が出る場所）が入るまで視野を広げる */
function baseFov() { const a = innerWidth / innerHeight; return a >= 1 ? Math.min(70, Math.max(52, 2 * Math.atan(Math.tan(51.5 * Math.PI / 180) / a) * 180 / Math.PI)) : clamp(2 * Math.atan(Math.tan(33.5 * Math.PI / 180) / a) * 180 / Math.PI, 82, 97) }
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = baseFov(); camera.updateProjectionMatrix(); fx.width = w; fx.height = h }
addEventListener('resize', resize); addEventListener('orientationchange', () => { for (const t of [60, 300, 700]) setTimeout(resize, t) }); resize();

/* ---------- テクスチャ ---------- */
function ctex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rx !== 1 || ry !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry) } t.userData.canvas = c; return t
}
function grime(g, w, h, n, a = .06, col = '60,55,45') { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${col},${Math.random() * a})`; const s = rnd(2, 30); g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, s, s * rnd(.3, 1), 0, 0, 7); g.fill() } }
const TX = {};
function makeTextures() {
  TX.wall = ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#b6b8ad'; g.fillRect(0, 0, w, h); grime(g, w, h, 260, .045);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(90,85,70,${Math.random() * .06})`; g.fillRect(Math.random() * w, Math.random() * h * .3 + h * .6, rnd(1, 3), rnd(20, 120)) }
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,.06)'); gr.addColorStop(1, 'rgba(60,50,30,.12)'); g.fillStyle = gr; g.fillRect(0, 0, w, h)
  }, 1, 1);
  TX.wain = ctex(1024, 512, (g, w, h) => {
    g.fillStyle = '#36513f'; g.fillRect(0, 0, w, h); grime(g, w, h, 190, .09, '14,30,22'); grime(g, w, h, 60, .05, '150,170,140');
    const q = g.createLinearGradient(0, h * .45, 0, h); q.addColorStop(0, 'rgba(10,18,12,0)'); q.addColorStop(1, 'rgba(18,22,14,.5)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(16,28,20,${rnd(.08, .3)})`; g.lineWidth = rnd(.5, 1.6); const x = rnd(0, w), y = rnd(0, h); g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-50, 50), y + rnd(-22, 22)); g.stroke() }
    for (let i = 0; i < 9; i++) { const x = rnd(30, w - 30), y = rnd(20, h - 30), r = rnd(5, 21); const sh = k => { g.beginPath(); for (let a = 0; a < 9; a++) { const t = a / 9 * 6.283, d = r * k * (.55 + Math.abs(Math.sin(i * 3.1 + a * 2.3)) * .75); g.lineTo(x + Math.cos(t) * d, y + Math.sin(t) * d * 1.35) } g.closePath(); g.fill() }; g.fillStyle = 'rgba(8,14,10,.55)'; sh(1.14); g.fillStyle = '#8d9183'; sh(1) }
    g.fillStyle = 'rgba(8,16,12,.55)'; g.fillRect(0, 0, w, 7)
  }, 1, 1);
  TX.floor = ctex(512, 512, (g, w, h) => {
    const n = 4, s = w / n; for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) { const b = 128 + (Math.random() * 14 | 0) + ((i + j) % 2 ? 8 : 0); g.fillStyle = `rgb(${b},${b - 6},${b - 18})`; g.fillRect(i * s, j * s, s, s) }
    grime(g, w, h, 300, .05); g.strokeStyle = 'rgba(40,36,30,.45)'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke() }
  }, 1, 1);
  TX.ceil = ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#a5a8a4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(60,60,60,${Math.random() * .25})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2) }
    g.strokeStyle = 'rgba(70,70,70,.6)'; g.lineWidth = 3; [0, w / 2, w].forEach(p => { g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.stroke(); g.beginPath(); g.moveTo(0, p); g.lineTo(w, p); g.stroke() }); grime(g, w, h, 40, .05)
  }, 1, 1);
  TX.door = ctex(256, 512, (g, w, h) => {
    g.fillStyle = '#8e8b7e'; g.fillRect(0, 0, w, h); grime(g, w, h, 120, .06);
    g.strokeStyle = 'rgba(40,40,35,.5)'; g.lineWidth = 3; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = 'rgba(30,30,28,.8)'; g.fillRect(w * .28, h * .52, w * .44, 12); g.fillStyle = 'rgba(200,200,190,.25)'; g.fillRect(w * .28, h * .52 - 3, w * .44, 3);
    g.fillStyle = '#222'; g.beginPath(); g.arc(w / 2, h * .3, 5, 0, 7); g.fill();
    const gr = g.createLinearGradient(0, h * .8, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(40,30,20,.3)'); g.fillStyle = gr; g.fillRect(0, 0, w, h)
  });
  TX.shutter = ctex(256, 256, (g, w, h) => { for (let y = 0; y < h; y += 16) { const gr = g.createLinearGradient(0, y, 0, y + 16); gr.addColorStop(0, '#77797a'); gr.addColorStop(.5, '#9a9c9c'); gr.addColorStop(1, '#5a5c5d'); g.fillStyle = gr; g.fillRect(0, y, w, 16) } grime(g, w, h, 80, .1, '50,40,30') }, 2, 2);
  TX.cork = ctex(256, 170, (g, w, h) => { g.fillStyle = '#8a6a44'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '60,40,20' : '180,140,90'},.3)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2) } g.strokeStyle = '#4d3a26'; g.lineWidth = 10; g.strokeRect(0, 0, w, h) });
  TX.win = ctex(256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1424'); gr.addColorStop(1, '#1b2a3a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(10,14,18,1)'; g.beginPath(); g.moveTo(0, h * .75); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * .7 - Math.random() * 40); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(230,235,245,${rnd(.2, .7)})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2) }
    g.strokeStyle = '#3a3f40'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke()
  });
  TX.halo = ctex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.scale(2, 2); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128) });
  TX.pool = ctex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.scale(2, 2); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(.5, 'rgba(255,255,255,.3)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h) });
  TX.blob = ctex(64, 64, (g, w, h) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.9)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h) });
  TX.dirt = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 60; i++) { const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); const x = rnd(40, 216), y = rnd(40, 216), s = rnd(10, 60); g.save(); g.translate(x, y); g.scale(s, s * rnd(.4, 1)); r.addColorStop(0, 'rgba(30,25,15,.25)'); r.addColorStop(1, 'rgba(30,25,15,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore() } });
  TX.foot = ctex(64, 128, (g, w, h) => { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(32, 80, 17, 38, 0, 0, 7); g.fill(); [[18, 30, 7], [28, 22, 6], [37, 22, 5.5], [45, 26, 5], [51, 33, 4.5]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }) });
  TX.vend = ctex(256, 512, (g, w, h) => {
    g.fillStyle = '#ddd9cf'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8302a'; g.fillRect(0, 0, w, 40); g.fillStyle = '#fff'; g.font = `700 22px ${GOTH}`; g.textAlign = 'center'; g.fillText('つめた〜い', w / 2, 28);
    const cols = ['#c33', '#2a6', '#36c', '#eb3', '#865', '#e83', '#4aa', '#a3a']; for (let r = 0; r < 4; r++)for (let c = 0; c < 5; c++) { g.fillStyle = '#fff'; g.fillRect(14 + c * 46, 56 + r * 72, 38, 60); g.fillStyle = cols[(r * 5 + c) % 8]; g.fillRect(20 + c * 46, 62 + r * 72, 26, 40); g.fillStyle = '#e44'; g.fillRect(16 + c * 46, 108 + r * 72, 12, 6) }
    g.fillStyle = '#333'; g.fillRect(30, 380, w - 60, 70); g.fillStyle = '#111'; g.fillRect(w - 70, 330, 30, 40)
  });
}
function textTex(w, h, fn) { return ctex(w, h, fn) }
function imgTex(im) { const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t }
function useAITextures() {
  if (IM.tex_wall) TX.wall = imgTex(IM.tex_wall);
  if (IM.tex_floor) TX.floor = imgTex(IM.tex_floor);
  if (IM.tex_ceil) TX.ceil = imgTex(IM.tex_ceil);
  if (IM.tex_door) { TX.door = imgTex(IM.tex_door); TX.door.wrapS = TX.door.wrapT = THREE.ClampToEdgeWrapping }
}

/* ---------- マテリアル ---------- */
const MAT = {};
function makeMats() {
  MAT.wall = new THREE.MeshLambertMaterial({ map: TX.wall, bumpMap: TX.wall, bumpScale: 2.5, color: IM.tex_wall ? 0xa9ada2 : 0xffffff });
  MAT.wain = new THREE.MeshLambertMaterial({ map: TX.wain });
  MAT.floor = new THREE.MeshPhongMaterial({ map: TX.floor, bumpMap: TX.floor, bumpScale: 1.5, shininess: 110, specular: 0x5a5a5a, color: IM.tex_floor ? 0xb0aca2 : 0xffffff });
  MAT.ceil = new THREE.MeshLambertMaterial({ map: TX.ceil, bumpMap: TX.ceil, bumpScale: 1.5, color: IM.tex_ceil ? 0x9a9c98 : 0xffffff });
  MAT.door = new THREE.MeshLambertMaterial({ map: TX.door, bumpMap: TX.door, bumpScale: 2, color: IM.tex_door ? 0x9b6b48 : 0xffffff });
  MAT.frame = new THREE.MeshLambertMaterial({ color: 0x6b6a62 });
  MAT.metal = new THREE.MeshPhongMaterial({ color: 0xb8bcbc, shininess: 80 });
  MAT.black = new THREE.MeshBasicMaterial({ color: 0x000000 });
  MAT.dark = new THREE.MeshLambertMaterial({ color: 0x15181a });
  MAT.tube = new THREE.MeshBasicMaterial({ color: 0xf2f6ff });
  MAT.tubeOff = new THREE.MeshLambertMaterial({ color: 0x6d7072 });
  MAT.red = new THREE.MeshLambertMaterial({ color: 0xa8231c });
  MAT.glass = new THREE.MeshBasicMaterial({ color: 0x0b1118 });
  MAT.shutter = new THREE.MeshLambertMaterial({ map: TX.shutter });
  MAT.cork = new THREE.MeshLambertMaterial({ map: TX.cork });
  MAT.win = new THREE.MeshBasicMaterial({ map: TX.win, color: 0x8a96a6 });
  MAT.slip = new THREE.MeshLambertMaterial({ color: 0x6f86a0 });
  MAT.white = new THREE.MeshLambertMaterial({ color: 0xd8d8d0 });
  MAT.doorRed = new THREE.MeshLambertMaterial({ map: TX.door, color: 0x9a2a22 });
  MAT.meter = new THREE.MeshLambertMaterial({ color: 0x8d9190 });
  MAT.frameLight = new THREE.MeshLambertMaterial({ color: 0x9ea19c });
  MAT.vendBody = new THREE.MeshLambertMaterial({ color: 0xb3221b });
  MAT.vendTop = new THREE.MeshLambertMaterial({ color: 0x8e1a15 });
  MAT.binBlue = new THREE.MeshLambertMaterial({ color: 0x2d5b96 });
  MAT.binGray = new THREE.MeshLambertMaterial({ color: 0x6d706f, side: THREE.DoubleSide });
  MAT.wood = new THREE.MeshLambertMaterial({ color: 0x6b4a2c });
  MAT.pipe = new THREE.MeshLambertMaterial({ color: 0xa4a8a6 });
  MAT.stair = new THREE.MeshLambertMaterial({ color: 0x9a9b92 });
  MAT.nosing = new THREE.MeshLambertMaterial({ color: 0x3b3d3a });
  MAT.darkWall = new THREE.MeshLambertMaterial({ color: 0x2a2d2c });
  MAT.cardboard = new THREE.MeshLambertMaterial({ color: 0xa47c4c });
  MAT.slipBand = new THREE.MeshLambertMaterial({ color: 0x2b3f5c });
}

/* ---------- 形を置く道具 ---------- */
function plane(w, h, mat, x, y, z, ry = 0, rx = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); return m }
function box(w, h, d, mat, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m }
function tiled(mat, w, h) { const m = mat.clone(); m.map = mat.map.clone(); m.map.needsUpdate = true; m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.map.repeat.set(w, h); if (mat.bumpMap) m.bumpMap = m.map; return m }
let AOT = null; function aoStrip(len, rx, ry, rz, x, y, z, w = .5) { if (!AOT) { AOT = ctex(8, 64, (g, a, b) => { const q = g.createLinearGradient(0, 0, 0, b); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.6, 'rgba(0,0,0,.16)'); q.addColorStop(1, 'rgba(0,0,0,.62)'); g.fillStyle = q; g.fillRect(0, 0, a, b) }); TX.ao = AOT; MAT.ao = new THREE.MeshBasicMaterial({ map: AOT, transparent: true, depthWrite: false }) } const m = new THREE.Mesh(new THREE.PlaneGeometry(len, w), MAT.ao); m.rotation.order = 'YXZ'; m.rotation.set(rx, ry, rz); m.position.set(x, y, z); m.renderOrder = 1; return m }
/* 壁：x0..x1 or z0..z1 の一面（腰壁つき） */
const HW = 1.875, CW = HW * 2, DX = HW - 1.25; /* 廊下の半幅・全幅 */
function wallX(x, z0, z1, face, H = 2.6) { /* face +1: +X向き */
  const g = new THREE.Group(), len = Math.abs(z1 - z0), zc = (z0 + z1) / 2, ry = face > 0 ? Math.PI / 2 : -Math.PI / 2;
  g.add(plane(len, H - .9, tiled(MAT.wall, len / 1.3, (H - .9) / 1.3), x, .9 + (H - .9) / 2, zc, ry));
  g.add(plane(len, .9, tiled(MAT.wain, len / 2.3, 1), x, .45, zc, ry));
  g.add(box(.02, .04, len, MAT.frame, x + face * .012, .9, zc)); g.add(box(.02, .09, len, MAT.dark, x + face * .012, .045, zc)); g.add(box(.036, .05, len, MAT.frame, x + face * .018, H - .025, zc)); const yr = face > 0 ? Math.PI / 2 : -Math.PI / 2; g.add(aoStrip(len, -Math.PI / 2, yr + Math.PI, 0, x + face * .25, .004, zc)); g.add(aoStrip(len, Math.PI / 2, yr, 0, x + face * .25, H - .004, zc)); g.add(aoStrip(len, 0, yr, Math.PI, x + face * .004, H - .2, zc, .4)); return g
}
function wallZ(z, x0, x1, face, H = 2.6) { /* face +1: +Z向き */
  const g = new THREE.Group(), len = Math.abs(x1 - x0), xc = (x0 + x1) / 2, ry = face > 0 ? 0 : Math.PI;
  g.add(plane(len, H - .9, tiled(MAT.wall, len / 1.3, (H - .9) / 1.3), xc, .9 + (H - .9) / 2, z, ry));
  g.add(plane(len, .9, tiled(MAT.wain, len / 2.3, 1), xc, .45, z, ry));
  g.add(box(len, .04, .02, MAT.frame, xc, .9, z + face * .012)); g.add(box(len, .09, .02, MAT.dark, xc, .045, z + face * .012)); g.add(box(len, .05, .036, MAT.frame, xc, H - .025, z + face * .018)); const yr = face > 0 ? 0 : Math.PI; g.add(aoStrip(len, -Math.PI / 2, yr + Math.PI, 0, xc, .004, z + face * .25)); g.add(aoStrip(len, Math.PI / 2, yr, 0, xc, H - .004, z + face * .25)); g.add(aoStrip(len, 0, yr, Math.PI, xc, H - .2, z + face * .004, .4)); return g
}

/* ================= 世界の組み立て ================= */
const NAMES = { 201: 'SATO', 202: 'TAKAHASHI', 203: 'SUZUKI', 204: 'TANAKA', 205: 'ITO', 206: 'WATANABE', 207: 'YAMAMOTO', 208: '', 209: '', 210: '', 211: '', 212: '' };
const LIT_ROOMS = [201, 204, 207];
let world = null, W = null;
function plateTex(num, name, wrong) {
  const t = textTex(768, 576, (g, w, h) => {
    const fit = (f, s, px, mw) => { g.font = `900 ${px}px ${f}`; const m = g.measureText(s).width; if (m > mw) g.font = `900 ${px * mw / m | 0}px ${f}` }, bold = (s, x, y, lw) => { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = g.fillStyle; g.strokeText(s, x, y); g.fillText(s, x, y) };
    g.fillStyle = '#17150f'; g.fillRect(0, 0, w, h); g.fillStyle = '#efece2'; g.fillRect(0, 0, w, 322); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = wrong ? '#7a0a0a' : '#0b0a08'; fit(GOTH, String(num), 292, w - 60); bold(String(num), w / 2, 176, 9);
    g.fillStyle = '#fbf9f2'; g.fillRect(22, 344, w - 44, 212); g.fillStyle = '#0b0a08'; fit(GOTH, name || '', 186, w - 90); bold(name || '', w / 2, 458, 5)
  }); t.anisotropy = 8; return t
}
/* 見回り記録表：正の字で数える */
/* ---- 巡回の記録：パタパタ時計とタイムカード ---- */
/* 二十三時から朝の六時まで、一時間ごとに七回 */
const GOAL = 7, HRS = ['11 PM', '12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM'], HN = k => (23 + k) % 24;
function drawCard(g, w, h, n, o = {}) {
  const R = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v) }; g.save(); g.clearRect(0, 0, w, h); g.fillStyle = o.red ? '#c98a78' : '#d8cba6'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${i % 2 ? '90,66,30' : '255,250,230'},${R(i) * .10})`; g.fillRect(R(i + 90) * w, R(i + 190) * h, 1 + R(i) * 18, 1.4) } for (const [x, y, r] of [[w * .93, h * .9, 90], [w * .08, h * .95, 60]]) { const q = g.createRadialGradient(x, y, r * .6, x, y, r); q.addColorStop(0, 'rgba(110,70,25,.05)'); q.addColorStop(.9, 'rgba(110,70,25,.22)'); q.addColorStop(1, 'rgba(110,70,25,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2) }
  if (o.mirror) { g.translate(w, 0); g.scale(-1, 1) }
  const ink = '#0c1a26'; g.fillStyle = ink; g.textBaseline = 'middle'; g.textAlign = 'left'; const B = (s, x, y, lw = 1.6) => { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = g.fillStyle; g.strokeText(s, x, y); g.fillText(s, x, y) }; g.font = `900 50px ${GOTH}`; B('PATROL CARD', 32, 44); g.textAlign = 'right'; g.font = `900 38px ${GOTH}`; B(o.name || 'Saki Honjo', w - 32, 46); g.fillRect(28, 78, w - 56, 5);
  const cw = (w - 56) / GOAL, y0 = 92, y1 = h - 62; g.lineWidth = 3.5; g.strokeStyle = ink;
  for (let i = 0; i < GOAL; i++) { const x = 28 + i * cw; if (i === GOAL - 1) { g.fillStyle = 'rgba(214,140,50,.22)'; g.fillRect(x, y0, cw, y1 - y0) } g.lineWidth = 3.5; g.strokeStyle = ink; g.strokeRect(x, y0, cw, y1 - y0); g.beginPath(); g.moveTo(x, y0 + 56); g.lineTo(x + cw, y0 + 56); g.lineTo(x + cw, y0 + 56); g.stroke(); g.fillStyle = ink; g.textAlign = 'center'; g.font = `900 28px ${GOTH}`; B((o.all23 ? '11 PM' : HRS[i + 1]), x + cw / 2, y0 + 30) }
  const cnt = o.erased ? o.last : n, stamp = (i, k) => { const x = 28 + (i + .5) * cw, y = (y0 + 56 + y1) / 2, s = 1 + (1 - k) * .8; g.save(); g.globalAlpha = k; g.translate(x + (R(i + 5) - .5) * 10, y + (R(i + 15) - .5) * 14); g.rotate((R(i + 25) - .5) * .34); g.scale(s, s); const c = o.red ? '#7a0d08' : '#3a1a80'; g.strokeStyle = g.fillStyle = c; g.lineWidth = 6; const r = cw * .45; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, r - 7, 0, 7); g.stroke(); g.beginPath(); g.lineWidth = 2.6; g.moveTo(-r + 3, -19); g.lineTo(r - 3, -19); g.moveTo(-r + 3, 19); g.lineTo(r - 3, 19); g.stroke(); g.textAlign = 'center'; g.font = `900 ${o.all23 ? 34 : 38}px ${GOTH}`; B(o.all23 ? '23:00' : `${HN(i + 1)}:00`, 0, 2, 1.8); g.font = `900 22px ${GOTH}`; B('PATROL', 0, -33, .8); g.font = `900 19px ${GOTH}`; B('CLEAR', 0, 32, .8); g.globalAlpha = k * .35; g.fillStyle = '#d8cba6'; for (let j = 0; j < 14; j++) g.fillRect((R(i * 40 + j) - .5) * r * 2, (R(i * 40 + j + 20) - .5) * r * 2, 3 * R(j) + 1, 2); g.restore() };
  for (let i = 0; i < cnt; i++) stamp(i, !o.erased && i === cnt - 1 ? (o.prog ?? 1) : 1);
  if (o.erased && o.wipe > 0) { const k = clamp(o.wipe * 1.4, 0, 1); g.strokeStyle = 'rgba(150,20,12,.85)'; g.lineWidth = 5; for (let i = 0; i < cnt; i++) { const p = clamp(k * cnt - i, 0, 1); if (p) { const x = 28 + i * cw + 12, yy = (y0 + 46 + y1) / 2; g.beginPath(); g.moveTo(x, yy - 14); g.lineTo(x + (cw - 24) * p, yy + 12 * p); g.moveTo(x, yy - 2); g.lineTo(x + (cw - 24) * p, yy + 24 * p); g.stroke() } } if (o.wipe >= .8) { g.save(); g.translate(w / 2, (y0 + y1) / 2 + 24); g.rotate(-.12); g.fillStyle = 'rgba(214,200,164,.82)'; g.fillRect(-176, -40, 352, 80); g.strokeStyle = g.fillStyle = '#9c1a10'; g.lineWidth = 6; g.strokeRect(-176, -40, 352, 80); g.font = `800 48px ${MINCHO}`; g.textAlign = 'center'; g.fillText('START OVER', 0, 3); g.restore() } }
  g.fillStyle = ink; g.textAlign = 'left'; g.font = `900 34px ${GOTH}`; B(n >= GOAL ? '6 AM. Night duty complete.' : 'Finish the 6 AM round, then go home.', 34, h - 30); g.restore()
}
/* 間違えたとき：判がかきむしられ、カードが裂け、赤い字がにじむ */
function drawTorn(g, w, h, n, o) {
  if (!o.base) { const c = o.base = document.createElement('canvas'); c.width = w; c.height = h; drawCard(c.getContext('2d'), w, h, n, { ...o, wipe: 0 }) }
  const R = i => { const v = Math.sin(i * 91.7 + 1.3) * 43758.5; return v - Math.floor(v) }, k = o.wipe || 0, a = clamp(k / .3, 0, 1), t = ez(clamp((k - .3) / .28, 0, 1)), b = clamp((k - .55) / .45, 0, 1);
  if (!o.edge) { o.edge = []; for (let i = 0; i <= 34; i++) { const u = i / 34; o.edge.push([lerp(w * .735, w * .5, u) + Math.sin(u * 7) * 16 + (R(i) - .5) * 30, u * h]) } }
  const E = o.edge; g.save(); g.clearRect(0, 0, w, h);
  const cut = (side, off) => { g.beginPath(); g.moveTo(side < 0 ? -40 : w + 40, -40); g.lineTo(E[0][0] + off, -40); E.forEach(([x, y], i) => g.lineTo(x + off + (off ? (R(i + 60) - .5) * 9 : 0), y)); g.lineTo(E[34][0] + off, h + 40); g.lineTo(side < 0 ? -40 : w + 40, h + 40); g.closePath() };
  const half = side => { g.save(); if (side > 0) { g.translate(w * .97, 0); g.rotate(t * .15); g.translate(-w * .97 + t * 26, t * 40) } else { g.translate(0, h); g.rotate(-t * .016); g.translate(0, -h) }
    if (t > 0) { g.save(); cut(side, side < 0 ? 7 : -7); g.shadowColor = 'rgba(0,0,0,.75)'; g.shadowBlur = 16; g.shadowOffsetY = 7; g.fillStyle = '#efe6cd'; g.fill(); g.restore() } cut(side, 0); g.save(); g.clip(); g.drawImage(o.base, 0, 0);
    /* 四本の爪あと */
    if (a > 0 && side < 0) for (let f = 0; f < 4; f++) for (let q = 0; q < 3; q++) { g.strokeStyle = q ? `rgba(${q > 1 ? '70,12,8' : '28,16,10'},.6)` : 'rgba(240,230,205,.75)'; g.lineWidth = [9, 5, 2][q]; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 26; i++) { const u = i / 26; if (u > a) break; const x = 44 + u * w * .6, y = 168 + f * 43 + Math.sin(u * 2.6 + f * .4) * 26 + (R(i + f * 40) - .5) * 9 + q; i ? g.lineTo(x, y) : g.moveTo(x, y) } g.stroke() }
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, `rgba(40,18,8,${.1 * k})`); v.addColorStop(1, `rgba(30,10,6,${.42 * k})`); g.fillStyle = v; g.fillRect(0, 0, w, h); g.restore(); g.restore() };
  half(1); half(-1);
  if (b > 0) { /* 指で書いたような字と、垂れ */
    const T = 'AGAIN'; g.fillStyle = g.strokeStyle = '#4c0603'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 5; i++) { const p = clamp(b * 6 - i, 0, 1); if (!p) continue; const x = 118 + i * 128, y = 262 + (R(i + 3) - .5) * 44 + (i > 3 ? 14 : 0), z = 126 + R(i + 9) * 34; g.save(); g.translate(x, y); g.rotate((R(i + 20) - .5) * .34); g.scale(.92 + R(i) * .16, 1.08); g.font = `900 ${z}px ${MINCHO}`; g.globalAlpha = p * .28; g.lineWidth = 15; g.lineJoin = 'round'; g.strokeText(T[i], 0, 0); g.globalAlpha = p * .94; g.lineWidth = 3.5; g.strokeText(T[i], (R(i + 31) - .5) * 5, 2); g.fillText(T[i], 0, 0); g.restore();
      for (let d = 0; d < 2; d++) { const l = (24 + R(i * 5 + d) * 92) * p * b, dx = x + (R(i * 7 + d) - .5) * 74; g.globalAlpha = .85; g.fillRect(dx, y + 26, 3.4, l); g.beginPath(); g.ellipse(dx + 1.7, y + 26 + l, 3.8, 6, 0, 0, 7); g.fill() } }
  }
  g.restore()
}
function makeStation(w, cfg) {
  const BZ = -1.6, g = new THREE.Group(); g.position.set(HW - .004, 0, BZ); g.rotation.y = -Math.PI / 2; w.add(g);
  const o = { erased: cfg.erased, last: G.lastCount, mirror: cfg.counterMirror }, live = cfg.erased || cfg.fresh; if (live) cfg.erased ? o.wipe = 0 : o.prog = 0;
  if (!TX.wood2) { TX.wood2 = ctex(512, 256, (q, a, b) => { q.fillStyle = '#4a2f1d'; q.fillRect(0, 0, a, b); for (let i = 0; i < 190; i++) { q.strokeStyle = `rgba(${i % 3 ? '20,10,4' : '130,88,52'},${rnd(.06, .26)})`; q.lineWidth = rnd(.6, 2.4); const y = rnd(0, b); q.beginPath(); q.moveTo(0, y); q.bezierCurveTo(a * .3, y + rnd(-9, 9), a * .6, y + rnd(-9, 9), a, y + rnd(-5, 5)); q.stroke() } }); MAT.wood2 = new THREE.MeshStandardMaterial({ map: TX.wood2, roughness: .6 }); MAT.brass = new THREE.MeshStandardMaterial({ color: 0x9a7a3c, roughness: .35, metalness: .6 }); MAT.caseB = new THREE.MeshStandardMaterial({ color: 0x23262a, roughness: .42, metalness: .3 }) }
  g.add(box(.53, .32, .02, MAT.wood2, 0, 1.5, .01)); for (const [a, b] of [[-.243, 1.638], [.243, 1.638], [-.243, 1.362], [.243, 1.362]]) { const s = new THREE.Mesh(new THREE.SphereGeometry(.007, 12, 8), MAT.brass); s.scale.z = .5; s.position.set(a, b, .021); g.add(s) }
  /* カード：紙だけ */
  const ct = ctex(1536, 752, (q, a, b) => { q.scale(1.6, 1.6); (cfg.erased ? drawTorn : drawCard)(q, 960, 470, cfg.erased ? 0 : cfg.count, o) }); ct.anisotropy = 16; const card = plane(.42, .206, new THREE.MeshStandardMaterial({ map: ct, roughness: .85, color: 0xd8d2c6, alphaTest: cfg.erased ? .5 : 0 }), 0, 1.5, .023); g.add(card); if (cfg.erased) { g.add(plane(.42, .206, new THREE.MeshStandardMaterial({ color: 0x120c08, roughness: 1 }), 0, 1.5, .0212)); const sc = W.scrap = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-.05, -.03], [.03, -.036], [.056, .004], [.02, .034], [-.012, .02], [-.044, .03]].map(p => new THREE.Vector2(...p)))), new THREE.MeshStandardMaterial({ color: 0xcfc29c, roughness: .9, side: THREE.DoubleSide })); sc.visible = false; g.add(sc) } W.counter = card; g.add(box(.438, .011, .012, MAT.brass, 0, 1.608, .025)); g.add(box(.438, .013, .018, MAT.brass, 0, 1.391, .027)); for (const s of [-1, 1]) g.add(box(.009, .217, .012, MAT.brass, s * .215, 1.5, .025));
  /* 真鍮の灯り */
  if (!TX.lampG) { TX.lampG = new THREE.LatheGeometry([[.012, .052], [.017, .05], [.019, .034], [.026, .026], [.041, .012], [.054, -.012], [.058, -.024], [.0565, -.024], [.052, -.011], [.039, .01], [.024, .023]].map(p => new THREE.Vector2(...p)), 48); TX.lampT = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 1.8, .01], [0, 1.8, .05], [0, 1.835, .085], [0, 1.885, .1], [0, 1.905, .135], [0, 1.885, .165], [0, 1.862, .168]].map(p => new THREE.Vector3(...p))), 40, .0065, 12); MAT.lampIn = new THREE.MeshStandardMaterial({ color: 0xb08a48, roughness: .38, metalness: .55, side: THREE.DoubleSide, emissive: 0xff9a3c, emissiveIntensity: .12 }) }
  const lm = new THREE.Mesh(TX.lampG, MAT.lampIn); lm.userData.shared = true; lm.position.set(0, 1.812, .172); lm.rotation.x = -.12; g.add(lm); const lt = new THREE.Mesh(TX.lampT, MAT.brass); lt.userData.shared = true; g.add(lt); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.03, .034, .012, 36), MAT.brass); pl.rotation.x = Math.PI / 2; pl.position.set(0, 1.8, .008); g.add(pl);
  const bl = new THREE.Mesh(new THREE.SphereGeometry(.021, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe9c4 })); bl.position.set(0, 1.795, .174); g.add(bl); const lh = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: 0xffb060, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .5 })); lh.scale.set(.3, .3, 1); lh.position.set(0, 1.785, .2); g.add(lh); W.lampK = { bl, lh };
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.35), new THREE.MeshBasicMaterial({ map: TX.pool, color: 0xffc98a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .13 })); wp.position.set(0, 1.5, .04); wp.renderOrder = 2; g.add(wp); const vl = new VLight(0xffcf96, .34, 2.4, 1.6); Object.assign(W.lampK, { wp, vl, i0: vl.intensity }); vl.position.set(0, 1.72, .42); g.add(vl);
  W.tally = { g, card, o, t: -1, done: !live, redraw() { const c = ct.userData.canvas; (cfg.erased ? drawTorn : drawCard)(c.getContext('2d'), 960, 470, cfg.erased ? 0 : cfg.count, o); ct.needsUpdate = true } }
}
function updateTally(dt) {
  const T = W.tally; if (!T || T.done) return; const er = T.o.erased, X = HW - .05;
  if (T.t < 0) { if (Math.hypot(P.x - X, P.z + 1.6) > 2.5 || P.x > HW) return; T.t = 0 } T.t += dt; const s = spatial(X, -1.6);
  if (er) { /* 灯りが落ちかけ、紙が裂ける */
    if (!T.s1) { T.s1 = 1; if (AC) { SFX.smear(1, s.pan); SFX.crackle(s.pan) } } if (!T.s2 && T.t > .62) { T.s2 = 1; if (AC) { const a = AC.currentTime; for (let i = 0; i < 9; i++) noise(a + i * .055, .07, { f: 1900 + i * 260, q: .7, vol: .34, pan: s.pan, wet: .18 }); SFX.sting(.22) } }
    if (!T.s3 && T.t > 1.25) { T.s3 = 1; if (AC) SFX.bang(.32, s.pan) }
    T.o.wipe = clamp(T.t / 2, 0, 1); T.redraw(); const K = W.lampK, f = T.t < 2 ? (Math.sin(T.t * 47) > -.2 ? 1 : .12) * (T.t > .55 && T.t < .8 ? .1 : 1) : 1; K.vl.intensity = K.i0 * f; K.wp.material.opacity = .13 * f; K.lh.material.opacity = .5 * f; K.bl.material.color.setScalar(.25 + .75 * f);
    if (W.scrap && T.t > .8) { const u = Math.min(1, (T.t - .8) / 1.5); W.scrap.visible = true; W.scrap.position.set(.1 + Math.sin(u * 9) * .07 * (1 - u), lerp(1.4, .012, u * u * .4 + u * .6), .1 + u * .16); W.scrap.rotation.set(-Math.PI / 2 * u + Math.sin(u * 13) * .7 * (1 - u), 0, u * 2.4) }
    if (T.t > 2.35) T.done = 1; return }
  const k = clamp((T.t - .15) / .12, 0, 1); T.o.prog = k; if (k > 0 && !T.s1 && k >= 1) { T.s1 = 1; if (AC) SFX.punch(1, s.pan) } T.card.position.y = 1.5 - (T.s1 ? Math.max(0, .012 - (T.t - .27) * .09) : 0); T.redraw(); if (T.t > .6) T.done = 1
}
function exitTex(red, mirror) {
  const t = textTex(768, 288, (g) => {
    const w = 256, h = 96; g.scale(3, 3); g.fillStyle = red ? '#b01a12' : '#0f9a52'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4fff7';
    g.save(); if (mirror) { g.translate(w, 0); g.scale(-1, 1) }
    g.beginPath(); g.arc(70, 26, 9, 0, 7); g.fill(); g.lineWidth = 9; g.strokeStyle = '#f4fff7'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(66, 38); g.lineTo(58, 62); g.lineTo(44, 82); g.moveTo(58, 62); g.lineTo(74, 80); g.moveTo(64, 44); g.lineTo(48, 52); g.moveTo(64, 44); g.lineTo(82, 56); g.stroke();
    g.fillRect(100, 18, 8, 64); g.fillRect(100, 18, 40, 8); g.fillRect(132, 18, 8, 64);
    g.fillRect(172, 64, 58, 9); g.beginPath(); g.moveTo(154, 68.5); g.lineTo(178, 53); g.lineTo(178, 84); g.fill(); g.restore();
    g.font = `800 28px ${GOTH}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('非常口', mirror ? 62 : 194, 31)
  }); t.anisotropy = 8; return t
}
function demTex() { return textTex(360, 500, (g, w, h) => {
  g.fillStyle = '#f4f3ee'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 7; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 84px ${GOTH}`; g.fillText('NOTICE OF', w / 2, 92); g.fillText('DEMOLITION', w / 2, 186, w - 50); g.fillStyle = '#b01a12'; g.fillRect(30, 244, w - 60, 8); g.fillStyle = '#111'; g.font = `800 38px ${GOTH}`; g.fillText('Shimomizaka Dorm', w / 2, 300); g.fillText('Residents: none', w / 2, 358); g.fillStyle = '#b01a12'; g.font = `900 50px ${GOTH}`; g.fillText('2026', w / 2, 430)
}) }
function posterTex(kind, i) {
  const key = 'poster' + i + (kind === 'x' ? '_x' : '');
  if (IM[key]) return ctex(360, 500, (g, w, h) => g.drawImage(IM[key], 0, 0, w, h));
  return textTex(360, 500, (g, w, h) => {
    g.fillStyle = '#e8e3d6'; g.fillRect(0, 0, w, h); grime(g, w, h, 60, .05);
    const T = [['TRASH RULES', ['Burnable: Mon Thu', 'Recycling: Wed', 'Out by 8 AM']], ['CURFEW', ['Doors 10 PM', 'Lights 11 PM', 'Quiet in halls']], ['LAUNDRY ROOM', ['After 10 PM:', 'do not use', 'Dorm Warden']]][i - 1];
    g.fillStyle = ['#2d5d8a', '#8f1d14', '#3c6b3c'][i - 1]; g.fillRect(0, 0, w, 90); g.fillStyle = '#fff'; g.font = `700 36px ${GOTH}`; g.textAlign = 'center'; g.fillText(T[0], w / 2, 58);
    g.fillStyle = '#222'; g.font = `600 36px ${MINCHO}`;
    if (kind === 'x') {
      g.fillStyle = '#7a0f0a'; g.font = `700 48px ${MINCHO}`;
      const X = [['BEHIND', 'YOU'], ['DO NOT', 'COME BACK'], ['SAKI', 'SAKI']][i - 1]; X.forEach((s, k) => g.fillText(s, w / 2, 210 + k * 80))
    } else T[1].forEach((s, k) => g.fillText(s, w / 2, 190 + k * 80))
  })
}
function clockTex() { return textTex(256, 256, () => { }) }
function drawClock(t, h, m) { const c = t.userData.canvas, g = c.getContext('2d'), w = 256; g.clearRect(0, 0, w, w); g.fillStyle = '#e9e6dc'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#3a3a36'; g.stroke(); g.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 98 - 3, 128 - Math.cos(a) * 98 - 8, 6, 16) } const ha = (h % 12 + m / 60) / 12 * Math.PI * 2, ma = m / 60 * Math.PI * 2; g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ha) * 55, 128 - Math.cos(ha) * 55); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ma) * 85, 128 - Math.cos(ma) * 85); g.stroke(); t.needsUpdate = true }

/* ドア：side -1=左壁(x=-1.25,+X向き) +1=右壁(x=+1.25,-X向き) */
const DECAL = { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
function makeDoor(num, side, z, o = {}) {
  const g = new THREE.Group(); g.position.set(side < 0 ? -HW : HW, 0, z); g.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
  const dark = plane(.86, 2.02, MAT.black, 0, 1.01, .008); dark.visible = false; g.add(dark);
  const pivot = new THREE.Group(); pivot.position.set(-.43, 0, .02); g.add(pivot);
  const leaf = box(.86, 2.048, .04, o.red ? MAT.doorRed : MAT.door, .43, 1.034, 0); pivot.add(leaf);
  /* レバーハンドル */
  const ros = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .012, 14), MAT.metal); ros.rotation.x = Math.PI / 2; ros.position.set(.77, .98, .026); pivot.add(ros);
  const lever = box(.11, .018, .022, MAT.metal, .73, .98, .045); pivot.add(lever); const lever2 = box(.016, .016, .03, MAT.metal, .78, .98, .035); pivot.add(lever2);
  const plate = plane(.17, .13, new THREE.MeshLambertMaterial({ map: plateTex(o.plate || num, o.name ?? NAMES[num], o.wrong), ...DECAL }), .2, 1.55, .022); pivot.add(plate);
  const eye = new THREE.Mesh(new THREE.CircleGeometry(.008, 8), new THREE.MeshBasicMaterial({ color: o.eye ? 0xff3322 : 0x0a0a0a, ...DECAL })); eye.position.set(.43, 1.5, .022); pivot.add(eye);
  /* 枠 */
  const F = MAT.frame; g.add(box(.06, 2.12, .07, F, -.46, 1.06, .025)); g.add(box(.06, 2.12, .07, F, .46, 1.06, .025)); g.add(box(.98, .06, .07, F, 0, 2.09, .025));
  g.add(box(.86, .02, .05, MAT.dark, 0, .01, .025));
  const tr = plane(.8, .25, MAT.glass, 0, 2.27, .012); g.add(tr); g.add(box(.92, .035, .06, F, 0, 2.42, .025)); g.add(box(.03, .3, .06, F, -.43, 2.27, .025)); g.add(box(.03, .3, .06, F, .43, 2.27, .025));
  let gap = null; if (o.lit) { gap = plane(.8, .06, new THREE.MeshBasicMaterial({ color: 0xffb870, transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false }), 0, .004, .09, 0, -Math.PI / 2); g.add(gap) }
  return { g, pivot, leaf, dark, plate, gap, eye, num, side, z, x: side < 0 ? -HW : HW, open(a) { pivot.rotation.y = a; dark.visible = a !== 0 } }
}
/* 蛍光灯：器具＋管＋にじみ＋床の映り込み */
/* 光源は決まった数だけ用意し、近い器具に割り当てる（周回の切り替わりで一瞬止まらない） */
class VLight extends THREE.Object3D { constructor(c, i, d = 0, k = 2) { super(); this.color = new THREE.Color(c); this.intensity = i; this.distance = d; this.decay = k; this.userData.vl = 1 } }
const LPOOL = []; for (let i = 0; i < 10; i++) { const l = new THREE.PointLight(0xffffff, 0, 7.5, 1.7); l.layers.enable(1); scene.add(l); LPOOL.push(l) }
const HAND = new THREE.PointLight(0xc9d2dc, .95, 6, 1.5); HAND.layers.enable(1); scene.add(HAND);
let VLS = []; const _lp = new THREE.Vector3();
function gatherLights() { VLS = []; world.updateMatrixWorld(true); world.traverse(o => { if (o.userData.vl) VLS.push(o) }) }
function assignLights() {
  HAND.position.set(P.x + Math.cos(P.yaw) * .2, 1.35, P.z - Math.sin(P.yaw) * .2);
  for (const v of VLS) { v.getWorldPosition(_lp); v.wx = _lp.x; v.wy = _lp.y; v.wz = _lp.z; v.d = v.intensity > .001 ? Math.hypot(_lp.x - P.x, _lp.z - P.z) : 1e9 }
  VLS.sort((a, b) => a.d - b.d); LPOOL.forEach((l, i) => { const v = VLS[i]; if (!v || v.d > 1e8) { l.intensity = 0; return } l.position.set(v.wx, v.wy, v.wz); l.color.copy(v.color); l.intensity = v.intensity * 1.28; l.distance = v.distance; l.decay = v.decay })
}
function makeLight(x, y, z, on = true, col = 0xdfe8f2) {
  const g = new THREE.Group(); g.add(box(1.3, .06, .2, MAT.white, x, y + .03, z)); g.add(box(1.3, .01, .2, MAT.dark, x, y - .002 + .06, z));
  const tube = box(1.18, .03, .045, on ? MAT.tube : MAT.tubeOff, x, y - .012, z); g.add(tube);
  const tube2 = box(1.18, .03, .045, on ? MAT.tube : MAT.tubeOff, x, y - .012, z + .07); g.add(tube2);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .55 })); halo.scale.set(2.2, .7, 1); halo.position.set(x, y - .1, z + .035); g.add(halo);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshBasicMaterial({ map: TX.pool, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .34 })); pool.rotation.x = -Math.PI / 2; pool.position.set(x, .006, z); g.add(pool);
  const L = new VLight(col, on ? 3.2 : 0, 7.5, 1.7); L.position.set(x, y - .25, z); g.add(L);
  const li = { g, tube, tube2, halo, pool, L, x, z, base: 3.2, v: on ? 1 : 0, set(v) { this.v = v; L.intensity = this.base * v; const m = v > .3 ? MAT.tube : MAT.tubeOff; tube.material = m; tube2.material = m; halo.material.opacity = .55 * v; pool.material.opacity = .34 * v }, color(c) { L.color.set(c); halo.material.color.set(c); pool.material.color.set(c) } };
  if (!on) li.set(0); return li
}
/* 自販機 */
/* ---- 自販機：商品・ボタン・投入口まで立体 ---- */
const DRINKS = [['煎茶', '#1f6a3c', '#eef5df', 0], ['麦茶', '#8a6a2f', '#fbf3dc', 0], ['烏龍茶', '#7b3f1d', '#fbe9d2', 0], ['紅茶', '#a5301f', '#fff0d8', 0], ['みかん', '#cc5a14', '#fff2d8', 0], ['りんご', '#b3202a', '#fff4e0', 0], ['白桃', '#c97a84', '#fff4f2', 0], ['ぶどう', '#57246a', '#f0dcff', 0], ['ゆず', '#2a62a8', '#fff27a', 0], ['珈琲', '#6e1f16', '#e9d7ae', 0], ['ココア', '#4c2a1c', '#f3d9c2', 0], ['コーン', '#d3a21c', '#5c2f0a', 0]];
/* 昭和六十一年なので、ぜんぶ缶で百円。上段＝お茶、中段＝果汁、下段＝右の二種があたたかい */
const SHELF = [[0, 0, 1, 1, 2, 2, 3, 3], [4, 4, 5, 5, 6, 6, 7, 7], [8, 8, 9, 9, 10, 10, 11, 11]];
const VG = {};
function vendParts() {
  if (VG.ok) return VG; VG.ok = 1; const V2 = (a) => a.map(p => new THREE.Vector2(...p));
  VG.can = new THREE.LatheGeometry(V2([[0, 0], [.021, 0], [.0255, .006], [.0265, .012], [.0265, .108], [.0225, .118], [.0225, .121], [0, .119]]), 20);
  VG.bot = new THREE.LatheGeometry(V2([[0, 0], [.024, 0], [.0285, .006], [.0285, .05], [.0268, .058], [.0268, .108], [.0285, .116], [.0275, .138], [.02, .162], [.0115, .176], [.0115, .182], [.0135, .183], [.0135, .2], [0, .2]]), 20);
  const uvY = (g, h) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setY(i, p.getY(i) / h) }; uvY(VG.can, .121); uvY(VG.bot, .2);
  VG.rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, 0); s.lineTo(w / 2 - r, 0); s.quadraticCurveTo(w / 2, 0, w / 2, r); s.lineTo(w / 2, h - r); s.quadraticCurveTo(w / 2, h, w / 2 - r, h); s.lineTo(-w / 2 + r, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - r); s.lineTo(-w / 2, r); s.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0); return s };
  VG.body = new THREE.ExtrudeGeometry(VG.rr(.94, 1.8, .03), { depth: .62, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 3 });
  /* 前面パネル：商品窓と取り出し口をくり抜く */
  const f = VG.rr(.95, 1.8, .035), hole = (x, y, w, h) => { const p = new THREE.Path(); p.moveTo(x, y); p.lineTo(x, y + h); p.lineTo(x + w, y + h); p.lineTo(x + w, y); p.closePath(); f.holes.push(p) }; hole(-.405, .83, .81, .74); hole(-.3, .16, .6, .17);
  VG.front = new THREE.ExtrudeGeometry(f, { depth: .07, bevelEnabled: true, bevelThickness: .008, bevelSize: .006, bevelSegments: 2 });
  VG.btn = new THREE.CapsuleGeometry(.0075, .03, 4, 8); VG.btn.rotateZ(Math.PI / 2);
  VG.lab = (i, mode) => { const k = i + (mode || ''); if (VG['t' + k]) return VG['t' + k]; let [nm, a, b, bt] = DRINKS[i]; if (mode === 'name') nm = 'SAKI'; if (mode === 'blood') { a = '#5a0604'; b = '#c9b9a4' }
    return VG['t' + k] = ctex(512, 256, (g, w, h) => {
      g.fillStyle = a; g.fillRect(0, 0, w, h); const y0 = bt ? 112 : 0, y1 = bt ? 192 : h;
      if (bt) { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#f2f2ee'); q.addColorStop(.085, '#e4e4de'); q.addColorStop(.09, a); q.addColorStop(1, a); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.10)'; for (let y = 196; y < h; y += 12) g.fillRect(0, y, w, 4); g.fillStyle = b; g.fillRect(0, y0, w, y1 - y0); g.fillStyle = a; g.fillRect(0, y0 + 5, w, 3); g.fillRect(0, y1 - 8, w, 3) }
      else { g.fillStyle = '#c6c9cb'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 12, w, 12); g.fillStyle = b; g.fillRect(0, 34, w, 5); g.fillRect(0, h - 36, w, 5) }
      for (const cx of [128, 384]) { if (!bt) { g.fillStyle = b; g.beginPath(); g.ellipse(cx, 128, 66, 72, 0, 0, 7); g.fill() } g.fillStyle = a; g.textAlign = 'center'; g.textBaseline = 'middle'; const fs = Math.min(bt ? 40 : 54, (bt ? 138 : 104) / nm.length * 1.05); g.font = `800 ${fs}px ${MINCHO}`; g.fillText(nm, cx, (y0 + y1) / 2); if (!bt) { g.font = `600 13px ${GOTH}`; g.fillText('185g', cx, 172) } }
      const s = g.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 8; i++) s.addColorStop(i / 8, i % 4 === 2 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.10)'); g.fillStyle = s; g.fillRect(0, 0, w, h)
    }) }; return VG
}
function makeVending(x, z, state = 'on', o = {}) {
  const V = vendParts(), g = new THREE.Group(); g.position.set(x, 0, z); const lit = state !== 'off', red = state === 'red', LC = red ? 0xff3a28 : 0xeaf4ff;
  if (!TX.vBody) { TX.vBody = ctex(512, 1024, (q, w, h) => { q.fillStyle = '#d9d6cb'; q.fillRect(0, 0, w, h); q.fillStyle = '#2f6f73'; q.fillRect(0, 610, w, 30); q.fillStyle = '#b9472e'; q.fillRect(0, 648, w, 9); grime(q, w, h, 120, .07); for (let i = 0; i < 46; i++) { const a = rnd(0, w), b = rnd(h * .55, h), l = rnd(20, 130); const r = q.createLinearGradient(0, b, 0, b + l); r.addColorStop(0, 'rgba(112,58,22,.34)'); r.addColorStop(1, 'rgba(112,58,22,0)'); q.fillStyle = r; q.fillRect(a, b, rnd(1.5, 5), l) } q.fillStyle = 'rgba(80,45,20,.25)'; q.fillRect(0, h - 26, w, 26) }); TX.vBody.wrapS = TX.vBody.wrapT = THREE.RepeatWrapping; TX.vBody.repeat.set(1, 1 / 1.8); MAT.vBody2 = new THREE.MeshStandardMaterial({ map: TX.vBody, roughness: .5, metalness: .12 }); MAT.vDark = new THREE.MeshStandardMaterial({ color: 0x1b1d1f, roughness: .55, metalness: .3 }); MAT.vSteel = new THREE.MeshStandardMaterial({ color: 0x8d9294, roughness: .34, metalness: .55 }) }
  const add = m => { g.add(m); return m }, bx = (w, h, d, m, a, b, c) => add(box(w, h, d, m, a, b, c)), B = MAT.vBody2;
  /* 箱：左右・天・背。中は空洞 */
  bx(.022, 1.82, .66, B, -.464, .93, .345); bx(.022, 1.82, .66, B, .464, .93, .345); bx(.95, .022, .66, B, 0, 1.83, .345); bx(.95, 1.82, .02, B, 0, .93, .02); bx(.9, .06, .6, MAT.vDark, 0, .03, .34);
  const fr = add(new THREE.Mesh(V.front, B)); fr.position.set(0, .03, .665);
  /* 看板 */
  const hd = add(new THREE.Mesh(new THREE.PlaneGeometry(.86, .16), new THREE.MeshBasicMaterial({ color: lit ? (red ? 0xff6a55 : 0xffffff) : 0x3a3d3f, map: TX.vHead || (TX.vHead = ctex(1024, 190, (q, w, h) => { const r = q.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#f4f1e6'); r.addColorStop(1, '#d9d4c4'); q.fillStyle = r; q.fillRect(0, 0, w, h); q.fillStyle = '#2f6f73'; q.fillRect(0, 0, w, 12); q.fillRect(0, h - 12, w, 12); q.fillStyle = '#245a5e'; q.font = `800 104px ${MINCHO}`; q.textBaseline = 'middle'; q.textAlign = 'center'; q.fillText('お 飲 み も の', w / 2, h / 2 + 4); q.font = `700 26px ${GOTH}`; q.fillStyle = '#2a62a8'; q.fillText('つめた〜い', 92, h / 2); q.fillStyle = '#b9472e'; q.fillText('あったか〜い', w - 100, h / 2) })) }))); hd.position.set(0, 1.71, .745);
  /* 商品棚 */
  const inner = new THREE.MeshStandardMaterial({ color: red ? 0x7a2018 : 0xb9c6cd, roughness: .8, emissive: LC, emissiveIntensity: lit ? .24 : 0 });
  if (!o.inside) { const bk = add(plane(.84, .78, inner, 0, 1.23, .5)); add(plane(.24, .78, inner, -.425, 1.23, .61, Math.PI / 2)); add(plane(.24, .78, inner, .425, 1.23, .61, -Math.PI / 2)) } else add(plane(.92, 1.8, MAT.black, 0, .93, .035));
  const blackm = new THREE.MeshStandardMaterial({ color: 0x22282b, roughness: .5 }), yS = [1.355, 1.115, .875], order = SHELF; g.userData.cans = [];
  yS.forEach((y, r) => {
    if (o.inside && r < 2) return;
    bx(.84, .008, .2, MAT.vSteel, 0, y - .004, .6);
    for (let c = 0; c < 8; c++) {
      const X = -.348 + c * .0995, i = order[r][c], bt = DRINKS[i][3];
      if (!o.inside || r === 2) { const t = V.lab(i, o.mode === 'name' || o.mode === 'blood' ? o.mode : ''); const k = 'm' + i + (o.mode || '') + (lit ? red ? 'r' : 1 : 0); if (!V[k]) V[k] = new THREE.MeshStandardMaterial({ map: t, roughness: .32, metalness: bt ? .02 : .3, emissive: LC, emissiveMap: t, emissiveIntensity: lit ? .3 : .01 }); const m = add(new THREE.Mesh(bt ? V.bot : V.can, V[k])); m.userData.shared = true; m.position.set(X, y, .625); m.rotation.y = Math.PI / 2 + (((c * 7 + r * 3) % 5) - 2) * .03; bt ? m.scale.set(1.36, 1.03, 1.36) : m.scale.set(1.42, 1.3, 1.42) }
      /* ボタン */
      const hot = r === 2 && c > 3, sold = o.sold; const bc = !lit ? 0x15181a : sold ? 0xff2a18 : hot ? 0xe85a3c : 0x49a7e8; const bk = 'b' + bc; if (!V[bk]) V[bk] = new THREE.MeshBasicMaterial({ color: bc }); const b = add(new THREE.Mesh(V.btn, V[bk])); b.userData.shared = true; b.position.set(X, y - .0405, .752)
    }
    const pk = 'p' + (o.price || '') + (o.sold ? 's' : '') + r; if (!TX[pk]) TX[pk] = ctex(1024, 80, (q, w, h) => { q.fillStyle = '#24292c'; q.fillRect(0, 0, w, h); for (let c = 0; c < 8; c++) { const X = (.42 - .348 + c * .0995) / .84 * w; q.fillStyle = '#f1efe6'; q.fillRect(X - 46, 6, 92, 34); q.fillStyle = '#15181a'; q.font = `800 27px ${GOTH}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('¥' + (o.price || 100), X, 24); if (o.sold) { q.fillStyle = '#e02a18'; q.font = `800 22px ${GOTH}`; q.fillText('SOLD', X, 60) } } });
    const ps = add(plane(.815, .062, new THREE.MeshStandardMaterial({ map: TX[pk], emissive: 0xffffff, emissiveMap: TX[pk], emissiveIntensity: lit ? .42 : 0, roughness: .6 }), 0, y - .032, .744))
  });
  /* 天井灯とガラス */
  if (lit) bx(.8, .014, .03, new THREE.MeshBasicMaterial({ color: red ? 0xff5a48 : 0xf4faff }), 0, 1.59, .66);
  if (!TX.vGlass) TX.vGlass = ctex(256, 256, (q, w, h) => { q.fillStyle = '#000'; q.fillRect(0, 0, w, h); q.fillStyle = '#20262a'; q.beginPath(); q.moveTo(30, 0); q.lineTo(96, 0); q.lineTo(20, h); q.lineTo(0, h); q.lineTo(0, 60); q.fill(); q.fillStyle = '#12171a'; q.beginPath(); q.moveTo(120, 0); q.lineTo(142, 0); q.lineTo(70, h); q.lineTo(48, h); q.fill() });
  const gl = add(plane(.81, .74, new THREE.MeshBasicMaterial({ map: TX.vGlass, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 1.23, .7365)); gl.renderOrder = 3;
  /* 操作部 */
  bx(.84, .27, .008, MAT.vSteel, 0, .655, .746);
  if (!TX.vCard) TX.vCard = ctex(512, 300, (q, w, h) => { q.fillStyle = '#e9e5d8'; q.fillRect(0, 0, w, h); q.fillStyle = '#2f6f73'; q.fillRect(0, 0, w, 54); q.fillStyle = '#fff'; q.font = `800 30px ${GOTH}`; q.textAlign = 'left'; q.textBaseline = 'middle'; q.fillText('ご利用のみなさまへ', 22, 29); q.fillStyle = '#26282a'; q.font = `600 25px ${GOTH}`; ['・千円札と硬貨がつかえます', '・二十二時以降はお静かに', '・故障のときは一階 当番室まで'].forEach((s, i) => q.fillText(s, 22, 96 + i * 42)); q.fillStyle = '#8a8574'; q.font = `500 20px ${GOTH}`; q.fillText('霜見坂女子学生寮', 22, 262); grime(q, w, h, 20, .08) });
  add(plane(.38, .222, new THREE.MeshStandardMaterial({ map: TX.vCard, roughness: .7, ...DECAL }), -.2, .655, .752));
  bx(.17, .05, .012, MAT.black, .27, .745, .75); const lcd = add(plane(.15, .036, new THREE.MeshBasicMaterial({ map: TX.vLcd || (TX.vLcd = ctex(256, 64, (q, w, h) => { q.fillStyle = '#120402'; q.fillRect(0, 0, w, h); q.fillStyle = '#ff5a34'; q.font = '700 50px monospace'; q.textAlign = 'right'; q.textBaseline = 'middle'; q.fillText('0', w - 18, 34) })), color: lit ? 0xffffff : 0x111111 }), .27, .745, .757));
  bx(.052, .1, .02, MAT.vDark, .2, .655, .754); bx(.005, .042, .004, MAT.black, .2, .672, .765); bx(.052, .008, .006, MAT.vSteel, .2, .64, .765);
  bx(.12, .044, .018, MAT.vDark, .32, .685, .754); bx(.092, .007, .004, MAT.black, .32, .688, .764); bx(.092, .003, .003, new THREE.MeshBasicMaterial({ color: lit ? 0x35ff7a : 0x0a1a10 }), .32, .672, .764);
  { const lv = add(new THREE.Mesh(new THREE.CylinderGeometry(.018, .02, .02, 18), MAT.metal)); lv.rotation.x = Math.PI / 2; lv.position.set(.292, .622, .758); bx(.008, .034, .012, MAT.metal, .292, .622, .77) }
  bx(.13, .055, .014, MAT.vDark, .3, .556, .752); bx(.1, .036, .006, MAT.black, .3, .556, .759);
  /* 取り出し口：奥行きのある穴と、上が蝶番のふた */
  add(plane(.62, .19, MAT.black, 0, .275, .5)); bx(.62, .012, .26, MAT.vDark, 0, .185, .62); bx(.62, .012, .26, MAT.vDark, 0, .37, .62); const fp = new THREE.Group(); fp.position.set(0, .358, .735); fp.add(plane(.592, .165, new THREE.MeshStandardMaterial({ color: 0x39464d, transparent: true, opacity: .62, roughness: .2, metalness: .2, side: THREE.DoubleSide }), 0, -.0825, 0)); fp.add(box(.592, .012, .012, MAT.vSteel, 0, -.16, .004)); g.add(fp); fp.rotation.x = -.06;
  if (!TX.vOut) TX.vOut = ctex(256, 48, (q, w, h) => { q.fillStyle = '#d9d6cb'; q.fillRect(0, 0, w, h); q.fillStyle = '#3a3d3f'; q.font = `700 26px ${GOTH}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('取り出し口', w / 2, h / 2 + 1) }); add(plane(.16, .03, new THREE.MeshStandardMaterial({ map: TX.vOut, roughness: .7, ...DECAL }), 0, .42, .7455));
  for (const s of [-1, 1]) for (const t of [-1, 1]) bx(.05, .034, .05, MAT.vDark, s * .4, .012, .345 + t * .26);
  /* 明かり */
  const L = new VLight(red ? 0xff3020 : 0xcfe4ff, lit ? 1.7 : 0, 4.5, 1.8); L.position.set(0, 1.2, 1.25); g.add(L);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ map: TX.pool, color: red ? 0xff3020 : 0x9fc4ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: lit ? .3 : 0 })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, .007, 1.15); g.add(pool); add(aoStrip(.98, -Math.PI / 2, Math.PI, 0, 0, .008, .92, .36));
  /* ゴミ箱 */
  const bin = new THREE.Group(); bin.position.set(.74, 0, .24); g.add(bin);
  const bb = new THREE.Mesh(V.bin || (V.bin = new THREE.ExtrudeGeometry(V.rr(.36, .8, .03), { depth: .36, bevelEnabled: true, bevelThickness: .01, bevelSize: .01, bevelSegments: 2 })), MAT.vBin || (MAT.vBin = new THREE.MeshStandardMaterial({ color: 0x59656b, roughness: .6, metalness: .15 }))); bb.position.set(0, .01, -.18); bb.userData.shared = true; bin.add(bb); bin.add(box(.4, .09, .4, MAT.vLid || (MAT.vLid = new THREE.MeshStandardMaterial({ color: 0x1f4f7c, roughness: .5 })), 0, .86, 0));
  for (const X of [-.085, .085]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.052, .011, 8, 22), MAT.vDark); r.position.set(X, .69, .192); bin.add(r); const c = new THREE.Mesh(new THREE.CircleGeometry(.05, 22), MAT.black); c.position.set(X, .69, .1915); bin.add(c) }
  if (!TX.binLab) TX.binLab = ctex(256, 128, (q, w, h) => { q.fillStyle = '#e8e6de'; q.fillRect(0, 0, w, h); q.fillStyle = '#1f4a94'; q.font = `800 40px ${GOTH}`; q.textAlign = 'center'; q.fillText('カン・ビン', w / 2, 54); q.font = `600 24px ${GOTH}`; q.fillText('分けて入れてください', w / 2, 100); grime(q, w, h, 20, .12) }); bin.add(plane(.25, .125, new THREE.MeshStandardMaterial({ map: TX.binLab, roughness: .8 }), 0, .46, .1925));
  for (const k in V) if (V[k] && V[k].isMaterial) V[k].userData.keep = 1;
  return { g, L, pool, bin, flap: fp, sign: hd }
}
/* 窓の外の景色。見る角度で奥が動く「視差」つきの写真。夜は雪が降り、窓の下には雪が積もる */
const VIEWS = []; function viewMat(day, o = {}) {
  const k = o.im || (day ? 'win_day' : 'win_night'), key = 'v_' + k; if (!TX[key]) { const src = IM[k] || dawnTex(day).image, x = new THREE.Texture(src); x.colorSpace = THREE.SRGBColorSpace; x.wrapS = x.wrapT = THREE.MirroredRepeatWrapping; x.anisotropy = 8; x.generateMipmaps = true; x.needsUpdate = true; TX[key] = x }
  const m = new THREE.ShaderMaterial({ ...DECAL,
    uniforms: { map: { value: TX[key] }, t: { value: 0 }, dep: { value: o.dep || 5 }, img: { value: new THREE.Vector2(o.w || 7.6, o.h || 5.7) }, gain: { value: new THREE.Vector3(...(o.gain || (day ? [1.5, 1.28, 1.04] : [.78, .86, 1.0]))) }, half: { value: new THREE.Vector2(o.hw || .5, o.hh || .475) }, drift: { value: o.drift ?? 1 }, day: { value: day ? 1 : 0 }, off: { value: o.off ?? (day ? -.045 : -.1) } },
    vertexShader: 'varying vec3 vP, vD; void main(){ vP = position; vec3 lc = ( inverse( modelMatrix ) * vec4( cameraPosition, 1. ) ).xyz; vD = position - lc; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
    fragmentShader: `uniform sampler2D map; uniform float t, dep, day, off, drift; uniform vec2 img, half_; uniform vec3 gain; varying vec3 vP, vD;
      float h1( vec2 p ){ return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      void main(){ vec2 s = vD.xy / max( .08, abs( vD.z ) ); s /= 1. + length( s ) * .5; vec2 q = vP.xy + s * dep; vec2 u = .5 + q / img; u.y += off; vec3 c = texture2D( map, u ).rgb * gain;
        vec2 e = abs( vP.xy ) / half_; 
        for ( int i = 0; i < 4; i ++ ) { float f = float( i ), z = 3.2 + f * 2.6; vec2 p = ( vP.xy + s * ( .3 + f * .55 ) ) * z; p.y += t * ( .55 + f * .22 ); p.x += sin( t * .35 + f * 2. + p.y * .6 ) * .28; vec2 id = floor( p ), g = fract( p ) - .5; float r = h1( id + f * 17. ); vec2 o = vec2( r - .5, h1( id + 9. + f ) - .5 ) * .6; float d = length( g - o ); c += ( day > .5 ? vec3( .5, .42, .34 ) : vec3( .30, .36, .46 ) ) * smoothstep( .085, .02, d ) * step( day > .5 ? .72 : .42, r ) * ( 1. - f * .16 ); }
        float x = vP.x / half_.x, sn = -half_.y + half_.y * ( .13 + .035 * sin( x * 5.3 ) + .02 * sin( x * 13. + 1. ) + .05 * x * x ); float k = smoothstep( .012, -.012, vP.y - sn ) * drift; vec3 sc = day > .5 ? mix( vec3( .55, .52, .62 ), vec3( 1.35, 1.12, .92 ), smoothstep( -half_.y, sn, vP.y ) ) : mix( vec3( .02, .03, .05 ), vec3( .13, .17, .24 ), smoothstep( -half_.y, sn, vP.y ) ); c = mix( c, sc, k );
        c *= mix( 1., day > .5 ? .74 : .45, smoothstep( .55, 1.02, max( e.x, e.y ) ) * drift ); gl_FragColor = vec4( c, 1. );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace(/half_/g, 'hfs')
  }); m.uniforms.hfs = m.uniforms.half; m.userData.view = 1; VIEWS.push(m); if (VIEWS.length > 8) VIEWS.shift(); return m
}
/* ガラス：四すみの霜、下のほうの結露、部屋の明かりの映りこみ */
function frostTex() {
  return TX.frost || (TX.frost = ctex(512, 512, (g, w, h) => {
    const edge = (x, y, r, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(226,236,246,${a})`); q.addColorStop(.55, `rgba(214,226,240,${a * .35})`); q.addColorStop(1, 'rgba(210,222,236,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h) };
    edge(0, h, 210, .5); edge(w, h, 230, .55); edge(0, 0, 120, .28); edge(w, 0, 110, .25); const b = g.createLinearGradient(0, h, 0, h * .66); b.addColorStop(0, 'rgba(220,230,240,.42)'); b.addColorStop(1, 'rgba(220,230,240,0)'); g.fillStyle = b; g.fillRect(0, 0, w, h);
    g.lineCap = 'round'; const fern = (x, y, a, l, d) => { if (d < 0 || l < 4) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; g.strokeStyle = `rgba(240,247,255,${.1 + d * .06})`; g.lineWidth = .6 + d * .4; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); for (let i = 1; i < 6; i++) { const k = i / 6; fern(lerp(x, x2, k), lerp(y, y2, k), a + .75, l * .36 * (1.1 - k), d - 1); fern(lerp(x, x2, k), lerp(y, y2, k), a - .75, l * .36 * (1.1 - k), d - 1) } };
    for (let i = 0; i < 26; i++) { const s = i % 2; fern(s ? w - rnd(0, 30) : rnd(0, 30), h - rnd(0, 190), s ? Math.PI + rnd(-.9, .6) : rnd(-.6, .9) - .3, rnd(40, 120), 2); fern(rnd(0, w), h, -Math.PI / 2 + rnd(-.8, .8), rnd(20, 66), 2) }
    for (let i = 0; i < 130; i++) { const x = rnd(0, w), y = h - Math.abs(rnd(-1, 1) * rnd(0, 1)) * h * .5; g.fillStyle = `rgba(235,243,252,${rnd(.1, .4)})`; g.beginPath(); g.arc(x, y, rnd(.7, 2.3), 0, 7); g.fill(); if (i % 13 === 0) { g.fillStyle = 'rgba(180,196,214,.2)'; g.fillRect(x - .8, y, 1.6, rnd(20, 80)) } }
    g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); g.moveTo(w * .1, 0); g.lineTo(w * .34, 0); g.lineTo(w * .12, h); g.lineTo(-w * .12, h); g.fill(); g.beginPath(); g.moveTo(w * .6, 0); g.lineTo(w * .68, 0); g.lineTo(w * .46, h); g.lineTo(w * .38, h); g.fill()
  }))
}
/* 窓の形に落ちる光。桟の影つき */
function paneLight(nx = 2) { const k = 'pane' + nx; return TX[k] || (TX[k] = ctex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const m = 26, W_ = w - m * 2, H_ = h - m * 2; g.globalCompositeOperation = 'lighter'; for (let i = 0; i < nx; i++) for (const [a, b] of [[0, .35], [.39, 1]]) for (let q = 0; q < 14; q++) { const e = 13 - q * 1.6, x = m + W_ * i / nx + 6 - e, y = m + H_ * a + 2 - e; g.fillStyle = 'rgb(18,18,18)'; g.beginPath(); g.roundRect ? g.roundRect(x, y, W_ / nx - 12 + e * 2, H_ * (b - a) - 4 + e * 2, Math.max(1, e + 4)) : g.rect(x, y, W_ / nx - 12 + e * 2, H_ * (b - a) - 4 + e * 2); g.fill() } g.globalCompositeOperation = 'source-over' })) }
function lightPatch(w, h, x, y, z, rx, ry, col, op, nx) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: paneLight(nx), color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, ...DECAL })); m.rotation.set(rx, ry, 0, 'YXZ'); m.position.set(x, y, z); return m }
function makeWindow(z, day) {
  const g = new THREE.Group(); g.position.set(-HW, 0, z); g.rotation.y = Math.PI / 2; if (!MAT.sash) { MAT.sash = new THREE.MeshStandardMaterial({ color: 0x8b8475, roughness: .62 }); MAT.sashD = new THREE.MeshStandardMaterial({ color: 0x5d574b, roughness: .8 }) }
  const outside = plane(1.0, .95, viewMat(day), 0, 0, 0), og = new THREE.Group(); outside.position.set(0, 1.55, .004); g.add(outside);
  const glass = plane(1.0, .95, new THREE.MeshBasicMaterial({ map: frostTex(), color: day ? 0xfff0dc : 0x7d8da2, transparent: true, opacity: day ? .62 : .5, depthWrite: false }), 0, 1.55, .012); g.add(glass);
  const F = MAT.sash, D = MAT.sashD, B = (w, h, d, x, y, zz, m = F) => { const b = box(w, h, d, m, x, y, zz); g.add(b); return b };
  /* 外枠（壁より手前に出た額縁）と、内側の影 */
  B(1.24, .075, .085, 0, 2.065, .03); B(.075, 1.04, .085, -.5825, 1.55, .03); B(.075, 1.04, .085, .5825, 1.55, .03); B(1.09, .03, .05, 0, 2.02, .02, D); B(.03, .95, .05, -.53, 1.55, .02, D); B(.03, .95, .05, .53, 1.55, .02, D);
  /* 引き違いの障子二枚。手前と奥で段差がある */
  for (const [x0, zz] of [[-.255, .034], [.255, .02]]) { B(.034, .94, .02, x0 - .24, 1.55, zz); B(.034, .94, .02, x0 + .24, 1.55, zz); B(.5, .036, .02, x0, 2.0, zz); B(.5, .055, .02, x0, 1.1, zz); B(.47, .018, .016, x0, 1.71, zz) }
  const lk = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, .03, 14), MAT.metal); lk.rotation.x = Math.PI / 2; lk.position.set(-.012, 1.5, .056); g.add(lk); B(.012, .05, .01, .004, 1.52, .07, MAT.metal);
  /* 下枠（膳板）と、その下の影 */
  B(1.36, .038, .17, 0, 1.03, .075); B(1.28, .05, .03, 0, .99, .02, D); const sh = plane(1.4, .22, new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .28, depthWrite: false, map: TX.blob, ...DECAL }), 0, .92, .004); g.add(sh);
  return { g, outside, glass, z }
}
/* 朝の光：窓から廊下をななめに横切る筋と、床・向かいの壁に落ちる窓の形 */
function dawnBeam(w, z) {
  const add = m => { m.renderOrder = 3; w.add(m); return m }, warm = 0xffc27c;
  const l = new VLight(0xffcf98, 4.4, 8, 1.35); l.position.set(-1.0, 1.7, z); w.add(l); const l2 = new VLight(0xffb878, 2.6, 6, 1.5); l2.position.set(1.1, .9, z - 1.1); w.add(l2);
  add(lightPatch(1.5, 1.25, HW - .012, .92, z - 1.35, 0, -Math.PI / 2, 0xffbd74, .62, 2)); const f = add(lightPatch(1.55, 1.9, .55, .012, z - .85, -Math.PI / 2, 0, 0xffc78a, .34, 2)); f.rotation.z = -.5;
  const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: 0xffd9a4, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .13 })); h.scale.set(3.2, 2.6, 1); h.position.set(-HW + .22, 1.55, z); add(h);
  if (!TX.ray2) TX.ray2 = ctex(256, 128, (q, a, b) => { q.fillStyle = '#000'; q.fillRect(0, 0, a, b); const r = q.createLinearGradient(0, 0, a, 0); r.addColorStop(0, '#000'); r.addColorStop(.14, '#4d3a22'); r.addColorStop(.7, '#2c2114'); r.addColorStop(1, '#000'); q.fillStyle = r; q.fillRect(0, 0, a, b); const v = q.createLinearGradient(0, 0, 0, b); v.addColorStop(0, '#000'); v.addColorStop(.3, 'rgba(0,0,0,0)'); v.addColorStop(.7, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); q.fillStyle = v; q.fillRect(0, 0, a, b) });
  const rays = []; for (let i = 0; i < 6; i++) { const m = new THREE.MeshBasicMaterial({ map: TX.ray2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: .3, fog: false }), o = (i - 2.5) * .165; add(quad([-HW + .06, 1.12, z + o], [HW, .3, z - 1.35 + o * 1.35], [HW, 1.45, z - 1.35 + o * 1.35], [-HW + .06, 1.98, z + o], m, 1, 1)); rays.push(m) }
  const N = 90, ps = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = Math.random(); ps[i * 3] = lerp(-HW, HW, u); ps[i * 3 + 1] = lerp(1.55, .9, u) + rnd(-.5, .5); ps[i * 3 + 2] = z - 1.35 * u + rnd(-.5, .5) } const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(ps, 3)); add(new THREE.Points(pg, new THREE.PointsMaterial({ map: TX.halo, color: 0xffdca8, size: .02, transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending })));
  return (dt, t) => { for (let i = 0; i < N; i++) { ps[i * 3 + 1] += Math.sin(t * .3 + i) * .025 * dt; ps[i * 3] += Math.cos(t * .21 + i * 1.7) * .04 * dt } pg.attributes.position.needsUpdate = true; rays.forEach((m, i) => m.opacity = .27 + Math.sin(t * .4 + i * 1.3) * .06) }
}
function makeBoard(z, cfg) {
  const g = new THREE.Group(); g.position.set(-HW, 0, z); g.rotation.y = Math.PI / 2;
  g.add(box(1.3, .86, .025, MAT.cork, 0, 1.55, .0125)); const F = MAT.wood;
  g.add(box(1.36, .04, .04, F, 0, 1.99, .02)); g.add(box(1.36, .04, .04, F, 0, 1.11, .02)); g.add(box(.04, .9, .04, F, -.66, 1.55, .02)); g.add(box(.04, .9, .04, F, .66, 1.55, .02));
  const posters = [1, 2, 3].map((i, k) => {
    if (cfg.postersGone) return null;
    const m = plane(.3, .42, new THREE.MeshLambertMaterial({ map: cfg.posterDem && i === 2 ? demTex() : posterTex((cfg.posterX === i) ? 'x' : 'n', i), ...DECAL }), -.42 + k * .42, 1.55, .028 + k * .001); if (cfg.posterUpside === i) m.rotation.z = Math.PI;
    g.add(m); const pin = new THREE.Mesh(new THREE.SphereGeometry(.01, 6, 4), MAT.red); pin.position.set(m.position.x, 1.74, .03); g.add(pin); return m
  });
  return { g, posters }
}
function floorDecal(tex, w, h, x, z, op = 1, rot = 0, col = 0xffffff) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, color: col, depthWrite: false, ...DECAL })); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x, .008, z); return m }
function shadowBlob(x, z, w, d, op = .5) { return floorDecal(TX.blob, w, d, x, z, op) }

/* ---- 下り階段：一つ降りると踊り場、窓、その先に一階へ続く口。final なら朝、そうでなければ夜（偽物） ---- */
function quad(a, b, c, d, mat, uw, uh) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, uw, 0, uw, uh, 0, uh], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); return m }
function dawnTex(day) {
  return ctex(1024, 900, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); (day ? [[0, '#7fa6c9'], [.35, '#c6d3d6'], [.6, '#ffe0a6'], [.74, '#ffc27a'], [1, '#e9d9cf']] : [[0, '#04070d'], [.7, '#0b1420'], [1, '#101a26']]).forEach(([a, c]) => s.addColorStop(a, c)); g.fillStyle = s; g.fillRect(0, 0, w, h);
    if (day) { const r = g.createRadialGradient(w * .62, h * .66, 4, w * .62, h * .66, 420); r.addColorStop(0, 'rgba(255,252,232,1)'); r.addColorStop(.12, 'rgba(255,240,196,.95)'); r.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h) }
    const hill = (y, a, c, k) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * .006 + k) * a + Math.sin(x * .021 + k * 3) * a * .3); g.lineTo(w, h); g.fill() };
    hill(h * .7, 34, day ? '#a9a3a8' : '#0a121b', 1); hill(h * .77, 24, day ? '#8c8f9b' : '#080e16', 4);
    for (let i = 0; i < 26; i++) { const x = i * 43 - 20 + rnd(-8, 8), y = h * .8 + rnd(-14, 50), ww = rnd(50, 90), hh = rnd(40, 80); g.fillStyle = day ? '#5e6470' : '#05090e'; g.fillRect(x, y, ww, hh + 200); g.fillStyle = day ? '#f7ede4' : '#18222e'; g.beginPath(); g.moveTo(x - 8, y + 4); g.lineTo(x + ww / 2, y - 24); g.lineTo(x + ww + 8, y + 4); g.fill(); if (!day && i % 6 === 0) { g.fillStyle = '#c99a4a'; g.fillRect(x + 20, y + 22, 8, 10) } }
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.15, day ? .8 : .5)})`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(1, 3.4), 0, 7); g.fill() }
  })
}
function genkanTex() { return ctex(512, 1280, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#6d6a5c'); q.addColorStop(.6, '#a89a7c'); q.addColorStop(1, '#7b6a50'); g.fillStyle = q; g.fillRect(0, 0, w, h); const y0 = h * .3, y1 = h * .86; g.fillStyle = '#4a4e4c'; g.fillRect(56, y0 - 16, w - 112, y1 - y0 + 16); for (const x of [70, w / 2 + 6]) { const ww = w / 2 - 76, r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, '#bcd2df'); r.addColorStop(.55, '#fff0cf'); r.addColorStop(1, '#fdfaf4'); g.fillStyle = r; g.fillRect(x, y0, ww, y1 - y0 - 14); g.fillStyle = 'rgba(120,130,140,.35)'; g.fillRect(x, y0 + (y1 - y0) * .62, ww, 10); g.fillStyle = '#3a3e3d'; g.fillRect(x + (x < w / 2 ? ww - 16 : 6), y0 + (y1 - y0) * .44, 9, 90) } const f = g.createLinearGradient(0, y1, 0, h); f.addColorStop(0, '#e9d5a8'); f.addColorStop(1, '#7c6a4e'); g.fillStyle = f; g.fillRect(0, y1, w, h - y1); const b = g.createRadialGradient(w / 2, h * .55, 10, w / 2, h * .55, 420); b.addColorStop(0, 'rgba(255,240,205,.55)'); b.addColorStop(1, 'rgba(255,240,205,0)'); g.fillStyle = b; g.fillRect(0, 0, w, h) }) }
const ST = { n: 12, run: .3, rise: .17, land: 2.6, n2: 10, run2: .3 };
function stMats() {
  if (!MAT.st) { TX.stone = ctex(512, 256, (q, w, h) => { q.fillStyle = '#8f8f87'; q.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const v = rnd(0, 1) < .5 ? 40 : 200; q.fillStyle = `rgba(${v},${v},${v - 8},${rnd(.05, .3)})`; q.fillRect(rnd(0, w), rnd(0, h), rnd(1, 3), rnd(1, 3)) } grime(q, w, h, 50, .1) }); MAT.st = new THREE.MeshStandardMaterial({ map: TX.stone, roughness: .62 }); MAT.stR = new THREE.MeshStandardMaterial({ map: TX.stone, color: 0xa8a69c, roughness: .8 }); MAT.slipY = new THREE.MeshStandardMaterial({ color: 0x9c7a2a, roughness: .7 }); MAT.hand = new THREE.MeshStandardMaterial({ color: 0x6b4026, roughness: .38 }); MAT.stW = MAT.wall; MAT.stG = MAT.wain.clone(); MAT.stG.map = TX.wain.clone(); MAT.stG.map.wrapS = MAT.stG.map.wrapT = THREE.RepeatWrapping; TX.stGm = MAT.stG.map }
}
function makeStairs(x0, dir, z0, z1, H, final) {
  const g = new THREE.Group(), { n, run, rise, land } = ST, wd = z1 - z0, zc = (z0 + z1) / 2, x1 = x0 - n * run, x2 = x1 - land, D = n * rise, k = 1.3;
  stMats();
  const W_ = (a, b) => tiled(MAT.stW, a, b);
  /* 段 */
  for (let i = 0; i < n; i++) { const X = x0 - run * i, top = -rise * (i + 1); g.add(plane(wd, rise, MAT.stR, X - .002, top + rise / 2, zc, -Math.PI / 2)); const t = plane(run + .02, wd, MAT.st, X - run / 2, top, zc, 0, -Math.PI / 2); g.add(t); g.add(box(.035, .012, wd - .16, MAT.slipY, X - run + .03, top + .003, zc)); g.add(box(.022, .026, wd, MAT.stR, X - run + .004, top - .012, zc)); g.add(aoStrip(wd, -Math.PI / 2, Math.PI / 2, 0, X - .06, top + .003, zc, .12)) }
  g.add(plane(land, wd, tiled(MAT.floor, land / 1.2, wd / 1.2), (x1 + x2) / 2, -D, zc, 0, -Math.PI / 2));
  /* 側面の壁（段に沿った腰壁つき）。踊り場の北側は一階への口を空ける */
  const opA = x1 - .12, opB = x2 + .12, opH = 2.15;
  for (const [z, s] of [[z1, -1], [z0, 1]]) {
    const F = (a, b, c, d, m, u, v) => { const q = s > 0 ? quad(b, a, d, c, m, u, v) : quad(a, b, c, d, m, u, v); q.material.side = THREE.DoubleSide; g.add(q) };
    F([x0, .9, z], [x1, .9 - D, z], [x1, H, z], [x0, H, z], W_(1, 1), n * run / k, H / k); F([x0, -.3, z], [x1, -.3 - D, z], [x1, .9 - D, z], [x0, .9, z], MAT.stG, n * run / 2.3, 1);
    if (s < 0) { F([x1, .9 - D, z], [x2, .9 - D, z], [x2, H, z], [x1, H, z], W_(1, 1), land / k, H / k); F([x1, -D, z], [x2, -D, z], [x2, .9 - D, z], [x1, .9 - D, z], MAT.stG, land / k, 1) }
    else { for (const [a, b] of [[x1, opA], [opB, x2]]) { F([a, .9 - D, z], [b, .9 - D, z], [b, H, z], [a, H, z], W_(1, 1), (a - b) / k, H / k); F([a, -D, z], [b, -D, z], [b, .9 - D, z], [a, .9 - D, z], MAT.stG, (a - b) / k, 1) } F([opA, opH - D, z], [opB, opH - D, z], [opB, H, z], [opA, H, z], W_(1, 1), (opA - opB) / k, 1.6) }
    const rl = Math.hypot(n * run, D), an = Math.atan2(D, n * run); const cap = box(rl, .035, .03, MAT.frame, (x0 + x1) / 2, .9 - D / 2, z + s * .015); cap.rotation.z = an; g.add(cap); const bs = box(rl, .13, .024, MAT.dark, (x0 + x1) / 2, -D / 2 + .03, z + s * .012); bs.rotation.z = an; g.add(bs);
    /* 手すり：丸棒・受け金具・端の曲げ */
    const hz = z + s * .085, hr = new THREE.Mesh(new THREE.CapsuleGeometry(.024, rl + .1, 6, 14), MAT.hand); hr.rotation.z = Math.PI / 2 + an; hr.position.set((x0 + x1) / 2, .78 - D / 2, hz); g.add(hr); if (s < 0) { const h2 = new THREE.Mesh(new THREE.CapsuleGeometry(.024, land - .3, 6, 14), MAT.hand); h2.rotation.z = Math.PI / 2; h2.position.set((x1 + x2) / 2 - .02, .78 - D, hz); g.add(h2) }
    for (let i = 0; i < 5; i++) { const X = x0 - .15 - i * (n * run - .3) / 4, Y = .78 + (X - x0) * D / (n * run); const r = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .085, 8), MAT.metal); r.rotation.x = Math.PI / 2; r.position.set(X, Y - .03, z + s * .042); g.add(r); const p = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, .008, 14), MAT.metal); p.rotation.x = Math.PI / 2; p.position.set(X, Y - .03, z + s * .005); g.add(p) }
  }
  /* 天井（途中から段に沿って下がる） */
  g.add(plane(1.5, wd, tiled(MAT.ceil, 1.2, 2), x0 - .75, H, zc, 0, Math.PI / 2)); g.add(plane(x0 - 1.5 - x2, wd, tiled(MAT.ceil, 3.4, 2), (x0 - 1.5 + x2) / 2, H, zc, 0, Math.PI / 2));
  /* 突き当たりの壁と大きな窓 */
  const ww = 2.3, wh = 1.7, wy = 1.02 - D, wz = zc; const E = (z, w, y, h) => g.add(plane(w, h, W_(w / k, h / k), x2, y, z, Math.PI / 2)); E(z0 + (wd - ww) / 4, (wd - ww) / 2, (H - D) / 2, H + D); E(z1 - (wd - ww) / 4, (wd - ww) / 2, (H - D) / 2, H + D); E(zc, ww, (wy + wh + H) / 2, H - wy - wh); E(zc, ww, (wy - D) / 2, wy + D);
  const sky = plane(ww, wh, viewMat(final, { hw: ww / 2, hh: wh / 2, dep: 9, w: 13.5, h: 10.2 }), 0, 0, 0, Math.PI / 2); sky.position.set(x2 - .004, wy + wh / 2, wz); g.add(sky);
  const fm = MAT.frameLight; for (const [w, h, y, z] of [[ww + .1, .06, wy, 0], [ww + .1, .06, wy + wh, 0], [.06, wh, wy + wh / 2, -ww / 2], [.06, wh, wy + wh / 2, ww / 2], [.045, wh, wy + wh / 2, 0], [ww, .035, wy + wh * .62, 0]]) g.add(box(.09, h, w, fm, x2, y, wz + z)); g.add(box(.2, .035, ww + .16, fm, x2 + .07, wy - .03, wz));
  const fl = new THREE.MeshBasicMaterial({ map: frostTex(), color: final ? 0xfff0dc : 0x7d8da2, transparent: true, opacity: final ? .6 : .5, depthWrite: false }); g.add(plane(ww, wh, fl, x2 + .004, wy + wh / 2, wz, Math.PI / 2));
  /* 一階への口：数段先に当番室の明かり */
  const oc = (opA + opB) / 2, ow = opA - opB; for (const X of [opA, opB]) g.add(box(.05, opH, .1, MAT.frame, X, opH / 2 - D, z0)); g.add(box(ow + .1, .05, .1, MAT.frame, oc, opH - D, z0));
  { const n2 = ST.n2, r2 = ST.run2, len2 = n2 * r2, D2 = n2 * rise, zE = z0 - len2, zF = zE - 2.2, bot = -D - D2;
    for (let i = 0; i < n2; i++) { const top = -D - rise * (i + 1), Z = z0 - r2 * i; g.add(plane(ow, rise, MAT.stR, oc, top + rise / 2, Z - .002, Math.PI)); g.add(plane(ow, rise, MAT.stR, oc, top + rise / 2, Z - .001, 0)); g.add(plane(ow, r2 + .02, MAT.st, oc, top, Z - r2 / 2, 0, -Math.PI / 2)); g.add(box(ow - .14, .012, .035, MAT.slipY, oc, top + .003, Z - r2 + .03)); g.add(box(ow, .026, .022, MAT.stR, oc, top - .012, Z - r2 + .004)) }
    g.add(plane(ow, 2.2, tiled(MAT.floor, ow / 1.2, 1.8), oc, bot, zE - 1.1, 0, -Math.PI / 2));
    for (const [X, s] of [[opA, -1], [opB, 1]]) { /* 段に沿った腰壁と手すり */
      const F = (a, b, c, d, m, u, v) => { const q = quad(a, b, c, d, m, u, v); q.material.side = THREE.DoubleSide; g.add(q) }, hT = opH - D;
      F([X, .9 - D, z0], [X, .9 + bot, zE], [X, hT, zE], [X, hT, z0], W_(1, 1), len2 / k, 2.6); F([X, -.3 - D, z0], [X, -.3 + bot, zE], [X, .9 + bot, zE], [X, .9 - D, z0], MAT.stG, len2 / 2.3, 1); F([X, .9 + bot, zE], [X, .9 + bot, zF], [X, hT, zF], [X, hT, zE], W_(1, 1), 1.7, 2.6); F([X, bot, zE], [X, bot, zF], [X, .9 + bot, zF], [X, .9 + bot, zE], MAT.stG, 1, 1);
      const rl = Math.hypot(len2, D2), an = Math.atan2(D2, len2), hr = new THREE.Mesh(new THREE.CapsuleGeometry(.024, rl, 6, 14), MAT.hand); hr.rotation.x = Math.PI / 2 - an; hr.position.set(X + s * .085, .78 - D - D2 / 2, z0 - len2 / 2); g.add(hr); const cp = box(.03, .035, rl, MAT.frame, X + s * .015, .9 - D - D2 / 2, z0 - len2 / 2); cp.rotation.x = -an; g.add(cp) }
    const cl = plane(ow, len2 + 2.2, tiled(MAT.ceil, 2, 4), oc, opH - D, (z0 + zF) / 2, 0, Math.PI / 2); g.add(cl);
    g.add(plane(ow, opH - D - bot, final ? new THREE.MeshBasicMaterial({ map: TX.genkan || (TX.genkan = genkanTex()), fog: false }) : MAT.black, oc, (opH - D + bot) / 2, zF, 0)) }
  const sg = textTex(384, 150, (q, a, b) => { q.fillStyle = '#1d4a35'; q.fillRect(0, 0, a, b); q.strokeStyle = '#e9e4d2'; q.lineWidth = 5; q.strokeRect(8, 8, a - 16, b - 16); q.fillStyle = '#f3efe0'; q.textBaseline = 'middle'; q.textAlign = 'center'; q.font = `800 84px ${GOTH}`; q.fillText(final ? '1F' : '2F', 96, 80); q.font = `700 36px ${GOTH}`; q.fillText(final ? 'Office / Exit' : 'Rooms', 262, 78) }); if (!final) { } const sm = plane(.62, .242, new THREE.MeshStandardMaterial({ map: sg, emissive: 0xffffff, emissiveMap: sg, emissiveIntensity: .35, roughness: .6 }), oc, opH + .22 - D, z0 + .012); g.add(sm);
  /* 光 */
  g.userData.tick = () => { };
  if (final) {
    const a = new VLight(0xffd9ac, 3.6, 9, 1.3); a.position.set(x2 + .55, wy + wh * .62, wz); g.add(a); const b = new VLight(0xffd2a0, 3.2, 7, 1.4); b.position.set(oc, .4 - D, z0 - 2.2); g.add(b); const c = new VLight(0xffe3bd, 2.4, 7, 1.5); c.position.set(x0 - 1.6, .9, zc); g.add(c);
    if (!TX.ray) TX.ray = ctex(256, 256, (q, w, h) => { q.fillStyle = '#000'; q.fillRect(0, 0, w, h); const r = q.createLinearGradient(0, 0, w, 0); r.addColorStop(0, '#6a553a'); r.addColorStop(1, '#000'); q.fillStyle = r; q.fillRect(0, 0, w, h); const v = q.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#000'); v.addColorStop(.25, 'rgba(0,0,0,0)'); v.addColorStop(.75, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); q.fillStyle = v; q.fillRect(0, 0, w, h) });
    const rays = []; for (let i = 0; i < 7; i++) { const m = new THREE.MeshBasicMaterial({ map: TX.ray, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: .3, fog: false }); const z = wz + (i - 3) * .36, p = quad([x2 + .05, wy + .05, z], [x0 + .4, -.75, z + .25], [x0 + .4, .35, z + .25], [x2 + .05, wy + wh - .05, z], m, 1, 1); g.add(p); rays.push(m) }
    const pt = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.9), new THREE.MeshBasicMaterial({ map: TX.pool, color: 0xffc885, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .8 })); pt.rotation.x = -Math.PI / 2; pt.position.set(x2 + .95, .008 - D, zc); g.add(pt);
    const N = 130, ps = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const u = Math.random(); ps[i * 3] = lerp(x2, x0, u); ps[i * 3 + 1] = lerp(-D + .2, 0, u) + rnd(0, 1.9); ps[i * 3 + 2] = rnd(z0 + .1, z1 - .1) } const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(ps, 3)); g.add(new THREE.Points(pg, new THREE.PointsMaterial({ map: TX.halo, color: 0xffdca8, size: .022, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending })));
    g.userData.tick = (dt, t) => { for (let i = 0; i < N; i++) { ps[i * 3 + 1] += Math.sin(t * .3 + i) * .03 * dt; ps[i * 3] += Math.cos(t * .23 + i * 1.7) * .05 * dt } pg.attributes.position.needsUpdate = true; rays.forEach((m, i) => m.opacity = .26 + Math.sin(t * .4 + i * 1.3) * .06) }
  } else { const a = new VLight(0x6f87a4, 1.6, 6, 1.6); a.position.set(x2 + .5, wy + 1, wz); g.add(a) }
  const top = makeLight(x0 - .9, H - .03, zc, true); g.add(top.g); g.userData.light = top; return g
}
/* 廊下の外側：来た角と、次の角。中身は本物の廊下と同じ並びにしてある */
function exitSign(x, z, ry, red) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry;
  g.add(box(.56, .22, .08, MAT.white, 0, 2.25, 0)); g.add(plane(.5, .19, new THREE.MeshBasicMaterial({ map: exitTex(red, false), ...DECAL }), 0, 2.25, .042));
  const eg = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: 0x20ff80, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .35 })); eg.scale.set(1.2, .5, 1); eg.position.set(0, 2.25, .11); g.add(eg); return g
}
function slab(g, x0, x1, z0, z1, H) { const a = x1 - x0, b = z1 - z0; g.add(plane(a, b, tiled(MAT.floor, a / 1.2, b / 1.2), (x0 + x1) / 2, 0, (z0 + z1) / 2, 0, -Math.PI / 2)); g.add(plane(a, b, tiled(MAT.ceil, a / 1.2, b / 1.2), (x0 + x1) / 2, H, (z0 + z1) / 2, 0, Math.PI / 2)) }
function wallNote(txt, sub, w = .5, h = .34) { return plane(w, h, new THREE.MeshLambertMaterial({ map: textTex(320, 220, (g, a, b) => { g.fillStyle = '#d9d2bd'; g.fillRect(0, 0, a, b); g.strokeStyle = '#7a1b14'; g.lineWidth = 6; g.strokeRect(9, 9, a - 18, b - 18); g.fillStyle = '#7a1b14'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 50px ${MINCHO}`; g.fillText(txt, a / 2, 88); g.fillStyle = '#333'; g.font = `500 24px ${MINCHO}`; g.fillText(sub, a / 2, 156) }), ...DECAL }), 0, 0, 0) }
/* 廊下の手前につながる短い通路（曲がり角まで） */
function entryHall(g, H, cfg, live) {
  slab(g, -HW, 8, 0, CW, H); g.add(wallZ(CW, -HW, 8, -1, H)); g.add(wallZ(0, HW, 8, 1, H)); g.add(exitSign(0, CW - .04, Math.PI));
  const n = wallNote('QUIET', 'Lights out 11 PM'); n.position.set(4.4, 1.55, .006); g.add(n);
  if (!TX.f2) TX.f2 = ctex(256, 256, (q, w, h) => { q.clearRect(0, 0, w, h); q.fillStyle = 'rgba(44,74,62,.82)'; q.font = `800 190px ${GOTH}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('2F', w / 2, h / 2 + 8); q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 130; i++) { q.fillStyle = `rgba(0,0,0,${rnd(.1, .7)})`; q.fillRect(rnd(0, w), rnd(0, h), rnd(1, 9), rnd(1, 4)) } }); g.add(plane(.85, .85, new THREE.MeshLambertMaterial({ map: TX.f2, transparent: true, depthWrite: false, ...DECAL }), -HW + .007, 1.62, HW, Math.PI / 2));
  const out = []; [[0, HW], [4.8, HW]].forEach(([x, z]) => { const li = makeLight(x, H - .03, z, true); g.add(li.g); out.push(li) }); return out
}
/* 角の先にある「次の通路」。中身は entryHall と同じなので、途中で入れ替えても見分けがつかない */
const HALL = { x: 6.9, c: 9.875, cz: HW };
function loopHall(tx, tz, phi, H, cfg) {
  const g = new THREE.Group(); g.rotation.y = phi; const c = Math.cos(phi), s = Math.sin(phi); g.position.set(tx - (HALL.c * c + HALL.cz * s), 0, tz - (-HALL.c * s + HALL.cz * c)); g.userData.phi = phi;
  entryHall(g, H, cfg, false); const E = -4.05; g.add(wallX(-HW, E, CW, 1, H)); g.add(wallX(HW, E, 0, -1, H)); slab(g, -HW, HW, E, 0, H); g.add(plane(CW, H, MAT.black, 0, H / 2, E, 0)); g.add(makeDoor(201, -1, -3, {}).g);
  g.toLocal = (x, z) => { const a = x - g.position.x, b = z - g.position.z; return [a * c - b * s, a * s + b * c] }; return g
}
/* 階段の高さ。z を渡すと、踊り場から先の二本目の段も計算する */
function stairY(x, z) { if (W.lobby) return clamp((LB.z - z) / ST.run, 0, LB.n) * ST.rise; if (!W.stairW || x >= -7 || P.z > 0) return 0; let y = -Math.min(-7 - x, ST.n * ST.run) * ST.rise / ST.run; if (z !== undefined && z < -W.L - CW) y -= Math.min(-W.L - CW - z, ST.n2 * ST.run2) * ST.rise / ST.run2; return y }
function doorList(L) {
  const left = [], right = []; let n = 201;
  for (let z = -3; z > -L + 1; z -= 5.5) { left.push([n, z]); n += 2 }
  n = 202; for (let z = -5.6; z > -L + 1.2; z -= 5.5) { right.push([n, z]); n += 2 }
  if (L < 30 && !right.some(r => r[0] === 208) && L >= 21) right.push([208, -20.6]);
  return [...left.map(a => [...a, -1]), ...right.map(a => [...a, 1])]
}
function clearWorld() {
  if (world) {
    scene.remove(world); if (GIRL.mesh) world.remove(GIRL.mesh); if (GIRL.mesh2) world.remove(GIRL.mesh2);
    const keepT = new Set([...Object.values(TX), ...Object.values(GIRL.tex)]), keepM = new Set(Object.values(MAT));
    world.traverse(o => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); if (o instanceof Human) { o.skel.dispose(); if (o !== GIRL.mesh && o.mats) Object.values(o.mats).forEach(m => m.dispose()) } if (o.userData.shared) return; const m = o.material; if (m && !keepM.has(m)) { if (m.map && !keepT.has(m.map)) m.map.dispose(); m.dispose() } })
  }
  /* 使い終わった怪異の画像を捨てる（iPadのメモリ節約） */
  for (const v in HU.tex) if (HU.tex[v] && HU.tex[v].body && v !== 'girl' && !(GIRL.mesh && GIRL.mesh.v === v)) { HU.tex[v].body.dispose(); HU.tex[v].head.dispose(); HU.tex[v].body.image.width = HU.tex[v].head.image.width = 0; delete HU.tex[v] }
  world = new THREE.Group(); scene.add(world);
}
function buildWorld(cfg) {
  clearWorld();
  const L = cfg.L, H = cfg.H || 2.6, w = world;
  W = { L, H, doors: [], lights: [], cfg, decals: [], touch: [] };
  /* 床・天井 */
  slab(w, -HW, HW, -L, 0, H); const XE = cfg.stairs ? -7 : -5, XW = cfg.stairs ? -7 : -5 - CW; slab(w, XW, HW, -L - CW, -L, H); slab(w, 8, 8 + CW, 0, CW, H);
  /* 壁（右側は自販機のくぼみを空ける） */
  const A0 = -4.6, A1 = -2.85, AD = .86, AH = Math.min(2.16, H - .02);
  w.add(wallX(-HW, -L, CW, 1, H)); w.add(wallX(HW, -L - CW, A0, -1, H)); w.add(wallX(HW, A1, 0, -1, H));
  w.add(box(.036, .05, A1 - A0, MAT.frame, HW - .018, H - .025, (A0 + A1) / 2));
  w.add(plane(A1 - A0, H - AH, tiled(MAT.wall, (A1 - A0) / 1.3, (H - AH) / 1.3), HW, (H + AH) / 2, (A0 + A1) / 2, -Math.PI / 2));
  w.add(plane(A1 - A0, AH, tiled(MAT.wall, 1.35, 1.6), HW + AD, AH / 2, (A0 + A1) / 2, -Math.PI / 2)); w.add(plane(AD, AH, tiled(MAT.wall, .66, 1.6), HW + AD / 2, AH / 2, A0, 0)); w.add(plane(AD, AH, tiled(MAT.wall, .66, 1.6), HW + AD / 2, AH / 2, A1, Math.PI));
  w.add(plane(AD, A1 - A0, MAT.dark, HW + AD / 2, AH, (A0 + A1) / 2, 0, Math.PI / 2)); w.add(plane(AD, A1 - A0, tiled(MAT.floor, AD / 1.2, 1.46), HW + AD / 2, .001, (A0 + A1) / 2, 0, -Math.PI / 2));
  w.add(box(.05, AH, .06, MAT.frame, HW - .005, AH / 2, A0)); w.add(box(.05, AH, .06, MAT.frame, HW - .005, AH / 2, A1)); w.add(box(.05, .06, A1 - A0 + .06, MAT.frame, HW - .005, AH, (A0 + A1) / 2));
  w.add(aoStrip(A1 - A0, 0, -Math.PI / 2, 0, HW + AD - .01, .3, (A0 + A1) / 2, .6));
  w.add(wallZ(-L - CW, XE, HW, 1, H)); w.add(wallZ(-L, XW, -HW, -1, H));
  /* 手前：来た通路 → 角 → もう一本の通路 */
  const front = entryHall(w, H, cfg, true); const s0 = W.side = cfg.side || -1;
  w.add(wallX(8 + CW, 0, CW, -1, H)); w.add(s0 > 0 ? wallZ(0, 8, 8 + CW, 1, H) : wallZ(CW, 8, 8 + CW, -1, H)); w.add(makeLight(HALL.c, H - .03, HW).g);
  W.hallB = loopHall(HALL.c, HW, s0 * Math.PI / 2, H, cfg); w.add(W.hallB);
  /* 奥：短い通路 → 角 → もう一本の通路（見回りが済んだ周だけ、角のかわりに下り階段） */
  if (cfg.stairs) { W.stairW = makeStairs(-7, -1, -L - CW, -L, H, !!cfg.final); w.add(W.stairW) }
  else { w.add(wallX(XW, -L - CW, -L, 1, H)); w.add(makeLight(-5 - HW, H - .03, -L - HW).g); W.hallF = loopHall(-5 - HW, -L - HW, -Math.PI / 2, H, cfg); w.add(W.hallF) }
  { const n = cfg.noteX ? wallNote('NO ONE HERE', 'not for 40 years') : wallNote('2F WEST', 'Laundry room: 1F'); n.position.set(-3.4, 1.55, -L - CW + .006); w.add(n); }
  /* 天井の熱感知器 */
  for (let z = -5.2; z > -L; z -= 5.5) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .035, 14), MAT.white); d.position.set(0, H - .018, z); w.add(d); }
  /* 巡回の時計とカード（廊下に入ってすぐ右の壁） */
  makeStation(w, cfg);
  if (!cfg.noClock) { const t = W.clockTex = clockTex(); W.hour = cfg.count; drawClock(t, HN(cfg.count), 0); const cb = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .05, 32), MAT.dark); cb.rotation.z = Math.PI / 2; cb.position.set(-HW + .024, 2.02, -4.3); w.add(cb); W.clock = plane(.37, .37, new THREE.MeshLambertMaterial({ map: t, transparent: true, emissive: 0x222222, emissiveMap: t, ...DECAL }), -HW + .051, 2.02, -4.3, Math.PI / 2); w.add(W.clock) }
  /* 自販機（壁のくぼみの中） */
  W.vend = makeVending(0, 0, cfg.vend || 'on', cfg.vendO || {}); W.vend.g.rotation.y = -Math.PI / 2; W.vend.g.position.set(HW + AD - .03, 0, -4.03); w.add(W.vend.g);
  /* 非常口サイン */
  W.exitBox = box(.56, .22, .08, MAT.white, 0, 2.25, -L - CW + .04); w.add(W.exitBox);
  W.exit = plane(.5, .19, new THREE.MeshBasicMaterial({ map: exitTex(cfg.exitRed, cfg.exitMirror), color: cfg.exitOff ? 0x222222 : 0xffffff, ...DECAL }), 0, 2.25, -L - CW + .082); w.add(W.exit);
  if (!cfg.exitOff) { const eg = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: cfg.exitRed ? 0xff2010 : 0x20ff80, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .35 })); eg.scale.set(1.2, .5, 1); eg.position.set(0, 2.25, -L - CW + .15); w.add(eg) }
  /* ドア */
  doorList(L).forEach(([num, z, side]) => { if (num === cfg.noDoor) return;
    const o = Object.assign({ lit: LIT_ROOMS.includes(num) }, (cfg.doorOpt || {})[num] || {});
    const d = makeDoor(num, side, z, o); w.add(d.g); W.doors.push(d)
  });
  /* 掲示板・窓・消火器・非常ベル・ゴミ箱・サンダル */
  if (!cfg.boardFallen) { W.board = makeBoard(-5.75, cfg); w.add(W.board.g) }
  else { const b = makeBoard(0, cfg); b.g.position.set(-1.35, .02, -5.9); b.g.rotation.set(-Math.PI / 2, 0, .3); b.g.position.y = -1.53 + .03; w.add(b.g) }
  W.winZ = -11.25; W.win = makeWindow(W.winZ, !!cfg.final); w.add(W.win.g); if (!cfg.final) w.add(lightPatch(1.25, 1.35, -.85, .011, W.winZ - .1, -Math.PI / 2, 0, 0x5f7fb0, .075, 2));
  if (cfg.final) { W.beam = dawnBeam(w, W.winZ); { const l = new VLight(0xffd8a8, 2.3, 6.5, 1.4); l.position.set(-.7, 1.5, BOW.z + 1.6); w.add(l) } const b = W.bow = person('girl'); b.position.set(BOW.x, 0, BOW.z); b.rotation.y = -.35; w.add(b); w.add(shadowBlob(BOW.x, BOW.z, .55, .45, .55)); W.bowK = 0 }
  W.ext = new THREE.Group(); W.ext.position.set(1.07 + DX, 0, -8.35); w.add(W.ext);
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, .46, 16), MAT.red); cyl.position.y = .25; W.ext.add(cyl);
  const capm = new THREE.Mesh(new THREE.CylinderGeometry(.04, .06, .06, 12), MAT.dark); capm.position.y = .51; W.ext.add(capm);
  const hose = box(.02, .3, .02, MAT.dark, .08, .35, 0); W.ext.add(hose); W.ext.add(shadowBlob(0, 0, .35, .35, .6));
  const extSign = textTex(128, 64, (g, ww, hh) => { g.fillStyle = '#c0261d'; g.fillRect(0, 0, ww, hh); g.fillStyle = '#fff'; g.font = `700 34px ${GOTH}`; g.textAlign = 'center'; g.fillText('消火器', ww / 2, 44) });
  w.add(plane(.3, .15, new THREE.MeshLambertMaterial({ map: extSign, ...DECAL }), HW - .012, 1.2, -8.35, -Math.PI / 2));
  W.alarm = new THREE.Group(); W.alarm.position.set(-HW, 0, Math.max(-16.8, -L + 1.3)); W.alarm.rotation.y = Math.PI / 2; w.add(W.alarm);
  W.alarm.add(box(.3, .44, .07, MAT.red, 0, 1.3, .035)); const bell = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .04, 16), MAT.metal); bell.rotation.x = Math.PI / 2; bell.position.set(0, 1.4, .08); W.alarm.add(bell);
  W.alarmLamp = new THREE.Mesh(new THREE.SphereGeometry(.04, 12, 8), new THREE.MeshBasicMaterial({ color: cfg.alarmBlue ? 0x2255ff : 0xff2a1a })); W.alarmLamp.position.set(0, 1.62, .06); W.alarm.add(W.alarmLamp);
  const ag = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: cfg.alarmBlue ? 0x2255ff : 0xff2a1a, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .5 })); ag.scale.set(.35, .35, 1); ag.position.set(0, 1.62, .1); W.alarm.add(ag);
  W.alarm.add(box(.22, .1, .02, MAT.white, 0, 1.18, .072));
  W.trash = new THREE.Group(); W.trash.position.set(1.02 + DX, 0, -13.8); w.add(W.trash);
  const tc = new THREE.Mesh(new THREE.CylinderGeometry(.17, .14, .52, 16, 1, true), MAT.binGray); tc.position.y = .26; W.trash.add(tc); const tb = new THREE.Mesh(new THREE.CircleGeometry(.14, 16), MAT.dark); tb.rotation.x = -Math.PI / 2; tb.position.y = .01; W.trash.add(tb);
  W.trash.add(shadowBlob(0, 0, .5, .5, .5));
  if (cfg.trashTipped) { W.trash.rotation.z = Math.PI / 2; W.trash.position.set(1.3, .17, -13.8); for (let i = 0; i < 9; i++) w.add(box(rnd(.05, .12), .03, rnd(.05, .1), pick([MAT.white, MAT.dark, MAT.binBlue]), rnd(.4, 1.2), .015, -13.8 + rnd(-.5, .5))) }
  if (IM.photo1 && L > 20) { /* 集合写真：前列の真ん中が、さきと小夜 */
    const pg = W.photo = new THREE.Group(); pg.position.set(HW, 0, -18.6); pg.rotation.y = -Math.PI / 2; pg.add(box(.84, .59, .03, MAT.wood, 0, 1.56, .015)); const pt = new THREE.Texture(cfg.photo && IM['photo_' + cfg.photo] || IM.photo1); pt.colorSpace = THREE.SRGBColorSpace; pt.anisotropy = 8; pt.needsUpdate = true; pg.add(plane(.75, .5, new THREE.MeshLambertMaterial({ map: pt, ...DECAL }), 0, 1.56, .032));
    pg.add(plane(.42, .062, new THREE.MeshLambertMaterial({ map: textTex(840, 124, (g, ww, hh) => { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, ww, hh); g.fillStyle = '#17130e'; g.font = `900 62px ${MINCHO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('All residents, ' + (cfg.photoYear || '1986'), ww / 2, hh / 2 + 2) }), ...DECAL }), 0, 1.2, .03)); w.add(pg)
  }
  W.slip = new THREE.Group(); w.add(W.slip);
  const d205 = W.doors.find(d => d.num === 205) || W.doors.filter(d => d.side < 0).pop(); /* 短い廊下では、残っている部屋の前に置く */
  const putSlip = (x, z, rot) => { const p = new THREE.Group(); p.position.set(x, .012, z); p.rotation.y = rot;[-.065, .065].forEach(o => { p.add(box(.095, .022, .26, MAT.slip, o, 0, 0)); p.add(box(.1, .045, .07, MAT.slipBand, o, .02, -.085)) }); p.add(shadowBlob(0, 0, .3, .34, .5)); W.slip.add(p); return p };
  W.putSlip = putSlip;
  if (!cfg.noSlip && d205) W.slipMain = putSlip(-.92 - DX, d205.z + .05, Math.PI / 2);
  if (cfg.slipMany) for (let z = -2; z > -L + 1; z -= .8) putSlip(rnd(-1.4, 1.4), z, rnd(-.6, .6));
  /* 床の汚れ（毎回同じ位置） */
  [[.3, -4.2, .9], [-.5, -9.7, .7], [.2, -15.2, 1.1], [-.2, -18.1, .6]].filter(q => q[1] > -L + .5).forEach(([x, z, s]) => w.add(floorDecal(TX.dirt, s, s * .7, x, z, .35)));
  /* 照明 */
  front.forEach(l => W.lights.push(l)); const lp = []; for (let z = -2.5; z > -L; z -= 5.5) lp.push([0, z]); lp.push([0, -L - HW]); lp.push([cfg.stairs ? -4 : -3.4, -L - HW]);
  lp.forEach(([x, z]) => { const li = makeLight(x, H - .03, z, true); w.add(li.g); W.lights.push(li) });
  if (cfg.fog) scene.fog.density = .2; else scene.fog.density = .075;
  return W
}

/* ================= 3D人体（モデル・歩行データ：Microsoft Rocketbox / MIT License） ================= */
const BOW = { x: 1.25, z: -19.0 };
const HU = { ok: false, tex: {}, geo: {}, hair: {}, anim: {} };
/* ---- 寮長のおばあさん（モデル：Microsoft Rocketbox / MIT License）。骨組みは小夜と同じなので、動きは共用 ---- */
const CAST = { ok: false, p: null }, CASTIMG = ['c_ryo_b', 'c_ryo_h', 'c_ryo_o', 'c_ryo_hn', 'c_ryo_bn', 'office'];
function loadCast() {
  return CAST.p || (CAST.p = (async () => {
    let gz = new Uint8Array(await (await fetch('cast3d.bin?v=ab90037a')).arrayBuffer());
    const raw = gz[0] === 31 && gz[1] === 139 ? await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : gz.buffer, ml = new DataView(raw).getUint32(0, true), M = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, ml))), o0 = 4 + ml + ((4 - (4 + ml) % 4) % 4);
    for (const n in M) {
      const R = { bones: M[n].bones, root: M[n].root, geo: {}, hk: M[n].root[1] / HU.root[1] };
      for (const k in M[n].parts) {
        const p = M[n].parts[k], q = new Uint16Array(raw, o0 + p.p, p.n * 4), nn = new Int8Array(raw, o0 + p.nr, p.n * 4), pos = new Float32Array(p.n * 3), nor = new Float32Array(p.n * 3); for (let i = 0; i < p.n; i++) for (let c = 0; c < 3; c++) { pos[i * 3 + c] = p.lo[c] + q[i * 4 + c] / 65535 * p.sz[c]; nor[i * 3 + c] = nn[i * 4 + c] / 127 }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(new Uint16Array(raw, o0 + p.uv, p.n * 2)).map(v => v / 65535), 2));
        g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(raw, o0 + p.j, p.n * 4), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(raw, o0 + p.w, p.n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(raw, o0 + p.i, p.ic), 1)); R.geo[k] = g
      }
      CAST[n] = R
    }
    await Promise.all(CASTIMG.map(loadImg)); CAST.ok = CASTIMG.every(n => IM[n])
  })().catch(() => { CAST.ok = false }))
}
const rigOf = v => { const n = (LOOKS[v] || {}).rig; return n && CAST.ok ? CAST[n] : HU };
function castTex(v) {
  if (HU.tex[v]) return HU.tex[v]; const L = LOOKS[v], n = 'c_' + L.rig, wash = (g, w, h, a) => { if (!L.tint) return; g.globalAlpha = a; g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.fillStyle = L.tint; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over' };
  const body = texFrom(n + '_b', (g, w, h) => { wash(g, w, h, L.stain ? .92 : .55); if (L.stain) { for (const [x, y, q] of [[.44, .56, .05], [.56, .63, .035], [.41, .7, .028]]) { const e = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, q * w); e.addColorStop(0, 'rgba(58,26,20,.5)'); e.addColorStop(.55, 'rgba(58,26,20,.3)'); e.addColorStop(1, 'rgba(58,26,20,0)'); g.fillStyle = e; g.fillRect((x - q) * w, (y - q) * h, q * 2 * w, q * 2 * h) } g.fillStyle = 'rgba(120,120,112,.55)'; g.beginPath(); g.ellipse(.5 * w, .475 * h, .045 * w, .035 * h, 0, 0, 7); g.fill() } });
  const head = texFrom(n + '_h', (g, w, h) => {
    const eye = [[.43, .28], [.57, .28]], ball = (c, R1, c2, R2) => { g.fillStyle = c; g.beginPath(); g.arc(.262 * w, .93 * h, R1 * w, 0, 7); g.fill(); g.fillStyle = c2; g.beginPath(); g.arc(.262 * w, .93 * h, R2 * w, 0, 7); g.fill() };
    if (L.tint) for (const [cx, cy] of eye) { const q = g.createRadialGradient(cx * w, (cy + .01) * h, 2, cx * w, (cy + .01) * h, .062 * w); q.addColorStop(0, 'rgba(34,12,22,.85)'); q.addColorStop(1, 'rgba(34,12,22,0)'); g.fillStyle = q; g.fillRect((cx - .07) * w, (cy - .06) * h, .14 * w, .14 * h) }
    wash(g, w, h, .7);
    if (L.eyes === 'black') { ball('#050304', .075, '#050304', .02); for (const [cx, cy] of eye) for (let i = 0; i < 9; i++) { const x = cx + (i - 4) * .005; g.strokeStyle = `rgba(8,3,4,${.75 - Math.abs(i - 4) * .12})`; g.lineWidth = w * .004; g.beginPath(); g.moveTo(x * w, cy * h); g.quadraticCurveTo((x + .004) * w, (cy + .06) * h, (x + Math.sin(i * 7) * .008) * w, (cy + .09 + (i % 3) * .035) * h); g.stroke() } }
    if (L.eyes === 'white') ball('#cfcfc6', .034, '#6b6f6a', .004); if (L.eyes === 'wide') ball('#ddd8d0', .028, '#0a0605', .011)
  });
  if (!HU.tex.no) HU.tex.no = texFrom('c_ryo_o'); return HU.tex[v] = { body, head }
}
function castMats(v) {
  if (!HU.tex.rn) { const n = k => { const x = new THREE.Texture(IM[k]); x.flipY = false; x.needsUpdate = true; return x }; HU.tex.rn = { h: n('c_ryo_hn'), b: n('c_ryo_bn') } } const L = LOOKS[v], t = castTex(v), M = o => new THREE.MeshStandardMaterial({ metalness: 0, emissive: 0xffffff, ...o });
  return { body: fx3(M({ side: THREE.DoubleSide, map: t.body, normalMap: HU.tex.rn.b, normalScale: new THREE.Vector2(.8, .8), roughness: .9, emissiveMap: t.body, emissiveIntensity: .06 }), 'cloth'), head: fx3(M({ side: THREE.DoubleSide, map: t.head, normalMap: HU.tex.rn.h, roughness: .66, emissiveMap: t.head, emissiveIntensity: .06 }), 'skin'), lash: M({ map: HU.tex.no || null, alphaTest: .4, side: THREE.DoubleSide, roughness: .8, emissiveIntensity: 0 }), hair: new THREE.MeshBasicMaterial() }
}
async function loadHuman() {
  let gz; if (window.HUMANDATA) { const s = atob(window.HUMANDATA); gz = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) gz[i] = s.charCodeAt(i) } else gz = new Uint8Array(await (await fetch('girl3d.bin?v=37a1e2b1')).arrayBuffer());
  const raw = gz[0] === 31 && gz[1] === 139 ? await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : gz.buffer;
  const ml = new DataView(raw).getUint32(0, true), M = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, ml))), o0 = 4 + ml + ((4 - (4 + ml) % 4) % 4);
  for (const k in M.parts) {
    const p = M.parts[k], q = new Uint16Array(raw, o0 + p.p, p.n * 4), nn = new Int8Array(raw, o0 + p.nr, p.n * 4), pos = new Float32Array(p.n * 3), nor = new Float32Array(p.n * 3);
    for (let i = 0; i < p.n; i++) for (let c = 0; c < 3; c++) { pos[i * 3 + c] = p.lo[c] + q[i * 4 + c] / 65535 * p.sz[c]; nor[i * 3 + c] = nn[i * 4 + c] / 127 }
    const uv = new Float32Array(new Uint16Array(raw, o0 + p.uv, p.n * 2)).map(v => v / 65535);
    if (k === 'opacity') for (let i = 0; i < p.n; i++) { uv[i * 2] = uv[i * 2] * 1024 / 280; uv[i * 2 + 1] = (uv[i * 2 + 1] * 1024 - 850) / 174 }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(raw, o0 + p.j, p.n * 4), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(raw, o0 + p.w, p.n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(raw, o0 + p.i, p.ic), 1)); HU.geo[k] = g;
    if (k === 'body') { /* 上着の内がわと腰の上はしは、背中から突き出て見えるので取りのぞく */ const ix = g.index.array, o = []; for (let t = 0; t < ix.length; t += 3) { const m = c => (uv[ix[t] * 2 + c] + uv[ix[t + 1] * 2 + c] + uv[ix[t + 2] * 2 + c]) / 3, u = m(0), v = m(1), y = (pos[ix[t] * 3 + 1] + pos[ix[t + 1] * 3 + 1] + pos[ix[t + 2] * 3 + 1]) / 3; if (v > .59 && v < .79 && (u > .33 && u < .35 || u > .65 && u < .672) || v > .54 && v < .6 && y > .985 && (u < .325 || u > .675)) continue; o.push(ix[t], ix[t + 1], ix[t + 2]) } g.setIndex(o) }
    if (k === 'head') { /* 元のモデルにある結び髪は使わない */ const ix = g.index.array, o = [], pt = v => uv[v * 2] > .4 && uv[v * 2 + 1] > .645 && pos[v * 3 + 2] < -.11 && pos[v * 3 + 1] < 1.553; for (let t = 0; t < ix.length; t += 3) if (!(pt(ix[t]) && pt(ix[t + 1]) && pt(ix[t + 2]))) o.push(ix[t], ix[t + 1], ix[t + 2]); HU.cut = (ix.length - o.length) / 3; g.setIndex(o) }
  }
  HU.bones = M.bones; HU.root = M.root; HU.body = M.body; HU.bi = {}; M.bones.forEach((b, i) => HU.bi[b[0]] = i);
  for (const k in M.anim) { const a = M.anim[k]; HU.anim[k] = { n: a.n, d: a.d, r: a.r, q: new Int16Array(raw, o0 + a.q, a.n * M.body.length * 4) } }
  /* 1周で進む距離（足が滑らないように合わせる） */
  for (const k of ['walk', 'slow', 'run', 'hurt']) { const a = HU.anim[k]; a.len = a.r[a.n - 1][2] * a.n / (a.n - 1) }
  loosen(HU.geo.body);
  HU.ok = true
}
/* 体に張りつく服を、ゆったりした上着に直す */
function loosen(g) {
  const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, sj = g.attributes.skinIndex, sw = g.attributes.skinWeight, arm = b => /Clavicle|UpperArm|Forearm|Hand|Finger/.test(HU.bones[b][0]);
  const D = new Float32Array(p.count * 3), key0 = i => Math.round(p.getX(i) * 1500) + '_' + Math.round(p.getY(i) * 1500) + '_' + Math.round(p.getZ(i) * 1500), K0 = Array.from({ length: p.count }, (_, i) => key0(i)), AN = new Map(); for (let i = 0; i < p.count; i++) { const v = AN.get(K0[i]) || [0, 0, 0]; v[0] += n.getX(i); v[1] += n.getY(i); v[2] += n.getZ(i); AN.set(K0[i], v) } AN.forEach(v => { const l = Math.hypot(...v) || 1; v[0] /= l; v[1] /= l; v[2] /= l });
  for (let i = 0; i < p.count; i++) {
    const U = u.getX(i), V = u.getY(i), top = V > .235 && V < .522 || U > .33 && U < .67 && V < .235 || U > .345 && U < .655 && V >= .522 && V < .79, leg = !top && V > .53 && (U < .32 || U > .68);
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), wa = 0; for (let k = 0; k < 4; k++) if (arm(sj.getComponent(i, k))) wa += sw.getComponent(i, k);
    if (top) {
      const e = lerp(.005, .013, wa); const A = AN.get(K0[i]); x += A[0] * e; y += A[1] * e * .4; z += A[2] * e;
      if (wa < .5 && y > .82 && y < 1.36) { /* 胴：くびれと胸をならして、すとんと落とす */
        const k = (1 - wa * 2) * smooth(1.36, 1.26, y), cz = -.012, a = Math.atan2(x, z - cz), r = Math.hypot(x, z - cz), rx = lerp(.178, .163, smooth(.86, 1.3, y)), rz = lerp(.134, .124, smooth(.86, 1.3, y)), fold = 1 + Math.sin(a * 7 + y * 9) * .012 * smooth(1.25, .95, y), R = fold / Math.hypot(Math.sin(a) / rx, Math.cos(a) / rz), q = lerp(r, r > R ? lerp(r, R, .85) : R, k); x = Math.sin(a) * q; z = cz + Math.cos(a) * q
      }
    } else if (leg && y < .8) { const e = .007 * smooth(.1, .4, y) + .004; const A = AN.get(K0[i]); x += A[0] * e; z += A[2] * e }
    D[i * 3] = x - p.getX(i); D[i * 3 + 1] = y - p.getY(i); D[i * 3 + 2] = z - p.getZ(i)
  }
  { /* 首まわりは頭側の形につながるので動かさない */ const hp = HU.geo.head.attributes.position, near = []; for (let i = 0; i < hp.count; i++) if (hp.getY(i) < 1.5) near.push([hp.getX(i), hp.getY(i), hp.getZ(i)]); for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 1.2) continue; let m = 1; for (const q of near) { const d = Math.hypot(q[0] - p.getX(i), q[1] - y, q[2] - p.getZ(i)); if (d < m) m = d } const k = smooth(.002, .05, m); D[i * 3] *= k; D[i * 3 + 1] *= k; D[i * 3 + 2] *= k } }
  const AV = new Map(); for (let i = 0; i < p.count; i++) { const v = AV.get(K0[i]) || [0, 0, 0, 0]; for (let c = 0; c < 3; c++) v[c] += D[i * 3 + c]; v[3]++; AV.set(K0[i], v) } for (let i = 0; i < p.count; i++) { const v = AV.get(K0[i]); p.setXYZ(i, p.getX(i) + v[0] / v[3], p.getY(i) + v[1] / v[3], p.getZ(i) + v[2] / v[3]) }
  /* 縫い目で割れないよう、同じ位置の頂点どうしで法線をそろえる */
  const o = n.array.slice(); g.computeVertexNormals(); const m = new Map(), N = g.attributes.normal; const key = i => Math.round(p.getX(i) * 2500) + '_' + Math.round(p.getY(i) * 2500) + '_' + Math.round(p.getZ(i) * 2500);
  for (let i = 0; i < p.count; i++) { const k = key(i), v = m.get(k) || [0, 0, 0]; v[0] += N.getX(i); v[1] += N.getY(i); v[2] += N.getZ(i); m.set(k, v) }
  for (let i = 0; i < p.count; i++) { const v = m.get(key(i)); let x = v[0], y = v[1], z = v[2]; const l = Math.hypot(x, y, z) || 1; if (x * o[i * 3] + y * o[i * 3 + 1] + z * o[i * 3 + 2] < 0) { N.setXYZ(i, o[i * 3], o[i * 3 + 1], o[i * 3 + 2]) } else N.setXYZ(i, x / l, y / l, z / l) }
}
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k) };
/* 肌・髪・布の質感 */
const SKINFX = { skin: `float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + .3 ) / 1.3 );
	vec3 irradiance = dotNL * directLight.color * mix( vec3( 1.0, .62, .5 ), vec3( 1.0 ), smoothstep( .05, .55, dotNL ) );`, cloth: `float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + .18 ) / 1.18 );
	vec3 irradiance = dotNL * directLight.color;`, hair: `float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + .2 ) / 1.2 );
	vec3 irradiance = dotNL * directLight.color; { vec3 hT = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz - geometryNormal * dot( geometryNormal, ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ) + geometryNormal * ( dot( material.diffuseColor, vec3( 3.0 ) ) - .12 ) ); float hs = dot( hT, normalize( directLight.direction + geometryViewDir ) ); hs = sqrt( max( 0.0, 1.0 - hs * hs ) ); reflectedLight.directSpecular += min( directLight.color, vec3( 6.0 ) ) * saturate( dotNL + .15 ) * ( pow( hs, 80.0 ) * .016 + pow( hs, 18.0 ) * .0035 ); }` };
function fx3(m, kind) { m.onBeforeCompile = sh => { if (kind === 'hair') sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal *= faceDirection;'); sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/, SKINFX[kind] + '\n\tvec3 irrS = saturate( dot( geometryNormal, directLight.direction ) ) * directLight.color;').replace(/directSpecular \+= irradiance \*/g, kind === 'hair' ? 'directSpecular += irrS * .22 *' : kind === 'skin' ? 'directSpecular += irrS * ( .06 + .94 * smoothstep( .012, .07, dot( material.diffuseColor, vec3( .3333 ) ) ) ) *' : 'directSpecular += irrS *')) }; m.customProgramCacheKey = () => 'fx' + kind; return m }
/* ---- 髪：頭から垂れる束を並べる ---- */
function hairTex() {
  if (HU.tex.hair) return HU.tex.hair;
  const t = ctex(256, 512, (g, w, h) => {
    g.fillStyle = 'rgba(26,21,19,.012)'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { const x = rnd(4, w - 4), l = h * rnd(.72, 1), v = (rnd(0, 1) < .18 ? rnd(58, 84) : rnd(24, 52)) | 0; g.strokeStyle = `rgb(${v + 7},${v + 2},${v})`; g.lineWidth = rnd(.7, 2.2); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + rnd(-6, 6), l * .35, x + rnd(-9, 9), l * .7, clamp(x + rnd(-14, 14), 3, w - 3), l); g.stroke() }
  }); t.anisotropy = 4; return HU.tex.hair = t
}
function hairGeo(style) { const bob = style === 'bob';
  if (HU.hair[style]) return HU.hair[style];
  const P_ = [], N_ = [], U_ = [], J_ = [], W_ = [], I_ = [], H_ = HU.bi['Head'], K_ = HU.bi['Neck'], S_ = HU.bi['Spine2'];
  let seed = 7; const R = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647 };
  const C = { x: 0, y: 1.628, z: -.052 }, rx = .088, ry = .119, rz = .118;
  const sayo = style === 'normal' || style === 'curtain';
  const strip = (phi, lay, endY, wd, front, tip = 0) => {
    const n = 13, base = P_.length / 3, k = 1.02 + lay * .03 + R(-.006, .022), sp = Math.sin(phi), cp = Math.cos(phi), jx = R(-.012, .012), jz = R(-.008, .008), uo = R(0, .5), side = Math.sign(sp) || 1;
    for (let i = 0; i <= n; i++) {
      const s = i / n; let x, y, z, ce = 1, se = 0; const topArc = .42;
      if (s < topArc) { const e = (1 - s / topArc) * Math.PI / 2 * .97; ce = Math.cos(e); se = Math.sin(e); x = sp * Math.cos(e) * rx * k; z = C.z + cp * Math.cos(e) * rz * k; y = C.y + Math.sin(e) * ry * k }
      else {
        const u = (s - topArc) / (1 - topArc); { const bl = bob ? 1 + .17 * Math.sin(u * 2.5) - .13 * smooth(.72, 1, u) : 1 + .1 * Math.sin(u * 2.2); x = sp * rx * k * bl; z = C.z + cp * rz * k * (bob && cp < 0 ? bl : 1) } y = lerp(C.y, endY, u);
        if (style !== 'up') {
          const d = clamp((1.5 - y) / .1, 0, 1); /* 肩から下は体の前か後ろへ逃がす */
          if (front) { z = lerp(z, .1 + lay * .011, d); x = lerp(x, side * clamp(Math.abs(x) * (sayo ? 1.12 : 1), .045, sayo ? .142 : .1), d) } else { z = lerp(z, Math.min(z, -.142 - lay * .012), d); x *= 1 + d * .22 }
          x += jx * u; z += jz * u
        } else { x *= 1 - u * .35; z = C.z + (z - C.z) * (1 - u * .35); x += jx * u * 2; z += jz * u * 2 }
      }
      const tx = cp, tz = -sp, ww = wd * (s < .1 ? .35 + s * 6.5 : 1) * (tip ? 1 - Math.max(0, (s - .62) / .38) ** 1.5 * tip : 1 - Math.max(0, s - .75) * (sayo && !front ? 1.5 : sayo ? 2.4 : 1.3)) / 2;
      for (const q of [-1, 1]) {
        P_.push(x + tx * ww * q, y, z + tz * ww * q); { const a = sp * ce + tx * q * .3, b = se, c = cp * ce + tz * q * .3, nl = Math.hypot(a, b, c) || 1; N_.push(a / nl, b / nl, c / nl) }; U_.push(uo + (q > 0 ? .5 : 0), 1 - s);
        const a = style === 'up' ? 1 : clamp((y - 1.42) / .12, 0, 1), b = clamp((y - 1.26) / .16, 0, 1); J_.push(H_, K_, S_, 0); W_.push(a, (1 - a) * b, (1 - a) * (1 - b), 0)
      }
      if (i < n) { const o = base + i * 2; I_.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) }
    }
  };
  if (style === 'up') for (let l = 0; l < 3; l++) for (let i = 0; i < 26; i++) strip(i / 26 * Math.PI * 2 + l * .1, l, R(1.98, 2.2), .05);
  else {
    for (let l = 0; l < 3; l++) for (let i = 0; i < 23; i++) { const f = .33 * Math.PI + i / 22 * 1.34 * Math.PI; const fr = bob ? i < 3 || i > 19 : i < 5 || i > 17; strip(f + R(-.05, .05), l, bob ? R(1.488, 1.506) : fr ? R(1.2, 1.3) : R(1.16, 1.25), fr ? bob ? .056 : .05 : .064, fr) }
    if (style === 'curtain') for (let l = 0; l < 3; l++) for (let i = 0; i < 9; i++) strip((i / 8 - .5) * 2.2 + R(-.04, .04), l + .6, R(1.25, 1.36), .036, true);
    else { /* 前髪：写真と同じ、すき間のある薄い前髪。まゆの下で不ぞろいに終わり、こめかみへ長くなる */
      for (const q of [-1, 1]) for (let i = 0; i < 5; i++) strip(q * (.86 + i * .07), .4 + i * .1, bob ? R(1.505, 1.545) : R(1.42, 1.5), R(.012, .02), true, .9)
    }
    if (!bob) for (let i = 0; i < 26; i++) { const f = .3 * Math.PI + R(0, 1.4) * Math.PI; strip(f, 2.2 + R(0, .8), R(1.14, 1.34), R(.004, .009), false) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P_, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N_, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(J_, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W_, 4)); g.setIndex(I_); return HU.hair[style] = g
}
function skirtGeo() {
  if (HU.skirt) return HU.skirt; const pts = [[.1, 1.0], [.128, .95], [.156, .89], [.18, .81], [.2, .68], [.222, .54], [.246, .4], [.25, .385], [.243, .386]].map(p => new THREE.Vector2(...p)), g = new THREE.LatheGeometry(pts, 96), p = g.attributes.position, J = [], Wt = [], P_ = HU.bi['Pelvis'], A = HU.bi['L Thigh'], B = HU.bi['R Thigh'];
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = clamp((1.0 - y) / .6, 0, 1), a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + (Math.abs(((a * 24 / 6.2832) % 1 + 1) % 1 - .5) * 2 - .5) * .085 * t; p.setXYZ(i, p.getX(i) * k * 1.12, y, p.getZ(i) * k * .92 - .012); const l = smooth(-.09, .09, p.getX(i)), w = t * .72; J.push(P_, A, B, 0); Wt.push(1 - w, w * l, w * (1 - l), 0) }
  g.computeVertexNormals(); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(Wt, 4)); return HU.skirt = g
}
/* ---- 見た目の種類 ---- */
const LOOKS = {
  ryocho: { rig: 'ryo', old: 1, smock: 1 }, ryobo_ghost: { rig: 'ryo', old: 1, smock: 1, tint: '#a9b0ae', eyes: 'white', look: 1 }, ryocho_rush: { rig: 'ryo', smock: 1, tint: '#a3abaa', eyes: 'black', jaw: .75, look: 1 }, ryocho_ceil: { rig: 'ryo', tint: '#a3abaa', eyes: 'white', jaw: .6, look: 1 },
  saki_broken: { face: 's', hair: 'bob', top: '#5a6076', pants: '#474b58', tint: '#b4bcbc', eyes: 'white', tilt: 1.2, look: 1 }, mate_a: { face: 'm', hair: 'bob', top: '#b7a6ac', pants: '#8f8a94', lift: 1, tint: '#a9b2b4', eyes: 'white' }, mate_b: { face: 'm', top: '#a3b0a6', pants: '#84908a', lift: 1, tint: '#a9b2b4', eyes: 'white' },
  girl_ceil: { hair: 'up', tint: '#b3bcbc', eyes: 'wide', look: 1 }, tall_rush: { top: '#e8e8de', pants: '#fff', lift: 1, tint: '#9aa3a2', eyes: 'white', jaw: .75, look: 1 }, crawl_rush: { tint: '#a4adad', eyes: 'black', jaw: .75, look: 1 }, hang_rush: { hair: 'up', tint: '#a8b2b4', eyes: 'white', jaw: .7, look: 1 },
  girl: {}, girl_back: {}, girl_stare: { eyes: 'wide', look: 1 }, girl_smile: { smile: 1, look: 1 }, girl_noface: { noface: 1 }, girl_wet: { tint: '#7d9cad', wet: 1 }, girl_hollow: { eyes: 'black', tint: '#a9b4b8', jaw: .12, look: 1 }, girl_tilt: { tilt: .95, look: 1 },
  girl_run: { eyes: 'white', jaw: .55, tint: '#b9bfc0', look: 1 }, girl_reach: { eyes: 'white', jaw: .3, tint: '#b4bcbc', look: 1 },
  girl_wall: { tint: '#c4c8c8' }, girl_crouch: { hair: 'curtain' }, crawl: { hair: 'curtain', tint: '#a4adad', eyes: 'white', jaw: .4 }, hang: { hair: 'up', tint: '#a8b2b4', eyes: 'white', jaw: .2, look: 1 },
  peek: { tint: '#93a0a2', eyes: 'wide', smile: .6, look: 1 }, tall: { hair: 'curtain', top: '#e8e8de', pants: '#fff', lift: 1, tint: '#9aa3a2', gown: 1, long: 1, eyes: 'white', jaw: .4 },
  kid: { top: '#fff3d6', pants: '#fff0d0', lift: 1, tint: '#c9ccc8', eyes: 'black', kid: 1, look: 1 }, shadow_figure: { black: 1, hair: 'curtain' },
  girl_saki: { face: 's', hair: 'bob', top: '#5a6076', pants: '#474b58', look: 1 }, saki_back: { face: 's', hair: 'bob', top: '#5a6076', pants: '#474b58' }, saki_rush: { face: 's', hair: 'bob', top: '#5a6076', pants: '#474b58', eyes: 'black', jaw: .6, tint: '#b4bcbc', look: 1 }
};
function texFrom(name, paint) { const im = IM[name], c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); paint && paint(g, c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; return t }
function humanTex(v) {
  if (HU.tex[v]) return HU.tex[v]; const L = LOOKS[v] || {};
  const mul = (g, col, x, y, w, h, op = 'multiply') => { g.globalCompositeOperation = op; g.fillStyle = col; g.fillRect(x, y, w, h); g.globalCompositeOperation = 'source-over' };
  const pale = (g, x, y, w, h, a) => { g.globalAlpha = a; mul(g, '#808080', x, y, w, h, 'saturation'); mul(g, '#8f9698', x, y, w, h, 'soft-light'); g.globalAlpha = 1 };
  const body = texFrom('h_body', (g, w, h) => {
    { /* 編み目と、裾・袖口のリブ */
      const reg = [[0, h * .235, w, h * .287], [w * .335, 0, w * .33, h * .235], [w * .314, h * .522, w * .372, h * .298]]; for (const [x, y, a, b] of reg) { g.save(); g.beginPath(); g.rect(x, y, a, b); g.clip(); g.globalAlpha = .94; g.fillStyle = '#96999e'; g.fillRect(x, y, a, b); g.globalAlpha = 1; for (let q = 0; q < a * b / 90; q++) { const v = Math.random() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},.05)`; g.fillRect(x + Math.random() * a, y + Math.random() * b, 2.4, 2.4) } g.restore() }
    }
    if (L.lift) mul(g, '#8d8d8d', 0, h * .52, w * .325, h * .48, 'screen'), mul(g, '#8d8d8d', w * .675, h * .52, w * .325, h * .48, 'screen'), mul(g, '#666', 0, h * .232, w, h * .293, 'screen'), mul(g, '#666', w * .33, 0, w * .34, h * .232, 'screen'), mul(g, '#666', w * .31, h * .525, w * .38, h * .32, 'screen');
    if (L.top) mul(g, L.top, 0, h * .232, w, h * .293), mul(g, L.top, w * .33, 0, w * .34, h * .232), mul(g, L.top, w * .325, h * .525, w * .35, h * .32);
    if (L.pants) mul(g, L.pants, 0, h * .525, w * .325, h * .475), mul(g, L.pants, w * .675, h * .525, w * .325, h * .475);
    { /* すその下からのぞく腰まわりを、上着と同じ色に */ const c = L.pants ? .034 : .078; for (const x of [0, w * .675]) { g.fillStyle = '#8f9297'; g.fillRect(x, h * .52, w * .325, h * c); if (L.top) mul(g, L.top, x, h * .52, w * .325, h * c) } }
    if (L.tint) pale(g, 0, 0, w * .24, h * .23, .75), pale(g, w * .76, 0, w * .24, h * .23, .75), mul(g, L.tint, 0, 0, w, h); if (L.wet) { mul(g, 'rgba(20,34,46,.45)', 0, 0, w, h) }
  });
  const fk = 'h_head_' + (L.face || ''), head = texFrom(IM[fk] ? fk : 'h_head', (g, w, h) => {
    const X = x => x * w, Y = y => y * h, eye = [[.433, .283], [.567, .283]];
    g.save();
    { const col = L.bun ? '#5d5248' : L.top ? '#b9b2a2' : '#96999e', yy = x => .69 - Math.abs(x - .5) * .16; g.fillStyle = col; g.beginPath(); g.moveTo(0, Y(yy(0))); g.lineTo(X(.5), Y(yy(.5))); g.lineTo(w, Y(yy(1))); g.lineTo(w, Y(.6)); g.lineTo(X(1), Y(.84)); g.lineTo(X(.17), Y(.84)); g.lineTo(X(.17), Y(.615)); g.lineTo(0, Y(.615)); g.fill(); if (L.top && !L.bun) { /* 前は、白い襟だけを残して上着の色に */ g.save(); g.beginPath(); g.moveTo(X(.17), Y(yy(.17) + .012)); g.lineTo(X(.34), Y(yy(.34) + .03)); g.lineTo(X(.5), Y(yy(.5) + .07)); g.lineTo(X(.66), Y(yy(.66) + .03)); g.lineTo(X(.86), Y(yy(.86) + .012)); g.lineTo(X(.86), Y(.84)); g.lineTo(X(.17), Y(.84)); g.closePath(); g.fillStyle = '#a4a7ac'; g.fill(); g.globalCompositeOperation = 'multiply'; g.fillStyle = L.top; g.fill(); g.globalCompositeOperation = 'source-over'; g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = X(.005); g.beginPath(); g.moveTo(X(.34), Y(yy(.34) + .03)); g.lineTo(X(.5), Y(yy(.5) + .07)); g.lineTo(X(.66), Y(yy(.66) + .03)); g.stroke(); g.restore() } if (L.top) for (const [q, r] of [[0, .165], [.86, 1]]) { /* 背中側は上着の色 */ g.save(); g.beginPath(); g.rect(X(q), Y(.6), X(r - q), Y(.12)); g.clip(); g.beginPath(); g.moveTo(X(q), Y(yy(q))); g.lineTo(X(r), Y(yy(r))); g.lineTo(X(r), Y(.72)); g.lineTo(X(q), Y(.72)); g.closePath(); g.fillStyle = '#a4a7ac'; g.fill(); g.globalCompositeOperation = 'multiply'; g.fillStyle = L.top; g.fill(); g.restore() } }
    if (L.noface) { for (const [cx, cy, rx, ry] of [[.5, .285, .2, .07], [.5, .35, .1, .07], [.5, .41, .13, .05]]) for (let i = 16; i > 0; i--) { g.fillStyle = 'rgba(208,166,146,.22)'; g.beginPath(); g.ellipse(X(cx), Y(cy), X(rx) * i / 16, Y(ry) * i / 16, 0, 0, 7); g.fill() } }
    if (!L.bun) { /* 若い肌：明るく、頬と唇にわずかな血色、黒目を大きく */
      const soft = (x, y, rx, ry, c, a, op) => { g.save(); g.globalCompositeOperation = op; g.translate(X(x), Y(y)); g.scale(1, Y(ry) / X(rx)); const r = g.createRadialGradient(0, 0, 0, 0, 0, X(rx)); r.addColorStop(0, `rgba(${c},${a})`); r.addColorStop(.6, `rgba(${c},${a * .55})`); r.addColorStop(1, `rgba(${c},0)`); g.fillStyle = r; g.fillRect(-X(rx), -X(rx), X(rx) * 2, X(rx) * 2); g.restore() };
      soft(.5, .37, .3, .17, '255,236,226', .5, 'soft-light'); soft(.5, .37, .32, .2, '120,104,98', .32, 'screen'); for (const q of [-1, 1]) { soft(.5 + q * .1, .345, .05, .035, '226,120,110', .2, 'multiply'); soft(.5 + q * .035, .355, .03, .05, '236,196,176', .1, 'lighten') } soft(.5, .405, .055, .022, '214,96,100', .3, 'multiply');
      if (!L.eyes) { g.fillStyle = '#dcd8d2'; g.beginPath(); g.arc(X(.262), Y(.93), X(.034), 0, 7); g.fill(); const r = g.createRadialGradient(X(.262), Y(.93), 0, X(.262), Y(.93), X(.0225)); r.addColorStop(0, '#080504'); r.addColorStop(.42, '#0d0806'); r.addColorStop(.5, '#3a2114'); r.addColorStop(.85, '#2a170e'); r.addColorStop(1, '#100907'); g.fillStyle = r; g.beginPath(); g.arc(X(.262), Y(.93), X(.0225), 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.arc(X(.255), Y(.922), X(.0042), 0, 7); g.fill() }
    }
    /* 隈 */
    if (L.tint && !L.noface) for (const [cx, cy] of eye) { const r = g.createRadialGradient(X(cx), Y(cy + .012), 2, X(cx), Y(cy + .012), X(.06)); r.addColorStop(0, 'rgba(40,14,24,.85)'); r.addColorStop(1, 'rgba(40,14,24,0)'); g.fillStyle = r; g.fillRect(X(cx - .07), Y(cy - .06), X(.14), Y(.14)) }
    if (L.smile) { /* 線は描かない。目の下と口角に、うすい影だけ */ const sh = (x, y, rx, ry, a) => { g.save(); g.translate(X(x), Y(y)); g.scale(1, Y(ry) / X(rx)); const r = g.createRadialGradient(0, 0, 0, 0, 0, X(rx)); r.addColorStop(0, `rgba(58,22,24,${a})`); r.addColorStop(1, 'rgba(58,22,24,0)'); g.fillStyle = r; g.fillRect(-X(rx), -X(rx), X(rx) * 2, X(rx) * 2); g.restore() }; for (const q of [-1, 1]) { sh(.5 + q * .048, .403, .014, .012, .62); sh(.5 + q * .067, .312, .05, .016, .42) } }
    if (L.eyes === 'black') { g.fillStyle = '#050304'; g.beginPath(); g.arc(X(.262), Y(.93), X(.075), 0, 7); g.fill(); for (const [cx, cy] of eye) { for (let i = 0; i < 9; i++) { const x = cx + (i - 4) * .005; g.strokeStyle = `rgba(8,3,4,${.75 - Math.abs(i - 4) * .12})`; g.lineWidth = X(.004); g.beginPath(); g.moveTo(X(x), Y(cy)); g.quadraticCurveTo(X(x + .004), Y(cy + .06), X(x + Math.sin(i * 7) * .008), Y(cy + .09 + (i % 3) * .035)); g.stroke() } } }
    if (L.eyes === 'white') { g.fillStyle = '#cfcfc6'; g.beginPath(); g.arc(X(.262), Y(.93), X(.034), 0, 7); g.fill(); g.fillStyle = '#6b6f6a'; g.beginPath(); g.arc(X(.262), Y(.93), X(.004), 0, 7); g.fill() }
    if (L.eyes === 'wide') { g.fillStyle = '#ddd8d0'; g.beginPath(); g.arc(X(.262), Y(.93), X(.026), 0, 7); g.fill(); g.fillStyle = '#0a0605'; g.beginPath(); g.arc(X(.262), Y(.93), X(.012), 0, 7); g.fill() }
    if (L.tint) { pale(g, 0, 0, w, h * .85, .72); mul(g, L.tint, 0, 0, w, h * .85) } if (L.bun) { const d = g.getImageData(0, 0, w, h), p = d.data; for (let i = 0; i < p.length; i += 4) { const y = (i / 4 / w | 0) / h, x = (i / 4 % w) / w, l = (p[i] + p[i + 1] + p[i + 2]) / 3; if ((y < .23 || x < .36 || x > .64) && y < .6 && l < 74 || y > .84 && x > .37) { const v = Math.min(200, 78 + l * 1.7); p[i] = v; p[i + 1] = v * .98; p[i + 2] = v * .94 } } g.putImageData(d, 0, 0) }
    if (L.wet) mul(g, 'rgba(30,60,80,.35)', 0, 0, w, h * .8); g.restore()
  });
  return HU.tex[v] = { body, head }
}
function humanMats(v) {
  const L = LOOKS[v] || {}, S = THREE.SkinnedMesh; if (L.rig && CAST.ok) return castMats(v); if (L.black) { const b = new THREE.MeshBasicMaterial({ color: 0x010101 }); return { body: b, head: b, lash: b, hair: new THREE.MeshBasicMaterial({ color: 0, map: hairTex(), alphaTest: .4, side: THREE.DoubleSide }) } }
  const t = humanTex(v); if (!HU.tex.n) { const n = k => { const x = new THREE.Texture(IM[k]); x.flipY = false; x.needsUpdate = true; return x }; HU.tex.n = { b: n('h_bodyn'), h: n('h_headn') }; const l = new THREE.Texture(IM.h_lash); l.flipY = false; l.colorSpace = THREE.SRGBColorSpace; l.needsUpdate = true; HU.tex.lash = l }
  const M = o => new THREE.MeshStandardMaterial({ metalness: 0, ...o });
  return { body: fx3(M({ side: THREE.DoubleSide, map: t.body, normalMap: HU.tex.n.b, normalScale: new THREE.Vector2(.42, .42), roughness: L.wet ? .35 : .85, emissive: 0xffffff, emissiveMap: t.body, emissiveIntensity: .06 }), 'cloth'), head: fx3(M({ side: THREE.DoubleSide, map: t.head, normalMap: HU.tex.n.h, roughness: L.wet ? .3 : .58, emissive: 0xffffff, emissiveMap: t.head, emissiveIntensity: .07 }), 'skin'), lash: M({ map: HU.tex.lash, alphaTest: .35, side: THREE.DoubleSide, roughness: .8 }), hair: fx3(M({ color: 0xc8beba, map: hairTex(), alphaTest: .42, alphaToCoverage: true, side: THREE.DoubleSide, roughness: L.wet ? .3 : .72 }), 'hair') }
}
/* ---- 首から胸の服：体と頭の継ぎ目をおおう、なめらかな面。座標で形を決めるので、絵の貼り合わせに左右されない ---- */
const YOKE = { NT: 72, NS: 24, Z: [0.1068, 0.1118, 0.1125, 0.1131, 0.1137, 0.1146, 0.1155, 0.1166, 0.1179, 0.1191, 0.1204, 0.1216, 0.1226, 0.0907], R: 'HAvvCrAKdQpHCi8KLQpACmYKnArgCjALjAvvC1MMsAwLDVcNmg3WDRsOeA7xDm4PKgv5CrgKewpNCjUKMwpHCm0KowrnCjgLlAv3C1wMuQwSDVsNnA3XDRwOeQ7tDmYPTwsUC8wKjApeCkYKRgpbCoIKuQr+ClALrQsRDHUM0QwlDWoNpg3eDSMOfg7uDmEPgQs7C+kKpgp4CmIKYwp6CqMK3AoiC3YL1Qs7DJ8M+AxEDYINtg3rDS8Oig7/DnMPtAtkCwwLyAqbCocKiwqkCs8KCQtRC6cLCQxyDNkMLQ1sDaANyw36DT8Omw4YD5EP1wuHCzAL7grFCrQKuwrWCgMLPguIC98LRAyzDBwNaA2ZDcEN5Q0PDlEOrQ4rD6AP6QuiC1QLGQv0CucK8QoPCz0LeQvDCxoMgQzzDFsNnw3EDeINAA4jDmEOuw4yD5oP8gu5C3gLRwspCyELLgtOC30LuQsBDFYMuQwnDYkNxw3oDf8NGA41Dm0Owg4wD48P/AvRC58LeAtiC2ALcAuSC8IL/AtBDJAM6gxLDaMN3g3/DRMOJw5ADmsOqw4ND2oPCwztC8kLrguhC6QLuAvcCwwMRAyDDMoMGQ1qDbUN6w0LDh4OKQ44DkwObw6zDgIPHwwMDPcL6AvjC+wLBQwsDF0MkgzLDAkNSw2ODcwN+Q0RDhwOHg4eDhoOJA5EDm8OOgwxDCcMIwwoDDgMVwyEDLcM6AwZDU4Nhg2+DfMNFQ4gDhwOEA78DeQN1g3bDe0NXgxbDFoMXwxtDIUMqwzhDBsNRg1vDZwNzA38DSoORg5JDjgOHA7zDcgNpA2UDZgNhwyJDI4MmwyxDNEMAA0+DX0Npg3KDfMNHg5JDnMOjg6TDoQOZQ43DgQOzw2qDZ8NtQy5DMMM1gzzDBwNUQ2SDdMNAg4pDlIOew6jDssO6Q74DvsO8A7YDrQOgA5YDkYO5AzqDPgMEQ02DWgNow3mDScOXg6NDrkO4Q4IDzAPUw9vD4cPlw+fD5kPiA99D34PFA0cDS0NTA16DbUN+A0/DoQOwQ71DiIPTA9zD5wPxQ/uDxUQOBBVEGkQexCSEKkQQw1MDWENhg2+DQUOUQ6aDuEOHw9TD4MPrg/WDwAQMRBjEJEQuxDiEAQRJRFJEWkRbw15DZENvA3/DVIOog7oDisPZw+aD8kP9g8fEEsQgBC2EOQQDhE3EV4RhxGyEdYRlw2jDb0N6w0zDooO1w4ZD1kPkg/BD+4PGhBFEHIQpRDYEAcRMxFdEYYRshHgEQYSuw3IDeMNEA5TDqQO7Q4uD20PoA/LD/QPHhBKEHgQqBDXEAURMhFfEYwRuBHjEQYS2w3oDQMOLg5pDq4O8w41D28PnA/AD+UPDRA5EGcQlBC/EOgQERE8EWwRmBG1EckR9g0EDh8OSA58DrcO9w40D2cPiw+nD8cP7A8UED8QZRCGEKIQuxDWEPYQEhEQEQgRDA4cDjgOYA6ODr8O9Q4oD08PaA99D5YPsQ/OD+kP/A8DEAEQ+A/oD9EPtA+DD1gPHg4vDk0Ocg6WDrgO3w4DDxsPKA8zDz4PRQ9HD0UPOQ8bD+gOpg5WDvANhw0mDeEMKg4+DlwOdQ6FDpUOqg65Dr4OvQ65Dq4OmA58DlsOLg7qDYgNDQ2CDOoLWgvnCp4KMQ5DDlkOXQ5WDlQOUg5KDjkOJg4PDu0Nvw2NDVYNEA2tDCsMkAvqCkcKtAlICQUJMQ48DkAOLg4UDv0N5A3EDZ8NeQ1ODRoN3gyeDFsMBAyQC/8KXAq1CRoJlgg7CAcILQ4vDhwO9A3IDZ0Nbg07DQUNzQyTDFIMDAzDC3cLGAucCgoKbQnTCEkI2weWB3cHJg4hDvYNuA16DT0N/Ay6DHYMMAzpC54LUQsBC7AKTQrRCUUJtQgtCLcHXQcrBx4HFg4GDssNfA0vDeIMlAxFDPYLpgtVCwMLsApcCggKpAktCawIKwi0B1AHBgfiBt4GAg7jDZwNRA3qDJIMOAzfC4cLLwvYCoEKKgrUCX8JHQmtCDcIxAddBwYHyQawBrEG+A3FDXINEg2vDE0M6wuLCywLzwpzChkKwAlpCRMJtQhMCOAHeQcdB9IGoQaQBpIG/Q20DVIN6Qx/DBYMrgtIC+UKhAomCsoJcAkZCcQIaAgFCKIHRAfxBrAGigZ+BoAGAw6sDT0NzAxcDO0LgQsYC7IKTwrwCZMJOQniCI4INQjXB3kHIwfYBqAGggZ5BnsGAQ6kDTANugxHDNULZgv7CpMKMArPCXMJGAnCCG4IFwi8B2QHEgfNBp8GhgZ+BoAG/Q2hDSsNtQw/DM0LXQvxCokKJQrFCWgJDgm3CGQIDQi0B10HDgfMBqEGiwaEBoYGAQ6kDTANugxHDNULZgv7CpMKMArPCXMJGAnCCG4IFwi8B2QHEgfNBp8GhgZ+BoAGAw6sDT0NzAxcDO0LgQsYC7IKTwrwCZMJOQniCI4INQjXB3kHIwfYBqAGggZ5BnsG/Q20DVIN6Qx/DBYMrgtIC+UKhAomCsoJcAkZCcQIaAgFCKIHRAfxBrAGigZ+BoAG+A3FDXINEg2vDE0M6wuLCywLzwpzChkKwAlpCRMJtQhMCOAHeQcdB9IGoQaQBpIGAg7jDZwNRA3qDJIMOAzfC4cLLwvYCoEKKgrUCX8JHQmtCDcIxAddBwYHyQawBrEGFg4GDssNfA0vDeIMlAxFDPYLpgtVCwMLsApcCggKpAktCawIKwi0B1AHBgfiBt4GJg4hDvYNuA16DT0N/Ay6DHYMMAzpC54LUQsBC7AKTQrRCUUJtQgtCLcHXQcrBx4HLQ4vDhwO9A3IDZ0Nbg07DQUNzQyTDFIMDAzDC3cLGAucCgoKbQnTCEkI2weWB3cHMQ48DkAOLg4UDv0N5A3EDZ8NeQ1ODRoN3gyeDFsMBAyQC/8KXAq1CRoJlgg7CAcIMQ5DDlkOXQ5WDlQOUg5KDjkOJg4PDu0Nvw2NDVYNEA2tDCsMkAvqCkcKtAlICQUJKg4+DlwOdQ6FDpUOqg65Dr4OvQ65Dq4OmA58DlsOLg7qDYgNDQ2CDOoLWgvnCp4KHg4vDk0Ocg6WDrgO3w4DDxsPKA8zDz4PRQ9HD0UPOQ8bD+gOpg5WDvANhw0mDeEMDA4cDjgOYA6ODr8O9Q4oD08PaA99D5YPsQ/OD+kP/A8DEAEQ+A/oD9EPtA+DD1gP9g0EDh8OSA58DrcO9w40D2cPiw+nD8cP7A8UED8QZRCGEKIQuxDWEPYQEhEQEQgR2w3oDQMOLg5pDq4O8w41D28PnA/AD+UPDRA5EGcQlBC/EOgQERE8EWwRmBG1EckRuw3IDeMNEA5TDqQO7Q4uD20PoA/LD/QPHhBKEHgQqBDXEAURMhFfEYwRuBHjEQYSlw2jDb0N6w0zDooO1w4ZD1kPkg/BD+4PGhBFEHIQpRDYEAcRMxFdEYYRshHgEQYSbw15DZENvA3/DVIOog7oDisPZw+aD8kP9g8fEEsQgBC2EOQQDhE3EV4RhxGyEdYRQw1MDWENhg2+DQUOUQ6aDuEOHw9TD4MPrg/WDwAQMRBjEJEQuxDiEAQRJRFJEWkRFA0cDS0NTA16DbUN+A0/DoQOwQ71DiIPTA9zD5wPxQ/uDxUQOBBVEGkQexCSEKkQ5AzqDPgMEQ02DWgNow3mDScOXg6NDrkO4Q4IDzAPUw9vD4cPlw+fD5kPiA99D34PtQy5DMMM1gzzDBwNUQ2SDdMNAg4pDlIOew6jDssO6Q74DvsO8A7YDrQOgA5YDkYOhwyJDI4MmwyxDNEMAA0+DX0Npg3KDfMNHg5JDnMOjg6TDoQOZQ43DgQOzw2qDZ8NXgxbDFoMXwxtDIUMqwzhDBsNRg1vDZwNzA38DSoORg5JDjgOHA7zDcgNpA2UDZgNOgwxDCcMIwwoDDgMVwyEDLcM6AwZDU4Nhg2+DfMNFQ4gDhwOEA78DeQN1g3bDe0NHwwMDPcL6AvjC+wLBQwsDF0MkgzLDAkNSw2ODcwN+Q0RDhwOHg4eDhoOJA5EDm8OCwztC8kLrguhC6QLuAvcCwwMRAyDDMoMGQ1qDbUN6w0LDh4OKQ44DkwObw6zDgIP/AvRC58LeAtiC2ALcAuSC8IL/AtBDJAM6gxLDaMN3g3/DRMOJw5ADmsOqw4ND2oP8gu5C3gLRwspCyELLgtOC30LuQsBDFYMuQwnDYkNxw3oDf8NGA41Dm0Owg4wD48P6QuiC1QLGQv0CucK8QoPCz0LeQvDCxoMgQzzDFsNnw3EDeINAA4jDmEOuw4yD5oP1wuHCzAL7grFCrQKuwrWCgMLPguIC98LRAyzDBwNaA2ZDcEN5Q0PDlEOrQ4rD6APtAtkCwwLyAqbCocKiwqkCs8KCQtRC6cLCQxyDNkMLQ1sDaANyw36DT8Omw4YD5EPgQs7C+kKpgp4CmIKYwp6CqMK3AoiC3YL1Qs7DJ8M+AxEDYINtg3rDS8Oig7/DnMPTwsUC8wKjApeCkYKRgpbCoIKuQr+ClALrQsRDHUM0QwlDWoNpg3eDSMOfg7uDmEPKgv5CrgKewpNCjUKMwpHCm0KowrnCjgLlAv3C1wMuQwSDVsNnA3XDRwOeQ7tDmYP' };
function yokeAt(t, s) { /* t=0 が正面。s=0 が首もと、1 がすそ側 */
  const A = YOKE.A || (YOKE.A = new Uint16Array(Uint8Array.from(atob(YOKE.R), c => c.charCodeAt(0)).buffer)), n = YOKE.NT, m = YOKE.NS, D = Math.PI / 180;
  t = ((t % 6.283185) + 6.283185) % 6.283185; const a = Math.abs(t > Math.PI ? t - 6.283185 : t) / D, b0 = a < 90 ? -30 : -12, ed = b0 + (33 - b0) * Math.exp(-(((a - 90) / 36) ** 4)), rg = 69 + 3 * Math.cos(a * D), e = (rg + (ed - rg) * s) * D;
  const x = t / 6.283185 * n, i = Math.floor(x) % n, fx = x - Math.floor(x), y = clamp(s * (m - 1), 0, m - 1.001), j = y | 0, fy = y - j, q = (u, v) => A[(u % n) * m + v] / 20000, r = (q(i, j) * (1 - fx) + q(i + 1, j) * fx) * (1 - fy) + (q(i, j + 1) * (1 - fx) + q(i + 1, j + 1) * fx) * fy;
  return new THREE.Vector3(Math.sin(t) * Math.cos(e) * r, 1.3 + Math.sin(e) * r, -.06 + Math.cos(t) * Math.cos(e) * r)
}
function yokeN(t, s) { const h = .012, u = yokeAt(t + h, s).sub(yokeAt(t - h, s)), v = yokeAt(t, Math.min(1, s + h * 2)).sub(yokeAt(t, Math.max(0, s - h * 2))); return v.cross(u).normalize() }
function skinNear(P) { /* いちばん近い体の点と同じ動きにする */
  const src = YOKE.src || (YOKE.src = ['body', 'head'].map(k => { const g = HU.geo[k], p = g.attributes.position, l = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > .84 && y < (k === 'head' ? 1.475 : 2) && Math.abs(p.getX(i)) < .3) l.push(i) } return { g, l } })), J = [], Wt = [];
  for (let v = 0; v < P.length; v += 3) { const best = []; for (const { g, l } of src) { const a = g.attributes.position.array; for (const i of l) { const x = a[i * 3] - P[v], y = a[i * 3 + 1] - P[v + 1], z = a[i * 3 + 2] - P[v + 2], d = x * x + y * y + z * z; if (best.length < 5 || d < best[4][0]) { best.push([d, g, i]); best.sort((p, q) => p[0] - q[0]); if (best.length > 5) best.pop() } } }
    const W0 = {}; for (const [d, g, i] of best) { const f = 1 / (d + 1e-4), si = g.attributes.skinIndex, sw = g.attributes.skinWeight; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > 0) { const b = si.getComponent(i, k); W0[b] = (W0[b] || 0) + w * f } } }
    const e = Object.entries(W0).sort((a, b) => b[1] - a[1]).slice(0, 4), t = e.reduce((a, b) => a + b[1], 0); for (let k = 0; k < 4; k++) { J.push(e[k] ? +e[k][0] : 0); Wt.push(e[k] ? e[k][1] / t : 0) } }
  return [J, Wt]
}
/* すその境目では、下の体と同じ向きの陰影にして線を消す */
function blendN(g) { const b = HU.geo.body, bp = b.attributes.position, bn = b.attributes.normal, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const f = smooth(.55, .92, u.getY(i) / 6); if (!f) continue; let x = 0, y = 0, z = 0; for (let j = 0; j < bp.count; j++) { const d = (bp.getX(j) - p.getX(i)) ** 2 + (bp.getY(j) - p.getY(i)) ** 2 + (bp.getZ(j) - p.getZ(i)) ** 2; if (d < .0016) { const w = 1 / (d + 6e-5); x += bn.getX(j) * w; y += bn.getY(j) * w; z += bn.getZ(j) * w } } const l = Math.hypot(x, y, z) || 1; n.setXYZ(i, lerp(n.getX(i), x / l, f), lerp(n.getY(i), y / l, f), lerp(n.getZ(i), z / l, f)) } }
/* ---- 顔立ち：同じ骨組みのまま、目・鼻・あごの形を人ごとに少し変える ---- */
const FACE = { s: { nose: .2, tip: .0035, ex: .07, ey: .2, jaw: .05, chin: .0055 }, h: { nose: .22, tip: .0025, ex: .06, ey: .14, jaw: .1, chin: .001 }, m: { nose: .12, tip: .002, ex: .03, ey: .08, jaw: .03, chin: .002 } };
function faceGeo(src, key, f) { const K = 'fg_' + key + f; if (HU[K]) return HU[K]; const g = new THREE.BufferGeometry(); for (const k in src.attributes) g.setAttribute(k, src.attributes[k]); g.setIndex(src.index); const p = src.attributes.position.clone(), c = FACE[f] || FACE.h, bell = (d, r) => { const q = clamp(1 - d / r, 0, 1); return q * q * (3 - 2 * q) };
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < 1.47) continue; const sg = Math.sign(x), X0 = x, Y0 = y;
    if (z > .02) { const w = bell(Math.hypot(x / .9, (Y0 - 1.579) * 1.05), .034) * smooth(.036, .05, z); x -= x * c.nose * w; z -= c.tip * w; const e = bell(Math.hypot(Math.abs(X0) - .0303, Y0 - 1.6125), .03) * smooth(.012, .026, z); x += (Math.abs(X0) - .0303) * sg * c.ex * e; y += (Y0 - 1.6125) * c.ey * e }
    const j = smooth(1.585, 1.525, Y0) * smooth(1.485, 1.505, Y0) * smooth(-.06, .0, z); x *= 1 - c.jaw * j; const h = smooth(1.54, 1.512, Y0) * smooth(1.488, 1.504, Y0) * smooth(.01, .035, z); y += c.chin * h; p.setXYZ(i, x, y, z) }
  g.setAttribute('position', p); return HU[K] = g }
/* スカートの下は、ズボンではなく細い脚（黒いタイツ） */
function slimGeo() { if (HU.slim) return HU.slim; const src = HU.geo.body, g = new THREE.BufferGeometry(); for (const k in src.attributes) g.setAttribute(k, src.attributes[k]); g.setIndex(src.index); const p = src.attributes.position.clone(), bin = {}, key = (x, y) => Math.sign(x) * (1 + Math.round(y * 25)); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); if (y > .7 || Math.abs(x) > .3) continue; const b = bin[key(x, y)] || (bin[key(x, y)] = [9, -9, 9, -9]); b[0] = Math.min(b[0], x); b[1] = Math.max(b[1], x); b[2] = Math.min(b[2], p.getZ(i)); b[3] = Math.max(b[3], p.getZ(i)) }
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y > .68 || y < .085 || Math.abs(x) > .3) continue; const b = bin[key(x, y)], cx = (b[0] + b[1]) / 2, cz = (b[2] + b[3]) / 2, r = lerp(.033, .05, smooth(.12, .32, y)), k = Math.min(1, r * 2 / Math.max(.02, b[1] - b[0])), kz = Math.min(1, r * 2.15 / Math.max(.02, b[3] - b[2])), w = smooth(.085, .115, y) * (1 - smooth(.5, .68, y)); p.setX(i, lerp(x, cx + (x - cx) * k, w)); p.setZ(i, lerp(z, cz + (z - cz) * kz, w)) }
  g.setAttribute('position', p); return HU.slim = g }
/* ---- 前髪：根もとは濃く、毛先は細くとがって透ける ---- */
function fringeTex() { return HU.tex.fringe || (HU.tex.fringe = (() => { const t = ctex(1024, 512, (g, w, h) => { let sd = 11; const R = (a, b) => { sd = (sd * 16807) % 2147483647; return a + (b - a) * sd / 2147483647 }; const lock = (x, x2, len, wd, v, a) => { const n = 14, L = [], Q = []; for (let i = 0; i <= n; i++) { const k = i / n, cx = lerp(x, x2, k * k), ww = wd * (k < .5 ? 1 : 1 - ((k - .5) / .5) ** 1.35) + .15; L.push([cx - ww, k * len]); Q.unshift([cx + ww, k * len]) } const gr = g.createLinearGradient(0, 0, 0, len); gr.addColorStop(0, `rgba(${v + 6},${v + 2},${v},${a})`); gr.addColorStop(.72, `rgba(${v + 6},${v + 2},${v},${a})`); gr.addColorStop(1, `rgba(${v + 6},${v + 2},${v},${a * .35})`); g.fillStyle = gr; g.beginPath(); [...L, ...Q].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.fill() };
    const cl = []; for (let x = -10; x < w + 20;) { const s = R(16, 40); cl.push([x, s, R(.7, .99)]); x += s }
    for (const [x, s, l] of cl) { const c = x + s / 2 + R(-9, 9); for (let i = 0; i < 26; i++) { const o = R(-.62, .62) * s; lock(x + s / 2 + o, c + o * R(.12, .55), h * l * R(.84, 1), R(1.1, 2.9), R(0, 1) < .2 ? R(60, 88) | 0 : R(26, 54) | 0, R(.8, 1)) } }
    for (let i = 0; i < 150; i++) { const x = R(0, w); lock(x, x + R(-26, 26), h * R(.7, 1), R(.5, .95), R(24, 60) | 0, .8) } }); t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; return t })()) }
function fringeGeo(bob) { const K = 'fr' + (bob ? 1 : 0); if (HU[K]) return HU[K]; const P = [], N = [], U = [], A4 = [], J = [], W0 = [], I = [], H_ = HU.bi['Head'], C = { y: 1.628, z: -.052 }, rx = .088, ry = .119, rz = .118;
  [.35, .8, 1.25].forEach((lay, l) => { const nu = 48, nv = 22, b = P.length / 3; for (let i = 0; i <= nu; i++) { const q = i / nu * 2 - 1, f = q * 1.02, a = Math.abs(f), k = 1.02 + lay * .03 + Math.sin(q * 23 + l * 2) * .0025, end = lerp(1.6175 + l * .003, bob ? 1.566 : 1.557, smooth(.62, 1, a)); for (let j = 0; j <= nv; j++) { const s = j / nv, sp = Math.sin(f), cp = Math.cos(f); let x, y, z, ce = 1, se = 0; if (s < .5) { const e = (1 - s / .5) * 1.5; ce = Math.cos(e); se = Math.sin(e); x = sp * ce * rx * k; z = C.z + cp * ce * rz * k; y = C.y + se * ry * k } else { const u = (s - .5) / .5; x = sp * rx * k * (1 + .05 * u * a); z = C.z + cp * rz * k - .006 * u * u; y = lerp(C.y, end, u) } P.push(x, y, z); const n = Math.hypot(sp * ce, se, cp * ce) || 1; N.push(sp * ce / n, se / n, cp * ce / n); U.push(i / nu * (.9 + l * .07) + l * .37, 1 - s); A4.push(1, 1, 1, (1 - smooth(.8, 1, Math.abs(q)) * (.55 + .45 * (1 - s))) * smooth(0, .12, s + .04)); J.push(H_, 0, 0, 0); W0.push(1, 0, 0, 0); if (i < nu && j < nv) { const v = b + i * (nv + 1) + j; I.push(v, v + 1, v + nv + 1, v + 1, v + nv + 2, v + nv + 1) } } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(A4, 4)); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W0, 4)); g.setIndex(I); return HU[K] = g }
function garmentGeo(kind) {
  const K = 'gar_' + kind; if (HU[K]) return HU[K]; const parts = {}, V3 = THREE.Vector3;
  const grid = (m, nu, nv, f) => { const o = parts[m] || (parts[m] = { P: [], U: [], C: [], I: [] }), b = o.P.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [p, u, v, c] = f(i / nu, j / nv); o.P.push(p.x, p.y, p.z); o.U.push(u, v); o.C.push(c, c, c); if (i < nu && j < nv) { const q = b + i * (nv + 1) + j; o.I.push(q, q + 1, q + nv + 1, q + 1, q + nv + 2, q + nv + 1) } } };
  const lift = (t, s, d) => yokeAt(t, s).addScaledVector(yokeN(t, s), d), warp = u => { const q = u * 2 - 1; return Math.sign(q) * Math.pow(Math.abs(q), 1.5) * Math.PI }, fall = s => .0042 - .0026 * smooth(.6, .97, s) - .006 * smooth(.985, 1, s);
  const cr = t => 1 - .28 * Math.exp(-((Math.abs(t) - 1.5) ** 2) / .2);
  if (kind === 'crew') {
    grid('cloth', 96, 26, (u, v) => { const t = warp(u), s = .02 + v * .98; return [lift(t, s, fall(s)), t * 2.6, s * 6, 1 - .4 * Math.exp(-(((s - .1) / .05) ** 2))] });
    /* 丸首：リブ編みの、厚みのある輪 */
    grid('rib', 120, 14, (u, v) => { const t = warp(u), a = v * 6.283185, c = lift(t, .05, .0045), n = yokeN(t, .05), g = yokeAt(t, .1).sub(yokeAt(t, .02)).normalize(); return [c.addScaledVector(g, Math.cos(a) * .008).addScaledVector(n, Math.sin(a) * .0036), t * 22, v, .8 + .2 * Math.max(0, Math.sin(a))] })
  } else {
    const tipY = 1.262, topY = 1.452, vx = y => .066 * clamp((y - tipY) / (topY - tipY), 0, 1) ** .92;
    const cut = t => { t = Math.abs(t); if (t > 1.45) return .1; let s = .1; for (; s < .985; s += .004) { const p = yokeAt(t, s); if (p.x >= vx(p.y) - 1e-4 && (p.y < topY || t > .3)) break } return s }, memo = {}, ct = t => { const k = Math.abs(t).toFixed(4); return memo[k] ?? (memo[k] = cut(t)) };
    /* 白いブラウス */
    grid('white', 90, 26, (u, v) => { const t = (u * 2 - 1) * 1.5, s = .02 + v * .93; const p0 = yokeAt(t, s), e = Math.abs(p0.x) / Math.max(.004, vx(p0.y)), p = lift(t, s, .0026 - .02 * smooth(1.4, 2, p0.y > topY ? 0 : e)); return [p, p.x * 20, p.y * 20, 1 - .42 * smooth(.45, 1.02, e) - .2 * smooth(1.36, 1.42, p.y)] });
    grid('white', 2, 16, (u, v) => { const s = .16 + v * .6, p = lift(0, s, .0038); p.x = (u - .5) * .016; return [p, u, v * 4, u === .5 ? 1 : .8] });
    for (const s of [.36, .56]) { const c = lift(0, s, .005), n = yokeN(0, s); grid('btn', 12, 2, (u, v) => { const a = u * 6.283185, p = c.clone().add(new V3(Math.cos(a) * .0042 * v, Math.sin(a) * .0042 * v, 0)).addScaledVector(n, v < 1 ? .0014 : 0); p.z -= Math.sin(a) * v * .0042 * n.y / Math.max(.3, n.z); return [p, 0, 0, 1.5] }) }
    /* カーディガン */
    grid('cloth', 128, 22, (u, v) => { const t = warp(u), a = ct(t), s = a + (1 - a) * v; return [lift(t, s, fall(s) + .0028 * (1 - smooth(.6, .95, s))), t * 2.6, s * 6, 1 - .45 * Math.exp(-(((s - .27) / .1) ** 2)) * smooth(.2, .5, Math.abs(t))] });
    /* 前立て：Vの縁から、まっすぐすそへ */
    const edge = []; for (let i = 0; i <= 40; i++) { const y = lerp(topY - .01, tipY, i / 40), x = vx(y); let lo = null, bd = 9; for (let t = 0; t < 1.6; t += .02) for (let s = .06; s < .99; s += .02) { const p = yokeAt(t, s), d = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z < -.05 ? .01 : 0); if (d < bd) { bd = d; lo = [t, s] } } edge.push(lift(lo[0], lo[1], .0085).setX(x).setY(y)) }
    for (let q = 0; q < 2; q++) for (let i = 1; i < 40; i++) edge[i].z = (edge[i - 1].z + edge[i].z * 2 + edge[i + 1].z) / 4;
    for (const q of [1, -1]) grid('rib', 40, 4, (u, v) => { const p = edge[Math.round(u * 40)].clone(), k = v - .28; p.x = Math.max(0, p.x + k * .017) * q; p.y += k * .006; p.z -= Math.abs(v - .5) ** 2 * .014 + (k > 0 ? k * .004 : 0); return [p, v * 5, u * 8, v === 0 ? .6 : 1] });
    const zf = y => { const x = clamp((1.3 - y) / .4 * 13, 0, 12.99), i = x | 0; return lerp(YOKE.Z[i], YOKE.Z[i + 1], x - i) };
    grid('rib', 4, 36, (u, v) => { const y = lerp(tipY + .008, .925, v), k = u - .5; return [new V3(k * .026, y, zf(y) + .0075 - k * k * .016), u * 5, v * 14, Math.abs(k) > .4 ? .6 : 1] });
    for (let i = 0; i < 5; i++) { const y = lerp(tipY - .012, .95, i / 4), z = zf(y) + .009; grid('btn', 16, 3, (u, v) => { const a = u * 6.283185, r = .0068 * v; return [new V3(Math.cos(a) * r, y + Math.sin(a) * r, z + (v < 1 ? .0022 - (v < .5 ? .0008 : 0) : -.001)), 0, 0, v < .5 ? .6 : 1] }) }
    /* 丸襟：左右一枚ずつ、先はまるく。首もとで立ち、胸に寝る */
    for (const q of [1, -1]) {
      const W0 = t => { const a = .5, e = t < a ? Math.sqrt(Math.max(0, 1 - ((a - t) / a) ** 2)) : 1; return .055 + .225 * e * (1 - .12 * smooth(1.5, 3, t)) }, F = (u, v, d) => { const t = .035 + u ** 1.4 * (Math.PI - .035), w = W0(t), s = .02 + (w - .02) * v; return [lift(q * t, s, .0045 + .024 * smooth(1.6, 2.6, t) + d + .0085 * Math.sin(Math.min(1, v * 1.25) * Math.PI * .9) * .75), s, t] };
      grid('white', 56, 12, (u, v) => { const [p] = F(u, v, .0035); return [p, p.x * 20, p.y * 20, 1.0 - .16 * Math.exp(-(((v - .9) / .035) ** 2)) - .2 * (1 - smooth(0, .22, v))] });
      grid('white', 56, 1, (u, v) => { const [p] = F(u, 1, .0035 - v * .006); return [p, p.x * 20, p.y * 20, .72] })
    }
  }
  const out = {}; for (const k in parts) { const o = parts[k], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(o.U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(o.C, 3)); { /* 裏返った面を表へ：左右で陰影が変わらないように */ const c = new V3(0, 1.3, -.06), A = new V3(), B = new V3(), C = new V3(), n = new V3(); if (k !== 'rib') for (let i = 0; i < o.I.length; i += 3) { A.fromArray(o.P, o.I[i] * 3); B.fromArray(o.P, o.I[i + 1] * 3); C.fromArray(o.P, o.I[i + 2] * 3); n.copy(B).sub(A).cross(C.clone().sub(A)); A.sub(c); if (B.fromArray(o.P, o.I[i] * 3).y < 1.3) A.set(0, 0, 1); if (n.dot(A) < 0) { const q = o.I[i + 1]; o.I[i + 1] = o.I[i + 2]; o.I[i + 2] = q } } }
    g.setIndex(o.I); g.computeVertexNormals();
    if (k === 'cloth') blendN(g);
    const [J, w] = skinNear(o.P); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(w, 4)); out[k] = g }
  return HU[K] = out
}
function knitTex(rib) { const k = 'knit' + (rib ? 1 : 0); return HU.tex[k] || (HU.tex[k] = (() => { const t = ctex(128, 128, (g, w, h) => { g.fillStyle = '#e9e9e9'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = Math.random() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},.07)`; g.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6) } if (rib) for (let x = 0; x < w; x += 32) { const r = g.createLinearGradient(x, 0, x + 32, 0); r.addColorStop(0, 'rgba(0,0,0,.5)'); r.addColorStop(.35, 'rgba(0,0,0,0)'); r.addColorStop(.7, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = r; g.fillRect(x, 0, 32, h) } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t })()) }
/* 服の色：体の絵と同じ計算でそろえる */
function clothCol(L, base = [150, 153, 158], top = true) { const hx = s => s.length === 4 ? [1, 2, 3].map(i => parseInt(s[i] + s[i], 16)) : [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); let c = base.slice(); if (top && L.lift) c = c.map(v => 255 - (255 - v) * (255 - 102) / 255); if (top && L.top) { const m = hx(L.top); c = c.map((v, i) => v * m[i] / 255) } if (L.tint) { const m = hx(L.tint); c = c.map((v, i) => v * m[i] / 255) } if (L.wet) c = c.map((v, i) => v * (.55 + .45 * [20, 34, 46][i] / 255)); return new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace) }
function garment(v, H) {
  const L = LOOKS[v] || {}, kind = L.face === 's' ? 'blouse' : 'crew', geo = garmentGeo(kind), g = new THREE.Group();
  for (const k in geo) { const c = k === 'white' ? clothCol(L, [226, 226, 222], false) : k === 'btn' ? clothCol(L, [44, 46, 58], false) : clothCol(L); if (k === 'rib') c.multiplyScalar(.93);
    const m = new THREE.SkinnedMesh(geo[k], fx3(new THREE.MeshStandardMaterial({ color: c, map: k === 'btn' ? null : knitTex(k === 'rib'), vertexColors: true, metalness: 0, roughness: k === 'btn' ? .35 : L.wet ? .35 : .88, emissive: c, emissiveIntensity: .06, side: THREE.DoubleSide }), 'cloth')); m.bind(H.skel, new THREE.Matrix4()); m.frustumCulled = false; m.userData.shared = true; g.add(m) }
  return g
}
/* ---- 1体つくる。原点は足もと、正面は +Z ---- */
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
class Human extends THREE.Group {
  constructor(v = 'girl') {
    super(); const R = this.R = rigOf(v); this.bones = R.bones.map(b => { const o = new THREE.Bone(); o.name = b[0]; o.position.set(b[2], b[3], b[4]); o.quaternion.set(b[5], b[6], b[7], b[8]); return o }); this.rest = R.bones.map(b => b.slice(2));
    this.hip = new THREE.Group(); const r = R.root; this.hip.position.set(r[0], r[1], r[2]); this.hip.quaternion.set(r[3], r[4], r[5], r[6]); this.hip.scale.setScalar(.01); this.add(this.hip);
    R.bones.forEach((b, i) => (b[1] < 0 ? this.hip : this.bones[b[1]]).add(this.bones[i])); this.B = {}; this.bones.forEach(b => this.B[b.name] = b);
    this.updateMatrixWorld(true); this.skel = new THREE.Skeleton(this.bones); this.parts = {};
    for (const k of ['body', 'head', 'lash', 'hair']) { const m = new THREE.SkinnedMesh(k === 'hair' ? hairGeo('normal') : k === 'lash' ? R.geo.opacity || HU.geo.opacity : R.geo[k], null); m.bind(this.skel, new THREE.Matrix4()); m.frustumCulled = false; m.userData.shared = true; this.add(m); this.parts[k] = m }
    this.phase = 0; this.clip = 'idle'; this.t = Math.random() * 3; this.pose = null; this.lookAtP = null; this.blinkT = 2; this.setLook(v)
  }
  setLook(v) {
    if (this.v === v) return; this.v = v; const L = this.L = LOOKS[v] || {}; if (this.mats) Object.values(this.mats).forEach(m => m.dispose()); this.mats = humanMats(v); for (const k in this.parts) this.parts[k].material = this.mats[k];
    this.parts.hair.geometry = hairGeo(L.hair || 'normal'); const cs = this.R !== HU; this.parts.hair.visible = !L.bun && !cs; this.parts.lash.visible = !L.noface && (!cs || !!this.R.geo.opacity); const sk = !(cs || L.top || L.black || L.gown); if (sk && !this.skirt) { const m = this.skirt = new THREE.SkinnedMesh(skirtGeo(), MAT.skirt || (MAT.skirt = new THREE.MeshStandardMaterial({ color: 0x151b30, roughness: .95, side: THREE.DoubleSide, emissive: 0x070a14, emissiveIntensity: .35 }))); m.bind(this.skel, new THREE.Matrix4()); m.frustumCulled = false; m.userData.shared = true; this.add(m) } if (this.skirt) this.skirt.visible = sk; if (this.R === HU) this.parts.body.geometry = sk ? slimGeo() : HU.geo.body;
    if (this.hs) { this.remove(this.hs); this.hs.traverse(o => o.material && o.material.dispose()); this.hs = null } if (this.R === HU) { const f = L.face || 'h'; this.parts.head.geometry = faceGeo(HU.geo.head, 'head', f); this.parts.lash.geometry = faceGeo(HU.geo.opacity, 'lash', f);
      if (!L.bun) { const st = L.hair || 'normal', G = this.hs = new THREE.Group(), bs = this.mats.hair, add = (g, m, r) => { const o = new THREE.SkinnedMesh(g, m); o.bind(this.skel, new THREE.Matrix4()); o.frustumCulled = false; o.userData.shared = true; o.renderOrder = r; G.add(o) }, sm = map => { const o = { color: bs.color.clone(), map, transparent: true, depthWrite: false, alphaTest: .03, side: THREE.DoubleSide }; return L.black ? new THREE.MeshBasicMaterial(o) : fx3(new THREE.MeshStandardMaterial({ ...o, roughness: bs.roughness, metalness: 0 }), 'hair') };
        if (st !== 'up') add(this.parts.hair.geometry, sm(hairTex()), 1); if (st === 'normal' || st === 'bob') { const c = sm(fringeTex()); c.vertexColors = true; add(fringeGeo(st === 'bob'), c, 2) } this.add(G) } }
    if (this.gar) { this.remove(this.gar); this.gar.traverse(o => o.material && o.material.dispose()); this.gar = null } if (!L.black && this.R === HU) this.add(this.gar = garment(v, this));
    if (this.gown) { this.remove(this.gown); this.gown = null }
    if (L.gown || L.smock) { const pts = (L.smock ? [[.185, 1.03], [.215, .9], [.235, .7], [.25, .5]] : [[.15, 1.2], [.175, 1.08], [.215, .95], [.235, .7], [.27, .4], [.3, .1]]).map(p => new THREE.Vector2(...p)); const g = new THREE.LatheGeometry(pts, 60); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + Math.sin(a * 9) * .05 * (1.15 - p.getY(i)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * .9 - .01) } g.computeVertexNormals(); this.gown = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: L.smock ? L.tint ? 0x6f716b : 0xa39b88 : 0x8f938c, roughness: .95, side: THREE.DoubleSide })); this.add(this.gown) }
    for (const s of ['L', 'R']) this.B[s + 'Eye'].scale.setScalar(L.noface ? .01 : 1)
  }
  applyClip(name, ph, mask, w = 1) {
    const a = HU.anim[name], n = a.n, f = ((ph % 1) + 1) % 1 * n, i0 = f | 0, i1 = (i0 + 1) % n, k = f - i0, nb = HU.body.length, Q = a.q;
    for (let b = 0; b < nb; b++) {
      const bi = HU.body[b]; if (mask && !mask(HU.bones[bi][0])) continue; const o = (i0 * nb + b) * 4, p = (i1 * nb + b) * 4;
      _q.set(Q[o] / 32767, Q[o + 1] / 32767, Q[o + 2] / 32767, Q[o + 3] / 32767).slerp(_q2.set(Q[p] / 32767, Q[p + 1] / 32767, Q[p + 2] / 32767, Q[p + 3] / 32767), k).normalize(); if (w < 1) this.bones[bi].quaternion.slerp(_q, w); else this.bones[bi].quaternion.copy(_q)
    }
    if (!mask) { const r0 = a.r[i0], r1 = a.r[i1]; this.hip.position.set(a.len ? 0 : lerp(r0[0], r1[0], k), lerp(r0[1], r1[1], k) * (this.R.hk || 1), 0); this.hip.quaternion.set(r0[3], r0[4], r0[5], r0[6]).slerp(_q2.set(r1[3], r1[4], r1[5], r1[6]), k) }
  }
  /* 体の向きを基準に、骨をまわす */
  turn(name, ax, ang) { const b = this.B[name]; b.parent.getWorldQuaternion(_q); this.getWorldQuaternion(_q2); _v.set(...ax).applyQuaternion(_q2); _q3.setFromAxisAngle(_v, ang); const w = _q.clone().multiply(b.quaternion).premultiply(_q3); b.quaternion.copy(_q.invert().multiply(w)); b.updateMatrixWorld(true) }
  aim(name, child, dx, dy, dz, w = 1) { const b = this.B[name], c = this.B[child]; b.updateWorldMatrix(true, true); b.getWorldPosition(_v); c.getWorldPosition(_v2); _v2.sub(_v).normalize(); this.getWorldQuaternion(_q2); const d = new THREE.Vector3(dx, dy, dz).normalize().applyQuaternion(_q2); const dq = new THREE.Quaternion().setFromUnitVectors(_v2, d); if (w < 1) dq.slerp(_q3.identity(), 1 - w); b.parent.getWorldQuaternion(_q); const nw = _q.clone().multiply(b.quaternion).premultiply(dq); b.quaternion.copy(_q.invert().multiply(nw)); b.updateMatrixWorld(true) }
  shift(name, dx, dy, dz) { const b = this.B[name], r = this.rest[this.bones.indexOf(b)]; b.parent.getWorldQuaternion(_q); this.getWorldQuaternion(_q2); _v.set(dx, dy, dz).multiplyScalar(100).applyQuaternion(_q2).applyQuaternion(_q.invert()); b.position.set(r[0] + _v.x, r[1] + _v.y, r[2] + _v.z) }
  /* 毎フレーム：歩き＋ポーズ＋表情＋視線 */
  tick(dt, o = {}) {
    const L = this.L, B = this.B; this.t += dt;
    if (o.move) { const c = o.move > 2 ? 'run' : L.limp || o.limp ? 'hurt' : o.move > 1.15 ? 'walk' : 'slow'; this.clip = c; this.phase += o.move * dt / HU.anim[c].len / (this.scale.y || 1) * (o.rev ? -1 : 1); this.applyClip(c, this.phase) }
    else if (o.pose === 'crouch') this.applyClip('crouch', Math.abs((this.t * .12) % 2 - 1) * .9); else this.applyClip('idle', this.t / HU.anim.idle.d);
    this.bones.forEach((b, i) => { if (i >= 14 && i < 42) { const r = this.rest[i]; b.position.set(r[0], r[1], r[2]); b.quaternion.set(r[3], r[4], r[5], r[6]) } });
    this.updateMatrixWorld(true); const p = o.pose;
    if (p === 'phone') { this.applyClip('phone', Math.abs((this.t * .1) % 2 - 1) * .8, n => /Clavicle|UpperArm|Forearm|Hand|Finger/.test(n)); for (let f = 1; f < 5; f++) for (const n of ['', '1', '2']) this.B['R Finger' + f + n]?.rotateZ(.5); this.updateMatrixWorld(true); this.turn('Neck', [1, 0, 0], .2); this.turn('Head', [1, 0, 0], .22); if (!this.ph3) this.makePhone(); this.ph3.visible = true } else if (this.ph3) this.ph3.visible = false;
    if (p === 'reach' || p === 'rush') { const s = Math.sin(this.t * 9) * .08; for (const [k, sg] of [['L', 1], ['R', -1]]) { this.aim(k + ' UpperArm', k + ' Forearm', sg * .22, -.08 + s * sg, 1); this.aim(k + ' Forearm', k + ' Hand', -sg * .08, .1 - s * sg, 1); this.aim(k + ' Hand', k + ' Finger2', 0, .35, 1); this.claw(k, .5) } if (p === 'rush') { this.turn('Spine1', [1, 0, 0], .25); this.turn('Head', [1, 0, 0], -.3) } }
    if (L.old && p !== 'rush') { this.turn('Spine', [1, 0, 0], .2); this.turn('Spine1', [1, 0, 0], .2); this.turn('Neck', [1, 0, 0], .02); this.turn('Head', [1, 0, 0], -.3) }
    if (p === 'crouch') { this.turn('Neck', [1, 0, 0], .45); this.turn('Head', [1, 0, 0], .5) }
    if (p === 'wall') { this.turn('Spine', [1, 0, 0], .1); this.turn('Neck', [1, 0, 0], .15); this.turn('Head', [1, 0, 0], .35); const bump = Math.max(0, Math.sin(this.t * 1.7)) ** 8; this.turn('Spine1', [1, 0, 0], -bump * .1) }
    if (this.gown) { const r = o.move > 2 ? 1 : 0; this.gown.scale.set(1 + r * .12, 1, 1 + r * .75) }
    if (p === 'crawl') this.crawl(o);
    if (p === 'hang') { for (const [k, sg] of [['L', 1], ['R', -1]]) { const s = Math.sin(this.t * 1.3 + sg) * .06; this.aim(k + ' UpperArm', k + ' Forearm', sg * .28 + s, 1, .15); this.aim(k + ' Forearm', k + ' Hand', sg * .05, 1, .25 + s); this.claw(k, .35) } }
    if (p === 'peek') { this.turn('Spine', [0, 0, 1], -.16); this.turn('Neck', [0, 0, 1], -.22); this.aim('L UpperArm', 'L Forearm', .5, -.25, .7); this.aim('L Forearm', 'L Hand', .75, .75, .3); this.claw('L', .6) }
    if (L.long) { for (const k of ['L', 'R']) { for (const [n, m] of [['Forearm', 1.45], ['Hand', 1.5]]) { const b = B[k + ' ' + n], r = this.rest[HU.bi[k + ' ' + n]]; b.position.set(r[0] * m, r[1] * m, r[2] * m) } this.claw(k, .3) } const r = this.rest[HU.bi['Head']]; B['Head'].position.set(r[0] * 1.7, r[1] * 1.7, r[2] * 1.7); this.turn('Neck', [1, 0, 0], .3); this.turn('Head', [1, 0, 0], .3); this.turn('Head', [0, 0, 1], Math.sin(this.t * .7) * .25) }
    if (o.after) o.after(this); if (L.kid) B['Head'].scale.setScalar(1.28); else if (B['Head'].scale.x !== 1) B['Head'].scale.setScalar(1);
    if (L.tilt) { this.turn('Neck', [0, 0, 1], L.tilt * .45); this.turn('Head', [0, 0, 1], L.tilt * .75) }
    if (o.look || (L.look && this.lookAtP)) this.lookTo(this.lookAtP, o.lookMax || 1.25);
    /* 表情 */
    this.updateMatrixWorld(true); const jaw = Math.max(L.jaw || 0, o.jaw || 0); if (jaw) { this.turn('MJaw', [1, 0, 0], jaw); }
    if (L.smile) { /* 笑いすぎている顔：口角だけが高く、目は笑わない */ const q = L.smile * (1 + Math.sin(this.t * .7) * .06); this.shift('LMouthCorner', .009 * q, .0125 * q, -.0045 * q); this.shift('RMouthCorner', -.0085 * q, .0105 * q, -.0045 * q); this.shift('LCheek', .001 * q, .004 * q, .003 * q); this.shift('RCheek', -.001 * q, .004 * q, .003 * q); this.shift('LEyeBlinkTop', 0, .0022, 0); this.shift('REyeBlinkTop', 0, .0022, 0); this.shift('LEyeBlinkBottom', 0, -.0012, 0); this.shift('REyeBlinkBottom', 0, -.0012, 0) }
    const wide = L.eyes === 'wide' || L.eyes === 'white' || o.jaw; this.blinkT -= dt; if (this.blinkT < -.12) this.blinkT = rnd(2, 5); if (wide) { this.shift('LEyeBlinkTop', 0, .0025, 0); this.shift('REyeBlinkTop', 0, .0025, 0) } else if (this.blinkT < 0 && !L.eyes && !L.noface) { this.shift('LEyeBlinkTop', 0, -.008, .002); this.shift('REyeBlinkTop', 0, -.008, .002) }
  }
  /* お辞儀：腰から曲げ、首はまっすぐ。両手は体の前で重ねたまま */
  bow(b) {
    /* この骨組みは脚が背骨の下についているので、曲げたぶん脚を戻し、足を床に残す */
    this.updateMatrixWorld(true); if (b > 0) { const f0 = this.B['L Foot'].getWorldPosition(new THREE.Vector3()); this.turn('Spine', [1, 0, 0], b * .36); for (const k of ['L Thigh', 'R Thigh']) if (this.B[k].parent.name !== 'Pelvis') this.turn(k, [1, 0, 0], -b * .36); const f1 = this.B['L Foot'].getWorldPosition(new THREE.Vector3()); this.hip.position.y += (f0.y - f1.y) / this.scale.y; this.updateMatrixWorld(true) }
    this.turn('Spine1', [1, 0, 0], b * .24); this.turn('Spine2', [1, 0, 0], b * .12); this.turn('Neck', [1, 0, 0], b * .12); this.turn('Head', [1, 0, 0], b * .1);
    for (const [k, q] of [['L', 1], ['R', -1]]) { this.aim(k + ' UpperArm', k + ' Forearm', q * .13, -1, .1 + b * .28); this.aim(k + ' Forearm', k + ' Hand', -q * .66, -.95, .78 - b * .16); this.aim(k + ' Hand', k + ' Finger2', -q * .45, -1, .1) }
  }
  makePhone() {
    const hd = this.B['R Hand'], a = hd.getWorldPosition(new THREE.Vector3()), b = this.B['R Finger2'].getWorldPosition(new THREE.Vector3()), e = this.B['Head'].getWorldPosition(new THREE.Vector3());
    const V = vendParts(), m = this.ph3 = new THREE.Group(), cn = new THREE.Mesh(V.can, new THREE.MeshStandardMaterial({ map: V.lab(10), roughness: .35, metalness: .3, emissive: 0xffffff, emissiveMap: V.lab(10), emissiveIntensity: .05 })); cn.userData.shared = true; cn.position.y = -.066; cn.rotation.y = Math.PI / 2; cn.scale.set(1.22, 1.08, 1.22); m.add(cn);
    m.position.copy(b).lerp(a, .1); const dir = e.clone().sub(m.position).normalize(); m.position.addScaledVector(dir, .04); m.rotation.set(.16, 0, -.1); const s = this.getWorldScale(new THREE.Vector3()).x; m.scale.setScalar(s); m.updateMatrixWorld(true); hd.attach(m)
  }
  claw(k, a) { for (let f = 1; f < 5; f++) { const b = this.B[`${k} Finger${f}`]; if (b) { this.B[`${k} Finger${f}1`].rotateZ(-a); this.B[`${k} Finger${f}2`].rotateZ(-a) } } }
  lookTo(p, max) { if (!p) return; this.updateMatrixWorld(true); _v.set(p.x, p.y ?? 1.56, p.z); const h = this.B['Head'].getWorldPosition(new THREE.Vector3()); const d = _v.sub(h); this.getWorldQuaternion(_q2); d.applyQuaternion(_q2.invert()); const yaw = clamp(Math.atan2(d.x, d.z), -max, max), pit = clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)), -.6, .7); this.turn('Neck', [0, 1, 0], yaw * .4); this.turn('Head', [0, 1, 0], yaw * .6); const ax = [Math.cos(yaw), 0, -Math.sin(yaw)]; this.turn('Head', ax, pit) }
  crawl(o) {
    this.phase += (o.crawlV || 0) * dt60; const ph = this.phase * 6.283; this.hip.position.set(0, .4 + Math.abs(Math.sin(ph)) * .02, -.25);
    this.updateMatrixWorld(true); this.aim('Spine', 'Neck', Math.sin(ph) * .08, .3, 1); this.aim('Neck', 'Head', 0, .25, 1); this.turn('Head', [1, 0, 0], -.15 + Math.sin(this.t * 2) * .05); this.turn('Head', [0, 0, 1], Math.sin(this.t * 1.1) * .35);
    for (const [k, sg] of [['L', 1], ['R', -1]]) { const s = Math.sin(ph + (sg > 0 ? 0 : Math.PI)), l = Math.max(0, Math.cos(ph + (sg > 0 ? 0 : Math.PI))) * .12; this.aim(k + ' UpperArm', k + ' Forearm', sg * .75, -.55 + l, .35 + s * .45); this.aim(k + ' Forearm', k + ' Hand', -sg * .1, -1, .3 + s * .3); this.aim(k + ' Hand', k + ' Finger2', sg * .3, -.12, 1); this.aim(k + ' Thigh', k + ' Calf', sg * .5, -.75, .25 - s * .4); this.aim(k + ' Calf', k + ' Foot', sg * .05, -.12, -1); this.aim(k + ' Foot', k + ' Toe0', 0, -.35, -1) }
  }
}
let dt60 = .016;

/* ================= 寮生（すれ違う人） ================= */
const GIRL = { mesh: null, tex: {}, state: 'wait', x: .5, z: 0, speed: .95, stepAcc: 0, variant: 'girl' };
function girlTexture(v) {
  if (GIRL.tex[v]) return GIRL.tex[v];
  const src = IM[v] || IM.girl || IM.mado; const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; GIRL.tex[v] = t; return t
}
function makeGirl() {
  const geo = new THREE.PlaneGeometry(1, 1, 2, 12); geo.userData.base = geo.attributes.position.array.slice();
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ transparent: true, alphaTest: .45, side: THREE.DoubleSide, emissive: 0x2a2a2a }));
  m.renderOrder = 2; return m
}
/* 歩きのアニメーション：脚を左右に振り、上半身を少し揺らす */
function walkDeform(m, phase, amt) {
  const geo = m.geometry, b = geo.userData.base, p = geo.attributes.position.array; if (!b) return;
  for (let i = 0; i < p.length; i += 3) {
    const y = b[i + 1], x = b[i]; const leg = clamp((-.02 - y) / .48, 0, 1), torso = clamp((y + .02) / .52, 0, 1);
    const side = x < -.1 ? -1 : x > .1 ? 1 : 0;
    p[i] = x + Math.sin(phase) * .045 * leg * leg * amt + Math.sin(phase * .5 + 1) * .012 * torso * amt + side * Math.abs(Math.sin(phase)) * .008 * leg * amt;
    p[i + 1] = y + (leg > 0 ? -Math.abs(Math.cos(phase)) * .012 * leg * amt : 0);
  }
  geo.attributes.position.needsUpdate = true
}
function setGirl(v, h = 1.6) { GIRL.h = h; const k = h / 1.6; GIRL.mesh.setLook(v); GIRL.mesh.scale.setScalar(k); GIRL.mesh.rotation.set(0, 0, 0); GIRL.mesh.visible = true; GIRL.yaw = 0 }
function person(v, sc = 1) { const m = new Human(v); m.scale.setScalar(sc); m.rotation.order = 'YXZ'; m.lookAtP = P3; return m }
const P3 = { x: 0, y: 1.56, z: 0 };

/* ================= プレイヤー ================= */
const SMAX = 7.5; /* 走れる秒数（従来5の1.5倍） */
const P = { x: 7, z: HW, yaw: Math.PI / 2, pitch: 0, bob: 0, dist: 0, stepAcc: 0, entered: false, speed: 1.85, moving: 0, stamina: SMAX, tired: false, runK: 0, foot: 1 };
const STX1 = -7 - ST.n * ST.run, STX2 = STX1 - ST.land; /* 踊り場の両端 */
function inside(x, z, L) {
  if (W.lobby) return lobbyIn(x, z);
  const M = .3, W2 = HW - M, z1 = -L - CW; /* M：壁から体までの余白 */
  if (x >= -W2 && x <= W2 && z >= z1 + M && z <= CW - M) return true;
  if (x >= -W2 && x <= (P.entered ? 8 + CW - M : 7.8) && z >= M && z <= CW - M) return true;
  if (P.entered && x >= 8 + M && x <= 8 + CW - M && (W.side > 0 ? z >= M && z <= 11 : z <= CW - M && z >= -8)) return true;
  if (z >= z1 + M && z <= -L - M && x <= W2 && x >= (W.stairW ? STX2 + M : -5 - CW + M)) return true;
  if (W.stairW) return x >= STX2 + .42 && x <= STX1 - .42 && z <= z1 + M + .01 && z >= z1 - ST.n2 * ST.run2 - 1.8; /* 踊り場から下へ続く段 */
  return x >= -5 - CW + M && x <= -5 - M && z <= -L - M && z >= -L - 11
}

/* ================= 異変 ================= */
/* tier 1:気づきやすい 2:ふつう 3:気づきにくい  danger:近づくと襲われる */
const DEATH = {
  vend: ['', 'Something inside the vending machine took your hand.'],
  foot: ['scare', 'The footsteps stopped right in front of you.'], knock: ['mado_face', 'The door opened from the inside.'], dark: ['tenjo_face', 'The dark caught up with you.'],
  hair: ['tenjo_face', 'You weren’t looking up.'], girl: ['girl_scare', 'You touched the girl from Room 208.'], ceiling: ['long_face', 'She was above you the whole time.'], hand: ['nozoki', 'An arm reached out of the gap.'],
  stain: ['long_face', 'You should not have stepped on that stain.'], puddle: ['girl_scare', 'Something in the black water grabbed your foot.'], box: ['nozoki', 'Someone was inside the box.'], shadow: ['tenjo_face', 'The shadow was standing right behind you.'],
  door: ['mado_face', 'You got too close to the open door.'], ryobo: ['ryobo_face', '“My knees don’t hurt anymore.”'], doll: ['girl_scare', 'The doll was already at your feet.'], kid: ['girl_scare', '“Play with me.” A small hand took hold of you.'], peek: ['girl_scare', 'It was waiting around the corner all along.'], crawl: ['crawl_face', 'You should not have looked away.'], tall: ['tall_face', 'You looked up, and met its eyes.'], hang: ['girl_scare', 'Hands came down from directly above.'], follow: ['girl_scare', 'You turned around. She was there.'], can: ['scare', 'You reached for the can. Something reached for you.'], self: ['girl_scare', 'It turned around. It had my face.'], mate: ['girl_scare', 'No one is awake after lights-out.'], lamp: ['scare', 'You weren’t looking up.'], row: ['girl_scare', 'They all turned at once.']
};
function randDoor(f) { const l = W.doors.filter(f || (() => true)); return pick(l) }
/* 触れたらアウトになる物を登録 */
function spriteMesh(name, h) { const m = makeGirl(); const t = girlTexture(name); m.material.map = t; m.material.emissiveMap = t; m.material.needsUpdate = true; m.scale.set(h * t.image.width / t.image.height, h, 1); m.userData.h = h; return m }
/* 廊下の角で壁を抜けないように追う */
function chaseStep(o, v, dt) { const turn = o.z < -.5 && P.z > -.5, far = !turn && o.x < 8.4 && P.x > 8 && (P.z > CW || P.z < 0), tx = turn ? clamp(P.x, -1.3, 1.3) : far ? 9 : P.x, tz = turn ? .6 : far ? HW : P.z, dx = tx - o.x, dz = tz - o.z, l = Math.hypot(dx, dz) || 1; o.x += dx / l * Math.min(l, v * dt); o.z += dz / l * Math.min(l, v * dt); return Math.hypot(P.x - o.x, P.z - o.z) }
/* 間合いに入ると、一瞬の間のあと走ってくる */
function lunge(S, dt, o) {
  if (S.x === undefined) S.x = 0; const m = S.m, d = Math.hypot(P.x - S.x, P.z - S.z);
  if (!S.lg) { if (!P.entered || d > o.r) return false; S.lg = 1; S.lt = 0; if (AC) { SFX.sting(.65); SFX.bang(.35, spatial(S.x, S.z).pan) } if (o.look) m.setLook(o.look) }
  S.lt += dt; let v = 0; if (S.lt > o.wind) { v = o.v; if (chaseStep(S, v, dt) < .62) { die(o.kind); return true } S.sa = (S.sa || 0) + v * dt; if (S.sa > .95) { S.sa = 0; if (AC) { const s = spatial(S.x, S.z); SFX.step(1.3 * s.vol, s.pan) } } }
  m.position.set(S.x, 0, S.z); m.rotation.set(0, Math.atan2(P.x - S.x, P.z - S.z), 0); m.updateMatrixWorld(true); m.tick(dt, v ? { move: o.crawl ? 0 : v, pose: o.crawl ? 'crawl' : 'rush', crawlV: v } : { pose: o.crawl ? 'crawl' : null, jaw: .5 }); if (S.sh) S.sh.position.set(S.x, S.sh.position.y, S.z); if (S.tt) { S.tt.x = S.x; S.tt.z = S.z } return true
}
function touchable(x, z, r, kind) { const t = { x, z, r, kind, on: true }; W.touch.push(t); return t }
const ANOM = [
  /* --- 照明 --- */
  { id: 'light_off', name: 'One light is out', tier: 3, setup() { pick(W.lights.slice(2, -2)).set(0) } },
  { id: 'flicker', name: 'A light is flickering', tier: 2, setup(S) { S.li = pick(W.lights.slice(2, -2)); S.t = 0 }, update(S, dt) { S.t -= dt; if (S.t <= 0) { const on = Math.random() < .55; S.li.set(on ? 1 : rnd(0, .15)); S.t = rnd(.17, .5); if (!on && AC) { const s = spatial(S.li.x, S.li.z); SFX.crackle(s.pan) } } } },
  { id: 'dim', name: 'The lights are dim and bluish', tier: 1, setup() { W.lights.forEach(l => { l.color(0x6f8fff); l.base = 1.5; l.set(1) }) } },
  { id: 'light_red', name: 'One light is red', tier: 2, setup() { const l = pick(W.lights.slice(2, -2)); l.color(0xff2a18); l.tube.material = l.tube2.material = new THREE.MeshBasicMaterial({ color: 0xff5040 }) } },
  { id: 'light_swing', name: 'A light is swinging', tier: 2, setup(S) { S.li = pick(W.lights.slice(2, -2)); S.t = 0; S.c = 0 }, update(S, dt) { S.t += dt; const a = Math.sin(S.t * 2.1) * .22; S.li.g.position.set(0, 0, 0); S.li.g.rotation.x = 0; const p = S.li; p.g.children.forEach(c => { if (c.userData.oy === undefined) { c.userData.oy = c.position.y; c.userData.oz = c.position.z } c.position.z = c.userData.oz + Math.sin(a) * (2.6 - c.userData.oy) * .6 }); S.c -= dt; if (S.c <= 0 && AC) { S.c = 1.5; const s = spatial(p.x, p.z); if (s.d < 8) SFX.creak(s.pan, .5) } } },
  { id: 'chase', name: 'The lights go out one by one, toward you', tier: 1, danger: 'dark', setup(S) { S.front = -W.L - 3; S.wait = 1.8 }, update(S, dt) { if (!P.entered) return; S.wait -= dt; if (S.wait > 0) return; const nf = S.front + dt * (S.v = Math.min(3.3, (S.v || 1.4) + dt * .9)); W.lights.forEach(l => { if (l.z < nf && l.v > 0) { l.set(0); if (AC) { const s = spatial(l.x, l.z); SFX.click(s.pan) } } }); S.front = nf; S.lv = clamp(1 - (P.z - S.front) / 6, 0, 1); if (S.front > P.z - .3 && P.z < 0) die('dark') } },
  { id: 'exit_off', name: 'The exit sign is dark', tier: 2, cfg(C) { C.exitOff = true } },
  /* --- ドア --- */
  { id: 'door_open', name: 'A door is slightly open', tier: 2, setup() { randDoor().open(-.38) } },
  { id: 'door_hand', name: 'A hand is sticking out of a door', tier: 1, danger: 'hand', setup(S) { const d = randDoor(); d.open(-.22); S.d = d; const hm = new THREE.MeshLambertMaterial({ color: 0xd9d2c6, emissive: 0x222222 }); for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(.012, .07, 4, 6), hm); f.rotation.z = Math.PI / 2; f.position.set(.88, 1.2 - i * .035, .03); d.pivot.add(f) } S.tt = touchable(d.x + (d.side < 0 ? .45 : -.45), d.z, .75, 'hand') }, update(S, dt) { if (Math.abs(P.z - S.d.z) < 2.4) { S.a = Math.min(1, (S.a || 0) + dt * 2.2); S.d.open(-.22 - S.a * .7); S.tt.r = .75 + S.a * .5 } } },
  { id: 'door_all', name: 'Every door is open', tier: 1, setup() { W.doors.forEach(d => d.open(-rnd(.15, .45))) } },
  { id: 'door_red', name: 'One door is red', tier: 1, cfg(C) { const n = pick([202, 203, 204, 205, 206]); C.doorOpt = { [n]: { red: true } } } },
  { id: 'door_creep', name: 'A door opens as you approach', tier: 1, danger: 'door', setup(S) { S.d = randDoor(d => d.z < -5 && d.z > -18); S.a = 0 }, update(S, dt) { const dz = Math.abs(P.z - S.d.z); if (dz < 4.5 && S.a > -1.2) { const was = S.a; S.a = Math.max(-1.2, S.a - dt * (dz < 2.6 ? 3.4 : .5)); S.d.open(S.a); if (was === 0 && AC) { const s = spatial(S.d.x, S.d.z); SFX.creak(s.pan, 1) } } if (dz < 1 && S.a < -.6 && Math.abs(P.x - S.d.x) < 1.9) die('door') } },
  { id: 'plate_wrong', name: 'A room number is wrong', tier: 3, cfg(C) { const n = pick([203, 204, 205, 206]); C.doorOpt = { [n]: { plate: pick(['404', '2O' + (n % 10), String(n + 100), '444']) } } } },
  { id: 'plate_name', name: 'One nameplate says HONJO, your own name', tier: 2, fav: 3, cfg(C) { C.doorOpt = { [pick([201, 202, 203, 204, 205, 206, 207])]: { name: 'HONJO' } } } },
  { id: 'plate_208', name: 'Every room is 208', tier: 2, cfg(C) { C.doorOpt = {}; [201, 202, 203, 204, 205, 206, 207].forEach(n => C.doorOpt[n] = { plate: '208', name: '' }) } },
  { id: 'plate_swap', name: 'Rooms 203 and 205 have swapped numbers', tier: 3, cfg(C) { C.doorOpt = { 203: { plate: '205', name: NAMES[205] }, 205: { plate: '203', name: NAMES[203] } } } },
  { id: 'peephole', name: 'A peephole glows red', tier: 3, cfg(C) { const n = pick([202, 203, 204, 205, 206, 207]); C.doorOpt = { [n]: { eye: true } } } },
  { id: 'mail_eyes', name: 'Eyes are watching from a mail slot', tier: 2, setup(S) { const d = randDoor(d => d.z < -4); const em = new THREE.MeshBasicMaterial({ color: 0xe8e2d8 }), pm = new THREE.MeshBasicMaterial({ color: 0x110000 });[-.05, .05].forEach(o => { const e = new THREE.Mesh(new THREE.CircleGeometry(.014, 10), em); e.position.set(.43 + o, .9, .03); d.pivot.add(e); const p = new THREE.Mesh(new THREE.CircleGeometry(.006, 8), pm); p.position.set(.43 + o, .9, .032); d.pivot.add(p) }) } },
  { id: 'knob_rattle', name: 'A doorknob rattles', tier: 2, setup(S) { S.d = randDoor(d => d.z < -4); S.t = 1 }, update(S, dt) { S.t -= dt; const lv = S.d.pivot.children[2]; if (S.t <= 0) { S.t = rnd(1.4, 2.6); S.r = .8; if (AC) { const s = spatial(S.d.x, S.d.z); SFX.rattle && SFX.rattle(s.vol, s.pan) } } S.r = Math.max(0, (S.r || 0) - dt); lv.rotation.z = Math.sin(performance.now() / 25) * S.r * .5 } },
  { id: 'room208', name: 'Light leaks from empty Room 208', tier: 3, cfg(C) { C.doorOpt = { 208: { lit: true } } }, setup(S) { S.t = 1 }, update(S, dt) { S.t -= dt; if (S.t <= 0) { S.t = 3; const d = W.doors.find(d => d.num === 208); if (d && AC) { const s = spatial(d.x, d.z); if (s.d < 9) SFX.static_(s.pan, 1.5) } } } },
  { id: 'breath208', name: 'Breathing from Room 208', tier: 2, setup(S) { S.t = 0 }, update(S, dt) { S.t -= dt; const d = W.doors.find(d => d.num === 208); if (d && S.t <= 0 && AC) { const s = spatial(d.x, d.z); if (s.d < 7) { SFX.breath(s.pan, s.vol * 1.3); S.t = 3.2 } } } },
  { id: 'knock', name: 'Something knocks from inside a door', tier: 1, danger: 'knock', setup(S) { S.d = randDoor(d => d.z < -6); S.t = 1.5; S.k = 0; S.sh = 0 }, update(S, dt) { S.t -= dt; S.sh = Math.max(0, S.sh - dt * 5); S.d.leaf.position.x = .43 + (Math.random() - .5) * S.sh * .02; if (S.t <= 0) { S.k++; S.t = S.k > 5 ? 1.0 : 1.9; const n = S.k > 5 ? 3 : 2; for (let i = 0; i < n; i++)setTimeout(() => { if (G.an && G.an.id === 'knock' && G.state === 'play' && AC) { const s = spatial(S.d.x, S.d.z); SFX.knock(Math.min(1.2, s.vol * (1 + S.k * .08)), s.pan); S.sh = 1 } }, i * 190) } if (S.k >= 2 && Math.abs(P.z - S.d.z) < 1.5) die('knock') } },
  { id: 'phone', name: 'A phone rings behind a door', tier: 2, setup(S) { S.d = randDoor(d => d.z < -4); S.t = 1 }, update(S, dt) { S.t -= dt; if (S.t <= 0 && AC) { S.t = 3; const s = spatial(S.d.x, S.d.z); const t = AC.currentTime; for (let i = 0; i < 18; i++) { tone(t + i * .056, .09, { f: i % 2 ? 1080 : 1330, vol: .075 * s.vol, pan: s.pan, wet: .4 }); tone(t + i * .056, .05, { f: i % 2 ? 2710 : 3340, vol: .02 * s.vol, pan: s.pan, wet: .4 }) } } } },
  { id: 'extra_door', name: 'There is a door that should not exist', tier: 2, setup() { const d = makeDoor('', -1, -9.6, { name: '', plate: '　' }); d.leaf.material = MAT.dark; world.add(d.g) } },
  /* --- 物 --- */
  { id: 'poster_x', name: 'A notice says something else', tier: 2, cfg(C) { C.posterX = pick([1, 2, 3]) } },
  { id: 'poster_up', name: 'A notice is upside down', tier: 3, cfg(C) { C.posterUpside = pick([1, 2, 3]) } },
  { id: 'poster_gone', name: 'The notices are gone', tier: 3, cfg(C) { C.postersGone = true } },
  { id: 'board_fall', name: 'The notice board has fallen', tier: 2, cfg(C) { C.boardFallen = true } },
  { id: 'ext_gone', name: 'The fire extinguisher is gone', tier: 3, setup() { W.ext.visible = false } },
  { id: 'ext_floor', name: 'The fire extinguisher lies in the middle of the hall', tier: 2, setup() { W.ext.position.set(rnd(-.3, .3), .085, rnd(-6, -16)); W.ext.rotation.z = Math.PI / 2 } },
  { id: 'alarm_blue', name: 'The alarm lamp is blue', tier: 3, cfg(C) { C.alarmBlue = true } },
  { id: 'trash_tip', name: 'The trash can is knocked over', tier: 3, cfg(C) { C.trashTipped = true } },
  { id: 'slip_turn', name: 'The sandals face the other way', tier: 3, setup() { if (W.slipMain) W.slipMain.rotation.y = -Math.PI / 2 } },
  { id: 'slip_gone', name: 'The sandals are gone', tier: 3, cfg(C) { C.noSlip = true } },
  { id: 'slip_many', name: 'Sandals are all over the hallway', tier: 1, cfg(C) { C.slipMany = true } },
  { id: 'slip_208', name: 'Sandals in front of empty Room 208', tier: 3, setup() { const d = W.doors.find(d => d.num === 208); if (d) W.putSlip(.92 + DX, d.z, -Math.PI / 2) } },
  { id: 'umbrella', name: 'A wet umbrella leans on the wall', tier: 3, setup(S) { const d = randDoor(d => d.z < -4); const x = d.x + (d.side < 0 ? .1 : -.1), z = d.z + .62; const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.z = d.side < 0 ? -.18 : .18; g.add(new THREE.Mesh(new THREE.ConeGeometry(.07, .75, 8), new THREE.MeshLambertMaterial({ color: 0x1b2433 })).translateY(.45)); g.add(new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .25, 6), MAT.metal).translateY(.92)); world.add(g); world.add(floorDecal(TX.blob, .45, .35, x, z, .55, 0, 0x203040)); S.x = x; S.z = z; S.t = 0 }, update(S, dt) { S.t -= dt; if (S.t <= 0 && AC) { S.t = rnd(.5, 1.2); const s = spatial(S.x, S.z); if (s.d < 5) SFX.drip(s.vol, s.pan) } } },
  { id: 'exit_red', name: 'The exit sign is red', tier: 2, cfg(C) { C.exitRed = true } },
  { id: 'exit_mirror', name: 'The exit sign is mirrored', tier: 3, cfg(C) { C.exitMirror = true } },
  { id: 'clock_spin', name: 'The clock hands are spinning', tier: 2, setup(S) { S.m = 0 }, update(S, dt) { S.m += dt * 40; if (W.clockTex) drawClock(W.clockTex, HN(G.count) + Math.floor(S.m / 60), S.m % 60) } },
  { id: 'clock_444', name: 'The clock reads 4:44', tier: 3, setup() { if (W.clockTex) drawClock(W.clockTex, 4, 44) } },
  { id: 'clock_gone', name: 'The clock is gone', tier: 3, cfg(C) { C.noClock = true } },
  { id: 'vend_red', name: 'The vending machine glows red', tier: 2, cfg(C) { C.vend = 'red' } },
  { id: 'vend_off', name: 'The vending machine is dark', tier: 2, cfg(C) { C.vend = 'off' } },
  { id: 'clock_diff', name: 'The clock does not match the patrol card', tier: 3, setup() { if (W.clockTex) drawClock(W.clockTex, HN(G.count + 4), 0) } },
  { id: 'card_23', name: 'Every hour on the patrol card is 11 PM', tier: 2, setup() { W.tally.o.all23 = true; W.tally.redraw() } },
  { id: 'vm_sold', name: 'The vending machine is sold out', tier: 2, cfg(C) { C.vendO = { sold: 1 } } },
  { id: 'vm_name', name: 'Every drink is named SAKI', tier: 2, cfg(C) { C.vendO = { mode: 'name' } } },
  { id: 'vm_price', name: 'Every drink costs 444 yen', tier: 3, cfg(C) { C.vendO = { price: 444 } } },
  { id: 'vm_blood', name: 'Every drink is dark red', tier: 2, cfg(C) { C.vendO = { mode: 'blood' } } },
  { id: 'vm_gone', name: 'The vending machine is gone', tier: 2, setup() { W.vend.g.visible = false; W.vend.L.intensity = 0 } },
  { id: 'vm_turn', name: 'The vending machine faces the wall', tier: 1, setup() { const g = W.vend.g; g.rotation.y = Math.PI / 2; g.position.x -= .78; W.vend.L.intensity = .5; W.vend.L.position.z = .8; W.vend.pool.visible = false } },
  { id: 'vm_drop', name: 'A can drops, but no one bought it', tier: 2, setup(S) { S.t = -1 }, update(S, dt) { const d = Math.hypot(P.x - 1.2 - DX, P.z + 4.03); if (S.t < 0) { if (d < 2.6 && P.entered) { S.t = 0; if (AC) SFX.gatan(1.7, spatial(1.2 + DX, -4.03).pan); S.c = new THREE.Mesh(VG.can, VG.m01 || new THREE.MeshLambertMaterial({ color: 0x6e1f16 })); S.c.userData.shared = true; S.c.rotation.x = Math.PI / 2; S.c.visible = false; world.add(S.c) } return } S.t += dt; W.vend.flap.rotation.x = -.06 - Math.max(0, Math.sin(clamp((S.t - .2) * 3, 0, Math.PI))) * .7; const k = clamp((S.t - .5) / 1.6, 0, 1); S.c.visible = k > 0; S.c.position.set(1.22 + DX - (1 - (1 - k) ** 2) * .9, .16 - Math.min(1, k * 6) * .13, -4.0); S.c.rotation.y = -k * 14 } },
  { id: 'vm_face', name: 'Someone is inside the vending machine', tier: 1, danger: 'vend', cfg(C) { C.vendO = { inside: 1 } }, setup(S) { S.m = new Human('girl_stare'); S.m.lookAtP = P3; S.m.position.set(0, -.36, .4); W.vend.g.add(S.m); touchable(1.1 + DX, -4.03, .72, 'vend') }, update(S, dt) { S.m.updateMatrixWorld(true); S.m.tick(dt, { look: 1 }); const d = Math.hypot(P.x - 1.1 - DX, P.z + 4.03); if (d < 3 && S.m.v !== 'girl_smile') { S.m.setLook('girl_smile'); if (AC) SFX.crackle(spatial(1.2 + DX, -4).pan) } } },
  { id: 'vm_hand', name: 'An arm sticks out of the vending machine', tier: 1, danger: 'vend', setup(S) { S.m = new Human('girl_reach'); S.m.position.set(.12, -1.06, .57); W.vend.g.add(S.m); W.vend.flap.rotation.x = -1.15; touchable(1.0 + DX, -4.03, .8, 'vend') }, update(S, dt) { const m = S.m, b = Math.sin(m.t * 1.6) * .1; m.updateMatrixWorld(true); m.tick(dt, {}); m.aim('R UpperArm', 'R Forearm', .1, -.16, 1); m.aim('R Forearm', 'R Hand', .1 + b, .34, 1); m.aim('R Hand', 'R Finger2', b * 2, .5, 1); m.claw('R', .25 + Math.sin(m.t * 5) * .2); m.aim('L UpperArm', 'L Forearm', .1, -1, 0); m.aim('L Forearm', 'L Hand', 0, -1, 0) } },
  { id: 'vm_side', name: 'Someone stands in the gap beside the vending machine', tier: 1, danger: 'vend', girl: { absent: true }, setup(S) { W.vend.bin.visible = false; S.m = new Human('girl_wall'); S.m.lookAtP = P3; S.m.position.set(.74, 0, .34); S.m.rotation.y = Math.PI; W.vend.g.add(S.m); touchable(1.15 + DX, -3.29, .8, 'vend') }, update(S, dt) { S.m.updateMatrixWorld(true); S.m.tick(dt, { pose: 'wall' }) } },
  { id: 'can_roll', name: 'A can rolls toward you', tier: 2, danger: 'can', setup(S) { S.t = 0; S.go = 0; S.m = new THREE.Mesh(new THREE.CylinderGeometry(.033, .033, .12, 12), new THREE.MeshLambertMaterial({ color: 0xc23a2a })); S.m.rotation.z = Math.PI / 2; S.m.position.set(.1, .033, -W.L + 1); world.add(S.m); S.tt = touchable(.1, -W.L + 1, .3, 'can') }, update(S, dt) { if (!P.entered) return; if (!S.go) { S.go = 1; if (AC) { SFX.bang(.25, 0) } } if (S.m.position.z < P.z - .4) { S.m.position.z += dt * 4.2; S.m.rotation.x += dt * 60; S.t -= dt; if (S.t <= 0 && AC) { S.t = .25; const s = spatial(.1, S.m.position.z); SFX.clink(s.vol * .6, s.pan) } } S.m.position.x += clamp(P.x - S.m.position.x, -dt * .9, dt * .9); S.tt.x = S.m.position.x; S.tt.z = S.m.position.z } },
  { id: 'counter_wrong', name: 'The name on the patrol card is “Room 208”', tier: 3, setup() { W.tally.o.name = 'Room 208'; W.tally.redraw() } },
  { id: 'fake_stairs', name: 'Stairs going down, before 6 AM', tier: 2, cfg(C) { C.stairs = true } },
  { id: 'counter_red', name: 'The patrol card is stained red', tier: 2, setup() { W.tally.o.red = true; W.tally.redraw() } },
  { id: 'counter_mirror', name: 'The patrol card is mirrored', tier: 3, cfg(C) { C.counterMirror = true } },
  /* --- 窓 --- */
  { id: 'window_face', name: 'A face is looking in through the window', tier: 2, setup() { const src = IM.win_face || IM.nozoki; const t = ctex(256, 256, g => g.drawImage(src, src.width * .2, src.height * .05, src.width * .6, src.height * .75, 20, 10, 216, 246)); const m = plane(.55, .6, new THREE.MeshBasicMaterial({ map: t, color: 0x8899aa, ...DECAL }), 0, 1.5, .009); W.win.g.add(m) } },
  { id: 'window_hands', name: 'Handprints on the window', tier: 2, setup() { const t = ctex(256, 256, g => { g.fillStyle = 'rgba(220,225,230,.55)'; for (let i = 0; i < 9; i++) { const x = rnd(30, 220), y = rnd(30, 220); g.beginPath(); g.ellipse(x, y, 16, 20, 0, 0, 7); g.fill(); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x - 14 + k * 9, y - 30, 4, 11, 0, 0, 7); g.fill() } } }); W.win.g.add(plane(1, .95, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), 0, 1.55, .016)) } },
  { id: 'window_open', name: 'The window is open and snow blows in', tier: 2, setup(S) { W.win.glass.visible = false; S.snow = makeSnow(-1.0 - DX, W.winZ, 1.2, 1.5, 160); world.add(S.snow.pts); S.t = 0 }, update(S, dt) { S.snow.step(dt, 1.4); S.t -= dt; if (S.t <= 0 && AC) { S.t = 2; const s = spatial(-1.2 - DX, W.winZ); if (s.d < 9) noise(AC.currentTime, 2.2, { f: 500, q: .6, vol: .08 * s.vol, a: .6, pan: s.pan, wet: .2 }) } } },
  /* --- 床・天井 --- */
  { id: 'stain', name: 'A dark red stain spreads on the floor', tier: 2, danger: 'stain', setup(S) { S.z = rnd(-6, -17); S.x = rnd(-.8, .8); S.r = .25; S.m = floorDecal(TX.blob, 2, 1.6, S.x, S.z, .9, 0, 0x5a0805); world.add(S.m); S.tt = touchable(S.x, S.z, .25, 'stain') }, update(S, dt) { S.r = Math.min(1.5, S.r + dt * (Math.hypot(P.x - S.x, P.z - S.z) < 3.4 ? .85 : .03)); S.m.scale.set(S.r, S.r, 1); S.tt.r = S.r * .8 } },
  { id: 'puddle', name: 'A trail of black puddles', tier: 1, danger: 'puddle', setup(S) { for (let i = 0; i < 6; i++) { const z = -5 - i * 2.4, x = (i % 2 ? .75 : -.7); world.add(floorDecal(TX.blob, .9, .7, x, z, .95, rnd(0, 3), 0x020606)); touchable(x, z, .46, 'puddle') } S.t = 0 }, update(S, dt) { S.t -= dt; if (S.t <= 0 && AC) { S.t = rnd(.8, 1.6); const s = spatial(0, P.z - 3); SFX.drip(s.vol * .6, s.pan) } } },
  { id: 'hair_floor', name: 'Long hair on the floor', tier: 2, setup() { const hm = new THREE.MeshBasicMaterial({ color: 0x050505, side: THREE.DoubleSide, ...DECAL }); const z0 = rnd(-7, -14); for (let i = 0; i < 70; i++) { const s = plane(.006, rnd(.3, .7), hm, rnd(-1, 1), .006, z0 + rnd(-1.5, 1.5), 0, -Math.PI / 2); s.rotation.z = rnd(-.6, .6); world.add(s) } } },
  { id: 'ceil_hands', name: 'Handprints on the ceiling', tier: 2, setup() { const t = ctex(256, 256, g => { g.fillStyle = 'rgba(30,10,8,.75)'; for (let i = 0; i < 12; i++) { const x = rnd(30, 220), y = rnd(30, 220); g.beginPath(); g.ellipse(x, y, 14, 17, 0, 0, 7); g.fill(); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x - 12 + k * 8, y - 25, 3.5, 9, 0, 0, 7); g.fill() } } }); const z = rnd(-6, -15); const m = plane(3.2, 2.4, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, ...DECAL }), 0, W.H - .01, z, 0, Math.PI / 2); world.add(m) } },
  { id: 'ceil_steps', name: 'Footsteps follow you on the ceiling', tier: 2, setup(S) { S.acc = 0 }, update(S, dt) { if (!P.entered || P.moving < .5) return; S.acc += dt; if (S.acc > .7) { S.acc = 0; if (AC) { const t = AC.currentTime; tone(t, .12, { f: 70, f2: 45, vol: .35, wet: .5 }); noise(t, .08, { f: 300, q: .8, vol: .15, wet: .5 }) } } } },
  { id: 'hair', name: 'Hair hangs from the ceiling hatch', tier: 1, danger: 'hair', setup(S) { S.z = rnd(-6, -16); const hz = S.z; world.add(box(.6, .02, .6, MAT.black, 0, W.H - .009, hz)); const hm = new THREE.MeshBasicMaterial({ color: 0x050505, side: THREE.DoubleSide }); S.strands = []; for (let i = 0; i < 46; i++) { const l = rnd(.4, .95); const s = plane(.012, l, hm, rnd(-.22, .22), W.H - l / 2, hz + rnd(-.22, .22), rnd(0, 3)); world.add(s); S.strands.push(s) } }, update(S, dt) { const t = performance.now() / 1000; S.strands.forEach((s, i) => s.rotation.z = Math.sin(t * .8 + i) * .05); if (Math.abs(P.z - S.z) < .85) die('hair') } },
  { id: 'footprints', name: 'Wet footprints come closer', tier: 1, danger: 'foot', setup(S) { S.z = -W.L + 1; S.t = 1.6; S.n = 0 }, update(S, dt) { if (!P.entered) return; S.t -= dt; if (S.t > 0) return; S.t = Math.max(.15, .5 - S.n * .035); S.n++; S.z += .62; const x = (S.x = clamp(P.x, (S.x || 0) - .3, (S.x || 0) + .3)) + (S.n % 2 ? .12 : -.12); const m = floorDecal(TX.foot, .12, .26, x, S.z, .8, 0, 0x101818); world.add(m); if (AC) { const s = spatial(x, S.z); SFX.wet(s.vol, s.pan) } if (Math.hypot(P.x - x, P.z - S.z) < .7) die('foot') } },
  { id: 'box', name: 'A cardboard box is shaking', tier: 1, danger: 'box', setup(S) { S.z = rnd(-6, -16); S.x = rnd(-.8, .8); S.b = box(.45, .38, .4, MAT.cardboard, S.x, .19, S.z); world.add(S.b); world.add(shadowBlob(S.x, S.z, .7, .6, .6)); S.tt = touchable(S.x, S.z, .5, 'box'); S.t = 0 }, update(S, dt) { const D = Math.hypot(P.x - S.x, P.z - S.z); if (P.entered && (S.lg || D < 3.2)) { if (!S.lg) { S.lg = 1; S.lt = 0; if (AC) { SFX.sting(.6); SFX.bang(.5, spatial(S.x, S.z).pan) } } S.lt += dt; if (S.lt > .4) { chaseStep(S, 4.4, dt); S.b.position.z = S.z; S.tt.x = S.x; S.tt.z = S.z } } S.b.rotation.y = (Math.random() - .5) * .04; S.b.position.x = S.x + (Math.random() - .5) * .01; S.t -= dt; if (S.t <= 0 && AC) { S.t = rnd(.6, 1.4); const s = spatial(S.x, S.z); if (s.d < 9) noise(AC.currentTime, .3, { f: 2200, q: 1, vol: .1 * s.vol, pan: s.pan, wet: .2 }) } } },
  { id: 'shadow_man', name: 'A dark figure stands at the far end', tier: 1, danger: 'shadow', setup(S) { S.m = person('shadow_figure', 1.14); S.z = -W.L + 2; S.m.position.set(0, 0, S.z); world.add(S.m); S.tt = touchable(0, S.z, .5, 'shadow') }, update(S, dt) { if (lunge(S, dt, { r: 3.6, v: 4.6, wind: .3, kind: 'shadow' })) return; const dx = -P.x, dz = S.z - P.z; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw); const looking = (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1) > .75; if (P.entered && !looking) { S.z += dt * 4.4; S.x = (S.x || 0) + clamp(P.x * .7 - (S.x || 0), -dt * .7, dt * .7) } S.m.position.x = S.tt.x = S.x || 0; S.m.position.z = S.z; S.m.rotation.y = Math.atan2(P.x, P.z - S.z); S.m.tick(dt, { move: P.entered && !looking ? 4.4 : 0 }); S.tt.z = S.z } },
  { id: 'snow_in', name: 'It is snowing in the hallway', tier: 1, setup(S) { S.snow = makeSnow(0, -W.L / 2, 2.4, W.L, 500); world.add(S.snow.pts) }, update(S, dt) { S.snow.step(dt, 0) } },
  { id: 'fog', name: 'The hallway is full of fog', tier: 1, cfg(C) { C.fog = true } },
  { id: 'long', name: 'The hallway is longer, with unknown rooms', tier: 2, cfg(C) { C.L = 33 } },
  { id: 'short', name: 'The hallway is shorter, with fewer rooms', tier: 2, cfg(C) { C.L = 15 } },
  { id: 'low', name: 'The ceiling is low', tier: 3, cfg(C) { C.H = 2.2 } },
  { id: 'tilt', name: 'The hallway is tilted', tier: 2, setup() { world.rotation.z = .035 } },
  /* --- 新しい怪異（AI画像） --- */
  { id: 'peek', name: 'A face peeks around the far corner', tier: 1, danger: 'peek', girl: { absent: true }, setup(S) { S.m = person('peek'); S.z = -W.L - .42; S.out = 0; S.m.position.set(-2.1 - DX, 0, S.z); world.add(S.m) }, update(S, dt) { const dx = -1.2 - DX - P.x, dz = S.z - P.z; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw); const look = (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1) > .9 && dz > -9; const was = S.out; S.out = clamp(S.out + (look ? -dt * 4 : dt * 2.2), 0, 1); if (was < .5 && S.out >= .5 && AC) SFX.crackle(-.3); S.m.position.x = -2.05 - DX + S.out * .52; S.m.rotation.y = .12; S.m.tick(dt, { pose: 'peek' }); if (S.out > .6 && Math.hypot(P.x + 1.2 + DX, P.z - S.z) < 2.7) die('peek') } },
  { id: 'crawl', name: 'Something crawls closer when you look away', tier: 1, danger: 'crawl', setup(S) { S.m = person('crawl'); S.z = -W.L + 1.5; S.m.position.set(0, 0, S.z); world.add(S.m); S.sh = shadowBlob(0, S.z, .9, 1.2, .6); world.add(S.sh); S.tt = touchable(0, S.z, .5, 'crawl') }, update(S, dt) { if (lunge(S, dt, { r: 3.6, v: 5, wind: .3, kind: 'crawl', crawl: 1 })) return; const dx = -P.x, dz = S.z - P.z; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw); const look = (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1) > .8, go = P.entered && !look; if (go) { S.z += dt * 4.8; S.x = (S.x || 0) + clamp(P.x * .8 - (S.x || 0), -dt, dt); if (AC && Math.random() < dt * 6) { const s = spatial(0, S.z); noise(AC.currentTime, .06, { f: 900, q: 1, vol: .15 * s.vol, pan: s.pan, wet: .3 }) } } S.m.position.x = S.sh.position.x = S.tt.x = S.x || 0; S.m.position.z = S.z; S.sh.position.z = S.z; S.m.rotation.y = Math.atan2(P.x, P.z - S.z); S.m.updateMatrixWorld(true); S.m.tick(dt, { pose: 'crawl', crawlV: go ? 4.6 : 0 }); S.tt.z = S.z } },
  { id: 'tall', name: 'A woman so tall her head touches the ceiling', tier: 1, danger: 'tall', setup(S) { S.z = rnd(-9, -16); S.x = rnd(-.5, .5); S.m = person('tall', 1.36); S.m.position.set(S.x, 0, S.z); world.add(S.m); S.sh = shadowBlob(S.x, S.z, .9, .7, .7); world.add(S.sh); S.tt = touchable(S.x, S.z, .55, 'tall') }, update(S, dt) { if (lunge(S, dt, { r: 4.6, v: 4.7, wind: .5, kind: 'tall' })) return; S.m.rotation.y = Math.atan2(P.x - S.x, P.z - S.z); S.m.updateMatrixWorld(true); S.m.tick(dt * .6, {}); const d = Math.hypot(P.x - S.x, P.z - S.z); if (d < 4 && AC && Math.random() < dt * 1.5) SFX.breath(spatial(S.x, S.z).pan, .8) } },
  { id: 'hang', name: 'A girl hangs upside down from the ceiling', tier: 1, danger: 'hang', setup(S) { S.z = rnd(-7, -16); S.m = person('hang'); S.m.position.set(0, W.H + .12, S.z); world.add(S.m); S.t = 0 }, update(S, dt) { S.t += dt; S.m.rotation.set(0, Math.atan2(P.x, P.z - S.z) + Math.sin(S.t * .5) * .3, Math.PI + Math.sin(S.t * 1.1) * .06); S.m.updateMatrixWorld(true); S.m.tick(dt, { pose: 'hang' }); if (AC && Math.random() < dt * .6) SFX.creak(spatial(0, S.z).pan, .4); if (Math.abs(P.z - S.z) < 1.25) die('hang') } },
  { id: 'arms', name: 'An arm reaches out from under a door', tier: 1, danger: 'hand', need: 'hand', setup(S) { S.arms = []; W.doors.filter(d => d.z < -4).sort(() => Math.random() - .5).slice(0, 3).forEach(d => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.95, .23), new THREE.MeshLambertMaterial({ map: girlTexture('hand'), transparent: true, alphaTest: .4, emissive: 0x333333, emissiveMap: girlTexture('hand'), ...DECAL })); m.rotation.set(-Math.PI / 2, 0, d.side < 0 ? 0 : Math.PI); const x0 = d.x + (d.side < 0 ? -.2 : .2); m.position.set(x0, .012, d.z); world.add(m); S.arms.push({ m, d, x0, ext: 0, tt: touchable(x0, d.z, .3, 'hand') }) }) }, update(S, dt) { S.arms.forEach(a => { const near = Math.abs(P.z - a.d.z) < 2.6; a.ext = clamp(a.ext + (near ? dt * 2.6 : -dt * .2), 0, .8); const x = a.x0 + (a.d.side < 0 ? 1 : -1) * a.ext * .7; a.m.position.x = x; a.tt.x = x + (a.d.side < 0 ? .3 : -.3) }) } },
  { id: 'doll', name: 'A Japanese doll sits in the hallway', tier: 2, need: 'doll', setup(S) { S.z = rnd(-6, -16); S.x = pick([-1.5, 1.5]); S.m = spriteMesh('doll', .55); S.m.position.set(S.x, .275, S.z); world.add(S.m); world.add(shadowBlob(S.x, S.z, .4, .3, .6)) }, update(S) { S.m.rotation.y = Math.atan2(P.x - S.x, P.z - S.z) } },
  { id: 'doll_move', name: 'The doll moves closer when you look away', tier: 1, danger: 'doll', need: 'doll', setup(S) { S.z = -W.L + 2; S.x = .2; S.m = spriteMesh('doll', .55); S.m.position.set(S.x, .275, S.z); world.add(S.m); S.tt = touchable(S.x, S.z, .3, 'doll'); S.seen = true }, update(S) { if (!P.entered) return; const dx = S.x - P.x, dz = S.z - P.z; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw); const look = (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1) > .7; if (!look && S.seen) { S.z = Math.min(P.z - .35, S.z + rnd(2.6, 4.4)); S.x = rnd(-.4, .4); if (AC) SFX.click(spatial(S.x, S.z).pan) } S.seen = look; S.m.position.set(S.x, .275, S.z); S.m.rotation.y = Math.atan2(P.x - S.x, P.z - S.z); S.tt.x = S.x; S.tt.z = S.z } },
  { id: 'kid', name: 'A small child is in the hallway', tier: 1, danger: 'kid', setup(S) { S.z = -W.L + 3; S.x = .3; S.m = person('kid', .66); world.add(S.m); S.sh = shadowBlob(S.x, S.z, .4, .3, .6); world.add(S.sh); S.tt = touchable(S.x, S.z, .35, 'kid') }, update(S, dt) { if (lunge(S, dt, { r: 3, v: 4.4, wind: .35, kind: 'kid' })) return; const dx = S.x - P.x, dz = S.z - P.z; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw); const go = P.entered && !((dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1) > .75); if (go) { S.z += dt * 4; if (AC && Math.random() < dt * 3) SFX.slipper(.4, spatial(S.x, S.z).pan) } S.m.position.set(S.x, 0, S.z); S.m.rotation.y = Math.atan2(P.x - S.x, P.z - S.z); S.m.updateMatrixWorld(true); S.m.tick(dt, { move: go ? 4 : 0 }); S.sh.position.z = S.z; S.tt.z = S.z } },
  { id: 'g_wall', name: 'The girl from 208 presses her forehead to the wall', tier: 1, danger: 'girl', girl: { absent: true }, setup(S) { S.z = rnd(-9.6, -10.4); S.x = -1.02 - DX; S.m = person('girl_wall'); S.m.position.set(S.x, 0, S.z); S.m.rotation.y = -Math.PI / 2; world.add(S.m); S.sh = shadowBlob(S.x, S.z, .5, .4, .55); world.add(S.sh); S.k = 0 }, update(S, dt) { if (lunge(S, dt, { r: 2.9, v: 4.3, wind: .55, kind: 'girl', look: 'girl_run' })) return; S.m.updateMatrixWorld(true); S.m.tick(dt, { pose: 'wall' }); const b = Math.sin(S.m.t * 1.7); if (S.k > .9 && b <= .9 && AC) { const s = spatial(S.x, S.z); if (s.d < 9) SFX.knock(s.vol * .5, s.pan) } S.k = b; if (AC && Math.random() < dt * .4) { const s = spatial(S.x, S.z); if (s.d < 6) playVoice('v10', { pan: s.pan, wet: .3, vol: s.vol * .6 }) } } },
  { id: 'photo_x', name: 'The faces in the group photo are blacked out', tier: 2, need: 'photo_dark', cfg(C) { C.photo = 'dark' } },
  { id: 'photo_back', name: 'Everyone in the group photo has turned around', tier: 2, need: 'photo_back', fav: 1.4, cfg(C) { C.photo = 'back' } },
  { id: 'photo_gone', name: 'The girl from 208 is missing from the group photo', tier: 3, need: 'photo_gone', fav: 1.4, cfg(C) { C.photo = 'gone' } },
  { id: 'photo_two', name: 'Only two people are in the group photo', tier: 2, need: 'photo_two', fav: 1.4, cfg(C) { C.photo = 'two' } },
  { id: 'photo_empty', name: 'The group photo shows only footprints', tier: 1, need: 'photo_empty', fav: 1.4, cfg(C) { C.photo = 'empty' } },
  { id: 'photo_year', name: 'The group photo is dated 2026', tier: 3, cfg(C) { C.photoYear = '2026' } },
  { id: 'g_nocan', name: 'The girl from 208 is not holding her can', tier: 3, girl: { nocan: true } },
  { id: 'g_crouch', name: 'The girl from 208 is crouching in the hallway', tier: 1, danger: 'girl', girl: { absent: true }, setup(S) { S.z = rnd(-8, -15); S.x = rnd(-.7, .7); S.m = person('girl_crouch'); S.m.position.set(S.x, 0, S.z); S.m.rotation.y = rnd(-.5, .5); world.add(S.m); S.sh = shadowBlob(S.x, S.z, .8, .7, .6); world.add(S.sh); S.tt = touchable(S.x, S.z, .45, 'girl') }, update(S, dt) { if (lunge(S, dt, { r: 3.4, v: 4.4, wind: .6, kind: 'girl', look: 'girl_hollow' })) return; S.m.updateMatrixWorld(true); S.m.tick(dt, S.up ? { limp: 1 } : { pose: 'crouch' }); if (AC && Math.random() < dt * .5) { const s = spatial(S.x, S.z); if (s.d < 8 && VO.v06) playVoice('v06', { pan: s.pan, wet: .3, vol: s.vol * .7, rate: 1.1 }) } } },
  { id: 'ryobo', name: 'The caretaker is here. She can’t climb the stairs', tier: 1, cast: 1, danger: 'ryobo', setup(S) { S.z = rnd(-10, -17); S.x = .8; S.m = person('ryobo_ghost', .93); S.m.position.set(S.x, 0, S.z); world.add(S.m); S.sh = shadowBlob(S.x, S.z, .6, .5, .5); world.add(S.sh); S.tt = touchable(S.x, S.z, .45, 'ryobo'); S.t = 0 }, update(S, dt) { if (lunge(S, dt, { r: 4, v: 4.4, wind: .5, kind: 'ryobo', look: 'ryocho_rush' })) return; S.t += dt; S.m.rotation.y = 0; S.m.updateMatrixWorld(true); S.m.tick(dt, {}); if (AC) { S.mb = (S.mb || 0) - dt; if (S.mb <= 0) { S.mb = .55; const s = spatial(S.x, S.z); if (s.d < 10) { const n = [76, 72, 74, 67, 69, 72, 71, 64][(S.t * 2 | 0) % 8]; tone(AC.currentTime, 1.2, { f: 440 * Math.pow(2, (n - 69) / 12), vol: .05 * s.vol, pan: s.pan, wet: .7 }) } } } } },
  { id: 'g_reach', name: 'The girl from 208 walks with her arms out', tier: 1, danger: 'girl', girl: { v: 'girl_reach', nododge: true, speed: .7 } },
  /* --- 寮生 --- */
  { id: 'g_absent', name: 'The girl from 208 never comes', tier: 2, girl: { absent: true } },
  { id: 'g_stare', name: 'The girl from 208 is staring at you', tier: 2, girl: { v: 'girl_stare' } },
  { id: 'g_smile', name: 'The girl from 208 is smiling', tier: 2, girl: { v: 'girl_smile' } },
  { id: 'g_noface', name: 'The girl from 208 has no face', tier: 1, girl: { v: 'girl_noface' } },
  { id: 'g_wet', name: 'The girl from 208 is soaking wet', tier: 2, girl: { v: 'girl_wet' } },
  { id: 'g_hollow', name: 'The girl from 208 has black eyes', tier: 2, girl: { v: 'girl_hollow' } },
  { id: 'g_tilt', name: 'The girl from 208 has a bent neck', tier: 1, girl: { v: 'girl_tilt' } },
  { id: 'g_fast', name: 'The girl from 208 walks too fast', tier: 2, girl: { speed: 2.8 } },
  { id: 'g_slow', name: 'The girl from 208 walks very slowly', tier: 3, girl: { speed: .35 } },
  { id: 'g_big', name: 'The girl from 208 is too big', tier: 2, girl: { h: 2.15 } },
  { id: 'g_small', name: 'The girl from 208 is too small', tier: 2, girl: { h: 1.1 } },
  { id: 'g_two', name: 'There are two of the girl from 208', tier: 1, girl: { two: true } },
  { id: 'g_still', name: 'The girl from 208 is standing still', tier: 1, danger: 'girl', girl: { still: true } },
  { id: 'g_ceiling', name: 'The girl from 208 walks on the ceiling', tier: 1, danger: 'ceiling', girl: { ceiling: true } },
  { id: 'g_follow', name: 'She follows you after passing by', tier: 1, danger: 'follow', girl: { stalk: true } },
  { id: 'g_steps', name: 'Only her footsteps follow you', tier: 2, girl: { follow: true } },
  { id: 'g_silent', name: 'The girl from 208 makes no footsteps', tier: 3, girl: { silent: true } },
  { id: 'g_nododge', name: 'The girl from 208 will not step aside', tier: 3, danger: 'girl', girl: { nododge: true } },
  { id: 'g_door', name: 'The girl from 208 comes out of another room', tier: 3, girl: { fromDoor: true } },
  { id: 'g_back', name: 'The girl from 208 walks backward', tier: 2, girl: { backward: true } },
  /* --- 声 --- */
  { id: 'board_dem', name: 'A demolition notice is on the board', tier: 2, fav: 1.4, cfg(C) { C.posterDem = true } },
  { id: 'note_x', name: 'The sign at the far end says NO ONE HERE', tier: 3, cfg(C) { C.noteX = true } },
  { id: 'door_gone', name: 'A door is gone. Only wall remains', tier: 3, cfg(C) { C.noDoor = pick([203, 204, 206]) } },
  { id: 'door_board', name: 'A door is boarded up', tier: 2, setup() { const d = randDoor(d => d.z < -4 && d.num !== 208); [[1.72, .1], [1.28, -.07], [.82, .13], [.4, -.05]].forEach(([y, a]) => { const b = box(1.2, .15, .026, MAT.wood, 0, y, .085); b.rotation.z = a; d.g.add(b); for (const q of [-.53, .53]) { const n = new THREE.Mesh(new THREE.SphereGeometry(.011, 8, 6), MAT.metal); n.position.set(q, y + q * a, .1); d.g.add(n) } }) } },
  { id: 'ext_many', name: 'A long row of fire extinguishers', tier: 2, setup() { for (let i = 1; i < 14; i++) { const e = W.ext.clone(); e.position.z = -8.35 - i * .62; if (Math.abs(e.position.z + 11.1) > .5 && Math.abs(e.position.z + 16.6) > .5) world.add(e) } } },
  { id: 'clocks', name: 'Clocks cover the walls', tier: 1, fav: 1.3, setup() { if (!W.clockTex) return; const m = new THREE.MeshLambertMaterial({ map: W.clockTex, transparent: true, emissive: 0x222222, emissiveMap: W.clockTex }), P0 = []; for (let i = 0; i < 400 && P0.length < 54; i++) { const s = i % 2 ? 1 : -1, z = rnd(-3.6, -20.5), y = rnd(1.12, 2.36), k = rnd(.6, 1.35); if (s > 0 && (z > -5 || Math.abs(z + 18.6) < .75 || Math.abs(z + 8.35) < .4) || s < 0 && (Math.abs(z + 11.25) < .85 || Math.abs(z + 16.8) < .4 || Math.abs(z + 5.75) < .95) || P0.some(q => q[0] === s && Math.hypot(q[1] - z, q[2] - y) < (q[3] + k) * .19) || W.doors.some(d => d.side === s && Math.abs(d.z - z) < .62)) continue; P0.push([s, z, y, k]); const b = new THREE.Mesh(new THREE.CylinderGeometry(.2 * k, .2 * k, .05, 24), MAT.dark); b.rotation.z = Math.PI / 2; b.position.set(s * (HW - .024), y, z); world.add(b); world.add(plane(.37 * k, .37 * k, m, s * (HW - .052), y, z, -s * Math.PI / 2)) } }, update(S, dt) { S.t = (S.t || 0) - dt; if (S.t <= 0 && AC && P.entered) { S.t = .5; const t = AC.currentTime; for (let i = 0; i < 5; i++) noise(t + rnd(0, .4), .012, { f: rnd(2600, 4600), q: 6, vol: rnd(.05, .13), pan: rnd(-.8, .8), wet: .3 }) } } },
  { id: 'flood', name: 'The whole floor is flooded', tier: 1, setup(S) { S.w = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, W.L), new THREE.MeshStandardMaterial({ color: 0x16302c, roughness: .2, metalness: .2, transparent: true, opacity: .68, depthWrite: false })); S.w.rotation.x = -Math.PI / 2; S.w.position.set(0, .03, -W.L / 2); S.w.renderOrder = 1; world.add(S.w); S.t = 0; S.x = P.z }, update(S, dt) { S.k = (S.k || 0) + dt; S.w.position.y = .03 + Math.sin(S.k * 1.3) * .004; if (Math.abs(P.z - S.x) > .85) { S.x = P.z; if (AC && P.z < 0) SFX.wet(1.1, 0) } S.t -= dt; if (S.t <= 0 && AC) { S.t = rnd(.5, 1.4); SFX.drip(.5, rnd(-.7, .7)) } } },
  { id: 'flowers', name: 'Flowers are laid in front of Room 208', tier: 2, fav: 1.3, setup() { const d = W.doors.find(d => d.num === 208) || W.doors[W.doors.length - 1], s = d.side < 0 ? 1 : -1, g = new THREE.Group(); g.position.set(d.x + s * .3, 0, d.z + .1); const v = new THREE.Mesh(new THREE.CylinderGeometry(.055, .04, .24, 20), MAT.white); v.position.y = .12; g.add(v); const st = new THREE.MeshLambertMaterial({ color: 0x3f6b3a }), fl = [new THREE.MeshLambertMaterial({ color: 0xf4f1e4, emissive: 0x3a3a34 }), new THREE.MeshLambertMaterial({ color: 0xe8c84a, emissive: 0x3a300c })]; for (let i = 0; i < 9; i++) { const a = i * 2.4, q = .04 + (i % 3) * .035, h = .42 + (i % 4) * .05, x = Math.cos(a) * q, z = Math.sin(a) * q, c = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, h - .15, 5), st); c.position.set(x * .7, .15 + (h - .15) / 2, z * .7); g.add(c); const f = new THREE.Mesh(new THREE.SphereGeometry(.046, 10, 8), fl[i % 3 ? 0 : 1]); f.scale.y = .62; f.position.set(x * 1.5, h, z * 1.5); g.add(f) } g.add(shadowBlob(0, 0, .3, .3, .6)); g.scale.setScalar(1.25); world.add(g) } },
  { id: 'cocoa', name: 'A steaming can of cocoa sits on the floor', tier: 2, fav: 1.3, setup(S) { const V = vendParts(), z = -9.5, m = new THREE.Mesh(V.can, new THREE.MeshStandardMaterial({ map: V.lab(10), roughness: .35, metalness: .3, emissive: 0xffffff, emissiveMap: V.lab(10), emissiveIntensity: .12 })); m.userData.shared = true; m.scale.setScalar(1.7); m.position.set(0, 0, z); world.add(m); world.add(shadowBlob(0, z, .3, .3, .7)); S.p = [0, 1, 2, 3].map(i => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: 0xcfd6da, transparent: true, depthWrite: false, opacity: .2 })); world.add(q); return q }); S.z = z; S.t = 0 }, update(S, dt) { S.t += dt; S.p.forEach((q, i) => { const k = (S.t * .35 + i / 4) % 1; q.position.set(Math.sin(k * 5 + i) * .05, .25 + k * .55, S.z); q.scale.setScalar(.1 + k * .3); q.material.opacity = .22 * Math.sin(k * Math.PI) }) } },
  { id: 'bell', name: 'The alarm bell will not stop', tier: 1, setup(S) { S.l = new VLight(0xff2a1a, 0, 9, 1.4); S.l.position.set(-HW + .5, 1.7, W.alarm.position.z); world.add(S.l); S.t = 0; S.k = 0 }, update(S, dt) { if (!P.entered) return; S.k += dt; const on = S.k % .9 < .45; S.l.intensity = on ? 7 : .4; W.alarmLamp.scale.setScalar(on ? 1.9 : 1); S.t -= dt; if (S.t <= 0 && AC) { S.t = .32; const s = spatial(-HW, W.alarm.position.z), v = .05 + .16 * s.vol, t = AC.currentTime; for (let i = 0; i < 6; i++) { tone(t + i * .053, .06, { f: 1870, vol: v * .6, pan: s.pan, wet: .5 }); tone(t + i * .053, .05, { f: 2790, vol: v * .35, pan: s.pan, wet: .5 }) } } } },
  { id: 'blackout', name: 'The lights go out, and someone is in front of you', tier: 1, fav: 1.2, girl: { absent: true }, setup(S) { S.at = rnd(-6, -11); S.s = 0; S.m = person('girl_hollow'); S.m.visible = false; world.add(S.m) }, update(S, dt) {
    const all = v => W.lights.forEach(l => l.set(v)); if (S.s === 0) { if (P.z < S.at) { S.s = 1; S.t = 0; all(0); if (AC) SFX.gatan(.7, 0) } return } if (S.s > 3) return; S.t += dt;
    if (S.s === 1 && S.t > 1.5) { S.s = 2; const z = clamp(P.z - Math.cos(P.yaw) * 2.1, -W.L + .4, -.4), x = clamp(P.x - Math.sin(P.yaw) * 2.1, -1.3, 1.3); S.m.position.set(x, 0, z); S.m.rotation.y = Math.atan2(P.x - x, P.z - z); S.m.visible = true; S.m.updateMatrixWorld(true); S.m.tick(.016, { jaw: .4 }); all(.55); if (AC) { SFX.sting(.8); SFX.crackle(0) } }
    else if (S.s === 2) { S.m.tick(dt, { jaw: .5 }); if (S.t > 2.3) { S.s = 3; S.m.visible = false; all(0) } } else if (S.s === 3 && S.t > 3.1) { S.s = 4; all(.8); if (AC) SFX.crackle(0) } } },
  { id: 'twin', name: 'Someone at the far end wears your jacket', tier: 1, fav: 1.4, danger: 'self', girl: { absent: true }, setup(S) { S.z = rnd(-12, -17); S.x = rnd(-.4, .4); S.m = person('saki_back'); S.m.position.set(S.x, 0, S.z); S.m.rotation.y = Math.PI; world.add(S.m); S.sh = shadowBlob(S.x, S.z, .6, .5, .6); world.add(S.sh); S.tt = touchable(S.x, S.z, .5, 'self') }, update(S, dt) { if (lunge(S, dt, { r: 3.6, v: 4.4, wind: .7, kind: 'self', look: 'saki_rush' })) return; S.m.updateMatrixWorld(true); S.m.tick(dt * .5, {}) } },
  { id: 'ryocho_back', name: 'The caretaker stands with her back to you', tier: 1, fav: 1.5, cast: 1, danger: 'ryobo', girl: { absent: true }, setup(S) { S.z = rnd(-10, -16); S.x = rnd(-.4, .4); S.m = person('ryobo_ghost', .93); S.m.position.set(S.x, 0, S.z); S.m.rotation.y = Math.PI; world.add(S.m); S.sh = shadowBlob(S.x, S.z, .6, .5, .6); world.add(S.sh); S.tt = touchable(S.x, S.z, .5, 'ryobo'); S.a = 0 }, update(S, dt) { const d = Math.hypot(P.x - S.x, P.z - S.z); if (S.a >= 1 && lunge(S, dt, { r: 3.4, v: 4.5, wind: .55, kind: 'ryobo', look: 'ryocho_rush' })) return; if (P.entered && d < 6.4) { if (!S.a && AC) SFX.crackle(spatial(S.x, S.z).pan); const w = S.a; S.a = Math.min(1, S.a + dt * .62); if (w < 1 && S.a >= 1 && AC) { SFX.sting(.4); if (VO.v18) playVoice('v18', { pan: spatial(S.x, S.z).pan, wet: .5, vol: 1 }) } } const a = smooth(0, 1, S.a) * 3.02; S.m.updateMatrixWorld(true); S.m.tick(dt * .4, { after: m => { m.turn('Neck', [0, 1, 0], a * .42); m.turn('Head', [0, 1, 0], a * .58) } }) } },
  { id: 'ryocho_run', name: 'The caretaker with bad knees runs at you with a light', tier: 1, fav: 1.5, cast: 1, danger: 'ryobo', girl: { absent: true }, setup(S) { S.z = -W.L + .6; S.x = 0; S.m = person('ryobo_ghost', .93); S.m.position.set(0, 0, S.z); world.add(S.m); S.l = new VLight(0xfff0cf, 0, 10, 1.3); world.add(S.l); S.h = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: 0xfff2d2, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); S.h.scale.set(1.5, 1.5, 1); world.add(S.h); S.tt = touchable(0, S.z, .5, 'ryobo'); S.s = 0; S.t = 0; S.sa = 0; const lit = W.lights.filter(l => l.z < -W.L + 7); lit.forEach(l => l.set(.12)) }, update(S, dt) { if (!S.s) { if (P.entered && P.z < -3.2) { S.s = 1; S.t = 0; if (AC) { SFX.click(spatial(0, S.z).pan); if (VO.v17) playVoice('v17', { pan: 0, wet: .7, vol: 1, delay: .35 }) } } } else { S.t += dt; const on = S.s === 2 || S.t % .34 < .2 || S.t > .7; S.l.intensity = on ? 5.5 : 0; S.h.material.opacity = on ? .85 : 0; if (S.s === 1 && S.t > 1.5) { S.s = 2; S.m.setLook('ryocho_rush'); if (AC) { SFX.sting(.7); SFX.bang(.3) } } }
    let v = 0; if (S.s === 2) { v = 4.75; if (chaseStep(S, v, dt) < .62) return die('ryobo'); S.sa += v * dt; if (S.sa > 1.05) { S.sa = 0; if (AC) { const q = spatial(S.x, S.z); SFX.step(1.7 * q.vol, q.pan) } } }
    const yaw = Math.atan2(P.x - S.x, P.z - S.z); S.m.position.set(S.x, 0, S.z); S.m.rotation.set(0, yaw, 0); S.m.updateMatrixWorld(true); S.m.tick(dt, v ? { move: v, pose: 'rush', jaw: .5 } : {}); S.tt.x = S.x; S.tt.z = S.z; const lx = S.x + Math.sin(yaw) * .4 + Math.cos(yaw) * .2, lz = S.z + Math.cos(yaw) * .4 - Math.sin(yaw) * .2, ly = 1.15 + (v ? Math.sin(S.t * 13) * .06 : 0); S.l.position.set(lx, ly, lz); S.h.position.set(lx, ly, lz) } },
  { id: 'g_down', name: 'The girl from 208 is lying on the floor', tier: 1, fav: 1.2, danger: 'girl', girl: { absent: true }, setup(S) { S.z = rnd(-8, -15); S.x = .15; S.m = person('girl_back'); S.m.rotation.set(-Math.PI / 2, 0, .35, 'YXZ'); S.m.position.set(S.x, .13, S.z + .8); world.add(S.m); S.sh = shadowBlob(S.x, S.z, 1, 1.7, .7); world.add(S.sh); S.a = 0 }, update(S, dt) { const d = Math.hypot(P.x - S.x, P.z - S.z); if (P.entered && d < 5) { if (!S.a) { S.m.setLook('girl_stare'); if (AC) SFX.crackle(0) } S.a = Math.min(1, S.a + dt * 1.1) } S.m.updateMatrixWorld(true); S.m.tick(dt * .3, { after: m => { m.turn('Neck', [1, 0, 0], .5 * S.a); m.turn('Head', [1, 0, 0], .75 * S.a); m.turn('Head', [0, 0, 1], .5 * S.a) }, jaw: S.a * .45 }); if (d < 2) die('girl') } },
  { id: 'mates', name: 'Residents stand at their doors after lights-out', tier: 1, fav: 1.3, danger: 'mate', girl: { absent: true }, setup(S) { S.ms = W.doors.filter(d => d.z < -4).sort((a, b) => b.z - a.z).slice(0, 5).map((d, i) => { const m = person(i % 2 ? 'mate_a' : 'mate_b', .97 + i % 3 * .03), x = d.x - Math.sign(d.x) * .42; m.position.set(x, 0, d.z); m.rotation.y = d.x > 0 ? -Math.PI / 2 : Math.PI / 2; world.add(m); m.updateMatrixWorld(true); m.tick(.4, {}); world.add(shadowBlob(x, d.z, .55, .45, .55)); touchable(x, d.z, .3, 'mate'); return m }); S.t = 0; S.k = 0 }, update(S, dt) { S.t += dt; if (P.entered) { const m = S.ms[S.k = (S.k + 1) % S.ms.length]; if (Math.hypot(P.x - m.position.x, P.z - m.position.z) < 9) { m.updateMatrixWorld(true); m.tick(dt * S.ms.length * .5, { look: 1, lookMax: 1.9 }) } } } },
  { id: 'saki_broken', name: 'You are standing there, neck bent', tier: 1, fav: 1.5, danger: 'self', girl: { absent: true }, setup(S) { S.z = rnd(-9, -16); S.x = rnd(-.5, .5); S.m = person('saki_broken'); S.m.position.set(S.x, 0, S.z); world.add(S.m); S.sh = shadowBlob(S.x, S.z, .6, .5, .6); world.add(S.sh); S.tt = touchable(S.x, S.z, .5, 'self'); S.t = 0; S.j = 0 }, update(S, dt) { if (lunge(S, dt, { r: 4, v: 4.6, wind: .5, kind: 'self', look: 'saki_rush' })) return; S.t -= dt; if (S.t < 0) { S.t = rnd(.9, 2.4); S.j = .22 } S.j = Math.max(0, S.j - dt); S.m.rotation.y = Math.atan2(P.x - S.x, P.z - S.z); S.m.updateMatrixWorld(true); S.m.tick(dt * .5, { after: m => { if (S.j > 0) m.turn('Head', [0, 0, 1], (Math.random() - .5) * .9) } }); if (S.j > .2 && AC) SFX.crackle(spatial(S.x, S.z).pan) } },
  { id: 'ryocho_ceil', name: 'The caretaker crawls along the ceiling', tier: 1, fav: 1.7, cast: 1, danger: 'ryobo', girl: { absent: true }, setup(S) { S.z = -W.L + 1; S.x = 0; S.m = person('ryocho_ceil'); world.add(S.m); S.go = 0; S.a = 0; S.v = 0 }, update(S, dt) { if (P.entered && P.z < -3 && !S.go) { S.go = 1; if (AC) { SFX.sting(.5); SFX.creak(spatial(0, S.z).pan, 1) } } if (S.go) { S.v = Math.min(3.9, S.v + dt * 1.5); const turn = S.z > -.5 || P.z > -.5; chaseStep(S, S.v, dt); S.a += S.v * dt; if (S.a > .5) { S.a = 0; if (AC) { const q = spatial(S.x, S.z); SFX.slipper(1.5 * q.vol, q.pan); noise(AC.currentTime, .07, { f: 700, q: 1, vol: .2 * q.vol, pan: q.pan, wet: .3 }) } } if (Math.hypot(P.x - S.x, P.z - S.z) < .8) return die('ryobo') } const y = Math.atan2(P.x - S.x, P.z - S.z); S.m.position.set(S.x, W.H - .02, S.z); S.m.rotation.set(0, y, Math.PI); S.m.updateMatrixWorld(true); S.m.tick(dt, { pose: 'crawl', crawlV: S.v }) } },
  { id: 'g_burst', name: 'The girl from 208 bursts out of a door as you pass', tier: 1, fav: 1.6, girl: { absent: true }, setup(S) { S.d = randDoor(d => d.z < -5 && d.z > -17); const o = Math.sign(S.d.x); S.o = o; S.m = person('girl_run'); S.m.visible = false; world.add(S.m); S.s = 0; S.t = 0 }, update(S, dt) { const d = S.d, o = S.o; if (S.s === 0) { if (P.entered && Math.abs(P.z - d.z) < 1.75) { S.s = 1; S.t = 0; d.open(-1.35); S.m.visible = true; if (AC) { const q = spatial(d.x, d.z); SFX.bang(1, q.pan); SFX.sting(1); SFX.scream() } shake = .7; W.lights.forEach(l => Math.abs(l.z - d.z) < 6 && l.set(.35)) } return } if (S.s > 2) return; S.t += dt; const k = S.s === 1 ? smooth(0, .16, S.t) : 1 - smooth(0, .3, S.t - 1.15), x = d.x + o * .35 - o * 1.15 * k; S.m.position.set(x, 0, d.z); S.m.rotation.set(0, Math.atan2(P.x - x, P.z - d.z), 0); S.m.updateMatrixWorld(true); S.m.tick(dt, { pose: 'rush', jaw: .7 }); if (S.s === 1) { shake = Math.max(0, .7 - S.t); if (S.t > 1.15) S.s = 2 } else if (S.t > 1.5) { S.s = 3; S.m.visible = false; d.open(0); shake = 0; if (AC) SFX.bang(.8, spatial(d.x, d.z).pan); W.lights.forEach(l => Math.abs(l.z - d.z) < 6 && l.set(1)) } } },
  { id: 'g_row', name: 'The girl from 208, five of her, in a row', tier: 1, fav: 1.5, danger: 'row', girl: { absent: true }, setup(S) { S.z = rnd(-11, -16); S.ms = [-1.32, -.66, 0, .66, 1.32].map(x => { const m = person('girl_back'); m.position.set(x, 0, S.z); m.rotation.y = Math.PI; world.add(m); m.updateMatrixWorld(true); m.tick(.3, {}); world.add(shadowBlob(x, S.z, .5, .4, .55)); touchable(x, S.z, .32, 'row'); return m }); S.s = 0; S.k = 0 }, update(S, dt) { const d = Math.hypot(P.x, P.z - S.z); if (!S.s && P.entered && d < 6.2) { S.s = 1; S.t = 0; S.ms.forEach(m => { m.setLook('girl_hollow'); m.rotation.y = 0; m.updateMatrixWorld(true); m.tick(.1, { jaw: .3 }) }); if (AC) { SFX.sting(.9); SFX.bang(.5) } shake = .35 } if (S.s) { S.t += dt; if (S.t < .5) shake = .35 * (1 - S.t * 2); else if (S.t < .6) shake = 0; if (d < 2.9) return die('row') } const m = S.ms[S.k = (S.k + 1) % 5]; m.updateMatrixWorld(true); m.tick(dt * 2.5, S.s ? { look: 1, jaw: .3 } : {}) } },
  { id: 'lamp_fall', name: 'A ceiling light falls in front of you', tier: 1, fav: 1.4, setup(S) { S.li = pick(W.lights.filter(l => l.x === 0 && l.z < -5 && l.z > -W.L + 3)); S.s = 0; S.y = 0; S.v = 0 }, update(S, dt) { const l = S.li, H = W.H; if (!S.s) { if (P.entered && P.z < l.z + 3.1) { S.s = 1; S.t = 0; if (AC) SFX.crackle(0) } return } if (S.s === 1) { S.t += dt; l.set(S.t % .16 < .08 ? .2 : 1); if (S.t > .45) S.s = 2; return } if (S.s === 2) { S.v += 14 * dt; S.y += S.v * dt; if (S.y >= H - .09) { S.y = H - .09; S.s = 3; S.t = 0; l.set(0); if (AC) { const q = spatial(l.x, l.z); SFX.bang(1.2, q.pan); for (let i = 0; i < 14; i++) noise(AC.currentTime + rnd(0, .5), .05, { f: rnd(3500, 8000), q: 6, vol: rnd(.08, .22), pan: q.pan + rnd(-.3, .3), wet: .3 }) } S.sp = []; for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(rnd(.02, .07), .008, rnd(.02, .05)), new THREE.MeshLambertMaterial({ color: 0xdfe6ea, emissive: 0x30363a })); m.position.set(l.x + rnd(-.6, .6), .12, l.z); m.userData.v = [rnd(-1.6, 1.6), rnd(.8, 2.4), rnd(-1.6, 1.6)]; world.add(m); S.sp.push(m) } shake = .6 } l.g.children.forEach(c => { if (c === l.pool) return; if (c.userData.oy === undefined) c.userData.oy = c.position.y; c.position.y = c.userData.oy - S.y }); return } if (S.s === 3) { S.t += dt; shake = Math.max(0, .6 - S.t * 1.4); for (const m of S.sp) { const v = m.userData.v; if (m.position.y > .006 || v[1] > 0) { v[1] -= 9 * dt; m.position.x += v[0] * dt; m.position.z += v[2] * dt; m.position.y = Math.max(.005, m.position.y + v[1] * dt); m.rotation.y += dt * 8 } } if (S.t > 1.3) { S.s = 4; shake = 0 } } } },
  { id: 'door_slam', name: 'Doors open and slam, one after another', tier: 1, fav: 1.4, setup(S) { S.ds = [...W.doors].sort((a, b) => a.z - b.z); S.i = -1; S.t = 0; S.go = 0 }, update(S, dt) { if (!S.go) { if (P.entered && P.z < -2.6) S.go = 1; return } if (S.go > 2) return; S.t -= dt; if (S.t <= 0) { const p = S.ds[S.i]; if (p) { p.open(0); if (AC) { const q = spatial(p.x, p.z); SFX.bang(.35 + .75 * Math.min(1, q.vol * 1.4), q.pan) } } S.i++; if (S.i >= S.ds.length) { S.i = -1; S.go++; S.t = 1.6; return } const d = S.ds[S.i]; d.open(-1.15); if (AC) SFX.creak(spatial(d.x, d.z).pan, .4); S.t = S.go === 1 ? .42 : .24 } } },
  { id: 'g_saki', name: 'The one walking toward you is you', tier: 1, fav: 1.4, girl: { v: 'girl_saki', nocan: true } },
  { id: 'v_whisper', name: 'A voice whispers your name', tier: 2, need: 'v02', setup(S) { S.z = rnd(-5, -15); S.done = 0 }, update(S) { if (!S.done && P.z < S.z) { S.done = 1; playVoice('v02', { pan: pick([-.85, .85]), wet: .06, vol: 1.3 }) } } },
  { id: 'v_back', name: 'A voice whispers “behind you”', tier: 2, need: 'v03', setup(S) { S.z = rnd(-8, -17); S.done = 0 }, update(S) { if (!S.done && P.z < S.z) { S.done = 1; playVoice('v03', { pan: rnd(-.3, .3), wet: .05, vol: 1.3 }) } } },
  { id: 'v_cry', name: 'Crying behind a door', tier: 1, need: 'v06', setup(S) { S.d = randDoor(d => d.z < -5); S.t = 0 }, update(S, dt) { S.t -= dt; if (S.t <= 0 && P.entered) { const s = spatial(S.d.x, S.d.z); playVoice('v06', { pan: s.pan, wet: .5, lp: 1500, vol: clamp(s.vol * 1.6, .15, 1) }); S.t = 9 } } },
  { id: 'v_pa', name: 'An announcement plays', tier: 1, need: 'v08', setup(S) { S.done = 0 }, update(S) { if (!S.done && P.entered && AC) { S.done = 1; SFX.chime(); playVoice('v08', { wet: .7, lp: 3000, hp: 350, vol: .8, delay: 2.3 }) } } },
  { id: 'v_laugh', name: 'Laughter right behind you', tier: 2, need: 'v10', setup(S) { S.z = rnd(-6, -16); S.done = 0 }, update(S) { if (!S.done && P.z < S.z) { S.done = 1; playVoice('v10', { pan: rnd(-.2, .2), wet: .08, vol: 1 }) } } },
];
/* 雪の粒 */
function makeSnow(x, z, w, d, n) {
  const pos = new Float32Array(n * 3), vel = []; for (let i = 0; i < n; i++) { pos[i * 3] = x + rnd(-w / 2, w / 2); pos[i * 3 + 1] = rnd(0, 2.6); pos[i * 3 + 2] = z + rnd(-d / 2, d / 2); vel.push(rnd(.2, .5)) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xe8eef6, size: .025, transparent: true, opacity: .85, depthWrite: false }));
  return { pts, step(dt, wind) { for (let i = 0; i < n; i++) { pos[i * 3 + 1] -= vel[i] * dt; pos[i * 3] += (wind + Math.sin(performance.now() / 700 + i) * .15) * dt; if (pos[i * 3 + 1] < 0 || pos[i * 3] > 1.7) { pos[i * 3 + 1] = 2.5; pos[i * 3] = x + rnd(-w / 2, w / 2) } } g.attributes.position.needsUpdate = true } }
}

/* ================= ゲームの進行 ================= */
const G = { state: 'load', count: 0, an: null, first: true, final: false, fails: 0, deaths: 0, t0: 0, seen: new Set(), found: new Set(STORE.get('nk_found', [])), clears: STORE.get('nk_clears', 0), lastCount: 0, time: 0, marks: '', daily: null };
let S = {}, shake = 0, fade = 1, fadeT = 0, fadeCol = '0,0,0', JS = { t: -1 }, tipT = 0, heartT = 0;
function tip(s, sec = 4) { const e = $('tip'); e.innerHTML = s; e.style.opacity = s ? 1 : 0; tipT = sec }
/* 音だけの異変：音なしで遊ぶときと、全員共通の「今夜の二階」には出さない */
const HEAR = new Set(['breath208', 'knock', 'phone', 'ceil_steps', 'g_steps', 'g_silent', 'v_whisper', 'v_back', 'v_cry', 'v_pa', 'v_laugh']);
function activeAnoms() { return ANOM.filter(a => !((SET.mute || G.daily) && HEAR.has(a.id)) && (!a.cast || CAST.ok) && (!a.need || (a.need[0] === 'v' ? VO[a.need] : IM[a.need])) ) }
/* 今夜の二階：日付から決まる、全員共通の並び */
const jst = () => new Date(Date.now() + 324e5).toISOString().slice(0, 10);
G.rnd = Math.random;
function seedRnd() { if (!G.daily) { G.rnd = Math.random; return } let a = (+G.daily.replace(/-/g, '') * 97 + G.loops * 7919) | 0; G.rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }; G.rnd() }
const fmtT = t => { const m = t / 60 | 0, s = t - m * 60; return (m ? m + 'm ' : '') + (s < 10 && m ? '0' : '') + s.toFixed(1) + 's' };
/* まだ一度もクリアしていない人には、序盤だけ手加減する：見て分かる異変だけ。三回つづけて戻されたら、大きな異変だけ */
const novice = () => !G.daily && !G.endless && !G.clears && !G.final;
function easeIn(L) { if (!novice() || G.count > 1) return L; const E = L.filter(a => !HEAR.has(a.id) && a.tier <= (G.count === 0 && G.fails + G.deaths >= 3 ? 1 : 2)); return E.length ? E : L }
function pickAnom() {
  const L = easeIn(activeAnoms()); let pool = L.filter(a => !G.seen.has(a.id)); if (!pool.length) { G.seen.clear(); pool = L }
  const c = G.endless ? Math.min(6, G.total >> 1) : G.daily ? Math.min(6, G.loops - 1) : G.count, w = a => a.tier === 1 ? (c < 2 ? 2.5 : c < 4 ? 1.2 : .7) : a.tier === 2 ? (c < 2 ? 1.3 : 2) : (c < 2 ? .5 : c < 4 ? 1.3 : 2.4);
  const W_ = a => w(a) * (a.fav || 1); let s = 0; pool.forEach(a => s += W_(a)); let r = G.rnd() * s; for (const a of pool) { r -= W_(a); if (r <= 0) return a } return pool[0]
}
function newLoop(mode = 'start') {
  const h0 = mode === 'fwd' ? W.hallF : mode === 'back' ? W.hallB : null, hop = h0 && (([x, z]) => ({ x, z, phi: h0.userData.phi }))(h0.toLocal(P.x, P.z)), side = mode === 'back' ? -W.side : -1;
  G.loops = (G.loops || 0) + 1; if (G.endless && G.count >= GOAL) { G.count = 0; G.lastCount = 0 } G.final = !G.endless && G.count >= GOAL; G.an = null; G.endK = null; seedRnd(); if (G.count >= 3) loadEnd();
  const learn = G.learn; /* 物語の中の、一回目の見回り。必ずふつうの廊下で、回数には数えない */
  if (!G.final && !learn && G.rnd() < .58) { G.an = pickAnom(); G.seen.add(G.an.id) }
  const an = G.an; const cfg = { L: 22, count: G.count, final: G.final, stairs: G.final, side, erased: G.count === 0 && G.lastCount > 0, fresh: G.count > 0 && mode !== 'start' }; if (an && an.cfg) an.cfg(cfg);
  buildWorld(cfg); S = {}; if (an && an.setup) an.setup(S); gatherLights();
  /* 寮生 */
  const gc = (an && an.girl) || {}; GIRL.cfg = gc; GIRL.state = gc.absent || G.final ? 'none' : 'wait'; GIRL.speed = gc.speed || .95; GIRL.z = -W.L - HW; GIRL.x = -3.2; GIRL.t = 0; GIRL.passed = false; GIRL.followN = 0;
  world.add(GIRL.mesh); setGirl(gc.v || 'girl', gc.h || 1.6); GIRL.mesh.visible = false; GIRL.exitX = undefined; GIRL.shadow = shadowBlob(0, 0, .55, .4, .55); world.add(GIRL.shadow);
  if (gc.two) { GIRL.mesh2 = person('girl', GIRL.h / 1.6); world.add(GIRL.mesh2); GIRL.mesh2.visible = false } else GIRL.mesh2 = null;
  if (hop) { P.x = hop.x; P.z = hop.z; P.yaw -= hop.phi }
  else { IN.ty = IN.tp = 0; P.x = 7.1; P.z = HW; P.yaw = Math.PI / 2; P.pitch = 0; P.stamina = SMAX; P.tired = false; P.gaspN = 0 }
  P.entered = false; P.warned = 0;
  ambOn(true, an && an.id === 'dim' ? .4 : 1); if (AC) droneG.gain.setTargetAtTime(G.final ? 0 : Math.min(.045, G.count * .006), AC.currentTime, 2);
  G.state = 'play'; if (mode === 'start') fadeT = 0;
  if (G.first && !learn) tip('11 PM. The same hallway, again.<br>If anything is different, turn back. If not, go around the far corner.', 7);
  else if (G.endless && mode !== 'start') tip(`Hour ${G.total}`, 2.6);
  else if (G.count > 0 && mode !== 'start') tip(`${HRS[G.count]}`, 2.6);
  else if (G.count === 0 && G.lastCount > 0 && mode !== 'start') tip('Your patrol card went back to 11 PM.' + (G.missed ? `<br><b>${G.missed}</b>` : ''), 5.5);
  else if (G.count === 0 && G.missed && mode !== 'start') tip(`<b>${G.missed}</b><br>Start again from the beginning.`, 5.5);
  if (G.final) { tip('6 AM. It is light outside the window.', 5); if (AC) setTimeout(() => SFX.chime(), 600); setTimeout(() => playVoice('v12', { wet: .15, vol: .9 }), 2500) }
  else if (G.count === 0 && G.lastCount > 0 && mode !== 'start') setTimeout(() => playVoice('v11', { wet: .15, vol: .9 }), 1800);
  if (learn) tip('11 PM. Second floor, first round.<br>Take a good look at the usual hallway, and walk to the far corner.', 7);
  G.first = false; if (G.letter) { const n = G.letter; G.letter = 0; setTimeout(() => { if (G.state === 'play') { tip(`A letter from Sayo has arrived. (${n})<br>Read it in your Anomaly Notes.`, 6); if (AC) SFX.pen() } }, 3200) }
}
/* 小夜の手紙：見つけた異変の数で一通ずつ届く */
const LETTERS = [[10, 'Saki,\nOn duty again tonight, I hear. Your face always shows it when you’re sleepy, so I worry.\nThe hallway gets cold. Don’t forget your jacket.\nSayo'], [25, 'Saki,\nThe peels from the oranges we ate after curfew are still in the duty room drawer.\nIf they find them, let’s get scolded together.\nSayo'], [45, 'Saki,\nI’m glad we stood next to each other in the group photo.\nPlease keep my copy too. I lose everything.\nSayo'], [70, 'Saki,\nOn your duty night I’ll bring cocoa, while it’s hot.\nIf you’re asleep, I’ll wake you. With two of us, morning comes fast.\nSayo'], [100, 'Saki,\nThe hallway is so long. I wonder what time it is.\nThe cocoa is still warm.'], [0, 'Saki,\nI could never tell you this, but I’m not angry.\nI’m sorry I couldn’t come and wake you that night.\nYou don’t have to keep watch anymore.\nSayo']];
const letterAt = i => LETTERS[i][0] || ANOM.length; function lettersOpen() { const n = foundN(); return LETTERS.filter((_, i) => n >= letterAt(i)).length }
function overScreen(head, msg) { $('overHead').textContent = head; $('overMsg').innerHTML = msg; show('over') }
function endlessMsg(why) { const b = STORE.get('nk_endless', 0), rec = G.total > b; if (rec) STORE.set('nk_endless', G.total); return `<span style="font-size:2em;color:#fff">${G.total} h</span>${rec ? '<br><span style="color:#e8b45a">New record!</span>' : `<br>Longest: ${b} h`}<br><br>${why}` }
function endlessOver() { G.state = 'trans'; fadeT = 1; if (AC) { SFX.smear(1, 0); SFX.sting(.5) } setTimeout(() => { G.state = 'over'; $('hud').classList.remove('show'); ambOn(false); overScreen('The night will never end', endlessMsg(G.missed || 'You were wrong.')) }, 1500) }
function judge(dir, viaStairs) {
  if (G.state !== 'play') return;
  if (G.learn) return prologueEnd();
  if (G.final && dir === 'fwd' && viaStairs) { G.state = 'trans'; fadeT = 1; stepsDown(); setTimeout(ending, 1500); return }
  const ok = (dir === 'back') === (G.an != null); G.lastCount = G.count; if (!G.final) G.marks += ok ? 'o' : 'x';
  G.missed = ok || SET.tell === false ? '' : G.an ? `You missed: ${G.an.name}` : 'Nothing was wrong.';
  if (G.final) { }
  else if (!ok && G.endless) { G.fails++; if (viaStairs) stepsDown(); return endlessOver() }
  else if (ok) { G.count++; G.total++; if (G.an) { { const a0 = lettersOpen(); G.found.add(G.an.id); const a1 = lettersOpen(); if (a1 > a0) G.letter = a1 } STORE.set('nk_found', [...G.found]) } }
  else { G.count = 0; G.fails++; if (Math.random() < .3) setTimeout(() => playVoice(dir === 'back' ? 'v07' : 'v04', { wet: .2, vol: .9, pan: rnd(-.4, .4) }), 2000) }
  if (viaStairs) { /* 偽の階段：降りた先は、また二階の入口 */
    G.state = 'trans'; fadeT = 1; stepsDown(); setTimeout(() => { newLoop('start'); setTimeout(() => tip('...You went down. It is still the second floor.' + (G.missed ? `<br><b>${G.missed}</b>` : ''), 5.5), 600) }, 1500); return
  }
  newLoop(dir)
}
function stepsDown() { if (AC) for (let i = 0; i < 5; i++) setTimeout(() => AC && SFX.step(.7 - i * .1, i % 2 ? .1 : -.1), 120 + i * 300) }
const RUSH = { vend: 'girl_run', doll: 'girl_run', kid: 'kid', ryobo: 'ryocho_rush', foot: 'crawl_rush', puddle: 'crawl_rush', hand: 'crawl_rush', box: 'crawl_rush', girl: 'girl_run', follow: 'girl_run', ceiling: 'hang_rush', hair: 'hang_rush', dark: 'tall_rush', shadow: 'tall_rush', knock: 'tall_rush', door: 'tall_rush', stain: 'girl_run', can: 'crawl_rush', tall: 'tall_rush', crawl: 'crawl_rush', hang: 'hang_rush', peek: 'girl_run', self: 'saki_rush', mate: 'girl_run', row: 'girl_run', lamp: 'girl_run' };
let DA = null; /* 死亡の3D演出 */
function die(kind) {
  if (G.state !== 'play' || G.learn) return; G.state = 'death'; if (kind === 'ryobo' && AC && VO.v18) playVoice('v18', { pan: -.7, wet: .15, vol: 1.1, delay: 1.3 }); G.deaths++; tip('', 0);
  const d = DEATH[kind] || DEATH.foot;
  /* 襲ってくる方向：寮生ならその位置、それ以外は正面 */
  let tx, tz; if (['girl', 'follow', 'ceiling'].includes(kind)) { tx = GIRL.x; tz = GIRL.z } else { tx = P.x - Math.sin(P.yaw) * 2; tz = P.z - Math.cos(P.yaw) * 2 }
  const want = Math.atan2(-(tx - P.x), -(tz - P.z));
  const rk = RUSH[kind] || 'girl_run', rm = person(rk, rk === 'kid' ? .8 : 1); rm.traverse(o => o.layers.set(1)); for (const k of ['body', 'head']) rm.mats[k].emissiveIntensity = .16; rm.visible = false; world.add(rm); if (S.m && S.m instanceof Human) S.m.visible = false;
  if (GIRL.mesh) GIRL.mesh.visible = false;
  DA = { t: 0, kind, yaw0: P.yaw, want, rm, rk, msg: d[1], dir: { x: tx - P.x, z: tz - P.z } };
  if (AC) { SFX.sting(.9); SFX.bang(.6) }
  W.lights.forEach(l => l.set(Math.random() < .5 ? 0 : .3));
}
function updateDeath(dt) {
  if (!DA) return; DA.t += dt; const t = DA.t;
  let dy = DA.want - DA.yaw0; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
  P.yaw = DA.yaw0 + dy * Math.min(1, t / .25); P.pitch = lerp(P.pitch, DA.kind === 'ceiling' || DA.kind === 'hair' ? .5 : -.05, Math.min(1, dt * 8));
  /* 走ってきて、顔が目の前で止まる */
  const T0 = .7, k = clamp(t / T0, 0, 1), up = /hang/.test(DA.rk), low = /crawl/.test(DA.rk), hit = t > T0, dist = hit ? .56 - Math.min(.08, (t - T0) * .06) : lerp(4.6, .58, Math.pow(k, 1.5));
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), m = DA.rm, sc = m.scale.y; m.visible = true; m.rotation.set(0, P.yaw, up ? Math.PI : 0); m.position.set(P.x + fx * dist, up ? 3.17 : low ? lerp(-.75, 1.52 - 1.6 * sc, clamp((k - .45) / .5, 0, 1)) : 1.54 - 1.6 * sc, P.z + fz * dist); if (!hit && !low && !up) m.position.y = lerp(0, m.position.y, k * k);
  P3.x = P.x; P3.z = P.z; m.updateMatrixWorld(true); m.tick(dt, { move: hit ? 0 : 3.4, pose: up ? 'hang' : 'rush', look: 1, jaw: hit ? .75 + Math.sin(t * 46) * .1 : .3 }); if (hit) { const q = Math.sin(t * 61) * .16 + (Math.random() - .5) * .16; m.turn('Head', [0, 0, 1], q); m.turn('Head', [0, 1, 0], (Math.random() - .5) * .12); m.updateMatrixWorld(true); const hp = m.B['Head'].getWorldPosition(new THREE.Vector3()); m.position.x += P.x + fx * dist - hp.x; m.position.z += P.z + fz * dist - hp.z; m.position.y += 1.5 + (up ? .13 : 0) - hp.y }
  if ((DA.fl = (DA.fl || 0) - dt) <= 0) { DA.fl = .36; W.lights.forEach(l => l.set(Math.random() < .5 ? .12 : .5)) }
  shake = 1 - k * .2;
  if (t > .7 && !DA.hit) {
    DA.hit = 1; JS = { t: 0, msg: DA.msg }; if (AC) { SFX.scream(); SFX.sting(1); SFX.bang(.9) } try { navigator.vibrate && navigator.vibrate([90, 40, 200, 60, 400]) } catch (e) { }
    ambOn(false); setTimeout(() => playVoice('v05', { wet: .3 }), 1500);
    setTimeout(() => { JS.t = -1; fade = 1; fadeT = 1; if (DA) { world.remove(DA.rm); DA.rm.skel.dispose() } DA = null; shake = 0; G.state = 'over'; $('hud').classList.remove('show'); const by = G.an && SET.tell !== false ? `Anomaly: ${G.an.name}` : ''; if (G.endless) overScreen('CAUGHT', endlessMsg(by)); else overScreen('PATROL FAILED', (G.count ? `You made it to ${HRS[G.count]}` : 'Your card still says 11 PM') + (by ? `<br>${by}` : '')) }, 4200)
  }
}
/* 応援（投げ銭）ページ。URLを入れると、クリア画面とタイトルにボタンが出る */
const SUPPORT_URL = 'https://ofuse.me/yorumame';
const YT_URL = 'https://www.youtube.com/@yorumame_games';
for (const e of document.querySelectorAll('.yt')) e.onclick = () => window.open(YT_URL, '_blank', 'noopener');
for (const e of document.querySelectorAll('.sup')) { e.style.display = SUPPORT_URL ? '' : 'none'; e.onclick = () => window.open(SUPPORT_URL, '_blank', 'noopener') }
const SHARE_URL = 'https://orirarenai-nikai.github.io/en';
const foundN = () => ANOM.filter(a => G.found.has(a.id)).length;
/* 見回りの記録を「一晩ごと」に分ける：o=判 x=破られた */
function nights() { if (G.endless) return G.marks.match(/.{1,7}/g) || ['']; const R = ['']; for (const c of G.marks) { R[R.length - 1] += c; if (c === 'x') R.push('') } return R }
function resultText(clear) {
  const N = nights().filter((q, i, a) => q || i < a.length - 1), rows = N.slice(-3).map(q => q.replace(/o/g, '🟩').replace(/x/g, '🟥')).join('\n');
  if (G.endless) return `NO WAY DOWN - Endless Night\nI lasted ${G.total} hours.\n${rows ? rows + '\n' : ''}🔎 Anomalies ${foundN()}/${ANOM.length} (${rankOf(foundN(), ANOM.length)})\n#NoWayDown #horrorgame #indiegame\n${SHARE_URL}`;
  return `${G.daily ? `NO WAY DOWN - Tonight’s Floor ${G.daily.slice(5).replace('-', '/')}` : 'NO WAY DOWN'}\n${clear ? `${G.perfect ? 'I made it to morning without a single mistake.' : N.length > 1 ? `I made it to morning on night ${N.length}.` : 'I made it to morning.'}\n⏱ ${fmtT(G.time)}` : `Something caught me in the hallway at ${HRS[G.count]}.`}\n${rows ? rows + '\n' : ''}🔎 Anomalies ${foundN()}/${ANOM.length} (${rankOf(foundN(), ANOM.length)})\n#NoWayDown #horrorgame #indiegame\n${SHARE_URL}`
}
async function shareCard(clear) {
  const w = 1200, h = 1200, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), rn = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v) };
  const bg = clear && G.perfect && IM.end5 || clear && IM.end4 || IM.title || IM.story1; g.fillStyle = '#050706'; g.fillRect(0, 0, w, h);
  if (bg) { const H = 760, k = Math.max(w / bg.width, H / bg.height); g.save(); g.beginPath(); g.rect(0, 0, w, H); g.clip(); g.filter = clear ? 'brightness(1.05)' : 'brightness(.8)'; g.drawImage(bg, (w - bg.width * k) / 2, (H - bg.height * k) / 2, bg.width * k, bg.height * k); g.restore(); g.filter = 'none' }
  let q = g.createLinearGradient(0, 0, 0, 760); q.addColorStop(0, 'rgba(0,0,0,.72)'); q.addColorStop(.38, 'rgba(0,0,0,.28)'); q.addColorStop(1, '#050706'); g.fillStyle = q; g.fillRect(0, 0, w, 762);
  const T = (s, x, y, f, col, al = 'left', mw) => { let m = /(\d+)px/.exec(f), z = +m[1]; g.font = f; while (mw && g.measureText(s).width > mw && z > 12) { z -= 2; g.font = f.replace(m[0], z + 'px') } g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y) }, sh = (b, c2 = '#000') => { g.shadowBlur = b; g.shadowColor = c2 };
  sh(24); T('NO WAY DOWN', w / 2, 112, `900 104px ${MINCHO}`, '#f2ede2', 'center', 1080); T(G.endless ? 'Endless Night' : G.daily ? `Tonight’s Floor  ${G.daily}` : 'Night duty at Shimomizaka Girls’ Dormitory', w / 2, 200, `700 34px ${MINCHO}`, G.daily ? '#ff9a86' : '#c9c1ac', 'center');
  const N = nights().filter((r, i, a) => r || i < a.length - 1), n = N.length;
  if (G.endless) { T('In a night without morning', w / 2, 318, `700 46px ${MINCHO}`, '#fff', 'center'); T(`${G.total} hours`, w / 2, 432, `900 148px ${GOTH}`, '#ffb09c', 'center', 1080) }
  else if (clear) { T(G.perfect ? 'Morning came, without a single mistake.' : n > 1 ? `I made it to morning on night ${n}.` : 'I made it to morning.', w / 2, 318, `700 46px ${MINCHO}`, '#fff', 'center', 1080); T(fmtT(G.time), w / 2, 432, `900 148px ${GOTH}`, G.perfect ? '#ffe2a0' : '#fff', 'center', 1080) }
  else { T(`In the hallway at ${HRS[G.count]},`, w / 2, 326, `700 50px ${MINCHO}`, '#fff', 'center'); T('CAUGHT', w / 2, 432, `900 136px ${MINCHO}`, '#e2392b', 'center') } sh(0);
  /* 巡回カード */
  g.save(); g.translate(w / 2, 752); g.rotate(-.022); const cw = 1040, ch = 420; sh(46, 'rgba(0,0,0,.95)'); g.fillStyle = '#d9cda9'; g.fillRect(-cw / 2, -ch / 2, cw, ch); sh(0); g.save(); g.beginPath(); g.rect(-cw / 2, -ch / 2, cw, ch); g.clip();
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${i % 2 ? '90,66,30' : '255,250,230'},${rn(i) * .1})`; g.fillRect((rn(i + 90) - .5) * cw, (rn(i + 190) - .5) * ch, 1 + rn(i) * 26, 2) } q = g.createRadialGradient(0, 0, 200, 0, 0, 640); q.addColorStop(0, 'rgba(90,50,15,0)'); q.addColorStop(1, 'rgba(90,50,15,.42)'); g.fillStyle = q; g.fillRect(-cw / 2, -ch / 2, cw, ch); g.restore();
  const ink = '#14202c', X0 = -cw / 2 + 34, Y0 = -ch / 2; T('PATROL CARD', X0, Y0 + 48, `900 42px ${GOTH}`, ink); T('Saki Honjo', cw / 2 - 34, Y0 + 50, `900 32px ${GOTH}`, ink, 'right'); g.fillStyle = ink; g.fillRect(X0, Y0 + 80, cw - 68, 4);
  const lab = 150, gw = (cw - 68 - lab) / 7, show = N.slice(-3), more = n - show.length, rh = 86; for (let i = 0; i < 7; i++) T(HRS[i + 1], X0 + lab + gw * (i + .5), Y0 + 108, `900 28px ${GOTH}`, ink, 'center');
  g.strokeStyle = ink; g.lineWidth = 2.5; for (let k = 0; k < 3; k++) { const y = Y0 + 132 + k * rh, r = show[k]; g.strokeRect(X0, y, cw - 68, rh); for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(X0 + lab + gw * i, y); g.lineTo(X0 + lab + gw * i, y + rh); g.stroke() } if (r === undefined) continue; T(G.endless ? `Day ${more + k + 1}` : `Night ${more + k + 1}`, X0 + lab / 2, y + rh / 2, `900 32px ${GOTH}`, ink, 'center', lab - 14);
    [...r].forEach((m, i) => { if (i > 6) return; const x = X0 + lab + gw * (i + .5), cy = y + rh / 2; g.save(); g.translate(x + (rn(i + k * 9) - .5) * 8, cy + (rn(i + k * 9 + 5) - .5) * 6); g.rotate((rn(i + k * 9 + 3) - .5) * .5); if (m === 'o') { g.strokeStyle = g.fillStyle = '#4a2596'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 27, 0, 7); g.stroke(); T('OK', 0, 2, `900 34px ${MINCHO}`, '#4a2596', 'center') } else { g.strokeStyle = '#a3130b'; g.lineWidth = 10; g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-26, -24 * s); g.quadraticCurveTo(4, 4, 27, 25 * s); g.stroke() } } g.restore() });
    if (r.endsWith('x') && r.length < 7) { const x = X0 + lab + gw * r.length; g.save(); g.translate(x + 16, y + rh / 2); g.rotate(-.03); T('START OVER', 0, 2, `900 38px ${MINCHO}`, 'rgba(140,12,6,.92)', 'left', gw * (7 - r.length) - 22); g.restore() } }
  g.restore();
  /* 称号の印 */
  const rk = clear && G.perfect ? 'PERFECT' : rankOf(foundN(), ANOM.length); g.save(); g.translate(1086, 452); g.rotate(.16); g.scale(.92, .92); g.globalAlpha = .95; g.fillStyle = 'rgba(217,205,169,.96)'; g.beginPath(); g.arc(0, 0, 92, 0, 7); g.fill(); g.strokeStyle = '#b3190f'; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 86, 0, 7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 74, 0, 7); g.stroke(); T(rk, 0, 4, `900 ${30}px ${MINCHO}`, '#b3190f', 'center', 132); g.restore();
  [['Anomalies found', `${foundN()}`, ` / ${ANOM.length}`], ['Sent back', `${G.fails}`, ' x'], ['Attacked', `${G.deaths}`, ' x']].forEach(([a, b, d], i) => { const x = 210 + i * 390; T(a, x, 1012, `700 28px ${GOTH}`, '#a79f8b', 'center'); g.font = `900 66px ${GOTH}`; const m = g.measureText(b).width; g.font = `700 32px ${GOTH}`; const m2 = g.measureText(d).width, x0 = x - (m + m2) / 2; T(b, x0, 1068, `900 66px ${GOTH}`, '#fff'); T(d, x0 + m, 1078, `700 32px ${GOTH}`, '#c9c1ac') });
  g.fillStyle = '#4a1712'; g.fillRect(0, 1128, w, 72); T('If something is wrong, turn back.', 40, 1165, `700 32px ${MINCHO}`, '#f3dcd2'); T('orirarenai-nikai.github.io/en', w - 40, 1165, `700 32px ${GOTH}`, '#fff', 'right');
  return new Promise(ok => c.toBlob(ok, 'image/png'))
}
let shr = null;
async function share(clear) {
  const back = clear ? 'end' : 'over'; $('shrImg').removeAttribute('src'); $('shrMsg').textContent = 'Making your card...'; $('shr').classList.add('show'); await new Promise(r => setTimeout(r, 30));
  const blob = await shareCard(clear), file = new File([blob], 'orirarenai-nikai.png', { type: 'image/png' }), text = resultText(clear); if (shr) URL.revokeObjectURL(shr.url); shr = { blob, file, text, url: URL.createObjectURL(blob), back };
  const can = !!(navigator.canShare && navigator.canShare({ files: [file] })) && matchMedia('(pointer:coarse)').matches; $('shrImg').src = shr.url; $('shrMsg').textContent = ''; $('shrGo').style.display = can ? '' : 'none'; $('shrX').textContent = can ? 'Text only on X' : 'Post on X'; $('shrX').classList.toggle('dim', can)
}
const shrNote = t => { $('shrMsg').textContent = t };
$('shrGo').onclick = async () => { try { await navigator.share({ files: [shr.file], text: shr.text }) } catch (e) { if (e.name !== 'AbortError') shrNote('Could not open sharing. Save the image and post it yourself.') } };
$('shrX').onclick = () => { let cp = null; const fine = !matchMedia('(pointer:coarse)').matches; if (fine) try { cp = navigator.clipboard.write([new ClipboardItem({ 'image/png': shr.blob })]) } catch (e) { } const w = window.open('https://x.com/intent/post?text=' + encodeURIComponent(shr.text), '_blank'); if (cp) cp.then(() => shrNote('Image copied. Paste it into your post (Ctrl+V).'), () => { }); if (!w) navigator.clipboard && navigator.clipboard.writeText(shr.text).then(() => shrNote('Text copied.'), () => shrNote('Could not open the post window.')) };
$('shrSave').onclick = () => { const a = document.createElement('a'); a.href = shr.url; a.download = 'orirarenai-nikai.png'; document.body.append(a); a.click(); a.remove(); shrNote('If saving fails, press and hold the image.') };
$('shrClose').onclick = () => $('shr').classList.remove('show');
function rankOf(n, all) { return n >= all ? 'Master of 2F' : n >= 80 ? 'Dorm Warden' : n >= 45 ? 'Chief Guard' : n >= 15 ? 'Night Guard' : 'Trainee' }
/* ================= 結末 =================
   真相：昭和六十一年の冬の夜。一階の当番室で、さきは眠ってしまった。小夜はココアを持って起こしに行く途中、二階の廊下で倒れた。
   朝六時に小夜を見つけたさきは、知らせに走って階段で落ちた。「もう一度、二十三時から」と願ったさきと、「冷めるまえに起こしにいく」と願った小夜。
   ふたつの願いが、二階の夜を閉じた。寮長は、二人を一人で行かせたことを悔やみ、四十年、一階で明かりをつけて待っていた。
   やり直しの回数＝さきがどこまで思い出せるか。クリア時間＝ココアが冷めるまえに、まにあったか。 */
const ENDKEYS = ['a', 'b', 'c', 'd', 'e', 'f'];
const ENDS = {
  a: { t: 'Ending 1: Cold Cocoa', h: 'Start over four times or more, and still reach morning' }, b: { t: 'Ending 2: The Student on Duty', h: 'Start over one to three times, and take your time' }, c: { t: 'Ending 3: I Came to Wake You', h: 'Start over one to three times, and finish within 10 minutes' },
  d: { t: 'Ending 4: The Light Downstairs', h: 'Never start over, and take your time' }, e: { t: 'True Ending: Say My Name', h: 'Never start over, and finish within 7 minutes' }, f: { t: 'Final Ending: The Way Down', h: 'See the other five endings, then reach morning once more' }
};
/* 廊下のつきあたりで、小夜が言うことば：[声, 字幕, 長さ] */
const BOWSAY = { a: ['v22', '“...You kept walking, all this time.”', 2.9], b: ['v13', '“...Thank you.”', 1.1], c: ['v23', '“The cocoa... before it gets cold.”', 3.3], d: ['v24', '“Not sleepy anymore? ...Saki.”', 3.3], e: ['v25', '“...You finally looked at me.”', 3.3], f: ['v26', '“Saki. ...Let’s go down together.”', 2.5] };
/* さきの記憶：朝を迎えるたびに、ひとつずつ思い出す */
const MEM = [
  ['photo1', ['A photo we all took on a snowy day.', '“Closer!” they said, and Sayo linked her arm in mine.', '“Let’s take one here next year, too.”']],
  ['m_desk', ['On my first night on duty, I fell asleep at the desk.', 'A hot can touched my cheek and I jumped awake.', '“If you’re asleep, I’ll always wake you.” Sayo’s promise.']],
  ['m_sayo', ['Sayo had a weak heart.', '“Don’t tell the others.”', 'I nodded. I never told the caretaker, either.']],
  ['office', ['That night, the caretaker was rubbing her knee.', 'The rule was that two people walk the rounds.', 'I was the one who said, “I’ll be fine alone.”']],
  ['m_spill', ['11 PM. Something went “clunk” on the ceiling.', 'It was the sound of a can falling.', 'I heard it in my dream. And still I did not wake up.']],
  ['m_land', ['6 AM. I found Sayo at the end of the hallway.', 'Somebody. Anybody. I ran down the stairs.', 'Only the flashlight I dropped stayed on, and on.']]
];
const endSeen = () => { const v = STORE.get('nk_ends', null); if (v) return v; return STORE.get('nk_true', 0) ? ['e'] : [] }, memN = () => Math.min(MEM.length, STORE.get('nk_mem', 0));
function endKey() { const s = endSeen(), n = G.fails + G.deaths; if (['a', 'b', 'c', 'd', 'e'].every(k => s.includes(k))) return 'f'; return n >= 4 ? 'a' : n ? (G.time <= 600 ? 'c' : 'b') : G.time <= 420 ? 'e' : 'd' }
const ENDPAGES = {
  a: [
    ['end1', ['At last, I pressed the seventh stamp.', 'How many times had I started again from 11 PM?', 'In the landing window, it was already morning.']],
    ['end3', ['There was no one in the duty room downstairs.', 'The desk and chair were white with dust.', 'A notice on the wall: “Former Shimomizaka Dormitory. To be demolished, 2026.”', '...2026?']],
    ['end2', ['In the drawer was a stack of patrol cards.', 'Every one had the same name: Saki Honjo.', 'From the winter of 1986, not one night missing. Forty years.']],
    ['end6', ['On the desk, an old group photo and a can of cocoa.', 'The can was as cold as ice.', 'In the photo, a girl smiles with her arm in mine.', '...I can’t remember her name.', 'Right behind my back, the girl spoke.']]],
  b: [
    ['end1', ['I pressed the seventh stamp and walked down the stairs.', 'Outside the landing window, it was already morning.']],
    ['end6', ['On the duty room desk, the same photo as in the hallway.', 'The girl with her arm in mine is from Room 208. She is...', '...Sayo. Yes. It’s Sayo.']],
    ['end6', ['Under the photo, a yellowed newspaper clipping.', '“Student collapses and dies in dormitory hallway. Unnoticed for seven hours.”', '“Student on duty runs for help, falls on the stairs and dies.”']],
    ['m_land', ['“Student on duty.” ...That is me.', 'That morning, I ran down these stairs.', 'I never reached the bottom.']],
    ['end4', ['So I am still on the second floor.', 'Every morning I forget it all, and begin the rounds again.', 'Right behind my back, Sayo spoke.']]],
  c: [
    ['end1', ['I pressed the seventh stamp and ran down the stairs.', 'I felt I could still make it in time. ...In time for what?']],
    ['end10', ['Two cans of cocoa on the window sill.', 'One is cold. One is still steaming.']],
    ['m_desk', ['...I remember.', 'On my duty nights, Sayo always brought me cocoa.', '“Waking you up is my duty.”', 'She would say that, press the hot can to my cheek, and laugh.']],
    ['m_spill', ['That night, too, Sayo was on her way.', 'She bought cocoa from the machine on the second floor.', 'And just before the stairs, she collapsed.']],
    ['end4', ['For forty years, Sayo has walked this hallway', 'because she is coming to wake me up.', 'She wants to hand it to me while it’s still warm.', 'Right behind my back, Sayo spoke.']]],
  d: [
    ['end1', ['I pressed the seventh stamp. Not one mistake on the card.', 'Slowly, I walked down the stairs.']],
    ['end7', ['On the duty room desk, a folded apron and old glasses.', 'A small slip of paper is tucked under a teacup.', '“Both of you. Come on down now.”', '...It’s the caretaker’s handwriting.']],
    ['office', ['The oldest page of the logbook.', '“Two people walk the rounds. That is the rule. That one night, I sent her alone.”', '“I said my knee hurt. I should have gone in her place.”']],
    ['m_ryo', ['Even after the dormitory closed, the caretaker never left.', 'At 11 PM she lit the lamp and set two cans of cocoa on the desk.', 'Then she listened to the footsteps above until morning.', 'However much she wished to, she could not climb the stairs.']],
    ['office', ['The last page is from last winter.', '“Footsteps again tonight. I hope they are not cold.”', '...After that, the pages are blank.']],
    ['end5', ['The front door is open. Outside, a snowy morning.', 'But my feet will not move.', 'I have left Sayo up on the second floor.', 'Right behind my back, I heard a voice.']]],
  e: [
    ['end1', ['I pressed the seventh stamp. Not one mistake on the card.', 'I can still make it in time. Somehow, I was sure of it.']],
    ['end2', ['In the drawer, forty years of patrol cards.', 'I lay tonight’s card on top.', 'In the margin, round handwriting I know: “No mistakes.”']],
    ['m_land', ['That morning, as I fell down the stairs, I made a wish.', '“Once more, from 11 PM. This time I won’t fall asleep.”']],
    ['m_spill', ['That night, as she collapsed in the hallway, Sayo wished too.', '“I have to wake Saki before it gets cold.”']],
    ['story3', ['Our two wishes locked the night on the second floor.', 'I kept walking my rounds. Sayo kept looking for me.', 'Every night we passed each other, and never said a name.']],
    ['end5', ['At the front door, I stopped and turned around.', '“...Sayo.”', 'I said her name for the first time in forty years.']],
    ['end8', ['Right beside me, Sayo smiled.']]],
  f: [
    ['end1', ['Now I remember everything.', 'Tonight, there are two sets of footsteps on the stairs.']],
    ['office', ['The light is on in the duty room.', 'The caretaker is waiting at the door.']]]
};
function ending() {
  const K = G.endK || endKey(), sn = endSeen(), again = sn.includes(K); G.state = 'ending'; ambOn(false); fadeCol = '255,248,236'; fadeT = 1; $('hud').classList.remove('show'); G.perfect = G.fails + G.deaths === 0;
  G.clears++; STORE.set('nk_clears', G.clears); if (G.perfect) STORE.set('nk_true', 1 + STORE.get('nk_true', 0)); if (!again) sn.push(K); STORE.set('nk_ends', sn);
  const mi = K === 'e' || K === 'f' ? -1 : memN() < MEM.length ? memN() : -1; STORE.set('nk_mem', K === 'e' || K === 'f' ? MEM.length : Math.min(MEM.length, memN() + 1));
  const key = G.daily ? 'nk_day_' + G.daily : 'nk_best', old = STORE.get(key, 0), rec = !old || G.time < old; if (rec) STORE.set(key, G.time); const best = rec ? G.time : old;
  setTimeout(() => AC && SFX.bird(), 900); setTimeout(() => AC && SFX.bird(), 2400);
  const say = (t, st) => { const e = document.createElement('div'); e.className = 'ln'; e.style.cssText = st || ''; e.textContent = t; $('endTxt').append(e) }, clear = () => { $('endTxt').textContent = '' };
  const voice = (v, d) => VO[v] ? playVoice(v, { wet: .12, vol: 1.3 }) || d : d;
  const finish = () => {
    if (G.state !== 'ending') return; $('eSkip').style.display = 'none'; const L = ANOM, n = L.filter(a => G.found.has(a.id)).length, nx = ENDKEYS.find(k => !sn.includes(k));
    $('endStat').innerHTML = `—— ${ENDS[K].t} ——${again ? '' : '<span style="color:#e8b45a">　NEW</span>'}<br><span style="color:#cbbf9f">Endings ${sn.length} / ${ENDKEYS.length}　　Memories ${memN()} / ${MEM.length}</span><br><br><span style="font-size:1.35em;color:#fff">Clear time  ${fmtT(G.time)}</span>${rec ? '<span style="color:#e8b45a"> New best!</span>' : `<br>Best  ${fmtT(best)}`}<br>Sent back: ${G.fails}　Attacked: ${G.deaths}<br>Anomalies found: ${n} / ${ANOM.length} (${rankOf(n, ANOM.length)})` + (nx ? `<br><br><span style="color:#c9b27a">There is another ending.<br>Hint: ${ENDS[nx].h}</span>` : '<br><br><span style="color:#c9b27a">You have seen every ending. Thank you for playing.</span>');
    $('endBtns').style.display = 'flex'; $('end').classList.add('dim')
  };
  /* ことばを順に出す：[待つ秒, すること] */
  const seq = (L, i = 0) => { if (i >= L.length) return; seq.T = setTimeout(() => { if (G.state !== 'ending') return; L[i][1](); seq(L, i + 1) }, L[i][0] * 1000) };
  const pic = (n) => storyRun.pic && storyRun.pic(n);
  const night = () => { if (AC) SFX.chime(); clear(); say('11 PM.', 'font-size:1.5em;letter-spacing:.3em;color:#c33') };
  /* 眠りに落ちるまえに、記憶がひとつ戻る */
  const memory = done => mi < 0 ? done() : storyRun('end', [[MEM[mi][0], ['—— Saki’s memory ' + (mi + 1) + ' ——', ...MEM[mi][1]]]], done);
  const loop = (v, t, d0, after) => { say(t, 'color:#e9d9c0'); const d = voice(v, d0); seq([[d + 1.6, () => { clear(); if (after) after.forEach(x => say(x)) }], [after ? 2.2 + after.join('').length * .09 : .1, () => memory(() => { night(); seq([[2.8, () => { if (K === 'b') voice('v09', 1); finish() }]]) })]]) };
  const TAIL = {
    a: () => loop('v27', '“...It went cold again.”', 2.6), b: () => loop('v14', '“Thank you. ...Same again tonight, please.”', 2.6), c: () => loop('v28', '“Sorry I’m late. ...I came to wake you.”', 3.4, ['I turned around and reached out.', 'As my fingers touched the can, the morning came undone.']),
    d: () => loop('v29', '“The caretaker is waiting for us. ...She always has been.”', 3, ['I climbed the stairs once more.', 'This time, to bring Sayo back.']),
    e: () => { say('“You did well. ...Let’s go home.”', 'color:#ffe9c4'); const d = voice('v15', 2.6); seq([[d + 1.8, () => { clear(); say('The cocoa she handed me was still warm.') }], [3.4, () => say('Two sets of footprints, side by side in the new snow.')], [4, () => { pic('end11'); clear(); say('When we looked back, the light on the second floor was out.'); if (AC) SFX.bird() }], [3.8, finish]]) },
    f: () => { clear(); say('Caretaker: “Welcome back. You both made it down.”', 'color:#ffe9c4'); const d = voice('v30', 4); seq([[d + 1.6, () => { pic('end9'); clear(); say('“Is your knee better now?” Sayo asked.') }], [3.2, () => say('The caretaker laughed and set out three cans of cocoa.')], [3.4, () => say('The three of us sat by the stove and waited for morning.')], [3.2, () => say('One night was not enough for forty years of stories.')], [4.6, () => { pic('photo1'); clear(); say('We took down the photo in the hallway to bring it with us.') }], [3.6, () => { say('Sayo: “Let’s take one together next year, too.”', 'color:#ffe9c4'); voice('v31', 2.6) }], [4.6, () => { pic('end12'); clear(); say('Spring. The dormitory on the hill is gone.'); if (AC) SFX.bird() }], [3.4, () => say('On the top stone step stand three cans of cocoa.')], [3.4, () => say('The floor with no way down is nowhere anymore.')], [3.6, finish]]) }
  };
  $('eSkip').style.display = 'none'; $('eSkip').onclick = () => { storyRun.stop && storyRun.stop(); clearTimeout(seq.T); clear(); $('end').querySelectorAll('.bg').forEach((b, i) => { }); finish() };
  setTimeout(() => { show('end'); $('end').classList.remove('dim'); clear(); if (again) $('eSkip').style.display = 'block'; storyRun('end', ENDPAGES[K], TAIL[K], true) }, 2600)
}
/* 縦長の画面で、絵のどこを見せるか */
const PICPOS = { end5: '45% 50%', end7: '46% 50%', story2: '62% 50%', story1: '55% 50%', story3: '36% 50%', story4: '52% 50%', end1: '38% 50%', end2: '44% 50%', end3: '38% 50%', end4: '49% 50%', end8: '50% 50%', end9: '66% 50%', end10: '62% 50%', end11: '56% 50%', end12: '62% 50%', end6: '56% 50%', m_desk: '52% 50%', m_spill: '60% 50%', m_land: '40% 50%', m_ryo: '58% 50%', m_sayo: '36% 50%', office: '62% 50%', photo1: '50% 30%' };
/* 絵を切り替えながら読ませる。画面に触れると先へ進む */
function storyRun(id, pages, done, keep) {
  const box = $(id), el = $(id + 'Txt'); let bgs = box.querySelectorAll('.bg'); if (!bgs.length) { for (let i = 0; i < 2; i++) { const d = document.createElement('div'); d.className = 'bg'; box.prepend(d) } bgs = box.querySelectorAll('.bg') }
  let p = -1, l = 0, T = 0, cur = storyRun.cur ^ 1 || 0, img = null, over = false; bgs.forEach(b => b.classList.remove('on')); el.textContent = '';
  const line = () => { T = 0; if (over) return; const L = pages[p][1]; if (l < L.length) { const s = document.createElement('div'); s.className = 'ln'; s.textContent = L[l++]; el.append(s); if (AC) SFX.pen(); T = setTimeout(line, 900 + L[l - 1].length * (/[a-z]{2}/.test(L[l - 1]) ? 40 : 95)) } else T = setTimeout(page, 1500) };
  const pic = storyRun.pic = n => { if (n === img || !IM[n]) return; img = n; cur ^= 1; storyRun.cur = cur; const b = bgs[cur]; b.style.backgroundImage = `url(${IM[n].src})`; b.style.backgroundPosition = PICPOS[n] || 'center'; b.classList.remove('mv'); void b.offsetWidth; b.classList.add('on', 'mv'); bgs[cur ^ 1].classList.remove('on') };
  const page = () => { T = 0; if (++p >= pages.length) { over = true; box.onpointerdown = null; done(); return } if (!(keep && p === pages.length)) el.textContent = ''; l = 0; pic(pages[p][0]); T = setTimeout(line, 700) };
  storyRun.stop = () => { over = true; clearTimeout(T); box.onpointerdown = null };
  box.onpointerdown = e => { if (e.target.closest('button') || over || !T) return; clearTimeout(T); if (l < pages[p][1].length) line(); else page() }; page()
}
function typeLines(el, lines, done) { el.textContent = ''; let i = 0; const nx = () => { if (i >= lines.length) { done && done(); return } el.textContent += (i ? '\n' : '') + lines[i]; i++; if (AC && lines[i - 1]) SFX.pen(); setTimeout(nx, lines[i - 1] ? 1500 : 500) }; nx() }

/* ================= 入力 ================= */
const SET = Object.assign({ sens: 1, vol: 1, bob: 1, push: true, left: false, inv: false }, STORE.get('nk_set', {}));
const IN = { jx: 0, jy: 0, px: 0, py: 0, ty: 0, tp: 0, keys: {}, look: null, joyId: null, run: false, push: false, prun: false };
const ez = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k) };
const joy = $('joy'), knob = $('knob'), JR = 52; let jc = null, turnAnim = 0;
/* 移動：画面の片側ならどこに触れても、そこがスティックの中心になる */
function joyStart(e) { IN.joyId = e.pointerId; jc = { x: e.clientX, y: e.clientY }; joy.style.left = (jc.x - 65) + 'px'; joy.style.top = (jc.y - 65) + 'px'; joy.style.right = joy.style.bottom = 'auto'; joy.classList.add('act'); joyMove(e) }
function joyMove(e) {
  let dx = e.clientX - jc.x, dy = e.clientY - jc.y; const l = Math.hypot(dx, dy); IN.push = SET.push && l > JR * 1.45 && dy < 0; joy.classList.toggle('push', IN.push);
  if (l > JR * 1.9) { const o = l - JR * 1.9; jc.x += dx / l * o; jc.y += dy / l * o; joy.style.left = (jc.x - 65) + 'px'; joy.style.top = (jc.y - 65) + 'px' } /* 指が離れすぎたら中心もついてくる */
  const m = clamp((l - 6) / (JR - 6), 0, 1), c = l ? m ** 1.25 / l : 0; IN.jx = dx * c; IN.jy = dy * c; const k = l > JR ? JR / l : 1; knob.style.left = (40 + dx * k) + 'px'; knob.style.top = (40 + dy * k) + 'px'
}
function joyEnd(e) { if (e.pointerId !== IN.joyId) return false; IN.joyId = null; IN.jx = IN.jy = 0; IN.push = false; joy.classList.remove('act', 'push'); joy.style.left = joy.style.top = joy.style.right = joy.style.bottom = ''; knob.style.left = knob.style.top = '40px'; return true }
function lookBy(dx, dy, k = 1) { const s = 3.6 / clamp(Math.min(innerWidth, 1100), 500, 1100) * SET.sens * k; IN.ty -= dx * s * 1.15; IN.tp -= dy * s * (SET.inv ? -1 : 1) }
function press(e) { initAudio(); if (G.state !== 'play') return; if (e.pointerType === 'mouse') { if (cv.requestPointerLock && document.pointerLockElement !== cv) { try { const r = cv.requestPointerLock(); r && r.catch && r.catch(() => { }) } catch (x) { } } IN.look = { id: e.pointerId, x: e.clientX, y: e.clientY }; return } const side = SET.left ? e.clientX > innerWidth * .55 : e.clientX < innerWidth * .45; if (side && IN.joyId === null) joyStart(e); else if (!IN.look) IN.look = { id: e.pointerId, x: e.clientX, y: e.clientY } }
function drag(e) { if (e.pointerId === IN.joyId) { joyMove(e); return } if (document.pointerLockElement === cv) { lookBy(e.movementX, e.movementY, .62); return } if (!IN.look || e.pointerId !== IN.look.id) return; const c = e.getCoalescedEvents ? e.getCoalescedEvents() : null, q = c && c.length ? c[c.length - 1] : e; lookBy(q.clientX - IN.look.x, q.clientY - IN.look.y); IN.look.x = q.clientX; IN.look.y = q.clientY }
function lift(e) { if (joyEnd(e)) return; if (IN.look && e.pointerId === IN.look.id) IN.look = null }
for (const el of [cv, joy]) { el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId) } catch (x) { } press(e) }); el.addEventListener('pointermove', drag); el.addEventListener('pointerup', lift); el.addEventListener('pointercancel', lift) }
/* 走る：押している間、または軽くたたいて入れっぱなし。押したままなぞれば見回せる */
const runB = $('run'), turnB = $('turn'); let runT = 0;
runB.addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); runB.setPointerCapture(e.pointerId); runT = performance.now(); IN.was = IN.run; IN.run = true; if (!IN.look) IN.look = { id: e.pointerId, x: e.clientX, y: e.clientY } });
const runUp = e => { IN.run = performance.now() - runT < 230 ? !IN.was : false; lift(e) }; runB.addEventListener('pointerup', runUp); runB.addEventListener('pointercancel', runUp); runB.addEventListener('pointermove', drag);
const doTurn = () => { if (G.state === 'play' && turnAnim <= 0) { turnAnim = 1; IN.ty = 0 } };
turnB.addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); turnB.setPointerCapture(e.pointerId); doTurn(); if (!IN.look) IN.look = { id: e.pointerId, x: e.clientX, y: e.clientY } }); turnB.addEventListener('pointermove', drag); turnB.addEventListener('pointerup', lift); turnB.addEventListener('pointercancel', lift);
addEventListener('keydown', e => { if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); IN.keys[e.code] = true; initAudio(); if (e.code === 'KeyQ' && !e.repeat) doTurn(); if ((e.code === 'KeyP' || e.code === 'Escape') && G.state === 'play') openSet() });
addEventListener('keyup', e => { IN.keys[e.code] = false }); 
const padUI = kb => { if (document.body.classList.contains('kb') !== kb) document.body.classList.toggle('kb', kb) }; padUI(matchMedia('(hover:hover) and (pointer:fine)').matches);
addEventListener('pointerdown', e => padUI(e.pointerType === 'mouse'), true); addEventListener('keydown', e => { if (/^(Key[WASDQ]|Arrow|Shift)/.test(e.code)) padUI(true) }, true);
let WL = null; const awake = async () => { try { if (navigator.wakeLock && !document.hidden) WL = await navigator.wakeLock.request('screen') } catch (e) { } }; document.addEventListener('visibilitychange', () => { if (WL && !document.hidden) awake() });
const FS = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen, fsOn = () => document.fullscreenElement || document.webkitFullscreenElement; $('bFull').style.display = FS ? '' : 'none'; $('bFull').onclick = () => { try { const q = fsOn() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : FS.call(document.documentElement); q && q.catch && q.catch(() => { }) } catch (e) { } };
function ctlHint() { const e = $('ctl'); e.innerHTML = document.body.classList.contains('kb') ? 'Click the screen to start<br><b>W A S D</b> walk  <b>Mouse</b> look  <b>Shift</b> run  <b>Q</b> turn around  <b>P</b> settings' : SET.left ? '<span><b>Right side</b>: drag to walk</span>  <span><b>Left side</b>: drag to look</span>' : '<span><b>Left side</b>: drag to walk</span>  <span><b>Right side</b>: drag to look</span>'; if (!document.body.classList.contains('kb') && innerWidth < innerHeight) e.innerHTML += '<br><span style="opacity:.75">You can also play in landscape</span>'; e.classList.add('on'); clearTimeout(ctlHint.t); ctlHint.t = setTimeout(() => e.classList.remove('on'), 9000) }
const clr = () => { IN.keys = {}; IN.look = null; IN.joyId = null; IN.jx = IN.jy = 0; IN.push = IN.run = false }; addEventListener('blur', clr); addEventListener('orientationchange', () => { clr(); joy.classList.remove('act', 'push'); joy.style.left = joy.style.top = joy.style.right = joy.style.bottom = ''; knob.style.left = knob.style.top = '40px' });
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault()); document.addEventListener('contextmenu', e => { if (e.target.id !== 'shrImg') e.preventDefault() });
/* ゲームパッド */
let padB = 0; function pollPad(dt) { IN.px = IN.py = 0; IN.prun = false; const p = navigator.getGamepads && [...navigator.getGamepads()].find(p => p && p.connected); if (!p) return; const d = v => Math.abs(v) < .14 ? 0 : v; IN.px = d(p.axes[0] || 0); IN.py = -d(p.axes[1] || 0); IN.ty -= d(p.axes[2] || 0) * dt * 3 * SET.sens; IN.tp -= d(p.axes[3] || 0) * dt * 2 * SET.sens * (SET.inv ? -1 : 1); IN.prun = !!(p.buttons[7] && p.buttons[7].pressed || p.buttons[0] && p.buttons[0].pressed); const b = !!(p.buttons[1] && p.buttons[1].pressed); if (b && !padB) doTurn(); padB = b }
/* 設定 */
function applySet() { STORE.set('nk_set', SET); document.body.classList.toggle('lefty', SET.left); if (AC) master.gain.setTargetAtTime(SET.mute ? 0 : .9 * SET.vol, AC.currentTime, .05) }
let setFrom = 'play'; function openSet() { setFrom = G.state; if (G.state === 'play') { G.state = 'pause'; $('hud').classList.remove('show') } clr(); IN.ty = IN.tp = 0; if (document.pointerLockElement) document.exitPointerLock(); $('sSens').value = SET.sens; $('sTell').checked = SET.tell !== false; $('sMute').checked = !!SET.mute; $('sVol').value = SET.vol; $('sBob').value = SET.bob; $('sPush').checked = SET.push; $('sLeft').checked = SET.left; $('sInv').checked = SET.inv; $('bQuit').style.display = setFrom === 'play' ? '' : 'none'; show('set') }
for (const [i, k] of [['sSens', 'sens'], ['sVol', 'vol'], ['sBob', 'bob']]) $(i).addEventListener('input', e => { SET[k] = +e.target.value; applySet() }); for (const [i, k] of [['sPush', 'push'], ['sLeft', 'left'], ['sInv', 'inv'], ['sTell', 'tell'], ['sMute', 'mute']]) $(i).addEventListener('change', e => { SET[k] = e.target.checked; applySet() });
$('gear').addEventListener('click', () => { if (G.state === 'play') openSet() }); $('bSet').onclick = () => openSet(); $('bResume').onclick = () => { if (setFrom === 'play') { show(null); G.state = 'play'; $('hud').classList.add('show') } else show('title') }; $('bQuit').onclick = () => toTitle();
document.addEventListener('visibilitychange', () => { if (document.hidden && G.state === 'play') openSet() }); applySet();

/* ================= 毎フレーム ================= */
let last = 0;
/* 重いときは描画の細かさを自動で下げる */
const PRS = [Math.min(window.devicePixelRatio || 1, 1.75), 1.35, 1.1, .85, .68].filter((v, i, a) => !i || v < a[0]); let prI = 0, ema = 16, slowT = 0;
function tune(ms) { if (ms > 250 || G.state !== 'play') return; ema += (ms - ema) * .05; if (ema > 27) { slowT += ms; if (slowT > 2500 && prI < PRS.length - 1) { renderer.setPixelRatio(PRS[++prI]); resize(); slowT = 0; ema = 18 } } else slowT = 0 }
function frame(now) { requestAnimationFrame(frame); if (last) { tune(now - last); if (G.state === 'play' || G.state === 'trans') G.time += Math.min(1000, now - last) / 1000 } const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; update(dt, now / 1000); render(now / 1000) }
function update(dt, t) {
  if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('tip').style.opacity = 0 }
  fade += (fadeT - fade) * Math.min(1, dt * (fadeT > fade ? 6 : 2.4));
  if (G.state === 'death') { updateDeath(dt); return }
  if (G.state !== 'play' && G.state !== 'trans') return;
  if (G.state === 'play') {
    /* 移動 */
    pollPad(dt); let fwd = -IN.jy + IN.py, str = IN.jx + IN.px; const k = IN.keys;
    if (k.KeyW || k.ArrowUp) fwd = 1; if (k.KeyS || k.ArrowDown) fwd = -1; if (k.KeyA) str = -1; if (k.KeyD) str = 1;
    if (k.ArrowLeft) IN.ty += dt * 2.4; if (k.ArrowRight) IN.ty -= dt * 2.4;
    if (turnAnim > 0) { const d = Math.min(turnAnim, dt * 2.6); IN.ty += Math.PI * (ez(1 - turnAnim + d) - ez(1 - turnAnim)); turnAnim -= d }
    /* 視点はわずかに追いかけて、なめらかに */
    const sm = 1 - Math.exp(-dt * 26), ay = IN.ty * sm, ap = IN.tp * sm; P.yaw += ay; IN.ty -= ay; const p0 = P.pitch; P.pitch = clamp(P.pitch + ap, -.9, .8); IN.tp -= ap;
    const run = (k.ShiftLeft || k.ShiftRight || IN.run || IN.push || IN.prun) && fwd > .3 && P.stamina > 0 && !P.tired;
    const mag = Math.min(1, Math.hypot(fwd, str)); if (mag > .12) {
      const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
      let vx = (fx * fwd + rx * str), vz = (fz * fwd + rz * str); const vl = Math.hypot(vx, vz) || 1;
      const sp = (run ? 3.55 : P.tired ? 1.3 : P.speed) * mag * (fwd < 0 ? .75 : 1);
      { const a = 1 - Math.exp(-dt * 11); P.vx = (P.vx || 0) + (vx / vl * sp - (P.vx || 0)) * a; P.vz = (P.vz || 0) + (vz / vl * sp - (P.vz || 0)) * a; vx = P.vx * dt; vz = P.vz * dt } const L = W.L;
      if (inside(P.x + vx, P.z + vz, L)) { P.x += vx; P.z += vz } else if (inside(P.x + vx, P.z, L)) P.x += vx; else if (inside(P.x, P.z + vz, L)) P.z += vz;
      const moved = Math.hypot(vx, vz); P.dist += moved; P.stepAcc += moved; P.moving = Math.min(1, P.moving + dt * 5);
      const stride = run ? .95 : .62; if (P.stepAcc > stride) { P.stepAcc = 0; P.foot = -P.foot; if (AC) SFX.step(run ? 1.25 : .9, P.foot * .12) }
      P.runK += ((run ? 1 : 0) - P.runK) * Math.min(1, dt * 4);
    } else { P.vx = P.vz = 0; P.moving = Math.max(0, P.moving - dt * 4); P.runK += (0 - P.runK) * Math.min(1, dt * 4) }
    if (run && mag > .12) { P.stamina = Math.max(0, P.stamina - dt); if (P.stamina <= 0) { P.tired = true; P.gaspT = 0; P.gaspOut = true } }
    else { P.stamina = Math.min(SMAX, P.stamina + dt * (P.tired ? .675 : 1.05)); if (P.tired && P.stamina > 2.25) P.tired = false }
    /* 息切れ：体力が戻るまでゼェゼェが続き、だんだん落ち着く */
    if (P.tired || P.gaspN > 0) {
      if (P.tired) P.gaspN = 5; P.gaspT = (P.gaspT || 0) - dt;
      if (P.gaspT <= 0) { const lv = P.tired ? 1 : P.gaspN / 6; let d = .4; if (AC) d = SFX.gasp(.5 + lv * .95, P.gaspOut); P.gaspT = d + (P.gaspOut ? .05 : .1) + (1 - lv) * .22; if (P.gaspOut && !P.tired) P.gaspN--; P.gaspOut = !P.gaspOut }
      P.heave = Math.sin(t * 7.2) * .014 * (P.tired ? 1 : P.gaspN / 6)
    } else P.heave = 0;
    const stride2 = P.runK > .5 ? .95 : .62; P.bob = Math.sin(P.dist / stride2 * Math.PI) * (.028 + P.runK * .03) * P.moving * SET.bob;
    const wantFov = baseFov() + P.runK * (innerWidth < innerHeight ? 4 : 6); if (Math.abs(camera.fov - wantFov) > .05) { camera.fov += (wantFov - camera.fov) * Math.min(1, dt * 5); camera.updateProjectionMatrix() }
    $('run').classList.toggle('on', !!(run || IN.run)); $('stam').style.width = (P.stamina / SMAX * 100) + '%'; $('stam').parentNode.style.opacity = P.stamina < SMAX - .02 ? 1 : 0;
    /* 判定 */
    if (W.lobby) lobbyTick(dt); else {
    if (P.z < -1) P.entered = true;
    if (P.z < -W.L - .3) { if (W.stairW) { if (P.z < -W.L - CW - 1.7) judge('fwd', true) } else if (P.z < -W.L - CW && W.hallF && W.hallF.toLocal(P.x, P.z)[0] < HALL.x) judge('fwd') }
    if (P.entered && P.x > 8 && W.hallB.toLocal(P.x, P.z)[0] < HALL.x) judge('back');
    updateTally(dt); if (W.beam) W.beam(dt, t); if (W.stairW) W.stairW.userData.tick(dt, t);
    if (W.bow) { /* 近づくとこちらを向き、ひとこと言って、両手を前にそろえて頭を下げる */
      const d = Math.hypot(P.x - BOW.x, P.z - BOW.z), b0 = W.bow; if (d < 3.6 && !W.said) { W.said = 1; W.bowT = 0; const E = G.endK ||= endKey(), q = BOWSAY[E], s = spatial(BOW.x, BOW.z), v = VO[q[0]] ? q[0] : 'v13'; W.sayD = q[2]; if (VO[v]) playVoice(v, { pan: s.pan * .6, wet: .22, vol: 1.25, delay: .5 }); setTimeout(() => G.state === 'play' && tip(q[1], q[2] + 1.6), 500) }
      if (W.said) W.bowT += dt; const D = (W.sayD || 2) + .9, u = (W.bowT || 0) - D, b = !W.said ? 0 : u < 0 ? 0 : u < 1.1 ? ez(u / 1.1) : u < 2.5 ? 1 : 1 - ez((u - 2.5) / 1.5);
      b0.rotation.y += clamp(Math.atan2(P.x - BOW.x, P.z - BOW.z) - b0.rotation.y, -dt * 1.2, dt * 1.2) * (d < 5.5 && b < .02 ? 1 : 0); b0.updateMatrixWorld(true); b0.tick(dt, { look: d < 6.5 && b < .02, lookMax: .5, jaw: W.said && W.bowT > .55 && W.bowT < (W.sayD || 2) + .3 ? .03 + Math.abs(Math.sin(W.bowT * 9)) * .06 : 0 }); b0.bow(b) }
    if (!P.entered && P.x > 7.65 && P.z > 0 && !P.warned) { P.warned = 1; tip('The round is not finished yet.', 3) }
    }
    P3.x = P.x; P3.z = P.z; dt60 = dt; const an = G.an; if (an && an.update) an.update(S, dt);
    for (const tc of W.touch) if (tc.on && Math.hypot(P.x - tc.x, P.z - tc.z) < tc.r + .22) { die(tc.kind); break }
  updateGirl(dt, t);
    { const lv = an && an.danger ? dangerLevel() : 0; P.roll = Math.sin(t * 1.3) * .012 * lv; if (lv > .55 && Math.random() < dt * 3 * lv) { const l = W.lights.filter(l => l.v > 0 && Math.abs(l.z - P.z) < 7)[0]; if (l) { const v0 = l.v; l.set(.05); setTimeout(() => { if (l.v < .1) l.set(v0) }, rnd(60, 160)); if (AC) SFX.crackle(spatial(l.x, l.z).pan) } } }
    if (an && an.danger && AC) { const lv = dangerLevel(); if (lv > .2) { heartT -= dt; if (heartT <= 0) { SFX.heart(lv); heartT = lerp(1.1, .42, lv) } } }
  }
}
function dangerLevel() {
  const an = G.an; if (!an) return 0;
  if (an.id === 'chase') return S.lv || 0; if (an.id === 'footprints') return clamp(1 - Math.abs(P.z - (S.z || -99)) / 5, 0, 1);
  if (an.id === 'knock' || an.id === 'door_hand') return S.d ? clamp(1 - Math.abs(P.z - S.d.z) / 5, 0, 1) : 0; if (an.id === 'hair') return clamp(1 - Math.abs(P.z - S.z) / 5, 0, 1);
  if (an.danger === 'girl' || an.danger === 'ceiling' || an.danger === 'follow') return ['walk', 'still', 'stalk', 'rush'].includes(GIRL.state) ? clamp(1 - Math.hypot(P.x - GIRL.x, P.z - GIRL.z) / 5, 0, 1) : 0;
  let best = 0; for (const tc of W.touch) best = Math.max(best, clamp(1 - (Math.hypot(P.x - tc.x, P.z - tc.z) - tc.r) / 4, 0, 1)); return best
}
function girlAnomalous(gc) { return !!(gc.v || gc.h || gc.speed || gc.two || gc.nododge || gc.backward || gc.fromDoor || gc.stalk || gc.ceiling) }
function girlSteps(dt, gc) { GIRL.stepAcc += GIRL.speed * dt; if (GIRL.stepAcc > .55) { GIRL.stepAcc = 0; if (AC && !gc.silent) { const s = spatial(GIRL.x, GIRL.z); if (s.d < 14) SFX.slipper(s.vol * .9, s.pan) } } }
/* すれ違うときの、さきのことば。物語の中では声をかけ、メモを読んだあとは、心の中だけ。
   異変があってもなくても同じように出るので、答えの手がかりにはならない */
const TALK = [['v19', 3.9, [[0, 'Saki: “Hey, it’s past lights-out.<br>You should go back to your room.”']]], ['v20', 2.7, [[0, 'Saki: “Huh? Can’t you hear me?”']]], ['v21', 4.9, [[0, 'Saki: “Hey, where are you going?”'], [2.7, 'Saki: “...Who is that cocoa for?”']]]];
const THINK = { 2: '(...That girl again.)', 4: '(She seems to be looking for someone.)', 6: '(I feel like I know that girl.)' };
const think = c => c === 6 && endSeen().some(k => k !== 'a') ? '(...Sayo. That girl is Sayo.)' : THINK[c];
function sakiTalk(dt, dist) {
  if (G.learn) {
    G.tkT = (G.tkT || 0) - dt; const i = G.tk || 0, q = TALK[i]; if (!q || G.tkT > 0 || !P.entered) return;
    if (i === 0 ? dist > 7.5 : i === 1 ? dist > 3.6 && !GIRL.passed : !GIRL.passed || dist < 1) return;
    G.tk = i + 1; G.tkT = q[1] + .55; G.talked = true; if (VO[q[0]]) playVoice(q[0], { wet: .22, vol: 1.1 });
    q[2].forEach(([t, s], k) => { const show = () => G.learn && G.state === 'play' && tip(s, (q[2][k + 1] ? q[2][k + 1][0] : q[1]) - t + .5); t ? setTimeout(show, t * 1000) : show() }); return
  }
  G.th ||= new Set(); if (G.endless || G.daily || G.final || !P.entered || dist > 6.5 || G.th.has(G.count) || !(G.count === 0 || THINK[G.count])) return;
  G.th.add(G.count); tip(G.count ? think(G.count) : G.talked ? '(...Do not speak to her.<br>But I already did.)' : '(I must not speak to that girl.)', 4)
}
function updateGirl(dt, t) {
  const gc = GIRL.cfg, m = GIRL.mesh; if (GIRL.state === 'none') { m.visible = false; if (GIRL.mesh2) GIRL.mesh2.visible = false; return }
  if (GIRL.state === 'wait') {
    if (P.entered || P.x < 1.8) {
      GIRL.state = gc.still ? 'still' : gc.fromDoor ? 'walk' : 'enter';
      if (gc.still) { GIRL.z = rnd(-11, -15); GIRL.x = 0 }
      if (gc.fromDoor) { const d = W.doors.find(d => d.num === 205) || W.doors[2]; GIRL.z = d.z; GIRL.x = d.x + (d.side < 0 ? .25 : -.25); d.open(-1.1); GIRL.exitX = d.side < 0 ? .45 : -.45; if (AC) { const s = spatial(d.x, d.z); SFX.creak(s.pan, s.vol) } }
    } else return
  }
  m.visible = true;
  const dist = Math.hypot(P.x - GIRL.x, P.z - GIRL.z);
  sakiTalk(dt, dist);
  if (GIRL.state === 'enter') { GIRL.x += GIRL.speed * dt; if (GIRL.x > .1) GIRL.z += GIRL.speed * dt; if (GIRL.x >= .7) { GIRL.x = .7; GIRL.state = 'walk' } girlSteps(dt, gc) }
  /* 走ってくる：遠くで気づいて引き返せば間に合う */
  if (GIRL.state === 'walk' || GIRL.state === 'still') { const r = gc.still ? 4.6 : gc.v === 'girl_reach' ? 5.4 : gc.v === 'girl_noface' || gc.v === 'girl_hollow' ? 2.7 : gc.nododge ? 2.5 : 0; if (r && dist < r && !GIRL.passed && P.entered) { GIRL.state = 'rush'; GIRL.rt = gc.v === 'girl_reach' ? .2 : .5; GIRL.rv = r > 4 ? 4.4 : 3.3; if (AC) { SFX.sting(.65); SFX.bang(.3, spatial(GIRL.x, GIRL.z).pan) } if (!gc.v) setGirl('girl_run', GIRL.h) } }
  if (GIRL.state === 'rush') { GIRL.rt -= dt; GIRL.speed = 0; if (GIRL.rt <= 0) { GIRL.speed = GIRL.rv; if (chaseStep(GIRL, GIRL.rv, dt) < .6) die('girl'); girlSteps(dt, gc) } }
  if (GIRL.state === 'walk') {
    if (GIRL.exitX !== undefined) { GIRL.x += (GIRL.exitX - GIRL.x) * Math.min(1, dt * 2); if (Math.abs(GIRL.x - GIRL.exitX) < .05) GIRL.exitX = undefined }
    const near = GIRL.z < P.z + .5 && GIRL.z > P.z - 3.5;
    if (!GIRL.passed && near && !gc.nododge && !gc.ceiling) { const tx = P.x > 0 ? -1 : 1; GIRL.x += (tx - GIRL.x) * Math.min(1, dt * 3) }
    if (gc.nododge && !GIRL.passed && GIRL.exitX === undefined) GIRL.x += (P.x * .3 + .15 - GIRL.x) * Math.min(1, dt * .8);
    GIRL.z += GIRL.speed * dt; if (GIRL.z > P.z + .4) GIRL.passed = true;
    if (GIRL.z > .9) GIRL.state = 'corner';
    if (gc.stalk && GIRL.passed && GIRL.z > P.z + 1.6) { GIRL.state = 'stalk'; if (AC) setTimeout(() => AC && SFX.sting(.25), 300) }
    girlSteps(dt, gc);
    if (gc.ceiling) { if (dist < 7.5 && P.entered) { if (GIRL.speed < 2 && AC) SFX.sting(.5); GIRL.speed = 4 } GIRL.x += clamp(P.x - GIRL.x, -dt, dt); if (Math.abs(GIRL.z - P.z) < .6) die('ceiling') }
    if (girlAnomalous(gc) && !gc.ceiling && dist < .45) die('girl');
  } else if (GIRL.state === 'corner') {
    if (GIRL.x < HALL.c) { GIRL.z = Math.min(HW, GIRL.z + GIRL.speed * dt * .5); GIRL.x = Math.min(HALL.c, GIRL.x + GIRL.speed * dt) } else GIRL.z += W.side * GIRL.speed * dt; if (Math.abs(GIRL.z - HW) > 6) { GIRL.state = 'gone'; m.visible = false }
    girlSteps(dt, gc);
  } else if (GIRL.state === 'stalk') {
    /* 見ているあいだは止まる。目を離すと走ってくる */
    const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), see = ((GIRL.x - P.x) * fx + (GIRL.z - P.z) * fz) / (dist || 1) > .62; GIRL.speed = see ? 0 : 3.9; if (!see) { chaseStep(GIRL, 3.9, dt); girlSteps(dt, gc) }
    if (dist < .5) die('follow');
  } else if (GIRL.state === 'still') {
    if (dist < .8) die('girl');
  } else if (GIRL.state === 'gone') {
    m.visible = false; if (GIRL.mesh2) GIRL.mesh2.visible = false;
    if (gc.follow && GIRL.followN < 40 && P.moving > .5) { GIRL.stepAcc += dt; if (GIRL.stepAcc > .62) { GIRL.stepAcc = 0; GIRL.followN++; if (AC) SFX.slipper(.55, rnd(-.15, .15)) } }
    return
  }
  /* 向き：進む方向へなめらかに回る */
  const walking = GIRL.state !== 'still' && GIRL.speed > 0, mx = GIRL.x - (GIRL.px ?? GIRL.x), mz = GIRL.z - (GIRL.pz ?? GIRL.z); GIRL.px = GIRL.x; GIRL.pz = GIRL.z;
  let want = GIRL.yaw; if (GIRL.state === 'stalk' || GIRL.state === 'rush') want = Math.atan2(P.x - GIRL.x, P.z - GIRL.z); else if (Math.hypot(mx, mz) > .0005 && Math.hypot(mx, mz) < .5) want = Math.atan2(mx, mz) + (gc.backward ? Math.PI : 0); let dy = want - GIRL.yaw; while (dy > Math.PI) dy -= 6.2832; while (dy < -Math.PI) dy += 6.2832; GIRL.yaw += dy * Math.min(1, dt * 7);
  let jx = 0, tw = 0; if (girlAnomalous(gc) && !gc.fromDoor && !gc.nododge || gc.v) { GIRL.tw = (GIRL.tw ?? rnd(1, 3)) - dt; if (GIRL.tw < 0) { jx = rnd(-.03, .03); tw = rnd(-.7, .7); if (GIRL.tw < -.22) { GIRL.tw = rnd(1.4, 3.6); if (AC && dist < 9) SFX.crackle(spatial(GIRL.x, GIRL.z).pan) } } }
  const up = gc.ceiling; if (up && GIRL.mesh.v !== 'girl_ceil') setGirl('girl_ceil', GIRL.h); if (GIRL.state === 'stalk' && !gc.v && m.v !== 'girl_stare') m.setLook('girl_stare');
  m.rotation.order = 'YXZ'; m.position.set(GIRL.x + jx, up ? W.H : stairY(GIRL.x), GIRL.z); m.rotation.set(0, GIRL.yaw, up ? Math.PI : 0); m.updateMatrixWorld(true); m.lookAtP = P3;
  const pose = GIRL.state === 'rush' ? 'rush' : gc.v === 'girl_reach' ? 'reach' : GIRL.state === 'stalk' || up || gc.v === 'girl_run' ? null : gc.nocan ? null : gc.v && gc.v !== 'girl_wet' ? null : 'phone';
  m.tick(dt, { move: walking ? GIRL.speed : 0, rev: gc.backward, pose, limp: gc.v === 'girl_hollow' || gc.v === 'girl_reach', look: GIRL.state === 'stalk' || up && dist < 7 || GIRL.state === 'still' && dist < 4 }); if (tw) m.turn('Head', [0, 0, 1], tw);
  GIRL.shadow.visible = !up; GIRL.shadow.position.set(GIRL.x, .009, GIRL.z); GIRL.shadow.scale.setScalar(GIRL.h / 1.6);
  if (GIRL.mesh2) { const n = GIRL.mesh2; n.visible = m.visible; n.position.set(-GIRL.x * .9, 0, GIRL.z - 1.4); n.rotation.y = GIRL.yaw; n.phase = m.phase + .5; n.updateMatrixWorld(true); n.tick(dt, { move: .0001 + GIRL.speed * .0001, pose: 'phone' }); if (Math.hypot(P.x + GIRL.x * .9, P.z - GIRL.z + 1.4) < .45) die('girl') }
}
function render(t) {
  for (const v of VIEWS) v.uniforms.t.value = t;
  if (W && G.state === 'title' && !IM.title) { camera.position.set(P.x + Math.sin(t * .23) * .08, 1.56, P.z); camera.rotation.set(.02 + Math.sin(t * .31) * .01, Math.sin(t * .17) * .04, 0); renderer.render(scene, camera); fc.clearRect(0, 0, fx.width, fx.height); return }
  if (W && (G.state === 'play' || G.state === 'pause' || G.state === 'trans' || G.state === 'death' || G.state === 'ending')) {
    const sk = shake * .05; camera.position.set(P.x + (Math.random() - .5) * sk, 1.56 + stairY(P.x, P.z) + P.bob + (P.heave || 0) + (Math.random() - .5) * sk, P.z); camera.rotation.set(P.pitch + (Math.random() - .5) * sk * .5, P.yaw + (Math.random() - .5) * sk * .5, P.roll || 0);
    assignLights(); renderer.autoClear = true; camera.layers.set(0); renderer.render(scene, camera);
    if (DA && DA.rm.visible) { const bg = scene.background; scene.background = null; renderer.autoClear = false; renderer.clearDepth(); camera.layers.set(1); renderer.render(scene, camera); scene.background = bg; renderer.autoClear = true; camera.layers.set(0) }
  } else { renderer.setClearColor(0, 1); renderer.clear() }
  drawFX(t);
}
/* 画面効果：粒子・周辺減光・暗転・驚かし */
const GRAIN = [0, 1, 2].map(() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255 | 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() < .5 ? 14 : 0 } g.putImageData(d, 0, 0); return c });
function drawFX(t) {
  const w = fx.width, h = fx.height; fc.clearRect(0, 0, w, h);
  if (JS.t >= 0) { drawScare(t, w, h); return }
  if (G.state === 'play' || G.state === 'pause' || G.state === 'trans' || G.state === 'ending' || G.state === 'death') {
    const r = fc.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .25, w / 2, h / 2, Math.max(w, h) * .75);
    const lv = G.state === 'play' && G.an && G.an.danger ? dangerLevel() : 0;
    r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${.75 + lv * .2})`); fc.fillStyle = r; fc.fillRect(0, 0, w, h);
    const gp = fc.createPattern(GRAIN[(t * 24 | 0) % 3], 'repeat'); fc.fillStyle = gp; fc.fillRect(0, 0, w, h);
  }
  if (fade > .003) { fc.fillStyle = `rgba(${fadeCol},${fade})`; fc.fillRect(0, 0, w, h) }
}
function drawScare(t, w, h) {
  const j = JS.t, now = performance.now(); JS.t += Math.min(.05, (now - (JS.l || now)) / 1000); JS.l = now;
  if (j < 1.6) {
    if (j < .07) { /* 光るのは最初の一瞬だけ（点滅は光に敏感な人に危ない） */ fc.globalCompositeOperation = 'difference'; fc.fillStyle = 'rgba(255,255,255,.85)'; fc.fillRect(0, 0, w, h); fc.globalCompositeOperation = 'source-over' }
    const vg = fc.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .2, w / 2, h / 2, Math.max(w, h) * .62); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,0,0,.95)'); fc.fillStyle = vg; fc.fillRect(0, 0, w, h);
    fc.fillStyle = `rgba(140,0,0,${.05 + Math.random() * .14})`; fc.fillRect(0, 0, w, h);
  } else {
    fc.fillStyle = '#000'; fc.fillRect(0, 0, w, h); const a = clamp((j - 2) / .8, 0, 1) * (j > 4.4 ? clamp(1 - (j - 4.4) / .6, 0, 1) : 1); fc.globalAlpha = a; fc.textAlign = 'center'; fc.textBaseline = 'middle';
    fc.fillStyle = '#b9b1a6'; fc.font = `500 ${Math.min(26, w / 18)}px ${MINCHO}`; fc.fillText(JS.msg, w / 2, h / 2 - 16); fc.globalAlpha = 1
  }
}

/* ================= 画面遷移 ================= */
/* 物語のはじまり：一階の当番室の前で寮長と話し、階段を上がって、二階の一回目の見回りへ */
const LB = { x: 3.4, z: -7.2, s0: -3.2, s1: -1.2, n: 10 };
function lobbyIn(x, z) {
  if (z <= LB.z + .3) return x > LB.s0 + .28 && x < LB.s1 - .28 && z > LB.z - 4;
  if (z > -.35 || x > LB.x - .32 || x < -LB.x + .3 || (x > LB.x - .7 && z > -3.1)) return false;
  return !(W.old && Math.hypot(x - W.old.x, z - W.old.z) < .62 || Math.hypot(x + 2.72, z + 1.95) < .5 || (x < -2.3 && z < -3.45 && z > -5.15) || Math.hypot(x - 2.98, z + 3.24) < .42)
}
function buildLobby() {
  clearWorld(); stMats(); const H = 2.6, w = world, X = LB.x, Z = LB.z; W = { L: 22, H, doors: [], lights: [], cfg: {}, decals: [], touch: [], lobby: 1, side: -1 };
  slab(w, -X, X, Z, 0, H); w.add(wallX(-X, Z, 0, 1, H)); w.add(wallZ(Z, LB.s1, X, 1, H)); w.add(wallZ(Z, -X, LB.s0, 1, H));
  const a = -5.7, b = -3.5, m = (a + b) / 2, dm = (map, o = {}) => new THREE.MeshLambertMaterial({ map, ...DECAL, ...o }), cm = c => new THREE.MeshLambertMaterial({ color: c }), PI = Math.PI;
  /* 当番室の窓口がある右の壁。中は少し奥まっている */
  w.add(wallX(X, Z, a, -1, H)); w.add(wallX(X, b, 0, -1, H)); w.add(plane(b - a, .95, tiled(MAT.wain, 1, 1), X, .475, m, -PI / 2)); w.add(plane(b - a, .5, tiled(MAT.wall, 1.7, .4), X, 2.35, m, -PI / 2));
  if (IM.office) { const t = new THREE.Texture(IM.office); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; w.add(plane(3.3, 1.86, new THREE.MeshBasicMaterial({ map: t, color: 0xd8cfc0 }), X + .48, 1.6, m, -PI / 2)) }
  for (const [z, ry] of [[a, 0], [b, PI]]) w.add(plane(.5, 1.2, cm(0x3a3022), X + .25, 1.55, z, ry)); w.add(plane(.5, b - a, cm(0x2a231a), X + .25, 2.1, m, 0, PI / 2)); w.add(plane(.5, b - a, cm(0x4a3420), X + .25, .97, m, 0, -PI / 2));
  w.add(plane(b - a, 1.15, new THREE.MeshStandardMaterial({ color: 0xbfd0d8, transparent: true, opacity: .1, roughness: .08, metalness: .2, depthWrite: false }), X - .004, 1.525, m, -PI / 2));
  for (const y of [.95, 2.1]) w.add(box(.09, .06, b - a + .1, MAT.frame, X - .02, y, m)); for (const z of [a, m, b]) w.add(box(.07, 1.15, .05, MAT.frame, X - .015, 1.525, z)); w.add(box(.36, .04, b - a + .1, MAT.wood, X - .17, .97, m)); w.add(box(.3, .03, b - a, MAT.frame, X - .15, .935, m));
  /* 窓口に置いた名簿と呼び鈴 */
  w.add(plane(.3, .22, dm(textTex(300, 220, (g, p, h) => { g.fillStyle = '#e9e2cc'; g.fillRect(0, 0, p, h); g.fillStyle = '#5b2a20'; g.fillRect(0, 0, p, 34); g.strokeStyle = '#9b927c'; for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(14, 34 + i * 26); g.lineTo(p - 14, 34 + i * 26); g.stroke() } })), X - .2, .993, -4.15, 0, -PI / 2)); { const bl = new THREE.Mesh(new THREE.SphereGeometry(.045, 16, 8, 0, 7, 0, 1.6), MAT.metal); bl.position.set(X - .2, .992, -3.8); w.add(bl) }
  const sign = (t, x, y, z, ry, W0 = .7, bg = '#e9e3d0', fg = '#1d1a16') => w.add(plane(W0, .2, dm(textTex(420, 120, (g, p, q) => { g.fillStyle = bg; g.fillRect(0, 0, p, q); g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(6, 6, p - 12, q - 12); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = 62; do g.font = `800 ${f}px ${MINCHO}`; while (g.measureText(t).width > p - 40 && --f > 20); g.fillText(t, p / 2, q / 2 + 4) })), x, y, z, ry));
  sign('DUTY ROOM', X - .012, 2.3, m, -PI / 2); sign('2F  ROOMS', LB.s1 + .62, 2.05, Z + .012, 0, .78, '#1d4a35', '#f3efe0');
  const d = makeDoor(0, 1, 0, { plate: 'CARETAKER', name: '' }); d.g.position.set(X, 0, -6.45); w.add(d.g); const d2 = makeDoor(0, -1, 0, { plate: 'LAUNDRY', name: '' }); d2.g.position.set(-X, 0, -5.6); w.add(d2.g);
  const n = wallNote('CURFEW', '10 PM sharp'); n.position.set(1.0, 1.55, Z + .01); w.add(n); const n2 = wallNote('WATCH FIRES', 'Rounds hourly'); n2.position.set(-X + .01, 1.55, -3); n2.rotation.y = PI / 2; w.add(n2);
  const ck = clockTex(); drawClock(ck, 10, 55); const cb = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .05, 32), MAT.dark); cb.rotation.x = PI / 2; cb.position.set(2.2, 2.05, Z + .024); w.add(cb); w.add(plane(.37, .37, dm(ck, { transparent: true, emissive: 0x222222, emissiveMap: ck }), 2.2, 2.05, Z + .052));
  const bd = makeBoard(-4.3, {}); bd.g.position.x = -X; w.add(bd.g);
  /* 石油ストーブ */
  { const s = new THREE.Group(); s.position.set(-2.72, 0, -1.95); s.rotation.y = 1.15; s.scale.setScalar(1.18); const iv = new THREE.MeshLambertMaterial({ color: 0xcfc7b2 }), iv2 = new THREE.MeshLambertMaterial({ color: 0xa39b86 }), cy = (r0, r1, h, mt, y, n = 28) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), mt); c.position.y = y; s.add(c); return c };
    cy(.29, .3, .018, iv2, .012).scale.set(1, 1, .86); cy(.27, .2, .07, iv, .075).scale.set(1, 1, .86); cy(.265, .27, .012, iv2, .115).scale.set(1, 1, .86); cy(.18, .185, .07, iv, .155); cy(.155, .155, .34, iv, .36); cy(.15, .15, .035, new THREE.MeshBasicMaterial({ color: 0xff8a3a }), .545); cy(.185, .185, .032, iv, .578); cy(.15, .15, .006, iv2, .597);
    { const f = plane(.115, .07, new THREE.MeshBasicMaterial({ color: 0xff9a45 }), 0, .4, .157); s.add(f); s.add(plane(.135, .09, MAT.dark, 0, .4, .1555)); s.add(plane(.12, .075, iv2, 0, .27, .1565)); const k = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .03, 14), iv2); k.rotation.x = PI / 2; k.position.set(0, .155, .195); s.add(k) }
    for (let i = 0; i < 16; i++) { const q = (i + .5) / 16 * 6.283; s.add(box(.003, .4, .003, MAT.metal, Math.cos(q) * .2, .375, Math.sin(q) * .2)) } for (const y of [.2, .55]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.2, .004, 6, 36), MAT.metal); r.rotation.x = PI / 2; r.position.y = y; s.add(r) }
    const hl = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.halo, color: 0xff7a30, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .3 })); hl.scale.set(.8, .6, 1); hl.position.set(0, .42, .2); s.add(hl); const l = W.fire = new VLight(0xff8a3c, 1.6, 4, 1.6); l.position.set(0, .5, .45); s.add(l); s.add(shadowBlob(0, 0, .9, .9, .5)); w.add(s) }
  /* 掲示板の下の長椅子 */
  { const bx = -2.78, bz = -4.3; for (const o of [-.135, 0, .135]) w.add(box(.125, .035, 1.5, MAT.wood, bx + o, .42, bz)); for (const q of [-.62, .62]) { for (const o of [-.15, .15]) w.add(box(.05, .4, .05, MAT.wood, bx + o, .2, bz + q)); w.add(box(.3, .05, .04, MAT.wood, bx, .37, bz + q)) } w.add(box(.04, .04, 1.24, MAT.wood, bx, .13, bz)); w.add(shadowBlob(bx, bz, .7, 1.8, .5)) }
  /* 下駄箱（玄関に向かって左） */
  w.add(box(.44, 1.15, 2.7, MAT.wood, X - .22, .575, -1.7)); for (const u of [-1.02, -2.38]) for (let r = 0; r < 4; r++) { const y = .17 + r * .27; w.add(plane(1.26, .235, cm(0x1c130c), X - .4405, y, u, -PI / 2)); w.add(box(.05, .018, 1.28, MAT.wood, X - .455, y - .125, u)); for (let i = 0; i < 6; i++) if ((i * 5 + r * 3 + (u < -2 ? 1 : 0)) % 4 < 2) for (const o of [-.05, .05]) w.add(box(.1, .055, .085, (i + r) % 3 ? MAT.slip : MAT.binGray, X - .47, y - .088, u - .52 + i * .21 + o)) }
  /* 傘立て */
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(.15, .13, .5, 16, 1, true), MAT.binGray); c.position.set(2.98, .25, -3.24); w.add(c); for (const [x, t, mt] of [[-.05, .1, MAT.dark], [.05, -.12, MAT.binBlue], [0, .04, MAT.red]]) { const u = new THREE.Mesh(new THREE.CylinderGeometry(.028, .012, .8, 8), mt); u.position.set(2.98 + x, .5, -3.24); u.rotation.z = t; w.add(u) } }
  /* 玄関：欄間つきの引き戸と、外の雪 */
  const F = MAT.frameLight, DW = 1.7; w.add(wallZ(0, -X, -DW, -1, H)); w.add(wallZ(0, DW, X, -1, H)); { /* 戸の外：コンクリートのポーチ、その先に前庭・街灯・石段の降り口・町（冒頭の外観と同じ景色） */
    const D = .95, PW = 2.15, y = new THREE.MeshLambertMaterial({ map: MAT.wall.map, color: 0x8d9690 });
    w.add(plane(9.6, 5.4, viewMat(false, { im: 'yard_night', hw: 4.8, hh: 2.7, dep: 7, w: 17, h: 12.75, off: .04, drift: 0 }), 0, 1.75, 3.5, PI));
    const sm = new THREE.MeshLambertMaterial({ color: 0x5d6b80, emissive: 0x0c1220 }); w.add(plane(9.6, 2.7, sm, 0, -.03, D + 1.3, 0, -PI / 2)); w.add(plane(PW * 2, D, tiled(MAT.floor, 3, 1.4), 0, .0, D / 2, 0, -PI / 2));
    w.add(plane(PW * 2 + .6, D + .3, y, 0, 3.05, D / 2, 0, PI / 2)); for (const q of [-1, 1]) w.add(plane(D, 3.1, y, q * PW, 1.5, D / 2, -q * PI / 2));
    /* ポーチの丸いアーチ（集合写真・外観と同じ） */
    { const AR = 1.56, sp = 1.5, sh = new THREE.Shape(), a8 = []; sh.moveTo(-PW - .2, -.05); sh.lineTo(-AR, -.05); sh.lineTo(-AR, sp); for (let i = 0; i <= 28; i++) { const t = PI - i / 28 * PI, c = [Math.cos(t) * AR, sp + Math.sin(t) * 1.42]; sh.lineTo(...c); a8.push(c) } sh.lineTo(AR, -.05); sh.lineTo(PW + .2, -.05); sh.lineTo(PW + .2, 3.2); sh.lineTo(-PW - .2, 3.2);
      const g = new THREE.ExtrudeGeometry(sh, { depth: .3, bevelEnabled: false }), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.3, uv.getY(i) / 1.3); const m = new THREE.Mesh(g, y); m.position.z = D - .3; w.add(m) }
    { const s = plane(PW * 2, .5, new THREE.MeshBasicMaterial({ map: TX.blob, color: 0xb9c8e0, transparent: true, opacity: .5, depthWrite: false, ...DECAL }), 0, .012, D - .12, 0, -PI / 2); w.add(s) }
    { const gl = new THREE.Mesh(new THREE.SphereGeometry(.13, 18, 10), new THREE.MeshBasicMaterial({ color: 0xd8dccb })); gl.position.set(0, 2.98, .4); w.add(gl) } const l = new VLight(0xc9d2c4, 1.5, 4, 1.5); l.position.set(0, 2.5, .4); w.add(l); const l2 = new VLight(0xffd9a0, 1.3, 5, 1.6); l2.position.set(-1.7, 1.6, D + .7); w.add(l2);
    w.add(plane(DW * 2, 1.02, new THREE.MeshBasicMaterial({ map: frostTex(), color: 0x7d8da2, transparent: true, opacity: .34, depthWrite: false }), 0, 1.48, -.004, PI)) }
  w.add(plane(DW * 2, .8, new THREE.MeshLambertMaterial({ color: 0x8d979c, transparent: true, opacity: .9 }), 0, .55, -.012, PI)); for (const x of [-DW, -DW / 2, 0, DW / 2, DW]) w.add(box(.08, 2.55, .07, F, x, 1.28, -.03)); for (const [y, h] of [[.08, .16], [.97, .06], [1.98, .1], [2.56, .08]]) w.add(box(DW * 2, h, .07, F, 0, y, -.03)); for (const x of [-.09, .09]) w.add(box(.02, .18, .03, MAT.dark, x, 1.1, -.075));
  /* すのこ */
  for (const u of [-1.02, -2.38]) { for (let i = 0; i < 5; i++) w.add(box(.115, .03, 1.3, MAT.wood, X - .56 - i * .15, .045, u)); for (const q of [-.5, 0, .5]) w.add(box(.74, .03, .07, MAT.dark, X - .86, .015, u + q)) }
  /* 二階への階段：踊り場の窓まで */
  const s0 = LB.s0, s1 = LB.s1, sw = s1 - s0, sc = (s0 + s1) / 2, R = ST.run, U = ST.rise, zt = Z - LB.n * R, ze = zt - 2, T = 4.6, top = LB.n * U;
  for (let i = 0; i < LB.n; i++) { const z = Z - R * i, y = U * (i + 1); w.add(plane(sw, U, MAT.stR, sc, y - U / 2, z, 0)); w.add(plane(sw, R + .02, MAT.st, sc, y, z - R / 2, 0, -PI / 2)); w.add(box(sw - .16, .012, .035, MAT.slipY, sc, y + .003, z - .035)); w.add(box(sw, .026, .022, MAT.stR, sc, y - .012, z + .004)) }
  w.add(plane(sw, 2, tiled(MAT.floor, sw / 1.2, 1.7), sc, top, zt - 1, 0, -PI / 2));
  const Q = (p, u, v, mt) => { const q = quad(...p, mt, u, v); q.material.side = THREE.DoubleSide; w.add(q) }, len = Math.hypot(zt - Z, top), an = Math.atan2(top, Z - zt);
  for (const [x, k] of [[s0, 1], [s1, -1]]) {
    w.add(plane(Z - ze, T, tiled(MAT.wall, (Z - ze) / 1.3, T / 1.3), x, T / 2, (Z + ze) / 2, k * PI / 2)); const e = x + k * .006; Q([[e, -.05, Z], [e, top - .05, zt], [e, top + .9, zt], [e, .9, Z]], len / 2.3, 1, MAT.stG); Q([[e, top, zt], [e, top, ze], [e, top + .9, ze], [e, top + .9, zt]], .9, 1, MAT.stG);
    const cp = box(.03, .035, len, MAT.frame, x + k * .015, top / 2 + .9, (Z + zt) / 2); cp.rotation.x = an; w.add(cp); w.add(box(.03, .035, zt - ze, MAT.frame, x + k * .015, top + .9, (zt + ze) / 2));
    const rl = new THREE.Mesh(new THREE.CapsuleGeometry(.024, len, 6, 14), MAT.hand); rl.rotation.x = -(PI / 2 - an); rl.position.set(x + k * .085, top / 2 + .8, (Z + zt) / 2); w.add(rl); for (let i = 0; i < 4; i++) { const t = .08 + i * .28, p = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .085, 8), MAT.metal); p.rotation.z = PI / 2; p.position.set(x + k * .042, top * t + .77, Z + (zt - Z) * t); w.add(p) }
  }
  w.add(plane(sw, T, tiled(MAT.wall, sw / 1.3, T / 1.3), sc, T / 2, ze, 0)); w.add(plane(sw, .9, tiled(MAT.stG, sw / 2.3, 1), sc, top + .45, ze + .006, 0)); w.add(plane(sw, Z - ze, tiled(MAT.ceil, 1.6, 4), sc, T, (Z + ze) / 2, 0, PI / 2)); for (const [z, ry] of [[Z + .003, 0], [Z - .003, PI]]) w.add(plane(sw, T - H + .32, tiled(MAT.wall, 1.4, 1.7), sc, (T + H - .32) / 2, z, ry));
  { const wy = top + 1.65; w.add(plane(1.15, .95, viewMat(false, { hw: .575, hh: .475 }), sc, wy, ze + .01, 0)); w.add(plane(1.15, .95, new THREE.MeshBasicMaterial({ map: frostTex(), color: 0x7d8da2, transparent: true, opacity: .5, depthWrite: false }), sc, wy, ze + .016, 0)); for (const y of [-.49, .49]) w.add(box(1.25, .05, .07, F, sc, wy + y, ze + .03)); for (const x of [-.6, 0, .6]) w.add(box(.045, 1, .07, F, sc + x, wy, ze + .03)) }
  for (const x of [s0, s1]) w.add(box(.07, H - .3, .1, MAT.frame, x, (H - .3) / 2, Z + .01)); w.add(box(sw + .07, .07, .1, MAT.frame, sc, H - .32, Z + .01));
  /* 明かり */
  for (const [x, z] of [[0, -2.1], [.4, -5.6]]) { const li = makeLight(x, H - .03, z, true); w.add(li.g); W.lights.push(li) }
  const lw = new VLight(0xffc684, 2.2, 5, 1.5); lw.position.set(X - .7, 1.5, m); w.add(lw); const lu = new VLight(0x9fb4d6, 1.7, 6, 1.5); lu.position.set(sc, top + 1.7, ze + .8); w.add(lu); const ls = new VLight(0xdfe8f2, 1.1, 5, 1.6); ls.position.set(sc, 2.7, Z - .9); w.add(ls);
  /* 寮長 */
  const o = W.old = { x: 1.95, z: -4.9, y: 0, m: CAST.ok ? person('ryocho', .93) : null }; if (o.m) { o.m.position.set(o.x, 0, o.z); w.add(o.m); w.add(shadowBlob(o.x, o.z, .6, .5, .6)) } gatherLights()
}
/* 寮長のことば：[声の中の開始秒, 終わり, 字幕] */
const RYT = [[.05, 1.05], [1.5, 3.95], [4.25, 4.4], [4.75, 8.7], [9.1, 9.4], [9.7, 10.2], [10.6, 11.6]];
const RYO = [[0, 4.1, 'Caretaker: “Good evening. My knees have been bad lately.”'], [4.1, 8.95, 'Caretaker: “I can’t climb to the second floor,<br>so the rounds are up to you.”'], [8.95, 11.8, 'Caretaker: “...Don’t you fall asleep tonight.”']];
function lobbyTick(dt) {
  const o = W.old, m = o.m, d = Math.hypot(P.x - o.x, P.z - o.z);
  if (!o.said && (d < 3.3 || P.z < -4.4)) { o.said = 1; o.w = 0; o.i = 0; if (VO.v16) playVoice('v16', { pan: spatial(o.x, o.z).pan * .5, wet: .15, vol: 1.25 }) }
  if (o.said) { o.w += dt; const q = RYO[o.i]; if (q && o.w >= q[0]) { tip(q[2], q[1] - q[0] + .3); o.i++ } if (o.w > 12.6 && !o.go) { o.go = 1; tip('Take the stairs on the left to the second floor.', 5) } }
  if (W.fire) W.fire.intensity = 1.6 + Math.sin(performance.now() * .011) * .1 + Math.sin(performance.now() * .027) * .07;
  if (m) { const want = clamp(Math.atan2(P.x - o.x, P.z - o.z), -1.7, 1.7); o.y += clamp(want * .75 - o.y, -dt * 1.3, dt * 1.3); m.rotation.y = o.y; m.updateMatrixWorld(true); m.tick(dt, { look: d < 6, jaw: o.said && RYT.some(q => o.w > q[0] && o.w < q[1]) ? .03 + Math.abs(Math.sin(o.w * 8.3)) * .09 : 0 }) }
  if (P.z < LB.z - 2.3) { G.state = 'trans'; fadeT = 1; for (let i = 0; i < 4; i++) setTimeout(() => AC && G.learn && SFX.step(.8 - i * .12, i % 2 * .2 - .1), i * 330); setTimeout(() => { if (!G.learn) return; newLoop(); G.first = true; fade = 1; fadeT = 0; awake() }, 1500) }
}
async function prologue() {
  G.endless = false; G.daily = null; G.count = G.lastCount = G.loops = G.fails = G.deaths = G.f0 = G.time = G.total = 0; G.missed = ''; G.marks = ''; G.letter = 0; G.seen.clear(); G.first = true; G.learn = true; G.tk = 0; G.tkT = 0; G.talked = false;
  show(null); fade = 1; fadeT = 1; G.an = null; S = {}; $('pSkip').style.display = 'block'; await Promise.race([loadCast(), new Promise(r => setTimeout(r, 6000))]); if (!G.learn) return;
  $('hud').classList.add('show'); GIRL.state = 'none'; GIRL.mesh.visible = false; buildLobby(); IN.ty = IN.tp = 0; P.x = 0; P.z = -.9; P.yaw = -.12; P.pitch = 0; P.stamina = SMAX; P.tired = false; P.gaspN = 0; P.entered = false; P.warned = 0; ambOn(true); G.state = 'play'; fadeT = 0; tip('Shimomizaka Women’s Dormitory, ground floor.<br>The caretaker is waiting by the duty room.', 5); if (!G.clears) ctlHint(); awake()
}
function prologueStop() { G.learn = false; $('pSkip').style.display = 'none'; $('hud').classList.remove('show'); tip('', 0); ambOn(false); clr(); if (document.pointerLockElement) document.exitPointerLock() }
function memoShow() { G.state = 'story'; fade = 0; fadeT = 0; show('memo'); if (AC) SFX.pen() }
function prologueEnd() {
  G.state = 'trans'; fadeT = 1; $('pSkip').style.display = 'none'; setTimeout(() => {
    if (!G.learn) return; prologueStop(); G.state = 'story'; fade = 0; fadeT = 0; show('story'); storyRun('story', [
      ['story3', ['Nothing unusual. Now I just go down the stairs.', 'Around the corner was the same hallway again.', 'I turned back. The same hallway.', 'However often I check, it is still 11 PM.']],
      ['story4', ['A patrol card hangs on the wall, with my name on it.', 'Tucked behind it was an old note.']]], memoShow)
  }, 1100)
}
function show(id) { ['title', 'story', 'memo', 'note', 'end', 'over', 'set', 'how'].forEach(s => $(s).classList.toggle('show', s === id)) }
let musicT = null;
function titleMusic(on) { if (musicT) { clearInterval(musicT); musicT = null } if (!on || !AC) return; const mel = [76, 72, 74, 67, 0, 69, 72, 71, 64, 0, 76, 79, 77, 74, 0, 72, 71, 69, 0, 0]; let i = 0; const play = () => { const n = mel[i % mel.length]; i++; if (!n) return; const f = 440 * Math.pow(2, (n - 69) / 12), t = AC.currentTime; tone(t, 1.6, { f, vol: .05, a: .002, wet: .7 }); tone(t, .9, { f: f * 2.01, vol: .012, a: .002, wet: .7 }) }; play(); musicT = setInterval(play, 520) }
function titleScene() { buildWorld({ L: 22, count: 0, side: -1 }); world.add(GIRL.mesh); setGirl('girl_stare', 1.6); GIRL.mesh.position.set(.1, 0, -15); gatherLights(); P.x = .15; P.z = 1.0; P.yaw = 0; P.pitch = .02; P.bob = 0 }
function toTitle() { if (G.learn) prologueStop(); titleScene(); setTimeout(() => { try { HU.geo && garmentGeo('blouse') } catch (e) { } }, 1200); G.state = 'title'; if (IM.title) { $('title').style.background = `#000 url(${IM.title.src}) center/cover no-repeat` } show('title'); $('hud').classList.remove('show'); ambOn(false); titleMusic(true); fade = 0; fadeT = 0; fadeCol = '0,0,0'; const L = ANOM; $('bNote').textContent = `Notes ${L.filter(a => G.found.has(a.id)).length}/${ANOM.length}`;
  const b = STORE.get('nk_best', 0), d = STORE.get('nk_day_' + jst(), 0); $('best').innerHTML = [b ? `Best clear  <b>${fmtT(b)}</b>` : '', d ? `Tonight’s best  <b>${fmtT(d)}</b>` : '', endSeen().length ? `Endings　<b>${endSeen().length} / ${ENDKEYS.length}</b>` : ''].filter(Boolean).join('<i>／</i>'); const open = dayOpen(); $('bDaily').classList.toggle('lock', !open); $('bDaily').querySelector('small').innerHTML = open ? `${jst().slice(5).replace('-', '/')} · same for everyone` : '🔒 Clear once to unlock'; const eb = STORE.get('nk_endless', 0); $('bEndless').classList.toggle('lock', !open); $('bEndless').querySelector('small').innerHTML = open ? (eb ? `Longest: ${eb} h` : 'Until you make a mistake') : '🔒 Clear once to unlock' }
const dayOpen = () => G.clears > 0 || STORE.get('nk_best', 0) > 0;
$('bStart').onclick = () => {
  initAudio(); titleMusic(false); loadCast(); show('story'); G.state = 'story'; storyRun('story', [
    ['story1', ['Shimomizaka, a student dormitory on a snowy hill.', 'A snowy night. The lights are still on in the second-floor hallway.']],
    ['story2', ['I am Saki Honjo. I live here, and tonight I work the night shift.', 'My job is to walk the floor once every hour.', 'From 11 PM until 6 in the morning.', '...Tonight, I am terribly sleepy.']]], prologue)
};
function startRun(daily, endless) { G.learn = false; G.th = new Set(); $('pSkip').style.display = 'none'; loadCast(); G.endless = !!endless; G.total = 0; G.letter = 0; G.missed = ''; show(null); $('hud').classList.add('show'); G.daily = daily || null; G.count = 0; G.loops = 0; G.first = true; G.fails = 0; G.deaths = 0; G.f0 = 0; G.lastCount = 0; G.time = 0; G.marks = ''; G.seen.clear(); fade = 1; newLoop(); awake(); if (!G.clears) ctlHint(); if (daily) tip(`Tonight’s Floor ${daily.slice(5).replace('-', '/')}. Everyone walks the same hallway.`, 5); if (endless) tip('A night without morning. It lasts until you make a mistake.', 5) }
const goSound = m => { SET.mute = m; try { if (navigator.audioSession) navigator.audioSession.type = m ? 'ambient' : 'playback' } catch (e) { } initAudio(); applySet(); startRun() };
$('bGo').onclick = () => goSound(false); $('bGoMute').onclick = () => goSound(true);
$('bEndless').onclick = async () => { if (!dayOpen()) { initAudio(); if (AC) SFX.click(0); const b = $('bEndless'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return } initAudio(); titleMusic(false); startRun(null, true) };
$('bDaily').onclick = async () => { if (!dayOpen()) { initAudio(); if (AC) SFX.click(0); const b = $('bDaily'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return } initAudio(); titleMusic(false); const t = $('bDaily').firstChild, o = t.textContent; t.textContent = 'Loading...'; try { await Promise.all([VP, PHP, loadCast()]) } catch (e) { } t.textContent = o; startRun(jst()) };
$('bSkip').onclick = () => { storyRun.stop && storyRun.stop(); memoShow() }; $('pSkip').onclick = () => { if (!G.learn) return; prologueStop(); memoShow() };
$('bHow').onclick = () => { initAudio(); show('how') }; $('bHowClose').onclick = () => show('title');
$('bShare').onclick = () => share(true); $('bOverShare').onclick = () => share(false);
$('bNote').onclick = () => { const L = ANOM; $('noteCnt').textContent = `Found ${L.filter(a => G.found.has(a.id)).length} / ${ANOM.length} · ${rankOf(L.filter(a => G.found.has(a.id)).length, ANOM.length)} · Escapes: ${G.clears}`; $('letters').innerHTML = LETTERS.map((q, i) => foundN() >= letterAt(i) ? `<div class="lt">${q[1].replace(/\n/g, '<br>')}</div>` : i === lettersOpen() ? `<div class="lt no">Next letter from Sayo: find ${letterAt(i) - foundN()} more</div>` : '').join(''); { const sn = endSeen(), m = memN(); $('endings').innerHTML = `<div class="nh">Endings　${sn.length} / ${ENDKEYS.length}</div>` + ENDKEYS.map(k => sn.includes(k) ? `<div class="en">${ENDS[k].t}</div>` : `<div class="en no">？？？<small>${ENDS[k].h}</small></div>`).join('') + `<div class="nh">Saki’s memories　${m} / ${MEM.length}</div>` + MEM.map((q, i) => i < m ? `<div class="lt">${q[1].join('<br>')}</div>` : i === m ? '<div class="lt no">One returns each time you reach morning</div>' : '').join('') + '<div class="nh">Letters from Sayo</div>' } $('noteList').innerHTML = L.map(a => G.found.has(a.id) ? `<li>${a.name}</li>` : '<li class="no">???</li>').join(''); show('note') };
$('bNoteClose').onclick = () => show('title');
$('bRetry').onclick = () => { if (G.endless) return startRun(null, true); show(null); $('hud').classList.add('show'); G.lastCount = G.count; G.count = 0; G.first = false; G.f0 = G.fails + G.deaths; G.time = 0; G.marks = ''; if (G.daily) { G.loops = 0; G.seen.clear() } fade = 1; newLoop('start'); ambOn(true) };
$('bOverTitle').onclick = () => toTitle();
$('bEnd').onclick = () => { $('endBtns').style.display = 'none'; $('endStat').textContent = ''; toTitle() };

/* ================= 起動 ================= */
const nImg = OPT.length; let nDone = 0; await Promise.all(NEED.concat(OPT).map(n => loadImg(n).then(() => { $('load').textContent = `Loading  ${++nDone / nImg * 100 | 0}%` })));
makeTextures(); useAITextures(); makeMats(); await loadHuman(); GIRL.mesh = person('girl');
if (IM.title) $('title').style.backgroundImage = `url(${IM.title.src})`;
$('load').style.display = 'none'; toTitle(); requestAnimationFrame(frame); (async () => { for (const n of LATE.slice(0, 4)) await loadImg(n) })(); PHP = Promise.all(PHV.map(loadImg)); setTimeout(loadCast, 2500);
let endReq = false; function loadEnd() { if (endReq) return; endReq = true; LATE.slice(4).forEach(loadImg) }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); $('load').innerHTML = 'The display has stopped.<br>Please reload the page.'; $('load').style.display = 'flex' });

