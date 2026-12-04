/* =========================================================
   Retro o'yinlar - o'yinlar ichidagi umumiy 8-bit musiqa.
   Eski telefon qo'ng'iroq kuylari uslubida: bir ovozli (monofonik),
   Web Audio bilan shu yerda yaratiladi - hech qanday fayl yuklanmaydi.

   Kuylar: klassik asarlar (mualliflik muddati tugagan) va shu
   to'plam uchun yozilgan o'zimizning kuylarimiz.
   Yozuv: NOTA/davomiylik (qadamlarda), R - pauza.

   Ishlatish (o'yin sahifasida):
     RetroMusic.attach({
       tracks:  ['retro', 'turk'],         // o'yin kuylari, navbat bilan
       playing: () => screen === 'play',   // qachon chalinsin
       sound:   () => settings.sound,      // o'yinning umumiy ovoz sozlamasi
       special: () => null                 // ixtiyoriy: maxsus kuy (masalan, boshliq)
     });
   Musiqa yoqilgan/o'chirilganligi telefon menyusi bilan umumiy saqlanadi.
   ========================================================= */
(function(){
  const LIB = {
    elise:  { name:'Elizaga · Betxoven', step:.17, notes:
      'E5/1 D#5/1 E5/1 D#5/1 E5/1 B4/1 D5/1 C5/1 A4/2 R/1 C4/1 E4/1 A4/1 B4/2 R/1 E4/1 G#4/1 B4/1 C5/2 R/1 E4/1 ' +
      'E5/1 D#5/1 E5/1 D#5/1 E5/1 B4/1 D5/1 C5/1 A4/2 R/1 C4/1 E4/1 A4/1 B4/2 R/1 E4/1 C5/1 B4/1 A4/4 R/4' },
    turk:   { name:'Turk marshi · Motsart', step:.12, notes:
      'B4/1 A4/1 G#4/1 A4/1 C5/4 D5/1 C5/1 B4/1 C5/1 E5/4 F5/1 E5/1 D#5/1 E5/1 B5/1 A5/1 G#5/1 A5/1 B5/1 A5/1 G#5/1 A5/1 C6/4 ' +
      'A5/2 B5/2 C6/2 B5/2 A5/2 G#5/2 A5/2 E5/2 F5/2 D5/2 C5/4 B4/4 A4/4 R/6' },
    tog:    { name:'Tog\' qiroli saroyida · Grig', step:.16, notes:
      'B4/1 C#5/1 D5/1 E5/1 F#5/1 D5/1 F#5/2 F5/1 C#5/1 F5/2 E5/1 C5/1 E5/2 ' +
      'B4/1 C#5/1 D5/1 E5/1 F#5/1 D5/1 F#5/1 B5/1 A5/1 F#5/1 D5/1 F#5/1 A5/4 R/3' },
    kankan: { name:'Kan-kan · Offenbax', step:.12, notes:
      'D5/2 F5/1 E5/1 D5/1 G5/2 G5/2 G5/1 A5/1 E5/1 F5/1 D5/2 D5/2 D5/1 F5/1 E5/1 D5/1 ' +
      'C5/1 C6/1 B5/1 A5/1 G5/1 F5/1 E5/1 D5/1 C5/2 R/2' },
    retro:  { name:'Retro · o\'z kuyimiz', step:.15, notes:
      'C5/1 E5/1 G5/1 C6/1 B5/1 G5/1 E5/2 A4/1 C5/1 E5/1 A5/1 G5/1 E5/1 C5/2 ' +
      'F4/1 A4/1 C5/1 F5/1 E5/1 C5/1 A4/2 G4/1 B4/1 D5/1 G5/1 F5/1 D5/1 B4/1 G4/1 C5/4 R/3' },
    sakrash:{ name:'Sakrash · o\'z kuyimiz', step:.12, notes:
      'C5/1 R/1 G4/1 C5/1 E5/1 R/1 C5/1 E5/1 G5/2 E5/2 C5/2 R/2 D5/1 R/1 A4/1 D5/1 F5/1 R/1 D5/1 F5/1 ' +
      'A5/2 G5/2 F5/1 E5/1 D5/2 E5/1 R/1 C5/1 E5/1 G5/1 E5/1 C6/2 B5/1 G5/1 D5/2 C5/4 R/4' },
    jang:   { name:'Jang · o\'z kuyimiz', step:.11, notes:
      'E4/1 E4/1 E5/1 E4/1 E4/1 D5/1 E4/1 E4/1 C5/1 E4/1 E4/1 B4/1 C5/1 D5/1 E4/2 ' +
      'A4/1 A4/1 A5/1 A4/1 A4/1 G5/1 A4/1 A4/1 F5/1 A4/1 A4/1 E5/1 D5/1 B4/1 E5/2 R/2' },
    qadam:  { name:'Qadam · o\'z kuyimiz', step:.2, notes:
      'A4/2 C5/2 E5/2 D5/2 C5/2 B4/2 A4/4 F4/2 A4/2 C5/2 B4/2 A4/2 G#4/2 A4/4 ' +
      'C5/2 E5/2 G5/2 F5/2 E5/2 D5/2 C5/4 B4/2 D5/2 F5/2 E5/2 D5/2 B4/2 A4/4 R/4' }
  };
  LIB.tog_tez = Object.assign({}, LIB.tog, { step:.105 });   // boshliq jangi uchun tezroq

  const SEMI = { C:-9, D:-7, E:-5, F:-4, G:-2, A:0, B:2 };
  const freq = n => { const m = /^([A-G])(#?)(\d)$/.exec(n); return 440 * Math.pow(2, (SEMI[m[1]] + (m[2] ? 1 : 0) + (m[3] - 4) * 12) / 12); };
  Object.values(LIB).forEach(t => t.seq = t.notes.trim().split(/\s+/).map(x => { const [n, d] = x.split('/'); return { f:n === 'R' ? 0 : freq(n), d:+d }; }));

  // Yoqilgan/o'chirilganlik telefon menyusi sozlamasi bilan bitta joyda saqlanadi
  const KEY = 'telefon.sozlamalar';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
  const enabled = () => read().music !== false;
  function setEnabled(v){ try { const s = read(); s.music = v; localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }

  let ac = null, bus = null, on = false, opts = null, timer = 0;
  let cur = null, pos = 0, next = 0, loops = 0, li = 0;

  const want = () => !!opts && enabled() && opts.sound() && opts.playing() && !document.hidden;
  const pick = () => (opts.special && opts.special()) || opts.tracks[li % opts.tracks.length];

  function start(){
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); }
    catch { return; }
    bus = ac.createGain(); bus.gain.value = 1; bus.connect(ac.destination);
    on = true; next = ac.currentTime + .08;
    schedule();
  }
  function stop(fade = .08){
    on = false; clearTimeout(timer);
    try { const t = ac.currentTime; bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(0, t + fade); } catch {}
  }
  // Oldinga qarab rejalashtirish: notalar aniq vaqtda chalinadi. Pauzadan keyin kuy to'xtagan joyidan davom etadi
  function schedule(){
    if (!on) return;
    while (next < ac.currentTime + .2){
      const k = pick();
      if (k !== cur){ cur = k; pos = 0; loops = 0; }
      const tr = LIB[cur], n = tr.seq[pos], dur = n.d * tr.step;
      if (n.f){
        const o = ac.createOscillator(), g = ac.createGain(), t = next, len = Math.max(.05, dur * .85);
        o.type = 'square'; o.frequency.setValueAtTime(n.f, t);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.02, t + .008);   // o'yin tovushlaridan pastroq
        g.gain.setValueAtTime(.02, t + len - .03); g.gain.linearRampToValueAtTime(0, t + len);
        o.connect(g).connect(bus); o.start(t); o.stop(t + len + .02);
      }
      next += dur;
      if (++pos >= tr.seq.length){                 // kuy tugadi: ikki marta chalingach keyingisi
        pos = 0;
        if (++loops >= 2 && !(opts.special && opts.special())){ loops = 0; li++; }
      }
    }
    timer = setTimeout(schedule, 40);
  }

  // O'yin holatini kuzatib turamiz: o'yin boshlansa - chaladi, pauza/menyu/tugash - to'xtaydi
  setInterval(() => { const w = want(); if (w && !on) start(); else if (!w && on) stop(); }, 150);
  document.addEventListener('visibilitychange', () => { if (document.hidden && on) stop(.03); });
  // N - musiqani yoqish/o'chirish (barcha o'yinlarda)
  addEventListener('keydown', e => { if (e.code === 'KeyN' && !e.ctrlKey && !e.metaKey && !e.altKey){ setEnabled(!enabled()); } });

  window.RetroMusic = {
    attach(o){ opts = o; li = 0; },
    enabled,
    toggle(){ setEnabled(!enabled()); return enabled(); },
    get playing(){ return on; },
    get track(){ return cur && LIB[cur].name; }
  };
})();
