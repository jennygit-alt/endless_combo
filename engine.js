(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.Combo = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- harmony ----------
  // Written in C (major) or C minor, then moved to the chosen key. ':' separates chords sharing a bar.
  // Qualities: M major, m minor, 7 dominant, 7b dominant pulling to minor, h half-diminished, o diminished, m6.
  const PROGS = {
    promenade: { name: 'Promenade', feel: 'bossa', mode: 'major',
      bars: 'C:M C:M E:m A:7b D:m D:m G:7 G:7 E:m A:7b D:m F:m6 C:M A:7b D:m G:7' },
    rainywindow: { name: 'Rainy window', feel: 'bossa', mode: 'minor',
      bars: 'C:m C:m D:h G:7b C:m C:m Bb:m Eb:7 Ab:M Ab:M D:h G:7b C:m Ab:M D:h G:7b' },
    lowtide: { name: 'Low tide', feel: 'bossa', mode: 'major',
      bars: 'D:m G:7 C:M C:M C:m F:7 Bb:M Bb:M B:h E:7b A:m D:7 D:m G:7 C:M,A:7b D:m,G:7' },
    hammock: { name: 'Hammock', feel: 'bossa', mode: 'major',
      bars: 'C:M A:m D:m G:7 C:M A:m D:m G:7 F:M F:m6 E:m A:7b D:m G:7 C:M D:m,G:7' },
    twofiveone: { name: 'Two-five-one', feel: 'jazz', mode: 'major',
      bars: 'D:m G:7 C:M C:M D:m G:7 E:m A:7b' },
    sideslip: { name: 'Side-slip', feel: 'jazz', mode: 'major',
      bars: 'D:m G:7 C:M A:7b D:m G:7 C:7,B:7 Bb:7,A:7' },
    blues: { name: '12-bar blues', feel: 'jazz', mode: 'blues',
      bars: 'C:7 F:7 C:7 G:m,C:7 F:7 F#:o C:7 E:h,A:7b D:m G:7 C:7,A:7b D:m,G:7' },
    minorblues: { name: 'Minor blues', feel: 'jazz', mode: 'minor',
      bars: 'C:m F:m C:m C:m F:m F:m C:m C:m Ab:7 G:7b C:m D:h,G:7b' },
    aroundtheblock: { name: 'Around the block', feel: 'jazz', mode: 'major',
      bars: 'C:M,A:7b D:m,G:7 E:m,A:7b D:m,G:7 G:m,C:7 F:M,F:m6 E:m,A:7b D:m,G:7 E:7 E:7 A:7 A:7 D:7 D:7 G:7 D:m,G:7' },
  };
  Object.assign(PROGS, {
    // One line cliché per style: hold the chord and let a single note walk. 'line' is that note, bar by bar, above the key. They are cheesy, hence the names.
    gouda: { name: 'Gouda', feel: 'bossa', mode: 'major', bars: 'C:P C:J C:D F:M F:m6 C:P D:7 G:7 C:P C:J C:D F:M F:m6 C:P D:m,G:7 C:P,G:7', line: [0, 11, 10, 9, 8, 7, 6, 5, 0, 11, 10, 9, 8, 7, -1, -1] },
    brie: { name: 'Brie', feel: 'jazz', mode: 'minor', bars: 'C:p C:mM C:mm C:x6 Ab:7 G:7b C:m D:h,G:7b', line: [0, 11, 10, 9, 8, 7, -1, -1] },
    toastie: { name: 'Cheese toastie', feel: 'hop', mode: 'minor', bars: 'C:p C:mM C:mm C:x6 Ab:M F:m6 C:m G:7b', line: [0, 11, 10, 9, 8, 8, 7, 7] },
    manchego: { name: 'Manchego', feel: 'latin', mode: 'minor', bars: 'C:p C:mM C:mm C:x6 Ab:7 G:7b C:m G:7b', line: [0, 11, 10, 9, 8, 7, -1, -1] },
    processed: { name: 'Processed cheese', feel: 'vapor', mode: 'major', bars: 'C:P C:+ C:6 C:D F:M F:m6 C:P F:M,G:7', line: [7, 8, 9, 10, 9, 8, 7, -1] },
    cheddar: { name: 'Mild cheddar', feel: 'lofi', mode: 'major', bars: 'C:P C:J C:D F:M F:m6 C:P D:7 G:7', inter: 'A:m E:m F:M F:m6', sweep: 'F:M F:m6 E:m A:m D:m G:7 Ab:M G:7', weird: 6, line: [0, 11, 10, 9, 8, 7, 6, 5] },
    bluecheese: { name: 'Blue cheese', feel: 'blues', mode: 'blues', bars: 'C:P C:+ C:6 C:D F:7 F:m6 C:P A:7b D:m G:7 C:7 G:7', line: [7, 8, 9, 10, 9, 8, 7, 7, -1, -1, -1, -1] },
    limburger: { name: 'Limburger', feel: 'funk', mode: 'minor', bars: 'C:p C:mM C:mm C:x6 Ab:7 G:7b C:m G:7b', line: [0, 11, 10, 9, 8, 7, -1, -1] },
    fondue: { name: 'Fondue', feel: 'electro', mode: 'minor', bars: 'C:p C:mM C:mm C:x6 Ab:7 G:7b C:m6 G:7b', brk: 'F:m6 F:m6 G:7b G:7b', line: [0, 11, 10, 9, 8, 7, -1, -1] },
    secondbreakfast: { name: 'Second breakfast', feel: 'electro', mode: 'minor', bars: 'C:m6 C:m6 G:7b G:7b F:m6 C:m6 G:7b C:m6', brk: 'F:m6 F:m6 G:7b G:7b' },
    raccoon: { name: 'Raccoon in a tuxedo', feel: 'electro', mode: 'minor', bars: 'C:m6 F:m6 G:7b C:m6 Ab:7 G:7b C:m6 G:7b', brk: 'Ab:7 Ab:7 G:7b G:7b' },
    champagnefax: { name: 'Champagne fax', feel: 'electro', mode: 'minor', bars: 'C:m6 Bb:7 Ab:7 G:7b C:m6 F:m6 G:7b C:m6', brk: 'F:m6 C:m6 D:h G:7b' },
    tapshoes: { name: 'Tap shoes', feel: 'electro', mode: 'major', bars: 'C:M A:7b D:m G:7 C:M A:7b D:m,G:7 C:M', brk: 'F:M F:m6 D:7 G:7' },
    kitchenfloor: { name: 'Kitchen floor', feel: 'funk', mode: 'minor', bars: 'C:m C:m C:m C:m C:m C:m C:m F:7' },
    parkinglot: { name: 'Parking lot', feel: 'funk', mode: 'minor', bars: 'C:m F:7 C:m F:7 C:m F:7 Ab:7 G:7b' },
    loudtrousers: { name: 'Loud trousers', feel: 'funk', mode: 'blues', bars: 'C:7 C:7 C:7 C:7 F:7 F:7 C:7 C:7' },
    lateagain: { name: 'Late again', feel: 'funk', mode: 'minor', bars: 'C:m C:m Bb:7 Bb:7 C:m C:m Ab:M G:7b' },
    backporch: { name: 'Back porch', feel: 'blues', mode: 'blues', bars: 'C:7 F:7 C:7 C:7 F:7 F:7 C:7 C:7 G:7 F:7 C:7 G:7' },
    unpaidbill: { name: 'Unpaid bill', feel: 'blues', mode: 'blues', bars: 'C:7 F:7 C:7 C:7 F:7 F#:o C:7 A:7b D:m G:7 C:7,A:7b D:m,G:7' },
    wrongtrain: { name: 'Wrong train', feel: 'blues', mode: 'blues', bars: 'C:7 C:7 C:7 C:7 F:7 F:7 C:7 C:7 D:m G:7 C:7 D:m,G:7' },
    leakytap: { name: 'Leaky tap', feel: 'blues', mode: 'minor', bars: 'C:m C:m C:m C:m F:m F:m C:m C:m Ab:7 G:7b C:m G:7b' },
    librarynap: { name: 'Library nap', feel: 'lofi', mode: 'major', bars: 'F:M E:m D:m C:M F:M E:m F:M F:m6', inter: 'A:m E:m F:M F:m6', sweep: 'F:M G:7 E:m A:m D:m G:7 Db:M C:M', weird: 6 },
    coldtea: { name: 'Cold tea', feel: 'lofi', mode: 'major', bars: 'C:M E:m F:M F:m6 C:M A:m F:M F:m6', inter: 'D:m A:m Bb:M F:m6', sweep: 'F:M G:7 E:m A:m F:M F#:h E:m,A:7b D:m,G:7', weird: 5 },
    lastbench: { name: 'Last bench', feel: 'lofi', mode: 'major', bars: 'A:m F:M C:M E:m A:m F:M F:m6 C:M', inter: 'F:M E:m D:m E:7b', sweep: 'F:M G:7 E:m A:m F:M G:7 Eb:M D:m,G:7', weird: 6 },
    pageforty: { name: 'Page forty', feel: 'lofi', mode: 'minor', bars: 'C:m Ab:M Eb:M Bb:7 C:m Ab:M F:m G:7b', inter: 'F:m C:m Ab:M G:7b', sweep: 'Ab:M Bb:7 G:m C:m Ab:M Bb:7 E:M G:7b', weird: 6 },
    afterhours: { name: 'After hours', feel: 'vapor', mode: 'major', bars: 'D:m A:m D:m A:m F:M E:m Bb:M F:M,G:7' },
    mallfountain: { name: 'Mall fountain', feel: 'vapor', mode: 'major', bars: 'F:M E:m F:M E:m F:M E:m D:m F:M,G:7' },
    screensaver: { name: 'Screensaver', feel: 'vapor', mode: 'major', bars: 'A:m F:M A:m F:M A:m F:M Eb:M D:m,G:7' },
    plasticfern: { name: 'Plastic fern', feel: 'vapor', mode: 'minor', bars: 'F:m Ab:M F:m Ab:M F:m Ab:M Db:M D:h,G:7b' },
    dominoes: { name: 'Dominoes', feel: 'latin', mode: 'minor', bars: 'C:m C:m D:h G:7b C:m F:m D:h G:7b' },
    hotsauce: { name: 'Hot sauce', feel: 'latin', mode: 'minor', bars: 'C:m F:m G:7b C:m C:m F:m G:7b G:7b' },
    townsquare: { name: 'Town square', feel: 'latin', mode: 'minor', bars: 'C:m Bb:7 Ab:7 G:7b C:m Bb:7 Ab:7 G:7b' },
    sundaylunch: { name: 'Sunday lunch', feel: 'latin', mode: 'major', bars: 'C:M A:7b D:m G:7 C:M A:7b D:m G:7' },
    nightbus: { name: 'Night bus', feel: 'hop', mode: 'minor', bars: 'Ab:M G:7b C:m C:m Ab:M G:7b C:m Bb:m,Eb:7' },
    laundromat: { name: 'Laundromat', feel: 'hop', mode: 'minor', bars: 'C:m F:7 Bb:M Eb:M Ab:M D:h G:7b C:m' },
    windowseat: { name: 'Window seat', feel: 'hop', mode: 'major', bars: 'C:M B:h,E:7b A:m G:m,C:7 F:M F:m6 E:m,A:7b D:m,G:7' },
    porchlight: { name: 'Porch light', feel: 'hop', mode: 'major', bars: 'F:M G:7 E:m A:m F:M G:7 C:M C:M' },
  });
  const PC = { C: 0, Db: 1, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
  const NAMES = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
  // Per quality, three spice levels: voicing intervals and symbol. Then the scale used for soloing.
  const Q = {
    M: { v: [[4, 7, 11, 0], [4, 7, 11, 2], [4, 11, 2, 6]], s: ['maj7', 'maj9', 'maj7♯11'], scale: [[0, 2, 4, 5, 7, 9, 11], [0, 2, 4, 5, 7, 9, 11], [0, 2, 4, 6, 7, 9, 11]] },
    m: { v: [[3, 7, 10, 0], [3, 7, 10, 2], [3, 10, 2, 5]], s: ['m7', 'm9', 'm11'], scale: [[0, 2, 3, 5, 7, 9, 10]] },
    7: { v: [[4, 7, 10, 0], [4, 10, 2, 9], [4, 10, 2, 9]], s: ['7', '13', '13'], scale: [[0, 2, 4, 5, 7, 9, 10]] },
    '7b': { v: [[4, 7, 10, 0], [4, 7, 10, 1], [4, 10, 3, 8]], s: ['7', '7♭9', '7alt'], scale: [[0, 1, 4, 5, 7, 8, 10], [0, 1, 4, 5, 7, 8, 10], [0, 1, 3, 4, 6, 8, 10]] },
    '7x': { v: [[10, 1, 4, 9]], s: ['13♭9'], scale: [[0, 1, 3, 4, 6, 7, 9, 10]] },
    // Fixed colours for line clichés: major add9, maj7, 6, 7, augmented; minor add9, maj7, 7, 6.
    P: { v: [[0, 4, 7, 2]], s: ['add9'], scale: [[0, 2, 4, 5, 7, 9, 11]] }, J: { v: [[0, 4, 7, 11]], s: ['maj7'], scale: [[0, 2, 4, 5, 7, 9, 11]] },
    6: { v: [[0, 4, 7, 9]], s: ['6'], scale: [[0, 2, 4, 5, 7, 9, 11]] }, D: { v: [[0, 4, 7, 10]], s: ['7'], scale: [[0, 2, 4, 5, 7, 9, 10]] }, '+': { v: [[0, 4, 8, 2]], s: ['aug'], scale: [[0, 2, 4, 6, 8, 10]] },
    p: { v: [[0, 3, 7, 2]], s: ['m(add9)'], scale: [[0, 2, 3, 5, 7, 8, 10]] }, mM: { v: [[0, 3, 7, 11]], s: ['m(maj7)'], scale: [[0, 2, 3, 5, 7, 8, 11]] },
    mm: { v: [[0, 3, 7, 10]], s: ['m7'], scale: [[0, 2, 3, 5, 7, 9, 10]] }, x6: { v: [[0, 3, 7, 9]], s: ['m6'], scale: [[0, 2, 3, 5, 7, 9, 10]] },
    '7s': { v: [[4, 10, 2, 6]], s: ['7♯11'], scale: [[0, 2, 4, 6, 7, 9, 10]] },
    h: { v: [[0, 3, 6, 10]], s: ['m7♭5'], scale: [[0, 1, 3, 5, 6, 8, 10]] },
    o: { v: [[0, 3, 6, 9]], s: ['dim7'], scale: [[0, 2, 3, 5, 6, 8, 9, 11]] },
    m6: { v: [[3, 7, 9, 0], [3, 7, 9, 2], [3, 7, 9, 2]], s: ['m6', 'm6/9', 'm6/9'], scale: [[0, 2, 3, 5, 7, 9, 11]] },
  };
  const at = (a, i) => a[Math.min(i, a.length - 1)];
  const mod = (a, n) => ((a % n) + n) % n;
  const parse = (str, shift) => str.split(' ').map(b => {
    const cs = b.split(',');
    return cs.map(c => { const [r, q] = c.split(':'); return { root: mod(PC[r] + shift, 12), q, beats: 4 / cs.length }; });
  });

  const DEFAULTS = { voices: { guitar: 'auto', keys: 'auto', vibes: 'auto', bass: 'auto' }, cliche: true, halfstep: true, feel: 'bossa', prog: 'promenade', key: 0, roam: true, tempo: 124, swing: 0.5, spice: 0.45,
    energy: 0.4, busy: 0.35, adventure: 0.3, lickChance: 0.05, lead: 'rotate' };
  const STEMS = ['guitar', 'keys', 'vibes', 'bass', 'cymbals', 'drums', 'triangle'];
  const RANGE = { vibes: [62, 86], keys: [63, 86], guitar: [57, 79] };

  // ---------- the band ----------
  class Band {
    constructor(opts = {}) {
      this.sr = opts.sr || 44100;
      let a = (opts.seed ?? (Math.random() * 2 ** 32)) >>> 0;
      this.rnd = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      this.s = { ...DEFAULTS, ...(opts.settings || {}) };
      this.bar = 0; this.time = 0; this.licks = 0; this.lickWait = -1;
      this.carry = STEMS.map(() => new Float32Array(0));
      this.kit = makeKit(this.sr, this.rnd);
      this.lastVoicing = {}; this.lastBass = 36; this.lastLead = null; this.motif = null; this.dir = 1;
      this.restart(true);
    }
    pick(a) { return a[Math.floor(this.rnd() * a.length)]; }
    weighted(a, w) { let t = 0; const ws = a.map(w); for (const x of ws) t += x; let r = this.rnd() * t; for (let i = 0; i < a.length; i++) if ((r -= ws[i]) <= 0) return a[i]; return a[a.length - 1]; }

    // intro: the band enters one at a time. tune: one build-up, one solo, then a proper ending.
    restart(intro = false, tune = false) {
      this.intro = intro; this.tune = tune; this.endAt = -1; this.compPat = null; this.pushed = false; this.begin = this.bar; this.tuneLead = null;
      const L = PROGS[this.s.prog].bars.split(' ').length, span = L < 12 ? 16 : L;
      this.span = span; this.themes = {}; this.fadeFrom = -1;
      this.tape = {};
      this.enter = this.s.feel === 'lofi' || this.s.feel === 'electro' ? { triangle: 0, comp: 0, bass: 0, solo: 0 } : intro && this.s.feel === 'funk' ? { triangle: 2, bass: 4, comp: 8, solo: 12 } : intro && this.s.feel === 'blues' ? { triangle: 0, bass: 4, comp: 10, solo: 16 } : intro && this.s.feel === 'vapor' ? { triangle: 2, comp: 0, bass: 4, solo: 8 } : intro && this.s.feel === 'latin' ? { triangle: 2, bass: 4, comp: 8, solo: 16 } : intro && this.s.feel === 'hop' ? { triangle: 0, bass: 2, solo: 2, comp: tune ? 18 : 10 } : intro && this.s.feel === 'jazz' ? { triangle: 0, bass: 4, comp: 4 + span / 2, solo: 4 + span } : intro ? { triangle: 2, comp: Math.round(span * 0.25), bass: Math.round(span * 0.6), solo: span } : { triangle: 0, comp: 0, bass: 0, solo: 1 };
      this.tl = []; this.base = this.bar; this.chorusN = 0; this.onProg = 0;
      this.cur = { prog: this.s.prog, key: this.s.key };
      this.nextPlace = null; this.queue = []; this.leadBeat = (this.bar + this.enter.solo) * 4;
      if (intro && ['jazz', 'hop', 'blues', 'funk'].includes(this.s.feel)) {
        const ch = { prog: this.s.prog, key: this.s.key, n: -1, len: this.s.feel === 'hop' ? 2 : 4, start: this.bar, lead: 'none', energy: this.s.energy };
        parse(PROGS[ch.prog].bars, ch.key).slice(...(ch.len === 2 ? [-2] : [0, 4])).forEach((chords, i) => this.tl.push({ chords, ch, i }));
      }
      this.bassNext = null; this.hook = null; this.lastComp = null; this.held = false;
      if (intro && (this.s.feel === 'vapor' || this.s.feel === 'funk')) this.chorusN = 1; // so the solo's two-chorus story starts right after the intro
      this.addChorus();
      if (tune) this.endAt = this.bar + (this.s.feel === 'lofi' ? 28 : this.s.feel === 'electro' ? 32 : this.enter.solo + span * (['hop', 'blues'].includes(this.s.feel) ? 2 : 1));
      if (tune) this.fadeFrom = this.endAt - 3;
      if (tune && (this.s.feel === 'jazz' || this.s.feel === 'latin')) { // a clear ii, V, I to land the double lick on: the half-step version sounds like an altered V
        const key = this.s.key, minor = PROGS[this.s.prog].mode === 'minor';
        this.barAt(this.endAt - 2).chords = [{ root: mod(key + 2, 12), q: minor ? 'h' : 'm', beats: 4 }];
        this.barAt(this.endAt - 1).chords = [{ root: mod(key + 7, 12), q: '7b', beats: 4 }];
      }
    }
    set(patch) {
      const o = this.s, n = { ...o, ...patch };
      this.s = n;
      if (n.prog !== o.prog || n.key !== o.key || n.feel !== o.feel || patch.jump) return this.restart();
      if (n.spice !== o.spice) for (let i = this.bar - this.base; i < this.tl.length; i++) this.tl[i].chords.forEach(c => delete c.r);
      if (n.lead !== o.lead) { this.tl.forEach(b => { b.ch.lead = this.chooseLead(b.ch); }); this.queue = []; this.leadBeat = this.bar * 4; }
    }
    // Wrap up: a ii-V, then one long tonic chord.
    finish() {
      if (this.done) { this.endSoon = true; return; } // asked between tunes: end the next one straight away
      if (this.endAt >= 0) return;
      const b = this.bar, key = this.barAt(b).ch.key, minor = PROGS[this.barAt(b).ch.prog].mode === 'minor';
      this.barAt(b).chords = [{ root: mod(key + 2, 12), q: minor ? 'h' : 'm', beats: 2 }, { root: mod(key + 7, 12), q: minor ? '7b' : '7', beats: 2 }];
      this.endAt = b + 1; this.fadeFrom = b;
    }
    lick() { if (this.lickWait < 0) this.lickWait = 0; }

    chooseLead(ch) {
      if (this.intro && ch.start < this.begin + this.enter.solo) return 'none'; // nobody solos while the band is still coming in
      if (this.s.lead !== 'rotate') return this.s.lead;
      if (['lofi', 'funk', 'electro'].includes(this.s.feel)) return 'keys'; // the piano is the whole point
      if (this.tune) return this.s.feel === 'bossa' || this.s.feel === 'latin' || this.s.feel === 'vapor' ? 'vibes' : this.s.feel === 'hop' ? 'keys' : this.s.feel === 'blues' ? 'guitar' : (this.tuneLead ||= this.pick(['vibes', 'keys']));
      if (ch.len < 12 && ch.n % 2 && this.prevCh) return this.prevCh.lead;
      const opts = ['vibes', 'keys', 'guitar', 'none'];
      return this.weighted(opts, l => l === this.prevLead ? 0.1 : l === 'none' ? (ch.n === 0 ? 0 : 0.7 - 0.6 * this.s.busy) : l === 'vibes' ? 1.6 : 1);
    }
    // Lofi is the one style with a real form: piano alone, groove, interlude, the big sweep, and home again.
    section(i) {
      if (this.s.feel === 'electro') return this.tune ? ['guitar', 'melody', 'break', 'groove', 'solo'][Math.min(i, 4)] : i ? ['melody', 'break', 'groove', 'solo'][(i - 1) % 4] : 'guitar';
      if (this.s.feel !== 'lofi') return '';
      if (this.tune) return ['alone', 'groove', 'interlude', 'sweep', 'outro'][Math.min(i, 4)];
      return i ? ['groove', 'groove', 'interlude', 'sweep'][(i - 1) % 4] : 'alone';
    }
    // A chord that sits still for two bars or more may get a line cliché. Decided once per tune, so repeats and samples still match.
    warm(bars, ch) {
      const sets = { m: [[['p', 0], ['mM', 11]], [['mm', 10], ['x6', 9]], [['p', 0], ['mM', 11], ['mm', 10], ['x6', 9]]], M: [[['P', 0], ['J', 11]], [['J', 11], ['6', 9]], [['P', 0], ['J', 11], ['6', 9], ['J', 11]]] };
      this.held2 ||= {};
      for (let i = 0; i < bars.length; i++) {
        const c = bars[i][0]; if (bars[i].length > 1 || !sets[c.q]) continue;
        let n = 1; while (i + n < bars.length && bars[i + n].length === 1 && bars[i + n][0].root === c.root && bars[i + n][0].q === c.q) n++;
        if (n > 1) {
          const id = [ch.prog, ch.key, i].join(), roll = (this.held2[id] ??= this.rnd() < 0.6 ? 1 + Math.floor(this.rnd() * 2) : 0);
          if (roll) { const set = n > 2 ? sets[c.q][2] : sets[c.q][roll - 1], q0 = c.q; for (let j = 0; j < Math.min(n, 4); j++) { bars[i + j][0].q = set[j][0]; ch.line[i + j] = mod(c.root - ch.key + set[j][1], 12); } }
        }
        i += n - 1;
      }
    }
    // Pitch class of the walking note in bar b, or -1.
    lineAt(b) { const { ch, i } = this.barAt(b), x = ch.line?.[i] ?? -1; return x < 0 ? -1 : mod(ch.key + x, 12); }
    // Melody over a line cliché: arpeggios that keep pointing at the walking note.
    placeLine(b, run, who) {
      const [lo, hi] = RANGE[who], shy = !this.tune && this.s.busy < 0.3, shape = this.pick(shy ? [[0, 2], [0, 1, 2]] : [[0, 1, 2, 3, 0, 3, 2, 1], [0, 1, 2, 1, 0, 1, 2, 3], [0, -1, 1, 2, 0, -1, 2, 1], [0, 2, 1, -1, 0, 2, 3, 2]]);
      let L = Math.min(hi - 2, Math.max(lo + 10, (this.lastLead ?? 74) + 3));
      for (let j = 0; j < run; j++) {
        const pc = this.lineAt(b + j), c = this.chordAt((b + j) * 4); let best = L; for (const d of [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5, 6]) if (mod(L + d, 12) === pc) { best = L + d; break; } L = best > hi ? best - 12 : best < lo + 6 ? best + 12 : best;
        const tones = [L]; for (let p = L - 1; p >= lo - 2 && tones.length < 4; p--) if (c.v.some(x => mod(c.root + x - p, 12) === 0) && tones[tones.length - 1] - p > 1) tones.push(p);
        shape.forEach((k, n) => { if (k < 0) return; const next = shape.findIndex((x, m) => m > n && x >= 0), step = shy ? 1 : 0.5, p = tones[Math.min(k, tones.length - 1)]; this.queue.push({ beat: (b + j) * 4 + n * step, dur: ((next < 0 ? (shy ? 4 : 8) : next) - n) * step * 0.95, p, v: k ? 0.56 : 0.84, who, line: k ? 0 : 1 }); });
      }
      this.lastLead = L; this.leadBeat = (b + run) * 4;
    }
    // Is there a ii-V-I starting in bar b? Returns the beats its three chords land on.
    twoFive(b) {
      const a = this.barAt(b).chords, n = this.barAt(b + 1).chords, major = q => ['M', 'J', 'P', '6'].includes(q);
      if (a.length > 1) return a[0].q === 'm' && a[1].q[0] === '7' && mod(a[1].root - a[0].root, 12) === 5 && major(n[0].q) && mod(n[0].root - a[1].root, 12) === 5 ? { t: [0, 2, 4], key: n[0].root, bar: b, k: 1 } : null;
      const z = this.barAt(b + 2).chords; return n.length === 1 && a[0].q === 'm' && n[0].q[0] === '7' && mod(n[0].root - a[0].root, 12) === 5 && major(z[0].q) && mod(z[0].root - n[0].root, 12) === 5 ? { t: [0, 4, 8], key: z[0].root, bar: b + 1, k: 0 } : null;
    }
    // Three notes a half-step apart, one per chord. The middle one is the spice, and the walk is what makes it safe.
    placeSpice(b, f, who) {
      const [lo, hi] = RANGE[who], hot = this.s.adventure > 0.25 || this.tune, [d0, tag, ten] = this.pick(hot ? [[2, '♭13', 8], [7, '♭9', 1], [9, '♯9', 3], [0, '♯11', 6]] : [[2, '♭13', 8], [7, '♭9', 1]]), up = this.rnd() < 0.65 ? 1 : -1, first = up > 0 ? d0 : d0 + 2;
      let p = lo + 5 + mod(f.key + first - lo - 5, 12); if (p > hi - 4) p -= 12; const marks = [p, p + up, p + 2 * up];
      const c = this.barAt(f.bar).chords[f.k]; c.r = { root: c.root, q: '7b', lvl: 1, v: [4, 10, ten, 0], scale: ten === 3 ? [0, 1, 3, 4, 6, 8, 10] : ten === 6 ? [0, 2, 4, 6, 7, 9, 10] : [0, 1, 4, 5, 7, 8, 10], name: NAMES[c.root], sfx: `7(${tag})` };
      const at = b * 4, say = (t, dur, q, v, o) => this.queue.push({ beat: at + t, dur, p: q, v, who, ...o });
      for (let j = 0; j < 3; j++) {
        const t0 = f.t[j], gap = j < 2 ? f.t[j + 1] - t0 : 2, o = { line: 1, tag: j === 1 ? tag : '' };
        if (j === 2) { say(t0, 2, marks[2], 0.86, o); break; }
        const fill = hot && this.rnd() < 0.8; say(t0, fill ? 0.5 : gap * 0.9, marks[j], 0.84, o); if (!fill) continue;
        // Wander off through the scale, then step back in time for the next mark.
        let q = marks[j], d = -up; const n = gap * 2 - 1, notes = [];
        for (let i = 0; i < n; i++) { const ch = this.chordAt(at + t0 + 0.5 * (i + 1)); if (i >= Math.ceil(n / 2)) d = Math.sign(marks[j + 1] - q) || up; let g = 0; do q += d; while (!ch.scale.includes(mod(q - ch.root, 12)) && g++ < 4); if (q > hi || q < lo) { q -= 2 * d; d = -d; } notes.push(q); }
        if (notes[n - 1] === marks[j + 1]) notes[n - 1] -= up; notes.forEach((x, i) => say(t0 + 0.5 * (i + 1), 0.5, Math.min(hi, Math.max(lo, x)), 0.62 + (i % 2 ? 0.05 : 0)));
      }
      this.lastLead = marks[2]; this.leadBeat = at + f.t[2] + 2;
    }
    addChorus() {
      const { prog, key } = this.cur, P = PROGS[prog], sec = this.section(this.chorusN), bars = parse(sec === 'interlude' ? P.inter : sec === 'sweep' ? P.sweep : sec === 'break' ? P.brk : sec === 'alone' || sec === 'outro' || sec === 'guitar' ? P.bars.split(' ').slice(0, 4).join(' ') : P.bars, key);
      const ch = { prog, key, sec, n: this.chorusN++, len: bars.length, start: this.base + this.tl.length };
      const main = !sec || !['interlude', 'sweep', 'break'].includes(sec);
      ch.line = main && P.line ? P.line.slice(0, bars.length) : bars.map(() => -1);
      if (main && !P.line && this.s.cliche && this.s.feel !== 'funk' && this.s.feel !== 'blues') this.warm(bars, ch);
      ch.lead = this.chooseLead(ch); if (ch.lead !== 'none') this.prevLead = ch.lead; this.prevCh = ch;
      ch.energy = Math.min(1, Math.max(0, this.s.energy + (ch.n === 0 ? -0.1 : (this.rnd() - 0.5) * 0.35)));
      this.onProg += bars.length;
      ch.fills = [3, 7, 11, 15].map(i => (i < bars.length && ch.lead !== 'guitar' && ch.start + i >= this.begin + this.enter.comp && this.rnd() < 0.4 + ch.energy * 0.5 ? i : -1)); // bars where the guitar answers
      if (this.s.roam && !this.tune && this.onProg >= (this.intro && ch.start < this.begin + this.enter.solo + 1 ? 48 : 32)) {
        const same = Object.keys(PROGS).filter(k => PROGS[k].feel === this.s.feel && k !== prog);
        const np = this.pick(same), nk = mod(key + this.pick([0, 5, 7, 3, 9, 2, 10]), 12);
        this.cur = { prog: np, key: nk }; this.onProg = 0;
        const minor = PROGS[np].mode === 'minor', first = parse(PROGS[np].bars, nk)[0][0];
        const target = first.root;
        ch.line[bars.length - 1] = -1;
        bars[bars.length - 1] = [{ root: mod(target + 2, 12), q: minor ? 'h' : 'm', beats: 2 }, { root: mod(target + 7, 12), q: minor ? '7b' : '7', beats: 2 }];
      }
      bars.forEach((chords, i) => this.tl.push({ chords, ch, i }));
    }
    barAt(b) { while (b - this.base >= this.tl.length) this.addChorus(); return this.tl[b - this.base]; }

    // Chord as actually played: spice picks the extensions, and at the hot end swaps in tritone subs.
    real(b, k) {
      const bar = this.barAt(b), c = bar.chords[k];
      if (c.r) return c.r;
      const nx = k + 1 < bar.chords.length ? bar.chords[k + 1] : this.barAt(b + 1).chords[0];
      let lvl = Math.min(2, Math.floor(this.s.spice * 2 + this.rnd() * 0.8));
      if ((this.s.feel === 'vapor' || this.s.feel === 'lofi' || this.s.feel === 'funk') && this.s.spice > 0.15) lvl = Math.max(1, lvl);
      if ((this.s.feel === 'jazz' || this.s.feel === 'blues') && this.s.spice > 0.15) lvl = this.intro && b < this.begin + this.colour() ? 0 : Math.max(1, lvl);
      let q = c.q, root = c.root;
      if (lvl === 2 && b !== this.endAt && (q === '7' || q === '7b') && mod(root - nx.root, 12) === 7) {
        const r = this.rnd();
        if (r < 0.3 && this.s.feel !== 'latin' && this.s.feel !== 'vapor' && this.s.feel !== 'lofi' && this.s.feel !== 'funk' && this.s.feel !== 'electro') { q = '7s'; root = mod(root + 6, 12); } else if (this.s.feel === 'jazz' && r < 0.55) q = '7x'; else if (r < 0.75) q = '7b';
      }
      const d = Q[q];
      return (c.r = { root, q, lvl, v: at(d.v, lvl), scale: at(d.scale, lvl), name: NAMES[root], sfx: at(d.s, lvl) });
    }
    chordAt(beat) {
      const b = Math.floor(beat / 4 + 1e-6), bar = this.barAt(b); let x = beat - b * 4 + 1e-6, k = 0;
      while (k < bar.chords.length - 1 && x >= bar.chords[k].beats) { x -= bar.chords[k].beats; k++; }
      return this.real(b, k);
    }

    // Rootless four-note voicing that moves as little as possible from the last one.
    voicing(who, ch, lo, hi) {
      const prev = this.lastVoicing[who], mid = (lo + hi) / 2; let best = null, bs = 1e9;
      for (let inv = 0; inv < 4; inv++) for (let drop = 0; drop < 2; drop++) for (let o = 3; o < 7; o++) {
        const sorted = ch.v.map(i => mod(ch.root + i, 12)).sort((a, b) => a - b), n = [];
        for (let j = 0; j < 4; j++) { let p = sorted[(inv + j) % 4] + o * 12; while (n.length && p <= n[n.length - 1]) p += 12; n.push(p); }
        if (drop) { n[2] -= 12; n.sort((a, b) => a - b); }
        if (n[0] < lo || n[3] > hi) continue;
        let c = Math.abs((n[0] + n[3]) / 2 - mid) * 0.5;
        if (n[3] - n[2] === 1) c += 6;
        if (n[0] < 52 && n[1] - n[0] < 4) c += 5;
        if (prev) for (let j = 0; j < 4; j++) c += Math.abs(n[j] - prev[j]);
        if (c < bs) { bs = c; best = n; }
      }
      return best ? (this.lastVoicing[who] = best) : prev;
    }

    // ---------- soloist ----------
    lickFits(b) {
      if (this.s.feel === 'latin') return this.elFits(b);
      const cs = this.barAt(b).chords.map((_, k) => this.real(b, k)), c = cs[0];
      if (cs.length > 1) return c.q === 'm' && mod(cs[1].root - c.root, 12) === 5 && cs[1].q === '7' ? c.root : -1;
      return ['m', 'mm', 'p', 'x6'].includes(c.q) ? c.root : c.q === '7' ? mod(c.root + 7, 12) : c.q === 'M' ? mod(c.root + 9, 12) : -1;
    }
    // El Lick: hold the 5th, wriggle around it, leap up a sixth, drop, and hang just above home.
    // It starts on beat 4 of bar b, so that the leap falls on the V chord in bar b + 1.
    elFits(b) {
      const cs = this.barAt(b + 1).chords, c = this.real(b + 1, 0), n = this.barAt(b + 2).chords[0];
      return cs.length === 1 && '7' === c.q[0] && c.q !== '7s' && mod(n.root - c.root, 12) === 5 ? n.root : -1;
    }
    placeEl(b, home) {
      const start = b * 4 + 3, ch = this.barAt(b).ch, who = ch.lead === 'none' ? 'vibes' : ch.lead, lo = RANGE[who][0] + 5, t = lo + mod(home - lo, 12), end = this.tune && b + 2 === this.endAt;
      if (end) { this.held = true; this.setFinal(b + 2); }
      this.queue = this.queue.filter(e => e.beat < start - 1e-6);
      this.queue.forEach(e => { if (e.beat + e.dur > start) e.dur = Math.max(0.2, start - e.beat); });
      [[0, 0.5, -5], [0.5, 0.25, -4], [0.75, 0.25, -5], [1, 0.5, -6], [1.5, 1, -5], [2.5, 1, 3], [3.5, 1, -1], [4.5, end ? 9 : 2.5, 2]].forEach(([x, dur, i], n) => {
        this.queue.push({ beat: start + x, dur, p: t + i, v: [0.9, 0.78, 0.76, 0.86, 0.84, 1, 0.86, 0.92][n], who, lick: n + 1 });
        if (n === 5) [2, 1].forEach(g => this.queue.push({ beat: start + x, dur: 0.1, p: t + i - g, v: 0.5, who, grace: g })); // slides up into the high note
      });
      this.leadBeat = start + 7.5; this.lastLead = t + 2;
    }
    placeLick(b, root, base) {
      if (this.s.feel === 'latin') { const h = this.elFits(b); if (h >= 0) return this.placeEl(b, h); }
      const start = b * 4, ch = this.barAt(b).ch, who = ch.lead === 'none' ? 'vibes' : ch.lead, lo = RANGE[who][0] + 2;
      const r = base ?? lo + mod(root - lo, 12);
      this.queue = this.queue.filter(e => e.beat < start - 1e-6);
      // Where the harmony disagrees, bend that note to the nearest one that fits.
      let last = 0;
      const fit = (p, c) => { for (const d of [0, -1, 1, -2, 2]) if (p + d !== last && c.scale.includes(mod(p + d - c.root, 12))) return (last = p + d); return (last = p); };
      [[0, 0.5, 0], [0.5, 0.5, 2], [1, 0.5, 3], [1.5, 0.5, 5], [2, 1, 2], [3, 0.5, -2], [3.5, 2, 0]]
        .forEach(([t, d, i], n) => this.queue.push({ beat: start + t, dur: d, p: this.lickFits(b) === mod(root, 12) && n < 6 ? r + i : fit(r + i, this.chordAt(start + (n === 6 ? 4 : t))), v: n === 3 || n === 6 ? 0.95 : 0.85, who, lick: n + 1 }));
      this.leadBeat = start + 6; this.lastLead = r;
    }
    // Once, then again a half-step too high, with the last note nudged onto the chord.
    placeTwice(b) {
      const f = this.lickFits(b), root = f >= 0 ? f : this.chordAt(b * 4).root, who = this.barAt(b).ch.lead, lo = RANGE[who][0] + 4, r = lo + mod(root - lo, 12);
      if (b + 2 === this.endAt) this.setFinal(b + 2);
      this.placeLick(b, root, r);
      this.queue.filter(e => e.lick === 7).forEach(e => { e.dur = 0.45; if (f >= 0) e.p = r; });
      const start = (b + 1) * 4, c = this.chordAt(start + 4), up = r + 1;
      let end = up; while (!c.v.some(i => mod(c.root + i - end, 12) === 0)) end++;
      this.queue = this.queue.filter(e => e.beat < start - 1e-6);
      this.held = b + 2 === this.endAt;
      [[0, 0.5, up], [0.5, 0.5, up + 2], [1, 0.5, up + 3], [1.5, 0.5, up + 5], [2, 1, up + 2], [3, 0.5, up - 2], [3.5, this.held ? 9 : 2.5, end]]
        .forEach(([t, dur, p], n) => { this.queue.push({ beat: start + t, dur, p, v: 0.9, who, lick: n + 1 }); if (n === 0 || n === 4) this.queue.push({ beat: start + t, dur: 0.1, p: p - 1, v: 0.5, who, grace: 1 }); });
      this.leadBeat = start + 7; this.lastLead = end;
    }
    setFinal(b) { const k = this.barAt(b).ch, m = PROGS[k.prog].mode; this.barAt(b).chords = [{ root: k.key, q: m === 'minor' ? (this.s.feel === 'hop' ? 'm' : 'm6') : m === 'blues' ? '7' : 'M', beats: 4 }]; }

    // Opening idea: say a small figure, repeat it, and let only its landing note follow the chords. Then answer it.
    placeMotif(b, who) {
      const [lo, hi] = RANGE[who], key = this.barAt(b).ch.key, base = lo + 7 + this.pick([0, 2, 4]), land = this.pick([2, 2.5, 3]), reps = this.pick([2, 3, 3]);
      const shape = this.pick([[0, 1, 2, 1], [1, 0, 1, 2], [2, 1, 0, 1], [0, 2, 1, 2], [0, 1, 0, 2]]), minor = PROGS[this.barAt(b).ch.prog].mode === 'minor';
      const home = (minor ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9]).map(i => mod(i + key, 12)), pool = []; for (let p = base; pool.length < 3; p++) if (home.includes(mod(p, 12))) pool.push(p);
      let to = pool[0] - 2;
      for (let j = 0; j < reps; j++) {
        const at = (b + j) * 4;
        shape.forEach((x, i) => { if (i * 0.5 < land) this.queue.push({ beat: at + i * 0.5, dur: 0.5, p: pool[x], v: 0.68 + (i % 2 ? 0.08 : 0), who }); });
        const c = this.chordAt(at + land), opts = []; for (let p = Math.max(lo, to - 3); p <= to + 2; p++) if (c.v.some(i => mod(c.root + i - p, 12) === 0) && !(j && p === to)) opts.push(p);
        to = opts.length ? opts.reduce((x, y) => (Math.abs(y - to + 0.6) < Math.abs(x - to + 0.6) ? y : x)) : to;
        this.queue.push({ beat: at + land, dur: 4 - land - 0.1, p: to, v: 0.8, who });
      }
      this.leadBeat = (b + reps) * 4; this.lastLead = to; this.tight = true;
    }
    // Running eighths up and down the notes of each chord, slipping into the next chord by a half-step.
    placeArp(start, who) {
      const [lo, hi] = RANGE[who], n = 2 * this.pick([4, 6, 8]), out = []; let p = Math.min(hi - 3, Math.max(lo + 3, this.lastLead ?? lo + 12)), d = p > (lo + hi) / 2 ? -1 : 1;
      for (let i = 0; i < n; i++) {
        const t = start + i * 0.5, c = this.chordAt(t), chord = q => q.v.some(x => mod(q.root + x - p, 12) === 0);
        const nx = this.chordAt(t + 0.5), fresh = i > 0 && this.chordAt(t - 0.5) !== c;
        if (p > hi - 5) d = -1; else if (p < lo + 5) d = 1; else if (this.rnd() < 0.16) d = -d;
        const from = p; do p += fresh ? 1 : d; while (!chord(c));
        if (fresh) { let q = from; for (const s of [1, -1, 2, -2, 3, -3]) { p = from + s; if (chord(c)) { q = p; break; } } p = q; }
        if (nx !== c && i < n - 1) { let q = p; for (const s of [0, 1, -1, 2, -2, 3, -3]) if (nx.v.some(x => mod(nx.root + x - p - s, 12) === 0)) { q = p + s; break; } p = q + this.pick([-1, 1]); }
        out.push({ beat: t, dur: 0.5, p, v: 0.64 + (i % 2 ? 0.08 : 0) + this.rnd() * 0.06, who });
      }
      this.queue.push(...out); this.leadBeat = start + n / 2; this.lastLead = p; this.tight = true;
    }
    // Blues talk: a three-note cell worried over in triplets, or a phrase in thirds.
    placeBlues(start, who, key) {
      const [lo, hi] = RANGE[who], root = lo + 3 + mod(key - lo - 3, 12), fold = p => (p > hi - 1 ? p - 12 : p < lo ? p + 12 : p);
      if (this.rnd() < 0.5) {
        const cell = this.pick([[3, 4, 7], [6, 7, 10], [7, 6, 3], [10, 7, 9]]), r = this.pick([2, 3, 4]), at = Math.ceil(start);
        for (let j = 0; j < r; j++) cell.forEach((x, i) => this.queue.push({ beat: at + j + i / 3, dur: 1 / 3, p: fold(root + x), v: 0.66 + (i === 0 ? 0.12 : 0), who, trip: 1 }));
        const p = fold(root + this.pick([0, 7, 12])); this.queue.push({ beat: at + r, dur: 0.9, p, v: 0.8, who }); this.leadBeat = at + r + 1; this.lastLead = p;
      } else {
        const pairs = [[4, 7], [5, 9], [7, 10], [2, 5]], beats = this.pick([[0, 0.5, 1, 2], [0.5, 1, 1.5, 2.5], [0, 1, 1.5, 2.5]]); let k = this.pick([0, 2]);
        beats.forEach((t, i) => { const [x, y] = pairs[k], dur = (beats[i + 1] ?? t + 1.5) - t; for (const z of [x, y]) this.queue.push({ beat: start + t, dur, p: root + z > hi - 2 ? root + z - 12 : root + z, v: z === y ? 0.76 : 0.62, who });
          if (k === 0) this.queue.push({ beat: start + t, dur: 0.1, p: root + 3 > hi - 2 ? root - 9 : root + 3, v: 0.5, who, grace: 1 }); k = this.pick([0, 1, 2, 3].filter(q => q !== k && Math.abs(q - k) < 3)); });
        this.leadBeat = start + beats[3] + 1.5; this.lastLead = root + 7 > hi - 2 ? root - 5 : root + 7;
      }
      this.tight = true;
    }
    // Each solo tells a small story: open, slow down and sing, build with fast runs, then come home.
    colour() { return Math.round((this.enter.comp + this.enter.solo) / 2); }
    // Where bar b falls within the current solo (short progressions solo over two choruses).
    arc(b) { const { ch, i } = this.barAt(b), n = ch.len; return n < 12 ? { k: i + (ch.n % 2) * n, n: 2 * n } : { k: i, n }; }
    stage(b) {
      if (this.s.feel === 'electro') { const { ch, i } = this.barAt(b); return ch.sec === 'melody' && i > 3 ? 'close' : 'sing'; }
      if (this.s.feel === 'funk') { const { k } = this.arc(b); return k < 4 ? 'scale' : k < 7 ? 'bend' : k < 14 ? 'repeat' : 'fast'; }
      if (this.s.feel === 'lofi') { const { ch, i } = this.barAt(b); return ch.sec === 'sweep' && i > 3 ? 'close' : 'sing'; }
      if (this.s.feel === 'hop') { const { k, n } = this.arc(b), x = k / n; return x < 0.36 ? 'open' : x < 0.55 ? 'build' : x < 0.8 ? 'riff' : 'close'; }
      if (this.s.feel === 'jazz') { const { k, n } = this.arc(b), x = k / n; return x < 0.3 ? 'open' : x < 0.5 ? 'build' : x < 0.8 ? 'blues' : 'close'; }
      const bar = this.barAt(b), n = bar.ch.len, x = n < 12 ? (bar.i + (bar.ch.n % 2) * n) / (2 * n) : bar.i / n;
      return x < 0.22 ? 'open' : x < 0.46 ? 'sing' : x < 0.72 ? 'build' : 'close';
    }
    // A fast scale run worked out backwards from the chord tone it lands on.
    placeRun(start, who, build) {
      const [lo0, hi] = RANGE[who], lo = build ? lo0 + 7 : lo0, step = this.s.tempo <= 150 ? 0.25 : 0.5, n = this.pick(build ? [6, 7, 8, 11, 12] : [4, 6, 7, 8]);
      const land = Math.ceil(start + n * step - 1e-6), c = this.chordAt(land), dur = this.pick([1.5, 2, 2.5]);
      const tones = []; for (let p = lo + 2; p <= hi - 1; p++) if (c.v.some(i => mod(c.root + i - p, 12) === 0)) tones.push(p);
      const from = this.lastLead ?? (lo + hi) / 2, up = this.rnd() < (from > (lo + hi) / 2 ? 0.35 : 0.75);
      let p = this.weighted(tones, t => Math.exp(-Math.abs(t - (from + (up ? 7 : -7))) / 4)), d = up ? -1 : 1, since = 0;
      this.queue.push({ beat: land, dur, p, v: 0.86, who }); this.lastLead = p;
      for (let i = 1; i <= n; i++) {
        const beat = land - i * step, ch = this.chordAt(beat);
        if (++since > 3 && this.rnd() < 0.3) { d = -d; since = 0; }
        if (p + d * 3 < lo) { d = 1; since = 0; } else if (p + d * 3 > hi) { d = -1; since = 0; }
        let skip = this.rnd() < 0.14 ? 2 : 1;
        while (skip) { p += d; if (ch.scale.includes(mod(p - ch.root, 12))) skip--; }
        this.queue.push({ beat, dur: step, p, v: 0.58 + (beat % 1 === 0 ? 0.12 : 0) + this.rnd() * 0.08 + (n - i) * 0.008, who, trip: step === 0.25 });
      }
      this.leadBeat = land + dur;
    }
    rhythm(len, stage) {
      const busy = this.s.busy * (stage === 'build' ? 1.25 : 1), adv = this.s.adventure;
      if (stage === 'sing' || stage === 'close') { // long, singable notes
        const out = []; for (let t = 0; t < len; t += 2) this.pick([[0], [0, 1.5], [0, 1], [0.5], [0, 0.5, 1]]).forEach(x => out.push([t + x, 0])); return out;
      }
      if (stage === 'blues') { if (this.riffed && this.rnd() < 0.65) return this.riffed; return (this.riffed = this.pick([[0.5, 1, 1.5, 2], [0, 1, 1.5, 3.5], [0.5, 1.5, 2, 3], [1, 1.5, 2, 2.5, 3.5], [0, 0.5, 1.5]]).map(x => [x, 0])); } // a short riff, worried over
      if (this.motif && this.rnd() < 0.45) return this.motif;
      const cells = [[0, 0.5, 1, 1.5], [0, 1, 1.5], [0.5, 1, 1.5], [0, 1.5], [0.5, 1.5], [0, 0.5, 1.5], [0], [1, 1.5], [0, 1], [0.5], [0, 0.5, 1]];
      const out = [];
      for (let t = 0; t < len; t += 2) {
        if (this.rnd() < adv * 0.22) { [0, 1 / 3, 2 / 3, 1].forEach(x => out.push([t + x, 1])); continue; }
        this.weighted(cells, c => Math.exp(-((c.length - (1.2 + busy * 2.8)) ** 2) / 1.2)).forEach(x => out.push([t + x, 0]));
      }
      return (this.motif = out);
    }
    // The key's blues scale (for major keys, the relative minor's).
    blue(ch) { const k = PROGS[ch.prog].mode === 'major' ? ch.key + 9 : ch.key; return [0, 3, 5, 6, 7, 10].map(i => mod(i + k, 12)); }
    // A three-beat figure looped against the four-beat bar, so it keeps landing somewhere new, on a note that sinks by half-steps.
    placeCross(start, who, ch) {
      const [lo, hi] = RANGE[who], pcs = this.blue(ch), pool = []; for (let p = lo + 2; p <= hi - 2; p++) if (pcs.includes(mod(p, 12))) pool.push(p);
      const at = Math.ceil(start), top = Math.min(pool.length - 1, Math.max(6, Math.round(pool.length * (0.6 + this.rnd() * 0.35)))), order = this.pick([[-1, -2, -3], [-2, -1, -3], [-3, -2, -1], [-1, -3, -2]]), triFirst = this.rnd() < 0.5;
      let land = pool[Math.max(0, top - this.pick([4, 5]))] + 1; const reps = this.pick([3, 4, 5]);
      for (let j = 0; j < reps; j++, land--) {
        const t = at + j * 3, a = triFirst ? 0 : 1;
        this.queue.push({ beat: t + (triFirst ? 2 : 0), dur: 0.9, p: pool[top], v: 0.8, who }, { beat: t + (triFirst ? 2 : 0), dur: 0.1, p: pool[top] - 1, v: 0.45, who, grace: 1 });
        order.forEach((o, i) => this.queue.push({ beat: t + a + i / 3, dur: 1 / 3, p: pool[top + o], v: 0.62 + (i ? 0 : 0.08), who, trip: 1 }));
        this.queue.push({ beat: t + a + 1, dur: triFirst ? 0.9 : 0.95, p: Math.max(lo, land), v: 0.74, who });
      }
      this.leadBeat = at + reps * 3; this.lastLead = land; this.tight = true;
    }
    // Tumbling triplets, mostly downhill, coming to rest on a chord note.
    placeTumble(start, who, ch, beats) {
      const [lo, hi] = RANGE[who], at = Math.ceil(start), n = beats * 3, blue = this.blue(ch), soul = this.rnd() < 0.5; let d = -1, p = Math.min(hi - 1, Math.max(lo + 12, (this.lastLead ?? 70) + this.pick([5, 7, 9])));
      for (let i = 0; i < n; i++) {
        const t = at + i / 3, c = this.chordAt(t), ok = q => (soul ? blue.includes(mod(q, 12)) : c.scale.includes(mod(q - c.root, 12)) && c.scale.indexOf(mod(q - c.root, 12)) % 2 === 0 || c.v.some(x => mod(c.root + x - q, 12) === 0));
        if (p < lo + 4) d = 1; else if (p > hi - 3) d = -1; else if (this.rnd() < (d > 0 ? 0.35 : 0.12)) d = -d;
        do p += d; while (!ok(p));
        this.queue.push({ beat: t, dur: 1 / 3, p, v: 0.58 + (i % 3 ? 0 : 0.12) + this.rnd() * 0.06, who, trip: 1 });
      }
      const c = this.chordAt(at + beats); let q = p; for (const s of [-1, 1, -2, 2, -3, 3]) if (c.v.some(x => mod(c.root + x - p - s, 12) === 0)) { q = p + s; break; }
      const hold = this.pick([1, 1.5, 2]); this.queue.push({ beat: at + beats, dur: hold, p: Math.max(lo, q), v: 0.78, who }); this.leadBeat = at + beats + hold; this.lastLead = q;
    }
    // Five notes dragged evenly across four beats: too slow for the bar, on purpose.
    placeDrag(start, who) {
      const [lo, hi] = RANGE[who], at = Math.ceil(start); let p = Math.min(hi - 3, Math.max(lo + 5, (this.lastLead ?? 70) + 3)); const d = this.pick([-1, -1, 1]);
      for (let i = 0; i < 5; i++) { const c = this.chordAt(at + i * 0.8); this.queue.push({ beat: at + i * 0.8, dur: 0.78, p, v: 0.66 + this.rnd() * 0.1, who, trip: 1 }); const step = p < lo + 3 ? 1 : p > hi - 3 ? -1 : d; do p += step; while (!c.scale.includes(mod(p - c.root, 12))); }
      this.leadBeat = at + 4; this.lastLead = p;
    }
    // Electro swing: a syncopated tune for the live section, and a solo that gets out of hand.
    placeElectro(b) {
      const { ch, i } = this.barAt(b), who = ch.lead, [lo, hi] = RANGE[who], minor = PROGS[ch.prog].mode !== 'major', at = b * 4, shy = !this.tune && this.s.busy < 0.3;
      const say = (t, dur, p, v, o) => this.queue.push({ beat: at + t, dur, p, v, who, ...o });
      if (ch.sec === 'melody') {
        const id = [ch.prog, ch.key].join();
        if (this.air?.id !== id) {
          const pcs = (minor ? [0, 2, 3, 5, 7, 8, 11] : [0, 2, 4, 5, 7, 9, 11]).map(x => mod(x + ch.key, 12)), pool = []; for (let p = 67; p <= 84; p++) if (pcs.includes(mod(p, 12))) pool.push(p);
          const cells = [this.pick([[0.5, 1, 1.5, 2.5, 3.5], [0, 1.5, 2, 3.5], [0.5, 1.5, 2.5, 3, 3.5], [0, 0.5, 1.5, 2.5]]), this.pick([[1, 1.5], [0.5, 1.5, 2.5], [1.5, 2], [0.5, 1, 2.5]])], notes = [], walk = {}; let k = Math.floor(pool.length / 2);
          for (let bar = 0; bar < 8; bar++) (bar === 7 ? [0, 1.5] : cells[bar % 2]).forEach((t, n) => {
            const back = bar === 4 || bar === 5 ? walk[bar - 4 + ':' + n] : null, top = pool.length - 1;
            if (n === 0 && back == null) k = Math.round((k + top * (bar % 2 ? 0.7 : 0.35)) / 2); // climb in one bar, tumble in the next
            else k += this.pick(bar % 2 ? [-1, -2, -1, 1, -2] : [1, 2, 1, -1, 2]);
            k = back ?? (k < 0 ? -k : k > top ? 2 * top - k : k); walk[bar + ':' + n] = k;
            const c = this.chordAt((ch.start + bar) * 4 + t + (t === 3.5 ? 0.5 : 0)); let p = pool[k]; if (n === 0 || t === 3.5 || !c.scale.includes(mod(p - c.root, 12))) for (const d of [0, -1, 1, -2, 2, -3, 3]) if (p + d !== notes[notes.length - 1]?.[1] && [...c.v, 0, 7].some(x => mod(c.root + x - p - d, 12) === 0)) { p += d; break; }
            if (n === 0) { const pc = this.lineAt(ch.start + bar); if (pc >= 0) for (const d of [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5, 6]) if (mod(p + d, 12) === pc) { p += d; break; } }
            notes.push([bar * 4 + t, p]);
          });
          this.air = { id, notes: notes.map(([t, p], n) => [t, Math.min(1.4, (notes[n + 1]?.[0] ?? 32) - t) * 0.85, p]) };
        }
        this.air.notes.filter(([t]) => t >= i * 4).forEach(([t, dur, p]) => this.queue.push({ beat: ch.start * 4 + t, dur, p, v: t % 1 ? 0.8 : 0.7, who }));
        this.leadBeat = (ch.start + ch.len) * 4; return;
      }
      if (ch.sec === 'groove') { // the sample carries the tune; answer it once in a while
        if (i % 4 === 3 && !shy) { const c = this.chordAt(at), v = c.v.map(x => 72 + mod(c.root + x - 72, 12)).sort((x, y) => x - y); [2, 2 + 1 / 3, 2 + 2 / 3, 3].forEach((t, n) => say(t, n > 2 ? 0.7 : 1 / 3, v[n], 0.66 + n * 0.05, { trip: 1 })); }
        this.leadBeat = at + 4; return;
      }
      if (ch.sec !== 'solo') { this.leadBeat = (ch.start + ch.len) * 4; return; }
      const wild = i > 3, step = shy ? 0.5 : wild ? (this.s.tempo > 150 ? 1 / 3 : 0.25) : this.pick([0.5, 0.5, 1 / 3]), end = b === this.endAt - 1 ? 2 : 4, trip = step === 0.5 ? 0 : 1;
      let p = wild ? Math.min(hi - 4, lo + 6 + (i - 4) * 4) : Math.min(hi - 5, Math.max(lo + 3, this.lastLead ?? 74)), d = wild ? 1 : this.pick([-1, 1]); const cell = wild && i % 2 === 0 ? this.pick([[0, 1, 2, 1], [0, 2, 1, 2], [2, 1, 0, 1]]) : null;
      for (let t = 0, n = 0; t < end - 1e-6; t += step, n++) {
        const c = this.chordAt(at + t), ok = q => (wild || step < 0.5 ? c.scale.includes(mod(q - c.root, 12)) : c.v.some(x => mod(c.root + x - q, 12) === 0));
        if (cell) { const tones = []; for (let q = p; tones.length < 3; q++) if (ok(q)) tones.push(q); say(t, step, Math.min(hi, tones[cell[n % 4]]), 0.66 + (n % 4 ? 0 : 0.16), { trip }); continue; }
        if (!wild && this.rnd() < (shy ? 0.45 : 0.14)) continue;
        if (p < lo + 3) d = 1; else if (p > hi - 3) d = -1; else if (this.rnd() < 0.14) d = -d; const dir = d; do p += dir; while (!ok(p));
        say(t, step, p, 0.64 + (t % 1 < 0.01 ? 0.1 : 0.03) + this.rnd() * 0.06, { trip });
      }
      this.lastLead = p; this.leadBeat = at + 4;
    }
    // Funk: one groove per tune, in sixteenths. Everything hangs off the kick, and step 0 is sacred.
    funk(ch) {
      const id = ch.prog + ch.key; if (this.fk?.id === id) return this.fk;
      const kick = this.pick([[[0, 6, 10], [0, 7, 10]], [[0, 3, 10], [0, 3, 8, 10]], [[0, 7, 10], [0, 2, 7, 10]], [[0, 6, 9], [0, 6, 9, 14]], [[0, 3, 6, 10], [0, 6, 11]]]);
      return (this.fk = { id, kick, bell: this.pick([[0, 4, 8, 12], [0, 3, 6, 10, 12], [2, 6, 10, 14], [0, 4, 7, 10, 12], [0, 6, 8, 14]]), stab: this.pick([[[6, 7], [6, 14]], [[2, 10], [2, 10, 11]], [[7], [7, 13, 14]], [[2, 5], [2, 5, 14]], [[10, 13], [10]]]),
        extra: this.pick([[14], [13, 14], [5], [15]]), tone: this.pick([[0, 12, 10, 7], [0, 10, 12, 7], [0, 7, 10, 12], [0, 12, 7, 10]]) });
    }
    placeFunk(b) {
      const s = this.s, { ch } = this.barAt(b), { k } = this.arc(b), who = ch.lead, [lo, hi] = RANGE[who], sb = this.stage(b), pcs = [0, 3, 5, 6, 7, 10].map(i => mod(i + ch.key, 12)), pool = [];
      for (let p = lo; p <= hi - 1; p++) if (pcs.includes(mod(p, 12))) pool.push(p);
      const at = b * 4, roots = pool.filter(p => mod(p - ch.key, 12) === 0), shy = !this.tune && s.busy < 0.3, say = (t, dur, p, v, o) => this.queue.push({ beat: at + t, dur, p, v, who, ...o });
      const idx = p => pool.reduce((x, y, i) => (Math.abs(y - p) < Math.abs(pool[x] - p) ? i : x), 0);
      if (sb === 'scale') {
        const r = this.pick(shy ? [[0.5, 1, 1.5], [1, 1.75, 2]] : [[0.5, 0.75, 1, 1.5, 2.25, 2.5, 3], [0, 0.75, 1, 1.75, 2, 2.75, 3.5, 4], [0.25, 0.5, 1, 1.25, 1.5, 2.5, 2.75, 3, 4.5], [0, 0.5, 0.75, 1.5, 1.75, 2.5, 3.25, 3.5]]); let i = idx((this.lastLead ?? roots[0] + 7) + this.pick([-3, 0, 3])), d = this.pick([-1, 1]);
        r.forEach((t, n) => { if (n) i += this.rnd() < 0.75 ? d : -d; if (i < 1) { i = 1; d = 1; } if (i > pool.length - 2) { i = pool.length - 2; d = -1; } say(t, n === r.length - 1 ? 1 : r[n + 1] - t, pool[i], 0.66 + (t % 1 ? 0.08 : 0)); });
        this.lastLead = pool[i]; this.leadBeat = at + (k % 2 || k === 3 ? 4 : 8); return;
      }
      if (sb === 'bend') { // lean into a note from below, hold it, answer it
        const i = Math.max(4, idx((this.lastLead ?? 74) + this.pick([1, 4, 6, 8]))), t = shy ? 1 : 0.5; say(t, 1.75, pool[Math.min(pool.length - 1, i)], 0.84, { bend: -2 }); say(t + 2, 0.5, pool[Math.max(0, i - 1)], 0.7); say(t + 2.5, 1, pool[Math.max(0, i - (k === 6 ? 2 : 3))], 0.78, { bend: this.pick([-1, -2, 2]) });
        this.lastLead = pool[Math.max(0, i - 1)]; this.leadBeat = at + 4; return;
      }
      if (sb === 'repeat') { // the same bar, again, and again, with the other hand joining in below
        const id = ch.key + ':' + (ch.start - (ch.n % 2) * ch.len);
        if (this.riffy?.id !== id) { const r = this.pick([[0, 0.75, 1.5, 2.5], [0.5, 0.75, 1.5, 2, 2.75], [0, 0.5, 0.75, 1.5, 2.5, 3.25], [0, 0.25, 0.75, 1.5, 1.75, 2.5]]), i = idx(roots[0] + 7); this.riffy = { id, notes: r.map((t, n) => [t, Math.min(0.5, (r[n + 1] ?? 4) - t), pool[Math.min(pool.length - 1, Math.max(0, i + this.pick(n % 2 ? [1, 2, -1] : [0, 0, 1])))]]) }; }
        this.riffy.notes.forEach(([t, dur, p]) => { say(t, dur, p, (shy ? 0.56 : 0.7) + (t ? 0 : 0.08)); say(t, dur, p - 12, 0.5, { low: 1 }); });
        this.lastLead = this.riffy.notes[0][2]; this.leadBeat = at + 4; return;
      }
      const left = 16 - k, land = roots[roots.length - 1] ?? pool[pool.length - 1];
      if (shy || left > 2) { say(0, 3, roots[0], 0.7, { bend: -2 }); this.leadBeat = at + left * 4; return; }
      let i = pool.length - 1, d = -1; const fast = [], grid = t => (t < (left - 1) * 4 ? 0.25 : 1 / 6);
      for (let t = left > 1 ? 1 : 0; t < left * 4 - 1e-6; t += grid(t)) { fast.push([t, grid(t), pool[i]]); if (this.rnd() < 0.2) d = -d; i += d; if (i < 1) d = 1; if (i > pool.length - 2) d = -1; i = Math.min(pool.length - 1, Math.max(0, i)); }
      const n = fast.length; for (let j = 0; j < Math.min(9, n); j++) fast[n - 1 - j][2] = pool[Math.max(0, idx(land) - 1 - j)]; // the last stretch climbs straight to the top root
      fast.forEach(([t, dur, p]) => say(t, dur, p, 0.62 + (t % 1 < 0.01 ? 0.12 : 0), { trip: 1 }));
      this.lastLead = land; this.leadBeat = at + left * 4; if (b + left !== this.endAt) say(left * 4, 1.5, land, 0.9, { bend: -1 });
    }
    // Blues: say something, say it again word for word, then say it once more and resolve it. Four bars each.
    makeCall(ch) {
      const [lo, hi] = RANGE[ch.lead], big = ch.n % 2 === 0, home = lo + 2 + mod(ch.key - lo - 2, 12), pool = [];
      for (let p = big ? home + 3 : lo; p <= hi - (big ? 0 : 3); p++) if ([0, 3, 5, 6, 7, 10].includes(mod(p - ch.key, 12))) pool.push(p);
      const quiet = !this.tune && this.s.busy < 0.3, rhythm = this.pick(quiet ? [[0.5, 1, 2], [1, 1.5, 3], [0, 1.5, 2, 2.5]] : [[0.5, 1, 1.5, 2, 3.5, 4], [0, 1, 1.5, 2.5, 3, 4.5], [1.5, 2, 2.5, 3, 4.5, 5], [0.5, 1.5, 2, 2.5, 3.5, 4, 5], [0, 0.5, 1, 2.5, 3, 3.5, 4.5]]);
      const near = p => pool.reduce((x, y, i) => (Math.abs(y - p) < Math.abs(pool[x] - p) ? i : x), 0);
      let k = near(home + this.pick(big ? [7, 10, 12] : [3, 5, 7])); const call = [];
      rhythm.forEach((t, i) => {
        const last = i === rhythm.length - 1; if (i) k += this.pick(i < 2 ? [1, 1, 2, -1] : [-1, -1, 1, -2, 0, 1]);
        k = Math.min(pool.length - 1, Math.max(1, k)); if (last && mod(pool[k] - ch.key, 12) === 0) k += k > 1 ? -1 : 1; // leave the question open
        call.push({ beat: t, dur: last ? 1.8 : rhythm[i + 1] - t, p: pool[k], v: 0.72 + (t % 1 ? 0.06 : 0) + (last ? 0.06 : 0) });
      });
      // The answer opens with the same words, then walks down to the root two bars later.
      const start = call.filter(e => e.beat < 2.6), root = [home, home + 12].filter(p => p <= hi).sort((x, y) => Math.abs(x - k) - Math.abs(y - k))[0] ?? home;
      const from = start[start.length - 1], down = pool.filter(p => p > home).sort((x, y) => x - y), steps = this.pick(quiet ? [[5, 6]] : [[4, 5, 6, 6.5, 7], [4.5, 5, 6, 7], [4, 4.5, 5, 6, 7, 7.5]]);
      const answer = start.map((e, i) => ({ ...e, dur: i === start.length - 1 ? 1 : e.dur })); let j = Math.min(down.length - 1, Math.max(steps.length, near(from.p) - pool.indexOf(down[0])));
      steps.forEach((t, i) => { j = Math.max(0, Math.min(j, steps.length - i + 1)); answer.push({ beat: t, dur: (steps[i + 1] ?? 8) - t, p: down[Math.min(down.length - 1, j)], v: 0.72 }); j--; });
      answer.push({ beat: 8, dur: 3, p: home, v: 0.86, home: 1 });
      return { call, answer, big };
    }
    placeCall(b) {
      const { ch, i } = this.barAt(b), who = ch.lead, [lo] = RANGE[who]; if (!ch.talk) ch.talk = this.makeCall(ch);
      const turn = Math.min(2, Math.floor(i / 4)), t0 = (ch.start + turn * 4) * 4, { call, answer, big } = ch.talk;
      (turn < 2 ? call : answer).filter(e => t0 + e.beat >= b * 4 - 1e-6).forEach(e => {
        const beat = t0 + e.beat; this.queue.push({ beat, dur: e.dur, p: e.p, v: e.v, who });
        if (big && e.p - 5 >= lo) { const under = [3, 4, 5].find(d => [0, 2, 3, 5, 7, 10].includes(mod(e.p - d - ch.key, 12))); if (under && e.dur >= 0.5) this.queue.push({ beat, dur: e.dur, p: e.p - under, v: e.v * 0.7, who }); }
        if (e.dur >= 1 && (e.home || mod(Math.round(e.beat * 2) + ch.start, 2) === 0)) this.queue.push({ beat, dur: 0.1, p: e.p - 1, v: 0.45, who, grace: 1 });
      });
      this.leadBeat = Math.min(t0 + 16, (ch.start + ch.len) * 4);
    }
    // Lofi melodies: a sparse one that keeps coming home, a lonely one for the interlude, a wide singing one for the sweep.
    makeTheme(ch, kind) {
      const minor = PROGS[ch.prog].mode === 'minor', pcs = (minor ? [0, 2, 3, 5, 7, 10] : [0, 2, 4, 7, 9, 11]).map(i => mod(i + ch.key, 12)), lo = kind === 'sweep' ? 69 : 66, hi = kind === 'sweep' ? 86 : 80, pool = [];
      for (let p = lo; p <= hi; p++) if (pcs.includes(mod(p, 12))) pool.push(p);
      const pair = kind === 'sweep' ? [this.pick([[0, 1, 1.5], [0, 1.5, 2], [0, 0.5, 1, 2]]), this.pick([[0, 2], [0, 1.5, 3], [0, 2, 3]])] : kind === 'interlude' ? [this.pick([[1], [0, 2]]), this.pick([[0, 1], [2]])] : [this.pick([[0, 1.5], [0, 2.5], [0.5, 1, 2.5], [0, 0.5, 1]]), this.pick([[0], [1], [0, 3]])];
      const N = kind === 'interlude' ? 4 : 8, out = [], walk = {}; let k = Math.floor(pool.length * (kind === 'sweep' ? 0.35 : 0.55));
      for (let bar = 0; bar < N; bar++) pair[bar % 2].forEach((t, i) => {
        const back = kind === 'main' && (bar === 4 || bar === 5) ? walk[(bar - 4) + ':' + i] : null, up = kind === 'sweep' ? bar < 5 : bar % 4 < 1;
        k = back ?? Math.min(pool.length - 1, Math.max(0, k + (bar + i ? this.pick(up ? [1, 1, 2, -1, 1] : [-1, -1, 1, -2, -1]) : 0))); walk[bar + ':' + i] = k;
        const beat = bar * 4 + t, c = this.chordAt(ch.start * 4 + beat); let p = pool[k];
        if (!c.scale.includes(mod(p - c.root, 12)) || (t === 0 && !c.v.some(x => mod(c.root + x - p, 12) === 0))) for (const d of [-1, 1, -2, 2, -3, 3]) if (c.v.some(x => mod(c.root + x - p - d, 12) === 0)) { p += d; break; }
        if (t === 0 && kind === 'main') { const pc = this.lineAt(ch.start + bar); if (pc >= 0) for (const d of [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5, 6]) if (mod(p + d, 12) === pc) { p += d; break; } }
        out.push({ beat, p, v: (kind === 'sweep' ? 0.68 : 0.54) + (i ? 0 : 0.06) });
      });
      out.forEach((e, i) => { e.dur = Math.min(kind === 'sweep' ? 3 : 3.6, (out[i + 1] ? out[i + 1].beat : N * 4) - e.beat); });
      return out;
    }
    placeTheme(b) {
      const { ch, i } = this.barAt(b), kind = ch.sec === 'sweep' || ch.sec === 'interlude' ? ch.sec : 'main', id = [ch.prog, ch.key, kind].join(), who = ch.lead;
      const src = kind === 'main' && ch.len < 8 ? 4 : 8;
      if (!this.themes[id] || (src === 8 && kind === 'main' && !this.themes[id].full)) {
        const old = this.themes[id], made = this.makeTheme(kind === 'main' && src < 8 ? { ...ch } : ch, kind); // the opening four bars are kept when the full loop arrives
        this.themes[id] = old ? [...old.filter(e => e.beat < 16), ...made.filter(e => e.beat >= 16)] : made; this.themes[id].full = src === 8;
      }
      this.themes[id].filter(e => e.beat >= i * 4 && e.beat < ch.len * 4).forEach(e => {
        const p = who === 'guitar' && e.p > 79 ? e.p - 12 : e.p, beat = ch.start * 4 + e.beat;
        this.queue.push({ beat, dur: e.dur, p, v: e.v, who });
        if (kind === 'sweep') this.queue.push({ beat, dur: e.dur, p: p - 12, v: e.v * 0.6, who });
      });
      this.leadBeat = (ch.start + ch.len) * 4;
    }
    // Vaporwave: how many times this tune has come round, i.e. how much is piled on top of it.
    layer(ch) { const h = this.hook; return !h || h.prog !== ch.prog || h.key !== ch.key || ch.lead === 'none' ? 1 : this.tune && ch.start > h.from ? 3 : Math.min(3, 1 + Math.floor((ch.start - h.from) / ch.len)); }
    // One hook, written once per tune: a statement, an answer, a long rest; then again with a new ending.
    makeHook(ch) {
      const minor = PROGS[ch.prog].mode === 'minor', pcs = (minor ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9]).map(i => mod(i + ch.key, 12)), pool = []; for (let p = 64; p <= 83; p++) if (pcs.includes(mod(p, 12))) pool.push(p);
      const say = this.pick([[0, 1, 2.5], [0, 0.5, 1.5, 3], [0.5, 1, 2, 3], [0, 1, 1.5, 3.5]]), reply = this.pick([[0, 0.5, 1.5, 2.5], [0.5, 1, 1.5, 3.5], [0, 1, 2, 2.5], [0, 0.5, 1, 2.5, 3.5]]), sit = this.pick([[0, 3], [0, 3.5], [0, 2.5, 3.5]]), rests = this.pick([[0], [0, 3], [0, 3.5]]);
      const shape = [say, reply, sit, rests], out = []; let k = Math.floor(pool.length / 2), walk = [];
      for (let bar = 0; bar < Math.min(8, ch.len); bar++) {
        const again = bar >= 4 && bar < 6, last = bar === 7, on = last ? [0] : shape[bar % 4];
        on.forEach((t, i) => {
          if (again) k = walk[(bar - 4) + ':' + i]; else {
            const jump = bar === 0 && i === 1 ? this.pick([2, 3]) : this.pick(bar % 4 === 1 ? [-1, -1, -1, 1] : [-1, 1, 1, -1, 0, 2, -2]);
            k = Math.min(pool.length - 1, Math.max(0, k + (bar + i ? jump : 0))); walk[bar + ':' + i] = k;
          }
          const beat = bar * 4 + t, c = this.chordAt(ch.start * 4 + beat + (t === 3.5 ? 0.5 : 0)); let p = pool[k];
          if (!c.scale.includes(mod(p - c.root, 12)) || (i === 0 && c.v.some(x => mod(p - c.root - x, 12) === 1))) for (const d of [-1, 1, -2, 2, -3, 3]) if (c.v.some(x => mod(c.root + x - p - d, 12) === 0)) { p += d; break; }
          if (t === 0) { const pc = this.lineAt(ch.start + bar); if (pc >= 0) for (const d of [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5, 6]) if (mod(p + d, 12) === pc) { p += d; break; } }
          out.push({ beat, p, v: 0.58 + (i === 0 ? 0.07 : 0) });
        });
      }
      out.forEach((e, i) => { e.dur = Math.min(3.4, (out[i + 1] ? out[i + 1].beat : 32) - e.beat); });
      return { prog: ch.prog, key: ch.key, from: ch.start, notes: out };
    }
    placeHook(b) {
      const { ch, i } = this.barAt(b);
      if (!this.hook || this.hook.prog !== ch.prog || this.hook.key !== ch.key || this.hook.from > ch.start) this.hook = this.makeHook(ch);
      const layer = this.layer(ch), who = ch.lead, end = Math.floor(i / 4) * 4 + 4;
      this.hook.notes.filter(e => e.beat >= i * 4 && e.beat < end * 4).forEach(e => {
        const beat = ch.start * 4 + e.beat, c = this.chordAt(beat + (e.beat % 4 === 3.5 ? 0.5 : 0)), p = who === 'guitar' && e.p > 79 ? e.p - 12 : e.p;
        this.queue.push({ beat, dur: e.dur, p, v: e.v, who });
        if (layer > 1) for (const d of [3, 4, 5, 7]) if (c.scale.includes(mod(p - d - c.root, 12)) && (PROGS[ch.prog].mode === 'minor' ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).includes(mod(p - d - ch.key, 12))) { this.queue.push({ beat, dur: e.dur, p: p - d, v: e.v * 0.62, who }); break; }
        if (layer > 2) this.queue.push({ beat, dur: Math.min(e.dur, 1.5), p: p + 12 > (who === 'guitar' ? 81 : 90) ? p - 12 : p + 12, v: e.v * 0.42, who });
      });
      this.leadBeat = (ch.start + end) * 4;
    }
    planPhrase() {
      const tight = this.tight; this.tight = false;
      const s = this.s, b0 = Math.ceil(this.leadBeat / 4 - 1e-6);
      if (this.barAt(Math.floor(this.leadBeat / 4)).ch.lead === 'none') { this.leadBeat = (Math.floor(this.leadBeat / 4) + 1) * 4; return; }
      if (s.lickChance > (this.tune ? 0.5 : 0) && this.rnd() < s.lickChance) for (let b = b0; b < b0 + 3; b++) { const r = this.lickFits(b); if (r >= 0) return this.placeLick(b, r); }
      if (s.feel === 'electro') { if (this.barAt(b0).ch.lead === 'none') this.leadBeat = b0 * 4 + 4; else this.placeElectro(b0); return; }
      if (s.feel === 'funk') { if (this.barAt(b0).ch.lead === 'none') this.leadBeat = b0 * 4 + 4; else this.placeFunk(b0); return; }
      if (s.feel === 'blues') { if (this.barAt(b0).ch.lead === 'none') this.leadBeat = b0 * 4 + 4; else this.placeCall(b0); return; }
      if (s.feel === 'lofi') { if (this.barAt(b0).ch.lead === 'none') this.leadBeat = b0 * 4 + 4; else this.placeTheme(b0); return; }
      if (s.feel === 'vapor') { if (this.barAt(b0).ch.lead === 'none') this.leadBeat = b0 * 4 + 4; else this.placeHook(b0); return; }
      const bar0 = Math.floor(this.leadBeat / 4), stage = this.stage(bar0), slow = stage === 'sing' || (stage === 'close' && !(s.feel === 'jazz' && (this.tune || s.busy > 0.4)));
      const jazz = s.feel === 'jazz', late = this.tune && s.feel === 'hop' && bar0 >= this.begin + this.enter.comp, flow = jazz ? (this.tune ? 1 : Math.min(1, Math.max(0, (s.busy - 0.1) * 1.5))) : s.feel === 'hop' ? (late ? 1 : this.tune ? 0.75 : s.busy * 0.7) : 0; // how unbroken the line is
      const gap = this.rnd() < flow * 0.97 ? this.pick(jazz ? (tight ? [0, 0.5] : [0, 0.5, 1]) : late ? [0, 0, 0.5] : [0.5, 1, 1.5]) : Math.round((0.5 + this.rnd() * (1.5 + (1 - (this.tune ? Math.max(0.7, s.busy) : s.busy)) * 7) * (slow ? 0.6 : stage === 'build' ? 0.5 : 1)) * 2) / 2;
      const start = this.rnd() < flow ? Math.ceil((this.leadBeat + gap) * 2 - 1e-6) / 2 : Math.round((this.leadBeat + gap) / 2) * 2, info = this.barAt(Math.floor(start / 4)), who = info.ch.lead;
      if (who === 'none') { this.leadBeat = start; return; }
      const lineLead = this.barAt(b0).ch.lead === who; let run = 0; while (s.cliche && lineLead && run < 4 && this.lineAt(b0 + run) >= 0 && this.barAt(b0 + run).ch === this.barAt(b0).ch) run++;
      if (run > 1 && this.rnd() < 0.8) return this.placeLine(b0, run, who);
      const f25 = s.halfstep && lineLead && this.twoFive(b0); if (f25 && this.rnd() < (this.tune ? 0.55 : 0.25 + s.adventure * 0.4)) return this.placeSpice(b0, f25, who);
      const drive = this.tune ? 0.8 : Math.min(1, Math.max(0.04, (s.busy - 0.1) * 1.8));
      if (jazz) {
        const p = 0.12 + flow * 0.75, bar = Math.ceil(this.leadBeat / 4 - 1e-6), sb = this.stage(Math.floor(start / 4));
        if (this.stage(bar) === 'open' && this.arc(bar).k <= 1 && this.barAt(bar).ch.lead === who && this.rnd() < p + 0.1) return this.placeMotif(bar, who);
        if ((sb === 'open' || sb === 'build') && this.rnd() < p * 0.75) return this.placeArp(start, who);
        if (sb === 'blues' && this.rnd() < p * 0.7) return this.placeBlues(start, who, info.ch.key);
      }
      if (s.feel === 'hop') {
        const b = Math.floor(start / 4), at = this.barAt(b), sb = this.stage(b), p = late ? 1 : this.tune ? 0.75 : 0.25 + s.busy * 0.6;
        if (at.ch.fills?.includes(at.i) && this.rnd() < (late ? 0.3 : 0.75)) { this.leadBeat = (b + 1) * 4 - 0.5; return; } // let the guitar answer
        if (sb === 'riff' && this.rnd() < p) return this.placeCross(start, who, at.ch);
        if ((sb === 'build' || sb === 'close') && this.rnd() < p) return this.placeTumble(start, who, at.ch, this.pick(late ? [2, 3, 4, 6] : [1, 2, 2, 3]));
        if (sb === 'open' && this.rnd() < 0.18) return this.placeDrag(start, who);
        if (sb === 'open' && this.rnd() < p * (late ? 0.7 : 0.3)) return this.placeTumble(start, who, at.ch, late ? 2 : 1);
      } else if (!slow && stage !== 'blues' && this.rnd() < drive * (stage === 'build' ? 0.8 : 0.4)) return this.placeRun(start, who, stage === 'build');
      const [lo, hi] = RANGE[who], len = this.pick(s.busy > 0.6 ? [4, 6, 6, 8, 10] : [2, 4, 4, 6, 6, 8]);
      const on = this.rhythm(len, stage), n = on.length, P = PROGS[info.ch.prog];
      const bluesy = stage === 'blues' || ((P.mode === 'blues' || info.ch.prog === 'minorblues') && this.rnd() < 0.45);
      const bs = [0, 3, 5, 6, 7, 10].map(i => mod(i + info.ch.key, 12));
      const ev = on.map(([t, trip], i) => {
        const beat = start + t, end = i + 1 < n ? on[i + 1][0] : t + this.pick(slow ? [2, 2.5, 3] : [1, 1.5, 2, 2.5]), d = end - t, frac = t % 1;
        const last = i === n - 1, strong = frac < 0.01 || d >= 1 || last;
        const ahead = Math.abs(frac - 0.5) < 0.01 && d >= 1 ? 0.5 : 0;
        return { beat, dur: Math.min(d, slow ? 3 : 2.5), trip, strong, last, c: this.chordAt(beat + ahead) };
      });
      let from0 = null;
      const near = (want, pcs, avoid) => { let best = want, bd = 99; for (let p = lo; p <= hi; p++) if (pcs.includes(mod(p, 12)) && p !== avoid && p !== from0) { const d = Math.abs(p - want) + this.rnd() * 1.2; if (d < bd) { bd = d; best = p; } } return best; };
      let prev = this.lastLead == null ? (lo + hi) / 2 + 2 : Math.min(hi - 4, Math.max(lo + 3, this.lastLead + (this.rnd() - 0.5) * 6));
      for (const e of ev) if (e.strong) {
        const chordPcs = bluesy ? bs : (e.last ? e.c.v.slice(0, 3) : e.c.v).map(i => mod(i + e.c.root, 12));
        if (prev > hi - 5) this.dir = -1; else if (prev < lo + 4) this.dir = 1; else if (this.rnd() < 0.28) this.dir *= -1;
        e.p = near(prev + this.dir * (1.5 + this.rnd() * (2.5 + s.adventure * 4)), chordPcs, prev); prev = e.p;
      }
      for (let i = 0; i < n; i++) if (ev[i].p == null) {
        let j = i; while (ev[j].p == null) j++;
        const to = ev[j].p, from = i ? ev[i - 1].p : to + this.pick([-3, 3, 4]), e = ev[i]; from0 = from;
        const pcs = bluesy ? bs : e.c.scale.map(x => mod(x + e.c.root, 12)), left = j - i;
        if (left === 1 && !bluesy && !slow && this.rnd() < s.adventure * 0.65) e.p = to + (from > to && this.rnd() < 0.5 ? 1 : -1);
        else if (left === 2 && this.rnd() < 0.2 + s.adventure * 0.4) e.p = near(to + 2, pcs, to);
        else { const span = to - from; e.p = Math.abs(span) > 2 ? near(from + span / (left + 1), pcs, to) : near(to + (this.rnd() < 0.5 ? 2 : -2), pcs, to); }
        e.p = Math.min(hi, Math.max(lo, e.p));
      }
      ev.forEach((e, i) => {
        const nextC = this.chordAt(e.beat + e.dur + 0.01);
        if (e.dur >= 1 && nextC !== e.c && !nextC.scale.some(x => mod(x + nextC.root - e.p, 12) === 0)) {
          let d = 0.5; while (d < e.dur && this.chordAt(e.beat + d + 0.01) === e.c) d += 0.5; e.dur = d;
        }
        const peak = i && i < n - 1 && e.p > ev[i - 1].p && e.p >= ev[i + 1].p;
        const v = (slow ? 0.56 : 0.62) + (peak ? 0.16 : 0) + (e.strong ? 0.04 : 0) + this.rnd() * 0.12;
        this.queue.push({ beat: e.beat, dur: e.dur, p: e.p, v, who, trip: e.trip });
        if ((stage === 'blues' ? this.rnd() < 0.4 : this.rnd() < (jazz ? 0.1 + s.adventure * 0.1 : s.adventure * 0.16) && (jazz || who !== 'vibes')) && e.strong) this.queue.push({ beat: e.beat, dur: 0.1, p: e.p - 1, v: v * 0.6, who, grace: 1 });
        if (e.last && this.rnd() < 0.3 && !bluesy) {
          const under = [3, 4, 5, 8, 9].map(x => e.p - x).filter(p => e.c.v.some(x => mod(x + e.c.root - p, 12) === 0))[0];
          if (under) this.queue.push({ beat: e.beat, dur: e.dur, p: under, v: v * 0.65, who });
        }
      });
      this.lastLead = prev; this.leadBeat = start + ev[n - 1].beat - start + ev[n - 1].dur;
    }

    // ---------- rhythm section ----------
    bassLine(b, E, add) {
      const bar = this.barAt(b), next = this.chordAt((b + 1) * 4), put = (pc, near) => { let best = 40, bd = 99; for (let p = 28; p <= 50; p++) if (mod(p, 12) === mod(pc, 12)) { const d = Math.abs(p - near) + (p > 45 ? 3 : 0); if (d < bd) { bd = d; best = p; } } return best; };
      const fifth = c => c.root + (c.v.includes(6) && c.q !== 'M' && c.q !== '7s' ? 6 : c.q === '+' ? 8 : 7);
      if (this.s.feel === 'bossa') {
        const c1 = this.real(b, 0), split = bar.chords.length > 1, c2 = split ? this.real(b, 1) : c1;
        const r = put(c1.root, this.lastBass * 0.5 + 18), f = split ? put(c2.root, r) : put(fifth(c1), r + (r > 38 ? -5 : 7));
        // Dum ... ba-dum. The notes follow the chords; the rhythm never changes.
        add('bass', 0, 1.42, r, 0.82);
        add('bass', 1.5, 0.4, f, 0.58);
        add('bass', 2, 1.8, f, 0.77);
        this.lastBass = r; return;
      }
      if (this.s.feel === 'electro') {
        const sec = bar.ch.sec; if (sec === 'guitar') return;
        const c = this.real(b, 0), split = bar.chords.length > 1, r = put(c.root, 40), r2 = split ? put(this.real(b, 1).root, r) : r, f5 = put(fifth(c), r + 7); this.lastBass = r;
        if (sec === 'melody') { // half notes, and now and then a quarter
          add('bass', 0, 1.7, r, 0.82); if (bar.i % 4 === 3 && !split) { add('bass', 2, 0.85, f5, 0.76); const n = put(next.root, r); add('bass', 3, 0.8, n + (this.rnd() < 0.5 ? -1 : 1), 0.7); } else add('bass', 2, 1.7, split ? r2 : f5, 0.76); return;
        }
        if (sec === 'break') { add('bass', 0, bar.i < 2 ? 3.6 : bar.i === 2 ? 1.2 : 0.8, r, 0.9, { syn: 'growl' }); return; }
        if (!this.modern || this.modern.ch !== bar.ch) this.modern = { ch: bar.ch, two: this.pick([[[0, 1.5, 2.5, 3], [0, 1.5, 2, 3.5]], [[0, 0.5, 1.5, 2.5], [0, 0.5, 1.5, 3, 3.5]], [[0, 1.5, 3], [0, 1.5, 2.5, 3.5]]]) };
        const hits = this.modern.two[bar.i % 2]; hits.forEach((t, n) => { const root = split && t >= 2 ? r2 : r; add('bass', t, Math.min(0.75, ((hits[n + 1] ?? 4) - t) * 0.8), t % 1 && n % 2 ? (root + 12 <= 52 ? root + 12 : root) : root, 0.86 - (t % 1 ? 0.1 : 0), { syn: 'growl' }); });
        return;
      }
      if (this.s.feel === 'funk') { // a bass note under every kick, plus a few of its own; every fourth bar goes up the neck
        const g = this.funk(bar.ch), c = this.real(b, 0), r = put(c.root, 35), kick = g.kick[bar.i % 2], turn = bar.i % 4 === 3, n = put(next.root, r);
        const steps = [...new Set([...kick, ...g.extra, ...(turn ? [8, 11, 12] : [])])].sort((x, y) => x - y);
        const fit = i => (i === 7 && (c.q === 'h' || c.q === 'o') ? 6 : i === 10 && c.q === 'M' ? 9 : i);
        steps.forEach((t, i) => {
          let iv = t === 0 ? 0 : fit(g.tone[i % 4]); if (turn && t >= 8) iv = fit([12, 10, 7, 12, 10][i % 5]);
          let p = r + iv; if (t >= 14 && n !== r) p = n + (this.rnd() < 0.5 ? -1 : 1); if (p > 53) p -= 12;
          const pop = p - r >= 10; add('bass', t / 4, Math.min(t === 0 ? 0.6 : 0.3, ((steps[i + 1] ?? 16) - t) / 4 * 0.8), p, t === 0 ? 0.98 : pop ? 0.8 : 0.7, { syn: pop ? 'pop' : 'slap' });
        });
        this.lastBass = r; return;
      }
      if (this.s.feel === 'lofi') {
        const sec = bar.ch.sec; if (sec === 'alone' || sec === 'interlude') return;
        const c = this.real(b, 0), r = put(c.root, 38), third = c.v.includes(4) ? 4 : 3, fifth5 = c.v.includes(6) && c.q === 'h' ? 6 : 7;
        this.lastBass = r;
        if (bar.chords.length > 1) { const r2 = put(this.real(b, 1).root, r); add('bass', 0, 1.9, r, 0.76); add('bass', 2, 1.8, r2, 0.74); return; }
        if (sec === 'sweep') { add('bass', 0, 3.2, r, 0.78); add('bass', 3.5, 0.45, r + (r > 40 ? -5 : 7), 0.56); return; }
        // Broken chords, the same shape all section long.
        if (!this.arpCell || this.arpCell.ch !== bar.ch) this.arpCell = { ch: bar.ch, cell: this.pick([[[0, 0], [1, 1], [1.5, 2], [2.5, 1]], [[0, 0], [1.5, 1], [2, 2], [3, 1]], [[0, 0], [0.5, 1], [1.5, 2], [2.5, 3]]]) };
        const tone = [r, r + fifth5, r + 12, r + 12 + third], cell = this.arpCell.cell;
        cell.forEach(([t, k], i) => add('bass', t, (cell[i + 1] ? cell[i + 1][0] : 4) - t - 0.08, tone[k] > 57 ? tone[k] - 12 : tone[k], 0.78 - (i ? 0.12 : 0)));
        return;
      }
      if (this.s.feel === 'vapor') { // leans on the root in long-short, with an octave hop at the end of every other bar
        const c = this.real(b, 0), r = put(c.root, 36), up = r + 12, split = bar.chords.length > 1, r2 = split ? put(this.real(b, 1).root, r) : r;
        add('bass', 0, 1.4, r, 0.84); add('bass', 1.5, 0.42, r, 0.64);
        if (split) { add('bass', 2, 1.3, r2, 0.82); add('bass', 3.5, 0.42, r2, 0.7); }
        else if (bar.i % 2) { add('bass', 2, 0.9, r, 0.76); add('bass', 3, 0.42, up, 0.68); add('bass', 3.5, 0.42, r, 0.66); }
        else { add('bass', 2, 1.4, r, 0.78); add('bass', 3.5, 0.42, r, 0.62); }
        this.lastBass = r; return;
      }
      if (this.s.feel === 'latin') { // tumbao: skip the 1, touch the 5th, then reach the next root a beat early
        const c = this.real(b, 0), split = bar.chords.length > 1, r = put(c.root, 38), n = put(next.root, 38);
        if (b === this.begin + this.enter.bass || this.lastTum !== b - 1) add('bass', 0, 1.4, r, 0.82);
        const mid = split ? put(this.real(b, 1).root, r) : put(fifth(c), r + (r > 40 ? -5 : 7));
        add('bass', 1.5, 1.35, mid, 0.76); add('bass', 3, 2.3, n, 0.84);
        this.lastTum = b; this.lastBass = n; return;
      }
      if (this.s.feel === 'hop') { // sits on the root: long notes, soft pulses, muted ghosts, room to breathe
        const c = this.real(b, 0), r = put(c.root, 40), fifth5 = put(fifth(c), r), oct = r + 12 <= 52 ? r + 12 : r - 12 >= 28 ? r - 12 : r, ghost = (t, p) => add('bass', t, 0.1, p, 0.34);
        this.lastBass = r;
        if (bar.chords.length > 1) { const r2 = put(this.real(b, 1).root, r); add('bass', 0, 1.4, r, 0.82); ghost(1.5, r); add('bass', 2, 1.8, r2, 0.8); return; }
        if (!this.groove || this.groove.ch !== bar.ch) this.groove = { ch: bar.ch, cell: [0, 1].map(() => this.pick(['long', 'ghosts', 'twice'])), up: this.rnd() < 0.5 };
        const down = mod(c.root - next.root, 12), kind = bar.i % 4 === 3 ? 'turn' : bar.i % 4 === 2 && this.groove.up ? 'pulse' : this.groove.cell[bar.i % 2];
        if (kind === 'long') { add('bass', 0, 2.9, r, 0.84); this.rnd() < 0.5 ? ghost(3.5, r) : add('bass', 3.5, 0.45, fifth5, 0.6); }
        if (kind === 'twice') { add('bass', 0, 0.8, r, 0.84); add('bass', 1, 1.9, r, 0.76); if (this.rnd() < 0.5) add('bass', 3.5, 0.4, r, 0.55); }
        if (kind === 'ghosts') { add('bass', 0, 1.35, r, 0.84); ghost(1.5, oct); ghost(2.5, r); add('bass', 3, 0.85, r, 0.74); }
        if (kind === 'pulse') for (let i = 0; i < 4; i++) add('bass', i, 0.7, r, 0.8 - (i % 2) * 0.08);
        if (kind === 'turn') { // lean toward the next chord
          const n = put(next.root, r); add('bass', 0, 0.9, r, 0.84); add('bass', 1, 0.85, r, 0.72);
          if (down === 4 || down === 3 || down === 5) { const m = put(c.root - 2, r); add('bass', 2, 0.9, m, 0.8); add('bass', 3, 0.85, m, 0.72); } else { add('bass', 2, 0.9, fifth5, 0.78); add('bass', 3, 0.85, n + (n > r ? -1 : 1), 0.72); }
        }
        return;
      }
      // Long lines: keep heading the same way, in small steps, until the register runs out.
      const LO = 33, HI = 57, onto = (pc, from, dir) => { let p = from + mod(pc - from, 12); if (p === from) return p; if (dir < 0) p -= 12; if (p > HI) p -= 12; if (p < LO) p += 12; return p; };
      const cs = [0, 1, 2, 3].map(i => this.chordAt(b * 4 + i));
      const n0 = this.bassNext != null && mod(this.bassNext - cs[0].root, 12) === 0 ? this.bassNext : onto(cs[0].root, Math.min(HI, Math.max(LO + 7, this.lastBass)), 1);
      this.bassDir ||= 1; if (n0 > HI - 5) this.bassDir = -1; else if (n0 < LO + 5) this.bassDir = 1;
      const target = onto(next.root, n0, this.bassDir), gap = target - n0, dir = Math.sign(gap) || this.bassDir; this.bassDir = dir;
      let best = null, bs = 1e9;
      for (let k = 0; k < 220; k++) {
        const n = [n0]; let sc = 0;
        for (let i = 1; i < 4; i++) {
          const p = cs[i] !== cs[i - 1] ? onto(cs[i].root, n[i - 1], dir) : n[i - 1] + dir * this.pick([0, 1, 1, 2, 2, 3, -1, -2]);
          const rel = mod(p - cs[i].root, 12), st = Math.abs(p - n[i - 1]), back = Math.sign(p - n[i - 1]) === -dir;
          if (!cs[i].scale.includes(rel) && rel !== 7) sc += i === 3 ? 0.6 : 3;
          sc += st === 0 ? (i === 1 ? 1.2 : 4) : st > 2 ? st * 0.8 : 0;
          if (back) sc += Math.abs(gap) > 2 ? 4 : 1.2;
          if (p < LO - 2 || p > HI + 2) sc += 20;
          n.push(p);
        }
        const last = Math.abs(target - n[3]); sc += last === 0 ? 5 : last <= 2 ? 0 : last * 1.5;
        sc += this.rnd() * 1.6;
        if (sc < bs) { bs = sc; best = n; }
      }
      this.bassNext = target;
      // Straight quarters first; variations once that is established.
      const since = b - this.begin, { k, n } = this.arc(b), fresh = this.intro && since < this.enter.solo;
      const bored = fresh ? (since >= (this.enter.bass + this.enter.comp) / 2 && since < this.enter.comp ? 0.75 : since < this.enter.comp ? 0 : 0.15) : (k % 4 > 1 ? 0.2 + E * 0.4 : 0.05 + E * 0.1);
      const line = best.map((p, i) => [i, 0.94, p, 0.76 + (i % 2 ? 0.05 : 0) + this.rnd() * 0.05]);
      if (this.rnd() < bored) {
        const oct = p => (p + 12 <= 62 ? p + 12 : p - 12), i = this.pick([1, 2]), p = best[i];
        const kind = this.pick(this.s.feel === 'blues' ? ['skip', 'skip', 'triplet'] : cs[2] === cs[1] ? ['skip', 'gallop', 'triplet', 'gallop', 'push'] : ['skip', 'gallop', 'triplet']);
        if (kind === 'skip') line.push([i + 0.5, 0.4, p, 0.6]);
        // Low, high, low: two octave gallops to the bar.
        if (kind === 'gallop') { const a = best[0], z = best[2]; line.length = 0; line.push([0, 0.45, a, 0.8], [0.5, 0.35, oct(a), 0.66], [1, 0.9, a, 0.76], [2, 0.45, z, 0.8], [2.5, 0.35, oct(z), 0.66], [3, 0.9, best[3], 0.78]); }
        if (kind === 'triplet') { line[i][1] = 0.3; line.push([i + 1 / 3, 0.3, oct(p), 0.6, 1], [i + 2 / 3, 0.3, p, 0.62, 1]); }
        if (kind === 'push') { line[1][1] = 0.45; line[2][0] = 1.5; line[2][1] = 1.4; }
      }
      line.forEach(([t, d, p, v, trip]) => add('bass', t, d, p, v, { trip }));
      this.lastBass = best[3];
    }
    // Before the groove: one low note, one high one, a breath, then a tumble into the downbeat.
    rubato(b, n, add) {
      const c = this.real(b, 0), key = this.barAt(b).ch.key, lo = 60 + mod(c.root - 60, 12);
      if (n === 0) { add('keys', 0, 7, lo, 0.6, { lead: 1 }); let top = c.root + this.pick(c.v.slice(0, 3)); while (top < 76) top += 12; add('keys', 1, 6, top, 0.62, { lead: 1 }); return; }
      const pcs = this.blue(this.barAt(b).ch); let p = 84; for (let i = 0; i < 7; i++) { do p--; while (!pcs.includes(mod(p, 12))); add('keys', i < 3 ? 1 + i / 3 : 2 + (i - 3) / 2, 0.45, p, 0.6 + i * 0.03, { lead: 1, trip: i < 3 }); }
      this.lastLead = p;
    }
    // The skipping-CD trick: the last two beats become a short slice of the bar, repeated.
    chop(buf, len) {
      const beat = len / 4, cut = Math.round(beat * this.pick([0.5, 0.5, 2 / 3, 1])), from = Math.round(beat * this.pick([0, 1])), start = Math.round(beat * 2), f = Math.min(300, cut >> 2);
      for (const x of buf) {
        const slice = x.slice(from, from + cut + f), old = x.slice(start, len);
        for (let i = 0; i < old.length; i++) {
          const k = i % cut, w = k < f ? k / f : 1, before = i < f ? old[i] : k < f ? slice[cut + k] : 0, wet = slice[k] * w + before * (1 - w), out = Math.min(1, (old.length - 1 - i) / f);
          x[start + i] = wet * out + old[i] * (1 - out);
        }
      }
    }
    tapeFor(bar) { const t = this.tape[bar.i]; return t && t.id === bar.ch.prog + bar.ch.key ? t : null; }
    // Sample the band's own recording of this bar: cut it into eighths, reshuffle them, and play it back through an old radio that ducks under the kick.
    sampleSelf(out, bar, spb, warp) {
      const t = this.tapeFor(bar), sr = this.sr; if (!t) return;
      if (!this.cuts || this.cuts.ch !== bar.ch) this.cuts = { ch: bar.ch, two: this.pick([[[0, 1, 2, 2, 4, 5, 6, 6], [0, 0, 2, 3, 4, 4, 4, 7]], [[0, 1, 0, 1, 4, 5, 6, -1], [0, 1, 2, 3, 6, 6, 6, 6]], [[0, -1, 2, 3, 0, -1, 6, 7], [0, 1, 2, 2, 2, 5, 6, 7]]]) };
      const ch = 1 - Math.exp(-TAU * 330 / sr), cl = 1 - Math.exp(-TAU * 3300 / sr); let h = 0, h2 = 0, l = 0;
      this.cuts.two[bar.i % 2].forEach((src, n) => {
        if (src < 0) return; const from = Math.round(warp(src / 2) * t.spb * sr), at = Math.round(warp(n / 2) * spb * sr), len = Math.min(Math.round((warp((n + 1) / 2) - warp(n / 2)) * spb * sr), Math.round((warp((src + 1) / 2) - warp(src / 2)) * t.spb * sr) + Math.round(0.02 * sr)), f = Math.min(200, len >> 2);
        for (let i = 0; i < len && from + i < t.x.length; i++) {
          const beat = (at + i) / sr / spb, since = (beat % 2) * spb; const x = t.x[from + i] * Math.min(1, i / f, (len - i) / f); h += ch * (x - h); h2 += ch * (x - h - h2); l += cl * (x - h - h2 - l);
          out[at + i] += Math.tanh(l * 5) * 0.34 * (1 - 0.55 * Math.exp(-since * 9));
        }
      });
    }
    introPart(n) {
      const e = this.enter;
      if (this.s.feel === 'funk') return n < e.triangle ? 'beat' : n < e.bass ? 'cowbell' : n < e.comp ? 'lock' : 'stabs';
      if (this.s.feel === 'vapor') return n < 2 ? 'lobby' : n < 4 ? 'nextroom' : 'floor';
      if (this.s.feel === 'latin') return n < e.triangle ? 'clave' : n < e.bass ? 'congas' : n < e.comp ? 'tumbao' : 'montuno';
      if (this.s.feel === 'hop') return n < 2 ? 'rubato' : n < 6 ? 'groove' : 'rolled';
      if (this.s.feel === 'blues') return n < e.bass ? 'ridehat' : n < (e.bass + e.comp) / 2 ? 'walk' : n < e.comp ? 'hiccup' : n < this.colour() ? 'punch' : 'tension';
      if (this.s.feel === 'jazz') return n < e.bass ? 'ride' : n < (e.bass + e.comp) / 2 ? 'walk' : n < e.comp ? 'bored' : n < this.colour() ? 'offbeat' : 'colour';
      return n < e.triangle ? 'drums' : n < e.comp ? 'triangle' : n < e.bass ? 'comp' : 'bass';
    }
    finalBar(b, add) {
      if (this.s.feel === 'electro') { // back to the guitar for one big ringing chord
        const c = this.real(b, 0), low = 40 + mod(c.root - 40, 12); this.queue = [];
        [low, low + 7, ...(this.voicing('pompe', c, 52, 72) || []), 72 + mod(c.root - 72, 12)].forEach((p, j) => add('guitar', 0, 8, p, 0.8, { late: j * 0.022, comp: 1 }));
        return;
      }
      if (this.s.feel === 'funk') { // everyone on the 1, and out
        const c = this.real(b, 0), who = this.barAt(b).ch.lead, r = 28 + mod(c.root - 28, 12), [lo, hi] = RANGE[who] || RANGE.keys;
        add('bass', 0, 0.8, r, 1, { syn: 'slap' }); (this.voicing('clav', c, 55, 74) || []).forEach(p => add('keys', 0, 0.3, p, 0.8, { syn: 'clav', comp: 1 }));
        this.queue = []; if (who === 'none') return; let p = hi; while (mod(p - c.root, 12)) p--; if (p < lo) p += 12;
        this.queue.push({ beat: b * 4, dur: 2, p, v: 0.9, who, bend: -1 }); return;
      }
      const c = this.real(b, 0), lead = this.barAt(b).ch.lead, who = this.s.feel === 'bossa' && lead !== 'guitar' ? 'guitar' : 'keys';
      let r = 28 + mod(c.root - 28, 12); if (r < 31) r += 12;
      add('bass', 0, 7, r, 0.8);
      (this.voicing(who, c, 50, 71) || []).forEach((p, j) => add(who, 0, 8, p, 0.58, { late: 0.03 + j * 0.055, comp: 1 }));
      this.queue = [];
      if (lead === 'none' || this.held) return; // the soloist is already holding the last note
      const [lo, hi] = RANGE[lead]; let best = 0, bd = 99;
      for (let p = lo + 4; p <= hi - 2; p++) if ((this.s.feel === 'blues' ? [0] : c.v.slice(0, 3)).some(i => mod(c.root + i - p, 12) === 0)) { const d = Math.abs(p - (this.lastLead ?? 72) - 2); if (d < bd) { bd = d; best = p; } }
      this.queue.push({ beat: b * 4 + 1, dur: 8, p: best, v: 0.8, who: lead });
    }
    comp(b, E, add) {
      if (this.s.feel === 'electro') {
        const bar = this.barAt(b), sec = bar.ch.sec, split = bar.chords.length > 1, at = t => this.real(b, split && t >= 2 ? 1 : 0);
        const strum = (t, dur, vel, up) => { const v = this.voicing('pompe', at(t), 50, 68); if (v) (up ? [...v].reverse() : v).forEach((p, j) => add('guitar', t, dur, p, vel, { syn: 'pompe', late: j * 0.007, comp: 1 })); };
        const brass = (t, dur, vel) => { const v = this.voicing('brass', at(t), 58, 76); if (v) v.forEach(p => add('keys', t, dur, p, vel, { syn: 'brass', comp: 1 })); };
        if (sec === 'break') { (bar.i < 2 ? [0] : bar.i === 2 ? [0, 1.5, 3] : [0, 1.5]).forEach(t => brass(t, 0.3, 0.8)); return; }
        if (sec === 'groove') { if (!this.punch || this.punch.ch !== bar.ch) this.punch = { ch: bar.ch, at: this.pick([[1.5, 3.5], [3.5], [0.5, 3]]) }; if (bar.i % 2 || E > 0.6) this.punch.at.forEach(t => brass(t, 0.22, 0.5 + E * 0.15)); if (this.tapeFor(bar)) return; }
        // The bounce: long on 1 and 3, a dry chop on 2 and 4, and a flick of an upstroke before each.
        [0, 2].forEach(t => strum(t, 0.55, 0.62 + E * 0.1)); [1, 3].forEach(t => strum(t, 0.2, 0.78 + E * 0.12)); [1.5, 3.5].forEach(t => strum(t, 0.1, 0.4, true));
        return;
      }
      if (this.s.feel === 'funk') { // tiny stabs over a scratching guitar, and a slide for bonus style points
        const bar = this.barAt(b), g = this.funk(bar.ch), c = this.real(b, 0), v = this.voicing('clav', c, 55, 74), hits = g.stab[bar.i % 2]; if (!v) return;
        hits.forEach(t => v.forEach((p, j) => add('keys', t / 4, 0.16, p, 0.6 + E * 0.16, { syn: 'clav', late: j * 0.001, comp: 1 })));
        for (let t = 0; t < 16; t++) if (!hits.includes(t) && t % 4 !== 0 && this.rnd() < 0.25 + E * 0.5) add('guitar', t / 4, 0.05, 60, t % 2 ? 0.3 : 0.42, { syn: 'chk', comp: 1 });
        if (bar.i === 7) v.slice(1).forEach(p => add('keys', 3, 0.8, p + 12 > 84 ? p : p + 12, 0.4, { syn: 'bendy', fall: 14, comp: 1 }));
        return;
      }
      if (this.s.feel === 'blues') { // short and punchy, with one long chord every four bars for contrast
        const bar = this.barAt(b), who = bar.ch.lead === 'keys' && !this.tune ? 'guitar' : 'keys', q = Math.floor(bar.i / 4);
        if (!this.chop4 || this.chop4.ch !== bar.ch || this.chop4.q !== q) this.chop4 = { ch: bar.ch, q, two: this.weighted([[[0, 1.5], [1.5]], [[1, 1.5], [1, 2.5]], [[0.5, 2.5], [0.5]], [[1.5, 3], [1.5, 2.5]], [[1, 3], [1, 2.5, 3]], [[1.5], [2.5]]], p => Math.exp(-((p[0].length + p[1].length - (2.2 + E * 2.6)) ** 2) / 1.5)) };
        const long = bar.i % 4 === 3 && bar.chords.length === 1; let hits = long ? [0.5] : this.chop4.two[bar.i % 2];
        if (bar.chords.length > 1) hits = [0.5, 2.5];
        hits.forEach(h => {
          const c = this.chordAt(b * 4 + h), v = this.voicing(who, c, 54, 74); if (!v) return;
          v.forEach((p, j) => add(who, h, long ? 3 : 0.26, p, (long ? 0.44 : 0.56) + E * 0.14 + (j === 3 ? 0.03 : 0), { late: j * (who === 'guitar' ? 0.006 : 0.002), comp: 1 }));
        });
        return;
      }
      if (this.s.feel === 'lofi') {
        const bar = this.barAt(b), sec = bar.ch.sec, solo = sec === 'alone' || sec === 'interlude'; let t = 0;
        if (!this.touch || this.touch.ch !== bar.ch) this.touch = { ch: bar.ch, at: this.pick([1.5, 2.5, 2]) };
        bar.chords.forEach((x, k) => {
          const c = this.real(b, k), v = this.voicing('felt', c, sec === 'sweep' ? 54 : 52, 70), low = 36 + mod(c.root - 36, 12); if (!v) return;
          const roll = sec === 'interlude' ? 0.1 : sec === 'alone' ? 0.06 : 0.025, vel = 0.44 + E * 0.08;
          if (solo || sec === 'sweep') { add('keys', t, x.beats - 0.05, low, vel); if (sec !== 'alone') add('keys', t, x.beats - 0.05, low + 7 <= 50 && c.q !== 'h' && c.q !== 'o' ? low + 7 : low + 12, vel * 0.7, { late: roll }); }
          v.forEach((p, j) => add('keys', t, x.beats - 0.05, p, vel * (j === 3 ? 1.05 : 0.9), { late: (j + (solo ? 1 : 0)) * roll, comp: 1 }));
          if (sec === 'sweep') { // chords that wash upwards
            const run = [...v, ...v.map(p => p + 12)]; (x.beats === 4 ? [0, 2, 3, 4, 5, 6, 7] : [2, 4, 5]).forEach((q, i) => add('keys', t + 0.5 + i * 0.5, 0.5, run[q], vel * 0.62, { comp: 1 }));
          } else if (x.beats === 4 && sec !== 'interlude') v.slice(1).forEach(p => add('keys', this.touch.at, 1.2, p, vel * 0.62, { comp: 1 }));
          t += x.beats;
        });
        return;
      }
      if (this.s.feel === 'vapor') { // slow rolled pad; bells join on the second pass, and the turnaround bar gets off-beat stabs
        const bar = this.barAt(b), layer = this.layer(bar.ch), split = bar.chords.length > 1; let t = 0;
        bar.chords.forEach((x, k) => {
          const c = this.real(b, k), v = this.voicing('pad', c, 50, 72);
          if (v) {
            v.forEach((p, j) => add('keys', t, x.beats - 0.05, p, (split ? 0.36 : 0.5) + E * 0.1, { syn: 'pad', late: j * 0.05, comp: 1 }));
            if (split) [0.5, 1.5].forEach(h => v.forEach(p => add('keys', t + h, 0.3, p, 0.5 + E * 0.1, { comp: 1 })));
            else if (layer > 1) (layer > 2 && E > 0.3 ? [0, 1, 2, 3, 2, 1, 3, 2, 0, 1, 2, 3, 2, 1, 2, 3] : [0, 1, 2, 3, 2, 1, 2, 3]).forEach((q, i, a) => add('keys', i * 4 / a.length, 0.3, v[q] + 12, (0.2 + E * 0.1) * (i % 4 ? 0.85 : 1.1), { syn: 'glass', comp: 1 }));
          }
          t += x.beats;
        });
        return;
      }
      if (this.s.feel === 'latin') { // montuno: a two-bar loop, octaves outside, chord inside, always leaning into the next bar
        const bar = this.barAt(b), slots = bar.i % 2 ? [0.5, 1.5, 2.5, 3.5] : [0, 1, 1.5, 2.5, 3.5];
        slots.forEach((t, i) => {
          const c = this.chordAt(b * 4 + t + (t === 3.5 || (t === 1.5 && bar.chords.length > 1) ? 0.5 : 0)), v = this.voicing('mont', c, 57, 74); if (!v) return;
          const outer = bar.i % 2 ? i % 2 === 1 : i % 2 === 0, vel = 0.5 + E * 0.14 + (t === 3.5 ? 0.06 : 0), dur = t === 3.5 ? 0.85 : 0.42;
          (outer ? [v[3], v[3] - 12] : [v[1], v[2]]).forEach(p => add('keys', t, dur, p, vel * (outer ? 1.05 : 0.9), { comp: 1 }));
        });
        return;
      }
      if (this.s.feel === 'hop') {
        const bar = this.barAt(b), fill = bar.ch.fills?.includes(bar.i); let t = 0;
        bar.chords.forEach((x, k) => {
          const c = this.real(b, k), v = this.voicing('hop', c, 53, 71), same = fill && b > this.begin && this.chordAt(b * 4 - 0.1).root === c.root;
          if (v && !same) v.forEach((p, j) => add('keys', t, x.beats - 0.08, p, 0.46 + E * 0.1 + (j === 3 ? 0.04 : 0), { late: j * 0.042, comp: 1 })); // rolled, on the 1, and left to ring
          t += x.beats;
        });
        if (fill) {
          const pcs = this.blue(bar.ch), pool = []; for (let p = 60; p <= 79; p++) if (pcs.includes(mod(p, 12))) pool.push(p);
          let i = pool.length - this.pick([2, 3, 4]); const steps = this.pick([[0, 1, -1, -1, 1, -1, -1, -1], [0, -1, 1, 1, -1, -1, -1, 0], [0, -1, -1, 1, -1, -1], [0, 1, 1, -1, -1, -1]]), off = steps.length === 6 ? 0.5 : 0;
          steps.forEach((d, n) => { i = Math.min(pool.length - 1, Math.max(0, i + d)); add('guitar', off + n * 0.5, 0.42, pool[i], 0.56 + (n % 2 ? 0 : 0.08), { comp: 1 }); });
        }
        return;
      }
      const bar = this.barAt(b), lead = bar.ch.lead, bossa = this.s.feel === 'bossa';
      const who = bossa ? (lead === 'guitar' ? 'keys' : 'guitar') : (lead === 'keys' && !this.tune ? 'guitar' : 'keys');
      const [lo, hi] = !bossa ? [57, 77] : who === 'guitar' ? [50, 70] : [52, 71];
      let hits;
      if (bossa) {
        // Two-bar patterns in eighth notes; 7 is a push into the next bar's chord.
        // Settle on one groove, break it up in the third quarter, then come back to it.
        if (!this.compPat) this.compPat = {};
        const third = Math.floor(bar.i / bar.ch.len * 4) === 2, slot = third ? 'b' : 'a';
        if (this.compPat.ch !== bar.ch) this.compPat = { ch: bar.ch, a: bar.ch.n % 2 ? this.compPat.a : null };
        if (!this.compPat[slot]) this.compPat[slot] = this.weighted([[[0, 3, 6], [2, 5]], [[0, 2, 5], [0, 3, 6]], [[0, 3, 7], [3, 6]], [[0, 3], [0, 3, 6]], [[0, 2, 5, 7], [2, 5]], [[0], [0, 3]]], p => p === this.compPat.a || (third && String(p) === String(this.compPat.a)) ? 0 : Math.exp(-((p[0].length + p[1].length - (3.8 + E * 3 + (third ? 1 : 0))) ** 2) / 3));
        hits = this.compPat[slot][bar.i % 2].map(x => x / 2);
        if (this.pushed) hits = hits.filter(x => x > 0.6);
        if (!hits.length) hits = [1.5];
      } else {
        // Mostly off the beat, and mostly early: a chord on the last "and" rings over into the next bar.
        const plan = (n, held) => {
          const B = this.barAt(n), split = B.chords.length > 1, push = this.rnd() < 0.62 + E * 0.2;
          let h = this.weighted(held ? [[], [1.5], [2.5], [1.5, 2.5]] : [[0.5], [0.5, 2], [1.5], [0.5, 2.5], [1.5, 2.5]], x => Math.exp(-((x.length - (0.5 + E * 1.3 + (held ? 0 : 0.4))) ** 2) / 0.8));
          if (split) h = held ? [1.5] : [this.pick([0.5, 1]), 2.5];
          if (n < this.begin + this.enter.comp) return [];
          return push ? [...h, 3.5] : h.length || held ? h : [1.5];
        };
        if (this.compBar !== b) this.compNow = plan(b, false); else this.compNow = this.compNext;
        this.compNext = plan(b + 1, this.compNow.includes(3.5)); this.compBar = b + 1;
        hits = this.compNow; // never on the 1
      }
      this.pushed = false;
      hits.forEach((h, i) => {
        const push = h === 3.5 || (h === 1.5 && bar.chords.length > 1); if (h === 3.5) this.pushed = true;
        const c = this.chordAt(b * 4 + h + (push ? 0.5 : 0)), base = this.voicing(who, c, lo, hi); if (!base) return;
        // Repeating a chord? Move its top note, so the chords carry a little tune of their own.
        let v = base;
        if (!bossa && this.lastComp && this.lastComp.c === c && c.lvl > 0) {
          const top = this.lastComp.top, opts = [...c.v, ...({ M: [2, 9, 7], m: [5, 2, 7], 7: [2, 9, 7], '7x': [1, 7], '7b': [3, 8, 1, 7], '7s': [2, 6], h: [5], m6: [2] }[c.q] || [])];
          for (const d of this.pick([[-2, -1, -3, 2, 3], [2, 1, 3, -2, -1]])) if (top + d > base[2] + 1 && top + d <= 79 && opts.some(x => mod(c.root + x - top - d, 12) === 0)) { v = [...base.slice(0, 3), top + d]; break; }
        }
        this.lastComp = { c, top: v[3] };
        const nextHit = i + 1 < hits.length ? hits[i + 1] : bossa ? 4.4 : 4 + (this.compNext[0] ?? 3);
        const dur = bossa ? Math.min(nextHit - h - 0.06, 2) : (this.rnd() < 0.18 && !push ? 0.4 : Math.min(nextHit - h - 0.08, 3.6));
        const vel = (bossa ? 0.5 : 0.46) + E * 0.12 + (i === 0 ? 0.05 : 0) + this.rnd() * 0.07;
        v.forEach((p, j) => add(who, h, dur, p, vel * (j === 3 ? 1.08 : 0.95), { late: j * (who === 'guitar' ? 0.007 : 0.003), comp: 1 }));
      });
      if (bossa && who === 'guitar' && lead !== 'keys' && bar.i % 2 === 0 && Math.floor(bar.i / bar.ch.len * 4) === 2) {
        const v = this.voicing('pad', this.chordAt(b * 4), 60, 79);
        if (v) v.slice(1).forEach(p => add('keys', 0, bar.chords.length > 1 ? 1.9 : 3.8, p, 0.27, { comp: 1 }));
      }
    }
    drums(b, E, hit) {
      const bar = this.barAt(b), end = bar.i === bar.ch.len - 1, r = this.rnd;
      if (this.s.feel === 'bossa') {
        const odd = bar.i % 2;
        for (let i = 0; i < 8; i++) { hit('hat', i / 2, [0.42, 0.24, 0.34, 0.24, 0.42, 0.24, 0.34, 0.27][i] * 1.7 * (0.75 + E * 0.4)); hit('shaker', i / 2, [0.3, 0.14, 0.2, 0.16, 0.3, 0.14, 0.2, 0.18][i] * 1.7 * (0.6 + E * 0.6)); }
        (odd ? [1, 2.5] : [0, 1.5, 3]).forEach(t => hit('rim', t, 0.36 + E * 0.3));
        [0, 2].forEach(t => hit('kick', t, 0.44 + E * 0.25)); [1.5, 3.5].forEach(t => hit('kick', t, 0.24 + E * 0.22));
        if (b >= this.begin + this.enter.triangle) { // o = let it ring, x = muted by the hand
          const tp = odd ? 'x.o.xo.x' : 'x.oxx.ox';
          for (let i = 0; i < 8; i++) if (tp[i] !== '.') { let n = 1; while (tp[i + n] === '.') n++; hit(tp[i] === 'o' ? 'ting' : 'tick', i / 2, (tp[i] === 'o' ? 0.42 : 0.26) * (0.8 + E * 0.35), n / 2); }
        }
        return;
      }
      if (this.s.feel === 'electro') {
        const sec = bar.ch.sec; if (sec === 'guitar') return;
        if (sec === 'melody') { if (E > 0.25) [1, 3].forEach(t => hit('hat', t, 0.5)); if (end) [2, 2.5, 3, 3.5].forEach((t, i) => hit('tap', t, 0.3 + i * 0.08)); return; }
        if (sec === 'break') { if (bar.i < 2) hit('kick', 0, 0.7); else if (bar.i === 2) [0, 1.5, 3].forEach(t => hit('kick', t, 0.7)); else { hit('kick', 0, 0.8); [1, 1.5, 2, 2.5].forEach((t, i) => hit('snare', t, 0.3 + i * 0.13)); } return; }
        // A regular backbeat, with the off-beats leaned on to bring out the swing.
        const wild = sec === 'solo' && bar.i > 3;
        (bar.i % 2 ? [0, 2, 2.5] : [0, 2]).concat(wild ? [1, 3] : []).forEach(t => hit('kick', t, (t % 1 ? 0.55 : 0.8) + E * 0.1)); [1, 3].forEach(t => hit('snare', t, 0.6 + E * 0.15));
        for (let i = 0; i < 8; i++) hit('hat', i / 2, (i % 2 ? 1.25 : 0.7) * (0.85 + E * 0.35)); [0.5, 2.5].forEach(t => hit('snare', t, 0.1 + E * 0.05)); if (bar.i === 0) hit('ride', 0, 0.55); if (wild) [0.5, 1.5, 2.5, 3.5].forEach(t => hit('ride', t, 0.3));
        if (end) [3, 3.5].forEach(t => hit('snare', t, 0.45));
        return;
      }
      if (this.s.feel === 'funk') {
        const g = this.funk(bar.ch), since = this.intro ? b - this.begin : 99;
        g.kick[bar.i % 2].forEach(t => hit('kick', t / 4, t ? 0.58 + E * 0.1 : 0.76));
        [1, 3].forEach(t => hit('snare', t, 0.58 + E * 0.16)); if (E > 0.3) (bar.i % 2 ? [7, 9, 15] : [7, 9]).forEach(t => hit('snare', t / 4, 0.13));
        for (let t = 0; t < 16; t += E > 0.35 ? 1 : 2) hit('hat', t / 4, (t % 4 === 0 ? 1.15 : t % 2 ? 0.45 : 0.8) * (0.85 + E * 0.3));
        if (since >= 2) g.bell.forEach(t => hit('bell', t / 4, t % 4 ? 0.62 : 0.78));
        if (end) [13, 14, 15].forEach((t, i) => hit(i % 2 ? 'tumba' : 'snare', t / 4, 0.42 + i * 0.1));
        return;
      }
      if (this.s.feel === 'blues') { // the jazz ride, this time with the hi-hat on 2 and 4 from the very first bar
        const rv = 0.38 + E * 0.24, on = !this.intro || b - this.begin >= this.enter.solo;
        [[0, 0.95], [1, 1.12], [1.5, 0.66], [2, 0.95], [3, 1.12], [3.5, 0.66]].forEach(([t, v]) => hit('ride', t, rv * v));
        [1, 3].forEach(t => hit('hat', t, 0.85 + E * 0.35));
        if (on) { [0, 1, 2, 3].forEach(t => hit('kick', t, 0.2 + E * 0.14)); [1, 3].forEach(t => hit('snare', t, 0.1 + E * 0.26)); if (end) [2.5, 3.5].forEach(t => hit('snare', t, 0.12 + E * 0.2)); }
        return;
      }
      if (this.s.feel === 'lofi') { // keep it simple, and a little late
        const sec = bar.ch.sec; if (sec === 'alone' || sec === 'interlude') return;
        const big = sec === 'sweep', lag = 0.045;
        (bar.i % 2 ? [0, 1.5, 2.5] : [0, 2.5]).forEach(t => hit('kick', t, 0.62 + (big ? 0.12 : 0) + E * 0.12));
        [1, 3].forEach(t => hit('snare', t + lag, 0.4 + (big ? 0.12 : 0) + E * 0.12));
        for (let i = 0; i < 8; i++) hit('hat', i / 2, (i % 2 ? 0.75 : 1.15) * (0.85 + E * 0.3));
        if (big) { [0, 1, 2, 3].forEach(t => hit('ride', t, 0.2)); for (let i = 0; i < 8; i++) hit('shaker', i / 2, i % 2 ? 0.7 : 0.4); }
        return;
      }
      if (this.s.feel === 'vapor') {
        if (this.intro && b - this.begin < 2) return;
        [0, 2.5].concat(bar.i % 4 === 3 ? [2] : []).forEach(t => hit('kick', t, 0.64 + E * 0.12));
        [1, 3].forEach(t => hit('gated', t, 0.52 + E * 0.12));
        for (let i = 0; i < 8; i++) hit('hat', i / 2, (i % 2 ? 0.85 : 1.35) * (0.85 + E * 0.4));
        if (end) [3.25, 3.5, 3.75].forEach((t, i) => hit('tumba', t, 0.6 - i * 0.08));
        return;
      }
      if (this.s.feel === 'latin') {
        const odd = bar.i % 2, since = this.intro ? b - this.begin : 99;
        (odd ? [0, 1.5, 3] : [1, 2]).forEach(t => hit('clave', t, 0.5 + E * 0.25)); // 2-3 son clave
        if (since < 2) return;
        [[0, 0.3], [0.5, 0.22], [1.5, 0.22], [2, 0.3], [2.5, 0.22]].forEach(([t, v]) => hit('touch', t, v * (0.8 + E * 0.5)));
        hit('slap', 1, 0.42 + E * 0.2); hit('conga', 3, 0.52 + E * 0.25); hit('conga', 3.5, 0.58 + E * 0.25); if (odd && E > 0.4) hit('tumba', 1.5, 0.5);
        for (let i = 0; i < 8; i++) hit('shaker', i / 2, (i % 2 ? 0.34 : 0.62) * (0.8 + E * 0.4));
        if (E > 0.55 && since >= 16) [0, 1, 2, 3].forEach(t => hit('bell', t, t % 2 ? 0.24 : 0.36));
        if (end && since > 4) [2.5, 3, 3.25, 3.5].forEach((t, i) => hit('slap', t, 0.3 + i * 0.07));
        return;
      }
      if (this.s.feel === 'hop') { // half-time: one backbeat a bar, on 3, so it feels like half the tempo
        if (b - this.begin < 2 && this.intro) return;
        const odd = bar.i % 2, bare = bar.ch.n % 2 === 1 && (bar.i === 2 || bar.i === 3) && !this.tune; // hats drop out for two bars
        if (!bare) for (let i = 0; i < 4; i++) { hit('hat', i, (i % 2 ? 0.62 : 0.78) * (0.85 + E * 0.4)); if (E > 0.5 && i !== 1) hit('hat', i + 0.5, 0.28); }
        (odd ? [0.5, 1, 3.5] : E > 0.35 && bar.i % 4 === 2 ? [0, 1] : [0]).forEach(t => hit('kick', t, (t % 1 ? 0.62 : 0.86) * (0.8 + E * 0.3)));
        hit('snare', 2, 0.62 + E * 0.35);
        if (end) hit('snare', 3, 0.42 + E * 0.25); else if (r() < E * 0.35) hit('snare', 3.5, 0.18);
        return;
      }
      // Ding, ding-a-ling: the ride is the base and never stops.
      const rv = 0.36 + E * 0.26;
      [[0, 0.9], [1, 1.12], [1.5, 0.62], [2, 0.9], [3, 1.12], [3.5, 0.62]].forEach(([t, v]) => hit('ride', t, rv * v));
      if (this.intro && b - this.begin < this.enter.solo) return;
      if (E < 0.45) for (let i = 0; i < 4; i++) hit(i % 2 ? 'tap' : 'swish', i, 0.26 + E * 0.3);
      [1, 3].forEach(t => hit('hat', t, 0.36 + E * 0.2));
      for (let i = 0; i < 4; i++) hit('kick', i, 0.13 + E * 0.08);
      if (E > 0.4 && r() < E * 0.7) hit('tap', this.pick([0.5, 1.5, 2.5, 3.5]), 0.35 + E * 0.3);
      if (end && E > 0.3) [2, 2.5, 3, 3.5].forEach(t => r() < 0.65 && hit('tap', t, 0.4 + r() * 0.3));
    }

    // The listener's pick for this seat in the band, or whatever the style asks for. Muted scratches stay scratches.
    voiceFor(n) { const pick = this.s.voices?.[n.inst]; return n.syn === 'chk' || !pick || pick === 'auto' || !VOICES[pick] ? n.syn || n.inst : pick; }

    // Compose and synthesize the next bar.
    next() {
      if (this.done) { this.done = false; this.restart(true); if (this.endSoon) { this.endSoon = false; this.finish(); } }
      const s = this.s, b = this.bar, sr = this.sr, final = b === this.endAt;
      if (final) this.setFinal(b);
      const bar = this.barAt(b), spb = 60 / (s.tempo * (s.feel === 'vapor' && this.endAt >= 0 && b > this.endAt - 3 ? [0.93, 0.85, 0.77][b - this.endAt + 2] : s.feel === 'lofi' && this.endAt >= 0 && b > this.endAt - 4 ? [0.97, 0.93, 0.87, 0.78][b - this.endAt + 3] : 1)), E = bar.ch.energy, sw = s.swing;
      const len = Math.round((4 * spb + (final ? (s.feel === 'funk' || s.feel === 'electro' ? 0.6 : 3.5) : 0)) * sr), since = b - this.begin, notes = [];
      if (b === bar.ch.start) for (let i = 0; i < bar.ch.len; i++) this.barAt(b + i).chords.forEach((_, k) => this.real(b + i, k));
      const warp = (t, trip) => { const i = Math.floor(t + 1e-6), f = t - i; return trip ? t : i + (f <= 0.5 ? f * 2 * sw : sw + (f - 0.5) * 2 * (1 - sw)); };
      const add = (inst, t, dur, p, v, o = {}) => notes.push({ inst, t: warp(t, o.trip) * spb + (o.late || 0) + (this.rnd() - 0.5) * (inst === 'bass' ? 0.006 : 0.01), d: dur * spb, p: inst === 'bass' && p < 28 ? p + 12 : p, v, syn: o.syn || (s.feel === 'lofi' && inst === 'keys' ? 'felt' : undefined), line: o.line, tag: o.tag, bend: o.bend, fall: o.fall, comp: o.comp, lick: o.lick, lead: o.lead });
      // The Lick gets its own spot after the build, just before the ending.
      if (!final && bar.ch.lead !== 'none' && s.feel === 'jazz') {
        const { k, n } = this.arc(b);
        if (k === Math.round(n * 0.3) && (this.tune || this.rnd() < s.lickChance * 4)) this.lick();
        const twoFive = j => { const x = this.barAt(j).chords, y = this.barAt(j + 1).chords; return x.length === 1 && x[0].q === 'm' && y[0].q[0] === '7' && mod(y[0].root - x[0].root, 12) === 5; };
        const spot = [n - 2, n - 3, n - 4].find(j => twoFive(b - k + j)) ?? n - 2;
        if (k === spot && (this.tune || this.rnd() < s.lickChance * 2)) { this.placeTwice(b); this.lickWait = -1; }
      } else if (!final && bar.ch.lead !== 'none' && this.stage(b) === 'close' && (b === this.begin || this.stage(b - 1) !== 'close') && (this.tune ? b >= this.endAt - 8 && s.feel !== 'latin' && s.feel !== 'blues' && s.feel !== 'funk' && s.feel !== 'electro' : this.rnd() < s.lickChance * 4)) this.lick();
      if (this.tune && s.feel === 'latin' && b === this.endAt - 2) { this.placeEl(b, this.barAt(b).ch.key); this.lickWait = -1; }
      if (this.lickWait >= 0 && !final) {
        let r = this.lickFits(b); if (r < 0 && ++this.lickWait > (s.feel === 'latin' ? 8 : 1)) r = this.chordAt(b * 4).root;
        if (r >= 0) { this.placeLick(b, r); this.lickWait = -1; }
      }
      let guard = 0; while (this.leadBeat < (b + 1) * 4 && guard++ < 40) this.planPhrase();
      if (!final && since >= this.enter.bass) this.bassLine(b, E, add);
      if (!final && since >= this.enter.comp) this.comp(b, E, add);
      if (!final && since >= this.enter.comp && s.cliche && this.lineAt(b) >= 0 && !(s.feel === 'electro' && bar.ch.sec === 'groove')) {
        const x = bar.ch.line[bar.i], shy = s.feel === 'jazz' || s.feel === 'blues' ? 0.5 : 0, p = 54 + mod(bar.ch.key - 54, 12) + (x === 0 ? 12 : x);
        add('keys', shy, 3.7 - shy, p, 0.44, { line: 1, syn: { vapor: 'glass', electro: 'reed', funk: 'bendy' }[s.feel] });
      }
      if (final) this.finalBar(b, add);
      const lo = b * 4 - 1e-6, hi = lo + 4;
      this.queue.filter(e => e.beat >= lo && e.beat < hi).forEach(e => add(e.who, e.beat - b * 4, e.dur, e.p, e.v, { trip: e.trip, line: e.line, tag: e.tag, bend: e.bend, late: e.grace ? -0.045 * e.grace : s.feel === 'hop' ? 0.032 : s.feel === 'jazz' ? 0.016 : 0.008, lick: e.lick, lead: !e.grace && !e.low, syn: e.who !== 'keys' ? undefined : s.feel === 'funk' ? 'bendy' : s.feel === 'electro' ? 'reed' : undefined }));
      if (this.queue.some(e => e.lick === 1 && e.beat >= lo && e.beat < hi)) this.licks++;
      this.queue = this.queue.filter(e => e.beat >= hi);
      const hits = [];
      if (s.feel === 'hop' && this.intro && since < 2) this.rubato(b, since, add);
      const hit = (k, t, v, ring) => hits.push([k, Math.max(0, warp(t) * spb + (this.rnd() - 0.5) * 0.006), v * (0.92 + this.rnd() * 0.16), ring ? ring * spb : 0]);
      if (final && s.feel === 'electro') {} else if (final && s.feel === 'funk') { hit('kick', 0, 1.1); hit('snare', 0, 0.8); hit('bell', 0, 0.8); } else if (final && s.feel === 'lofi') {} else if (final) { hit('kick', 0, 0.5); hit('ride', 0, s.feel === 'hop' ? 0.2 : 0.35); if (s.feel === 'bossa') hit('ting', 0, 0.5); if (s.feel === 'latin') { hit('conga', 0, 0.7); hit('clave', 0, 0.6); } } else this.drums(b, E, hit);

      const tail = Math.round(5.5 * sr), buf = STEMS.map((_, i) => { const x = new Float32Array(len + tail); x.set(this.carry[i].subarray(0, len + tail)); return x; });
      for (const n of notes) { n.t = Math.max(0, n.t); const seat = this.voiceFor(n), trim = seat === (n.syn || n.inst) ? 1 : { reed: 0.5, flute: 0.72, bendy: 1.6, growl: 0.75, glass: 1.4, drive: 0.85 }[seat] || 1, fit = trim === 1 && seat === (n.syn || n.inst) ? 1 : trim * ({ funk: { piano: 0.6, felt: 0.5 }, electro: { keys: 1.6, organ: 2, bendy: 1.9 } }[s.feel]?.[seat] || 1);
        VOICES[seat](buf[STEMS.indexOf(n.inst)], Math.round(n.t * sr), sr, fit === 1 ? n : { ...n, v: n.v * fit }, this.rnd, this.time); }
      for (const [k, t, v, ring] of hits) mix(buf[k === 'ting' || k === 'tick' ? 6 : k === 'ride' || k === 'shaker' || k === 'hat' ? 4 : 5], this.kit[k], Math.round(t * sr), v, ring ? Math.round(ring * sr) : 0);
      if (s.feel === 'electro') {
        if (bar.ch.sec === 'melody') { const x = new Float32Array(len); for (let i = 0; i < len; i++) x[i] = buf[0][i] * 1.2 + buf[1][i] + buf[2][i]; this.tape[bar.i] = { id: bar.ch.prog + bar.ch.key, spb, x }; }
        if (bar.ch.sec === 'groove' && !final) this.sampleSelf(buf[0], bar, spb, t => warp(t));
        if (b === this.endAt - 1) { const cut = Math.round(2 * spb * sr), f = Math.round(0.012 * sr); for (const x of buf) { for (let i = 0; i < f; i++) x[cut + i] *= 1 - i / f; x.fill(0, cut + f); } } // stop. look at the camera.
      }
      this.carry = buf.map(x => x.slice(len));
      const chop = s.feel === 'vapor' && !final && bar.i % 4 === 3 && since > 3 && !notes.some(n => n.lick) && (this.tune || this.rnd() < 0.55);
      if (chop) this.chop(buf, len);
      if (s.feel === 'lofi' && this.fadeFrom >= 0 && b >= this.fadeFrom) { // the obligatory playlist fade
        const span = this.endAt + 1 - this.fadeFrom, g0 = 1 - (b - this.fadeFrom) / span, g1 = 1 - (b + 1 - this.fadeFrom) / span;
        for (const x of buf) for (let i = 0; i < len; i++) x[i] *= g0 + (g1 - g0) * i / len;
      }
      const out = {
        stems: buf.map(x => x.slice(0, len)), len, seconds: len / sr, spb, bar: b,
        rep: s.feel === 'funk' && !final && bar.ch.lead !== 'none' && this.stage(b) === 'repeat' ? this.arc(b).k - 6 : 0, final, last: b + 1 === this.endAt, left: this.endAt >= 0 ? this.endAt - b : -1, harm: bar.chords.map((x, k) => { const c = this.real(b, k); return { root: c.root, v: c.v, scale: c.scale, beats: x.beats }; }), idx: bar.i, chorus: { prog: bar.ch.prog, key: bar.ch.key, lead: bar.ch.lead, n: bar.ch.n, start: bar.ch.start },
        chart: this.tl.filter(x => x.ch === bar.ch).map((x, i) => x.chords.map((c, k) => { const q = this.real(bar.ch.start + i, k); return [q.name, q.sfx]; })),
        notes: notes.map(n => ({ inst: n.inst, t: n.t, d: n.d, p: n.p, v: n.v, lead: !!n.lead, comp: !!n.comp, line: !!n.line, tag: n.tag || '', lick: n.lick || 0 })), hits: hits.map(h => [h[0], h[1], h[2]]), licks: this.licks, final,
        part: final ? 'final' : this.intro && (since < this.enter.solo || (s.feel === 'hop' && (since < 6 || (since >= this.enter.comp && since < this.enter.comp + 4)))) ? this.introPart(since) : s.feel === 'electro' ? (bar.ch.sec === 'melody' ? (bar.i < 4 ? 'tune' : 'synco') : bar.ch.sec === 'break' ? (bar.i < 3 ? 'break' : 'speaking') : bar.ch.sec === 'groove' ? (bar.i < 4 ? 'groovy' : 'modern') : bar.ch.sec === 'solo' && bar.i > 3 ? 'possessed' : bar.ch.sec) : s.feel === 'blues' ? ['say', 'again', 'resolve'][Math.min(2, Math.floor(bar.i / 4))] : s.feel === 'lofi' ? (bar.ch.sec === 'sweep' && bar.i === PROGS[bar.ch.prog].weird ? 'weird' : bar.ch.sec === 'groove' && bar.chords[0].q === 'm6' ? 'spicy' : bar.ch.sec) : s.feel === 'vapor' ? 'hook' + this.layer(bar.ch) : this.stage(b),
      };
      this.bar++; this.time += len / sr; this.done = final;
      const drop = bar.ch.start - this.base; // forget finished choruses so memory stays flat
      if (drop > 0) { this.tl.splice(0, drop); this.base += drop; }
      return out;
    }
  }

  // ---------- instruments ----------
  const hz = p => 440 * 2 ** ((p - 69) / 12), TAU = 2 * Math.PI;
  function mix(out, smp, at, g, choke) { const n = Math.min(smp.length, out.length - at, choke || 1e9), f = choke ? 400 : 0; for (let i = 0; i < n; i++) out[at + i] += smp[i] * g * (n - i < f ? (n - i) / f : 1); }

  // Plucked string: a noise burst circulating in a tuned, slowly darkening delay loop.
  function pluck(out, at, sr, f, o, rnd) {
    const w = TAU * f / sr, b = o.damp, fd = Math.atan2(b * Math.sin(w), 1 - b + b * Math.cos(w)) / w;
    const N = sr / f - fd, L = Math.floor(N - 0.3), fr = N - L, a = (1 - fr) / (1 + fr), line = new Float32Array(L);
    let lp = 0, mean = 0; const c = o.bright, ex = new Float32Array(L);
    for (let i = 0; i < L * 2; i++) { lp += c * (rnd() * 2 - 1 - lp); ex[i % L] = lp; }
    const pos = Math.max(1, Math.floor(L * o.pos)); let e = 0;
    for (let i = 0; i < L; i++) { line[i] = ex[i] - ex[(i + L - pos) % L]; mean += line[i] / L; }
    for (let i = 0; i < L; i++) { line[i] -= mean; e += line[i] ** 2; }
    const norm = o.gain / Math.sqrt(e / L + 1e-9), g = 10 ** (-3 / (f * o.t60));
    const n = Math.min(out.length - at, Math.ceil((o.dur + o.rel * 5) * sr)), rel = Math.exp(-1 / (o.rel * sr)), atk = o.atk * sr;
    let x1 = 0, ax = 0, ay = 0, env = 1, k = 0; const off = o.dur * sr;
    for (let i = 0; i < n; i++) {
      const x = line[k], y = g * ((1 - b) * x + b * x1); x1 = x;
      const z = a * y + ax - a * ay; ax = y; ay = z; line[k] = z; if (++k === L) k = 0;
      if (i > off) env *= rel;
      out[at + i] += x * norm * env * (i < atk ? i / atk : 1);
    }
  }
  const VOICES = {
    guitar(out, at, sr, n, rnd) {
      pluck(out, at, sr, hz(n.p), { damp: 0.32, bright: 0.22 + n.v * 0.3, pos: 0.18, gain: 0.11 * n.v ** 1.3, t60: 3.4 - (n.p - 50) * 0.045, dur: n.d, rel: 0.07, atk: 0.0015 }, rnd);
    },
    bass(out, at, sr, n, rnd) {
      const f = hz(n.p), d = Math.max(0.12, n.d * 0.95), v = n.v ** 1.3;
      pluck(out, at, sr, f, { damp: 0.5, bright: 0.12, pos: 0.3, gain: 0.13 * v, t60: 2.4, dur: d, rel: 0.045, atk: 0.004 }, rnd);
      const N = Math.min(out.length - at, Math.ceil((d + 0.25) * sr)); let env = 1; const rel = Math.exp(-1 / (0.045 * sr));
      for (let i = 0; i < N; i++) {
        const t = i / sr, a = Math.min(1, t / 0.012); if (t > d) env *= rel;
        const ph = TAU * f * t;
        out[at + i] += v * a * env * (0.24 * Math.exp(-t * 1.5) * Math.sin(ph) + 0.075 * Math.exp(-t * 3) * Math.sin(2 * ph) + 0.03 * Math.exp(-t * 6) * Math.sin(3 * ph) + 0.05 * Math.exp(-t * 45) * Math.sin(TAU * 95 * t));
      }
    },
    keys(out, at, sr, n, rnd, t0) {
      const f = hz(n.p), v = n.v, dec = 0.7 + (n.p - 50) * 0.028, N = Math.min(out.length - at, Math.ceil((n.d + 0.7) * sr)), rel = Math.exp(-1 / (0.11 * sr));
      const g = 0.135 * v ** 1.2, tf = Math.min(f * 14, sr * 0.4); let env = 1;
      for (let i = 0; i < N; i++) {
        const t = i / sr; if (t > n.d) env *= rel;
        const m = (0.25 + 1.5 * v * v) * Math.exp(-t * 3.2) * Math.sin(TAU * f * t);
        const trem = 1 - 0.14 * (1 + Math.sin(TAU * 3.1 * (t0 + (at / sr) + t))) / 2;
        out[at + i] += g * env * trem * Math.min(1, t / 0.0025) * Math.exp(-t * dec) * (Math.sin(TAU * f * t + m) + 0.07 * v * Math.exp(-t * 16) * Math.sin(TAU * tf * t));
      }
    },
    steel(out, at, sr, n, rnd) { pluck(out, at, sr, hz(n.p), { damp: 0.16, bright: 0.5 + n.v * 0.3, pos: 0.12, gain: 0.1 * n.v ** 1.2, t60: 4.6 - (n.p - 50) * 0.05, dur: n.d, rel: 0.08, atk: 0.0008 }, rnd); },
    electric(out, at, sr, n, rnd) { // clean electric: long, round, with a slow shimmer
      const N = Math.min(out.length - at, Math.ceil((n.d + 0.4) * sr)); if (N <= 0) return; const x = new Float32Array(N), f = hz(n.p);
      pluck(x, 0, sr, f, { damp: 0.3, bright: 0.45 + n.v * 0.25, pos: 0.24, gain: 0.11 * n.v ** 1.2, t60: 6, dur: n.d, rel: 0.06, atk: 0.001 }, rnd);
      const w = 0.004 * sr; for (let i = 0; i < N; i++) { const d = i - w - 0.0012 * sr * Math.sin(TAU * 0.9 * i / sr), k = Math.floor(d); out[at + i] += x[i] * 0.8 + (k >= 0 ? (x[k] + (x[k + 1] - x[k]) * (d - k)) * 0.4 : 0); }
    },
    drive(out, at, sr, n, rnd) { // the same guitar through an amp that is working too hard
      const N = Math.min(out.length - at, Math.ceil((n.d + 0.3) * sr)); if (N <= 0) return; const x = new Float32Array(N); let l = 0, h = 0;
      pluck(x, 0, sr, hz(n.p), { damp: 0.34, bright: 0.6, pos: 0.2, gain: 0.5, t60: 9, dur: n.d, rel: 0.05, atk: 0.001 }, rnd);
      const k = 1 - Math.exp(-TAU * 3600 / sr); for (let i = 0; i < N; i++) { h += 0.01 * (x[i] - h); l += k * (Math.tanh((x[i] - h) * 5) - l); out[at + i] += 0.075 * n.v * l; }
    },
    piano(out, at, sr, n) { // concert piano: slightly stretched partials, a hammer, a slow bloom
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 0.8) * sr)), rel = Math.exp(-1 / (0.12 * sr)), g = 0.12 * n.v ** 1.2, dec = 0.5 + (n.p - 36) * 0.03, br = 0.35 + n.v * 0.75, B = 0.0004, hs = [1, 2, 3, 4, 5, 6, 7].filter(h => h * f < sr * 0.42).map(h => [TAU * f * h * Math.sqrt(1 + B * h * h), (h === 1 ? 1 : br / h ** 1.15), dec * (0.7 + h * 0.45)]); let env = 1;
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; let y = 0; for (const [w, a, d] of hs) y += a * Math.sin(w * t) * Math.exp(-t * d); out[at + i] += g * env * Math.min(1, t / 0.002) * (y + 0.18 * n.v * Math.sin(TAU * 1100 * t) * Math.exp(-t * 90)); }
    },
    organ(out, at, sr, n, rnd, t0) { // drawbars and a turning speaker
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 0.08) * sr)), rel = Math.exp(-1 / (0.015 * sr)), g = 0.05 * n.v; let env = 1;
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; const T = t0 + at / sr + t, ph = TAU * f * t + 0.35 * Math.sin(TAU * 6.1 * T); out[at + i] += g * env * Math.min(1, t / 0.005) * (0.86 + 0.14 * Math.sin(TAU * 6.1 * T)) * (Math.sin(ph) + 0.6 * Math.sin(ph / 2) + 0.7 * Math.sin(2 * ph) + 0.45 * Math.sin(3 * ph) + 0.2 * Math.sin(4 * ph) + 0.5 * Math.exp(-t * 28) * Math.sin(3 * ph)); }
    },
    marimba(out, at, sr, n) { const f = hz(n.p), N = Math.min(out.length - at, Math.ceil(1.1 * sr)), g = 0.2 * n.v ** 1.2; for (let i = 0; i < N; i++) { const t = i / sr; out[at + i] += g * Math.min(1, t / 0.0015) * Math.min(1, (N - i) / 300) * (Math.exp(-t * (3 + f / 220)) * Math.sin(TAU * f * t) + 0.3 * n.v * Math.exp(-t * 16) * Math.sin(TAU * f * 3.95 * t)); } },
    flute(out, at, sr, n) {
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 0.15) * sr)), rel = Math.exp(-1 / (0.04 * sr)), g = 0.14 * n.v; let env = 1, b = 0, b2 = 0, ph = 0;
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; const v = Math.min(1, Math.max(0, t - 0.2) * 4) * Math.sin(TAU * 5 * t); ph += TAU * f * (1 + 0.006 * v) / sr; b += 0.3 * (Math.random() * 2 - 1 - b); b2 += 0.05 * (b - b2); out[at + i] += g * env * Math.min(1, t / 0.035) * ((1 + 0.12 * v) * (Math.sin(ph) + 0.22 * Math.sin(2 * ph) + 0.06 * Math.sin(3 * ph)) + (b - b2) * (0.1 + 0.5 * Math.exp(-t * 30))); }
    },
    ebass(out, at, sr, n, rnd) { // fingered electric bass
      const f = hz(n.p), v = n.v ** 1.2, N = Math.min(out.length - at, Math.ceil((n.d + 0.2) * sr)), rel = Math.exp(-1 / (0.035 * sr)); let env = 1;
      pluck(out, at, sr, f, { damp: 0.42, bright: 0.22, pos: 0.22, gain: 0.12 * v, t60: 4, dur: n.d, rel: 0.035, atk: 0.002 }, rnd);
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; const ph = TAU * f * t; out[at + i] += v * env * Math.min(1, t / 0.006) * (0.25 * Math.exp(-t * 0.9) * Math.sin(ph) + 0.1 * Math.exp(-t * 1.6) * Math.sin(2 * ph) + 0.04 * Math.exp(-t * 3) * Math.sin(3 * ph)); }
    },
    pompe(out, at, sr, n, rnd) { pluck(out, at, sr, hz(n.p), { damp: 0.2, bright: 0.5 + n.v * 0.2, pos: 0.14, gain: 0.062 * n.v, t60: 2.2, dur: n.d, rel: 0.035, atk: 0.0008 }, rnd); },
    reed(out, at, sr, n) { // clarinet-ish: odd harmonics, breath, a scoop into longer notes
      const N = Math.min(out.length - at, Math.ceil((n.d + 0.15) * sr)), rel = Math.exp(-1 / (0.035 * sr)), g = 0.2 * n.v; let ph = 0, env = 1, br = 0;
      for (let i = 0; i < N; i++) {
        const t = i / sr; if (t > n.d) env *= rel; const scoop = n.d > 0.3 ? -0.7 * Math.exp(-t * 26) : 0, vib = t > 0.25 ? 0.14 * Math.sin(TAU * 5.4 * t) : 0;
        ph += TAU * 440 * 2 ** ((n.p + scoop + vib - 69) / 12) / sr; br += 0.25 * (Math.random() * 2 - 1 - br); const b = 0.6 + n.v * 0.5;
        out[at + i] += g * env * Math.min(1, t / 0.014) * (Math.sin(ph) + 0.42 * b * Math.sin(3 * ph) + 0.2 * b * Math.sin(5 * ph) + 0.05 * Math.sin(2 * ph) + 0.05 * Math.sin(7 * ph) + 0.05 * br);
      }
    },
    brass(out, at, sr, n) { // muted section stab: bright at the front, gone quickly
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 0.12) * sr)), rel = Math.exp(-1 / (0.03 * sr)), g = 0.085 * n.v; let a = 0.2, b = 0.7, l = 0, l2 = 0, env = 1;
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; a += f * 1.003 / sr; if (a >= 1) a -= 1; b += f * 0.997 / sr; if (b >= 1) b -= 1; const k = 1 - Math.exp(-TAU * (900 + 3200 * Math.min(1, t / 0.03) * Math.exp(-t * 5)) / sr); l += k * (a + b - 1 - l); l2 += k * (l - l2); out[at + i] += g * env * Math.min(1, t / 0.01) * l2; }
    },
    growl(out, at, sr, n) { // the modern bass: sub plus a filtered saw that opens and shuts
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 0.1) * sr)), rel = Math.exp(-1 / (0.02 * sr)), v = n.v ** 1.2; let a = 0, b = 0.5, l = 0, l2 = 0, env = 1;
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; a += f * 1.004 / sr; if (a >= 1) a -= 1; b += f * 0.996 / sr; if (b >= 1) b -= 1; const k = 1 - Math.exp(-TAU * (180 + 1300 * Math.sin(Math.PI * Math.min(1, t / Math.max(0.12, n.d))) ** 2) / sr); l += k * (a + b - 1 - l); l2 += k * (l - l2); out[at + i] += v * env * Math.min(1, t / 0.004) * (0.27 * Math.sin(TAU * f * t) + 0.24 * l2); }
    },
    slap(out, at, sr, n, rnd) { // thumb on the string: thump, twang, stop
      const f = hz(n.p), v = n.v ** 1.2, N = Math.min(out.length - at, Math.ceil((n.d + 0.25) * sr)); let env = 1; const rel = Math.exp(-1 / (0.03 * sr));
      pluck(out, at, sr, f, { damp: 0.28, bright: 0.42, pos: 0.12, gain: 0.17 * v, t60: 1.6, dur: n.d, rel: 0.03, atk: 0.001 }, rnd);
      for (let i = 0; i < N; i++) { const t = i / sr; if (t > n.d) env *= rel; const ph = TAU * f * t; out[at + i] += v * env * Math.min(1, t / 0.004) * (0.31 * Math.exp(-t * 2.2) * Math.sin(ph) + 0.09 * Math.exp(-t * 5) * Math.sin(2 * ph) + 0.07 * Math.exp(-t * 60) * Math.sin(TAU * 110 * t)); }
    },
    pop(out, at, sr, n, rnd) { VOICES.slap(out, at, sr, { ...n, v: n.v * 0.7 }, rnd); pluck(out, at, sr, hz(n.p), { damp: 0.1, bright: 0.85, pos: 0.08, gain: 0.075 * n.v, t60: 0.8, dur: n.d, rel: 0.02, atk: 0.0006 }, rnd); },
    clav(out, at, sr, n, rnd) { pluck(out, at, sr, hz(n.p), { damp: 0.14, bright: 0.75, pos: 0.09, gain: 0.14 * n.v, t60: 1.3, dur: n.d, rel: 0.02, atk: 0.0008 }, rnd); },
    chk(out, at, sr, n, rnd) { const N = Math.min(out.length - at, Math.round(0.05 * sr)); let l = 0, m = 0; for (let i = 0; i < N; i++) { const t = i / sr, w = rnd() * 2 - 1; l += 0.35 * (w - l); m += 0.06 * (l - m); out[at + i] += 1.1 * n.v * (l - m) * Math.exp(-t * 85) * Math.min(1, t / 0.0008); } },
    bendy(out, at, sr, n) { // the synth lead with a hand on the pitch wheel
      const N = Math.min(out.length - at, Math.ceil((n.d + 0.12) * sr)), rel = Math.exp(-1 / (0.03 * sr)), g = 0.18 * n.v ** 1.1; let ph = 0, l1 = 0, l2 = 0, env = 1;
      for (let i = 0; i < N; i++) {
        const t = i / sr; if (t > n.d) env *= rel;
        const bend = (n.bend || 0) * Math.max(0, 1 - Math.max(0, t - 0.05) / 0.16) - (n.fall || 0) * (t / n.d) ** 2, vib = n.d > 0.5 && t > 0.3 ? 0.22 * Math.sin(TAU * 5.6 * t) * Math.min(1, (t - 0.3) * 4) : 0, f = 440 * 2 ** ((n.p + bend + vib - 69) / 12);
        ph += f / sr; if (ph >= 1) ph -= 1; const x = (ph * 2 - 1) * 0.6 + (ph < 0.42 ? 0.4 : -0.4), k = 1 - Math.exp(-TAU * Math.min(sr * 0.2, f * 3.2 + 500) / sr); l1 += k * (x - l1); l2 += k * (l1 - l2);
        out[at + i] += g * env * Math.min(1, t / 0.006) * l2 * (0.75 + 0.25 * Math.exp(-t * 4));
      }
    },
    felt(out, at, sr, n) { // an upright with a blanket over it, slightly out of tune with itself
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 0.9) * sr)), rel = Math.exp(-1 / (0.16 * sr)), g = 0.17 * n.v ** 1.15, dec = 0.55 + (n.p - 36) * 0.022, br = 0.35 + n.v * 0.5; let env = 1, th = 0;
      for (let i = 0; i < N; i++) {
        const t = i / sr; if (t > n.d) env *= rel;
        th += 0.06 * (Math.random() * 2 - 1 - th);
        const e = Math.exp(-t * dec), e2 = Math.exp(-t * dec * 2.4), e3 = Math.exp(-t * dec * 4.5);
        out[at + i] += g * env * Math.min(1, t / 0.005) * (0.6 * e * Math.sin(TAU * f * 1.0008 * t) + 0.4 * e * Math.sin(TAU * f * 0.9985 * t) + 0.34 * br * e2 * Math.sin(TAU * f * 2.001 * t) + 0.16 * br * e3 * Math.sin(TAU * f * 3.004 * t) + 0.06 * br * e3 * Math.sin(TAU * f * 4.01 * t) + 0.9 * th * Math.exp(-t * 55));
      }
    },
    pad(out, at, sr, n) { // two detuned saws behind a slowly opening filter
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil((n.d + 1.6) * sr)), rel = Math.exp(-1 / (0.4 * sr)), g = 0.1 * n.v; let a = 0.1, b = 0.6, l1 = 0, l2 = 0, env = 1;
      for (let i = 0; i < N; i++) {
        const t = i / sr; if (t > n.d) env *= rel;
        a += f * 1.0035 / sr; if (a >= 1) a -= 1; b += f * 0.9965 / sr; if (b >= 1) b -= 1;
        const k = 1 - Math.exp(-TAU * (650 + 750 * Math.min(1, t / 1.5)) / sr); l1 += k * (a + b - 1 - l1); l2 += k * (l1 - l2);
        out[at + i] += g * env * Math.min(1, t / 0.18) * l2;
      }
    },
    glass(out, at, sr, n) { // bright FM bell
      const f = hz(n.p), N = Math.min(out.length - at, Math.ceil(1.6 * sr)), g = 0.13 * n.v;
      for (let i = 0; i < N; i++) { const t = i / sr; out[at + i] += g * Math.min(1, t / 0.002) * Math.exp(-t * 3.4) * Math.sin(TAU * f * t + 1.5 * Math.exp(-t * 5) * Math.sin(TAU * f * 3.5 * t)) * Math.min(1, (N - i) / 400); }
    },
    vibes(out, at, sr, n, rnd, t0) {
      const f = hz(n.p), v = n.v, N = Math.min(out.length - at, Math.ceil((n.d + 2) * sr)), rel = Math.exp(-1 / (Math.min(0.38, 0.07 + n.d) * sr)), g = 0.15 * v ** 1.2, f3 = Math.min(f * 9.9, sr * 0.42); let env = 1;
      for (let i = 0; i < N; i++) {
        const t = i / sr; if (t > n.d) env *= rel;
        const motor = 1 - 0.3 * (1 + Math.sin(TAU * 4.6 * (t0 + (at / sr) + t))) / 2;
        out[at + i] += g * env * motor * Math.min(1, t / 0.002) * (Math.exp(-t * 0.85) * Math.sin(TAU * f * t) + 0.2 * v * Math.exp(-t * 4) * Math.sin(TAU * f * 4 * t) + 0.06 * v * Math.exp(-t * 22) * Math.sin(TAU * f3 * t));
      }
    },
  };

  function makeKit(sr, rnd) {
    const make = (sec, fn) => { const x = new Float32Array(Math.round(sec * sr)); fn(x); const fade = Math.min(x.length, Math.round(0.01 * sr)); for (let i = 0; i < fade; i++) x[x.length - 1 - i] *= i / fade; return x; };
    // Band-limited noise: white noise less its own lows, then a low-pass.
    const noise = (hp, lp) => { const ch = Math.exp(-TAU * hp / sr), cl = 1 - Math.exp(-TAU * lp / sr); let l1 = 0, l2 = 0, o1 = 0; return () => { const w = rnd() * 2 - 1; l1 = ch * l1 + (1 - ch) * w; l2 = ch * l2 + (1 - ch) * (w - l1); o1 += cl * (w - l1 - l2 - o1); return o1; }; };
    const tone = (f, t) => Math.sin(TAU * f * t);
    return {
      ride: make(1.8, x => { const ns = noise(5500, 11000), ps = [417, 633, 881, 1187, 1523, 2039, 2711, 3463, 4391, 5557, 6803, 8129].map(f => [f, rnd() * 6, 1.8 + f / 1800]); for (let i = 0; i < x.length; i++) { const t = i / sr; let y = 0.11 * ns() * (Math.exp(-t * 3) + 1.5 * Math.exp(-t * 60)); for (const [f, p, d] of ps) y += 0.012 * Math.sin(TAU * f * t + p) * (0.35 + Math.exp(-t * 14)) * Math.exp(-t * d); x[i] = y * Math.min(1, t / 0.0008); } }),
      ting: make(1.6, x => { const ps = [[2093, 0.5, 2.6], [4310, 1, 2], [5480, 0.7, 2.8], [7350, 0.55, 3.6], [9120, 0.3, 5]].map(a => [...a, rnd() * 6]); for (let i = 0; i < x.length; i++) { const t = i / sr; let y = 0; for (const [f, g, d, p] of ps) y += g * Math.sin(TAU * f * t + p) * Math.exp(-t * d); x[i] = 0.05 * y * Math.min(1, t / 0.0007); } }),
      tick: make(0.09, x => { for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = 0.06 * (0.4 * tone(2093, t) + tone(4310, t) + 0.8 * tone(5480, t) + 0.5 * tone(7350, t)) * Math.exp(-t * 55) * Math.min(1, t / 0.0007); } }),
      hat: make(0.12, x => { const ns = noise(6000, 11000); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = 0.2 * ns() * Math.exp(-t * 48) * Math.min(1, t / 0.001); } }),
      shaker: make(0.14, x => { const ns = noise(4800, 9500); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = 0.13 * ns() * Math.sin(Math.PI * Math.min(1, t / 0.1)) ** 1.5; } }),
      rim: make(0.12, x => { const ns = noise(1500, 6000); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.22 * tone(1650, t) * Math.exp(-t * 85) + 0.16 * tone(790, t) * Math.exp(-t * 60) + 0.12 * ns() * Math.exp(-t * 180)) * Math.min(1, t / 0.0006); } }),
      snare: make(0.3, x => { const ns = noise(700, 5200); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.3 * ns() * Math.exp(-t * 19) + 0.2 * tone(186, t) * Math.exp(-t * 24) + 0.08 * tone(331, t) * Math.exp(-t * 34)) * Math.min(1, t / 0.0012); } }),
      gated: make(0.24, x => { const ns = noise(500, 4200); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.17 * ns() * (t < 0.19 ? 1 + 1.4 * Math.exp(-t * 30) : Math.max(0, 1 - (t - 0.19) / 0.03)) + 0.22 * tone(172, t) * Math.exp(-t * 22)) * Math.min(1, t / 0.001); } }),
      clave: make(0.12, x => { for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.3 * tone(2480, t) * Math.exp(-t * 48) + 0.06 * tone(5230, t) * Math.exp(-t * 90)) * Math.min(1, t / 0.0006); } }),
      conga: make(0.4, x => { const ns = noise(500, 2500); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / sr; ph += TAU * (218 + 26 * Math.exp(-t * 60)) / sr; x[i] = (0.36 * Math.sin(ph) * Math.exp(-t * 12) + 0.08 * tone(438, t) * Math.exp(-t * 25) + 0.1 * ns() * Math.exp(-t * 140)) * Math.min(1, t / 0.001); } }),
      tumba: make(0.45, x => { let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / sr; ph += TAU * (152 + 20 * Math.exp(-t * 50)) / sr; x[i] = 0.36 * Math.sin(ph) * Math.exp(-t * 10) * Math.min(1, t / 0.001); } }),
      slap: make(0.14, x => { const ns = noise(1100, 5200); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.3 * ns() * Math.exp(-t * 60) + 0.14 * tone(370, t) * Math.exp(-t * 45)) * Math.min(1, t / 0.0006); } }),
      touch: make(0.1, x => { const ns = noise(300, 1700); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.24 * ns() * Math.exp(-t * 60) + 0.12 * tone(170, t) * Math.exp(-t * 45)) * Math.min(1, t / 0.0015); } }),
      bell: make(0.3, x => { for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.13 * tone(562, t) + 0.12 * tone(845, t) + 0.05 * tone(1690, t)) * Math.exp(-t * 17) * Math.min(1, t / 0.0008); } }),
      kick: make(0.35, x => { let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / sr; ph += TAU * (52 + 45 * Math.exp(-t * 38)) / sr; x[i] = 0.42 * Math.sin(ph) * Math.exp(-t * 13) * Math.min(1, t / 0.003); } }),
      tap: make(0.22, x => { const ns = noise(1200, 6500); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = (0.2 * ns() * Math.exp(-t * 26) + 0.06 * tone(195, t) * Math.exp(-t * 30)) * Math.min(1, t / 0.002); } }),
      swish: make(0.55, x => { const ns = noise(1600, 6000); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] = 0.1 * ns() * Math.sin(Math.PI * t / 0.55) ** 1.3; } }),
    };
  }
  // ---------- the game: turn a freshly improvised bar into taps ----------
  // Three lanes, low to high. Each level sets how close together two taps may be; the most important notes win.
  const LEVELS = { easy: { gap: 0.45, fall: 2.6, win: 1.25 }, medium: { gap: 0.23, fall: 2.1, win: 1 }, hard: { gap: 0.12, fall: 1.6, win: 0.9 } };
  const HIT = { kick: [0, 0.95], tumba: [0, 0.7], conga: [0, 0.75], snare: [1, 1], gated: [1, 1], rim: [1, 0.9], clave: [1, 0.98], slap: [1, 0.7], tap: [1, 0.55], touch: [1, 0.3], swish: [1, 0.3], ride: [2, 0.6], bell: [2, 0.72], ting: [2, 0.7], tick: [2, 0.35], hat: [2, 0.45], shaker: [2, 0.25] };
  function tapChart(m, part, level, st) {
    const L = LEVELS[level], pool = {
      solo: () => m.notes.filter(n => n.lead).map(n => ({ t: n.t, d: n.d, p: n.p, w: n.v + (n.lick ? 1 : 0) + (n.line ? 0.2 : 0), lick: n.lick })),
      bass: () => m.notes.filter(n => n.inst === 'bass' && n.d > 0.08).map(n => ({ t: n.t, d: n.d, p: n.p, w: n.v })),
      drums: () => m.hits.filter(h => HIT[h[0]]).map(h => ({ t: h[1], lane: HIT[h[0]][0], w: HIT[h[0]][1] * (0.7 + 0.3 * Math.min(1, h[2])) })),
      comp: () => m.notes.filter(n => n.comp).map(n => ({ t: n.t, d: n.d, p: n.p, w: n.v })),
    };
    // If the chosen player is resting for the whole bar, sit in for someone who isn't.
    let from = part, raw = []; for (const k of [part, 'solo', 'drums', 'bass', 'comp']) { raw = pool[k](); if (raw.length) { from = k; break; } }
    raw.sort((a, b) => a.t - b.t);
    const groups = []; for (const n of raw) { const g = groups[groups.length - 1]; if (g && n.t - g[0].t < 0.045) g.push(n); else groups.push([n]); }
    const beat = t => { const x = t / m.spb; return Math.abs(x - Math.round(x)) < 0.08; };
    const cands = groups.map(g => { const top = g.reduce((a, b) => (b.w > a.w || (b.w === a.w && b.p > a.p) ? b : a)), pair = g.find(n => n !== top && (n.lane != null ? n.lane !== top.lane && n.w > (level === 'hard' ? 0.6 : 0.68) : from !== 'comp' && Math.abs(n.p - top.p) > 2)); return { ...top, t: g[0].t, pair: pair ? (pair.lane ?? -1) : null, w: top.w + (beat(g[0].t) ? (level === 'easy' ? 0.6 : 0.15) : 0) }; });
    const keep = []; for (const c of [...cands].sort((a, b) => b.w - a.w)) if (c.t - (st.last ?? -9) >= L.gap && keep.every(k => Math.abs(k.t - c.t) >= L.gap)) keep.push(c);
    keep.sort((a, b) => a.t - b.t);
    // A lone cymbal would sit in one lane, so spread it by the beat instead.
    if (from === 'drums' && keep.length > 2 && keep.every(k => k.lane === keep[0].lane)) keep.forEach(k => { const x = Math.round(k.t / m.spb); k.lane = beat(k.t) ? x % 2 : 2; });
    // Lanes follow the shape of the line, measured against what was played recently.
    if (from !== st.from) { st.from = from; st.seen = []; }
    if (from !== 'drums') { st.seen = [...st.seen, ...keep.map(k => k.p)].slice(-14); const lo = Math.min(...st.seen), hi = Math.max(...st.seen), mid = (lo + hi) / 2, r = Math.max(hi - lo, 6) / 6; keep.forEach(k => { k.lane = k.p < mid - r ? 0 : k.p > mid + r ? 2 : 1; }); }
    // Long notes become holds, a long note that runs straight into another becomes a slide, and notes struck together become doubles.
    const taps = [], hold = { easy: 0.8, medium: 0.62, hard: 0.5 }[level], rest = level === 'hard' ? 1 : 2, first = { easy: 9, medium: 0.3, hard: 0.22 }[level];
    st.held ??= 9; st.twin ??= 9; let end = st.last ?? -9;
    if (m.final && keep.length) { // the last chord: both thumbs, let it ring
      const t = keep[0].t, e = t + Math.min(2.2, m.seconds - t - 0.4); for (const lane of [0, 2]) taps.push({ t, lane, lick: false, pair: 1, ...(e - t > 0.4 ? { end: e, path: [{ t, lane }] } : {}) });
      st.last = -9; return { from, taps };
    }
    for (let i = 0; i < keep.length; i++) {
      const k = keep[i], room = j => (keep[j] ? keep[j].t - 0.16 : m.seconds + m.spb), long = Math.min(k.t + (k.d || 0), room(i + 1), k.t + 2.6), tap = { t: k.t, lane: k.lane, lick: !!k.lick }; end = k.t; st.held++; st.twin++;
      if (st.held > rest && !k.lick) {
        const path = [{ t: k.t, lane: k.lane }]; let j = i, stop = long;
        while (path.length < (level === 'hard' ? 3 : 2) && keep[j + 1] && !keep[j + 1].lick && keep[j].d >= first && keep[j + 1].t - keep[j].t - keep[j].d < 0.2 && keep[j + 1].lane !== keep[j].lane) {
          const e = Math.min(keep[j + 1].t + (keep[j + 1].d || 0), room(j + 2), keep[j + 1].t + 1.6); if (e - keep[j + 1].t < 0.22) break; j++; path.push({ t: keep[j].t, lane: keep[j].lane }); stop = e;
        }
        if ((path.length > 1 && stop - k.t > 0.5) || (path.length === 1 && stop - k.t >= hold)) { taps.push({ ...tap, end: stop, path }); end = stop; st.held = 0; i = j; continue; }
      }
      const accent = m.idx % (level === 'easy' ? 8 : 4) === 0 && i === 0 && k.t < 0.12, twin = k.pair != null || accent;
      if (twin && st.twin > (level === 'hard' ? 1 : level === 'medium' ? 4 : 7)) { const other = k.pair >= 0 && k.pair != null && k.pair !== k.lane ? k.pair : k.lane === 1 ? (i % 2 ? 0 : 2) : 2 - k.lane; tap.pair = 1; taps.push(tap, { t: k.t, lane: other, lick: tap.lick, pair: 1 }); st.twin = 0; } else taps.push(tap);
    }
    st.last = end - m.seconds; return { from, taps };
  }
  return { tapChart, LEVELS, Band, PROGS, STEMS, NAMES, DEFAULTS, RANGE, VOICES };
});
