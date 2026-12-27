/* Body diagrams (front/back) and looping stick-figure movement animations. */

const SVGNS = "http://www.w3.org/2000/svg";
const mirrorX = (x) => 200 - x;

/* ---------- Muscle shapes ----------
   Each entry: [muscle, shape]. Shapes with `pair:true` are drawn on both sides. */
const FRONT_SHAPES = [
  ["shoulders", { e: [62, 72, 13, 11], pair: true }],
  ["chest", { d: "M98,66 Q82,61 72,70 Q67,90 79,100 Q92,103 98,96 Z", pair: true }],
  ["biceps", { e: [55, 106, 8, 19], pair: true }],
  ["forearms", { e: [48, 150, 7, 22], pair: true }],
  ["obliques", { e: [79, 136, 7, 22], pair: true }],
  ["abs", { r: [88, 104, 24, 60, 7] }],
  ["quads", { e: [86, 224, 14, 42], pair: true }],
  ["calves", { e: [79, 306, 7, 26], pair: true }],
];

const BACK_SHAPES = [
  ["traps", { d: "M100,47 L80,64 L100,102 L120,64 Z" }],
  ["rearDelts", { e: [62, 72, 13, 11], pair: true }],
  ["lats", { d: "M76,78 Q63,108 82,144 L95,136 L93,104 Z", pair: true }],
  ["upperBack", { e: [88, 84, 8, 11], pair: true }],
  ["triceps", { e: [55, 106, 8, 19], pair: true }],
  ["forearms", { e: [48, 150, 7, 22], pair: true }],
  ["lowerBack", { r: [90, 132, 20, 34, 6] }],
  ["glutes", { e: [87, 184, 14, 16], pair: true }],
  ["hamstrings", { e: [86, 238, 13, 36], pair: true }],
  ["calves", { e: [85, 306, 10, 28], pair: true }],
];

function silhouette() {
  const parts = [];
  parts.push(`<circle cx="100" cy="27" r="17"/>`);
  parts.push(`<rect x="92" y="40" width="16" height="16" rx="4"/>`);
  parts.push(`<path d="M64,62 Q100,50 136,62 L140,102 Q134,140 130,172 L70,172 Q66,140 60,102 Z"/>`);
  parts.push(`<path d="M70,165 L130,165 L124,198 L100,208 L76,198 Z"/>`);
  for (const side of [0, 1]) {
    const x = (v) => (side ? mirrorX(v) : v);
    parts.push(`<ellipse cx="${x(56)}" cy="104" rx="12" ry="33"/>`);
    parts.push(`<ellipse cx="${x(48)}" cy="152" rx="9" ry="28"/>`);
    parts.push(`<circle cx="${x(45)}" cy="186" r="7"/>`);
    parts.push(`<ellipse cx="${x(86)}" cy="228" rx="18" ry="52"/>`);
    parts.push(`<ellipse cx="${x(84)}" cy="310" rx="12" ry="40"/>`);
    parts.push(`<ellipse cx="${x(82)}" cy="356" rx="12" ry="6"/>`);
  }
  return `<g class="sil">${parts.join("")}</g>`;
}

function shapeSVG(muscle, s, mirrored) {
  const cls = `muscle" data-m="${muscle}`;
  if (s.e) {
    const [cx, cy, rx, ry] = s.e;
    return `<ellipse class="${cls}" cx="${mirrored ? mirrorX(cx) : cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  }
  if (s.r) {
    const [x, y, w, h, rx] = s.r;
    return `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  }
  if (s.d) {
    // Mirror via a wrapping <g>: the CSS pulse sets `transform` on the path itself,
    // which would override a transform attribute on the path.
    const path = `<path class="${cls}" d="${s.d}"/>`;
    return mirrored ? `<g transform="translate(200,0) scale(-1,1)">${path}</g>` : path;
  }
  return "";
}

function bodySVG(view, main, helper) {
  const shapes = view === "front" ? FRONT_SHAPES : BACK_SHAPES;
  let inner = silhouette();
  for (const [m, s] of shapes) {
    inner += shapeSVG(m, s, false);
    if (s.pair) inner += shapeSVG(m, s, true);
  }
  if (view === "front") {
    // six-pack lines
    inner += `<g class="detail"><line x1="100" y1="106" x2="100" y2="162"/><line x1="89" y1="122" x2="111" y2="122"/><line x1="89" y1="140" x2="111" y2="140"/></g>`;
  } else {
    inner += `<g class="detail"><line x1="100" y1="100" x2="100" y2="166"/></g>`;
  }
  const svg = `<svg class="body" viewBox="0 0 200 370" role="img" aria-label="${view} view muscles">${inner}</svg>`;
  const wrap = document.createElement("div");
  wrap.innerHTML = svg;
  const el = wrap.firstChild;
  el.querySelectorAll(".muscle").forEach((p) => {
    const m = p.dataset.m;
    if (main.includes(m)) p.classList.add("m-main");
    else if (helper.includes(m)) p.classList.add("m-help");
  });
  return el;
}

/* ---------- Movement animations ---------- */
const SIDE_BONES = [
  ["hip", "knee2", "far"], ["knee2", "foot2", "far"],
  ["shoulder", "hip"], ["hip", "knee"], ["knee", "foot"],
  ["shoulder", "elbow"], ["elbow", "hand"], ["shoulder", "head"],
];
const FRONT_BONES = [
  ["neck", "pelvis"], ["lsh", "rsh"], ["lsh", "lel"], ["lel", "lha"], ["rsh", "rel"], ["rel", "rha"],
  ["lhip", "rhip"], ["lhip", "lkn"], ["lkn", "lft"], ["rhip", "rkn"], ["rkn", "rft"], ["neck", "head"],
];
const STAND = { head: [100, 36], shoulder: [100, 58], elbow: [107, 83], hand: [110, 107], hip: [100, 112], knee: [100, 150], foot: [100, 186] };
const FRONT_STAND = {
  head: [100, 34], neck: [100, 54], lsh: [84, 60], rsh: [116, 60], lel: [80, 86], rel: [120, 86],
  lha: [78, 110], rha: [122, 110], pelvis: [100, 112], lhip: [92, 112], rhip: [108, 112],
  lkn: [90, 150], rkn: [110, 150], lft: [90, 186], rft: [110, 186],
};
const SEATED = { head: [100, 58], shoulder: [100, 78], hip: [100, 130], knee: [132, 128], foot: [134, 186] };
const HINGED = { head: [146, 80], shoulder: [128, 90], hip: [84, 112], knee: [98, 148], foot: [100, 186] };

const ANIMS = {
  squat: {
    A: { elbow: [90, 70], hand: [98, 58] },
    B: { head: [114, 70], shoulder: [106, 88], elbow: [96, 100], hand: [104, 88], hip: [74, 132], knee: [114, 148] },
    loadAt: ["hand"],
  },
  gobletSquat: {
    A: { elbow: [108, 82], hand: [112, 66] },
    B: { head: [112, 72], shoulder: [106, 90], elbow: [118, 110], hand: [120, 92], hip: [74, 132], knee: [114, 148] },
    loadAt: ["hand"],
  },
  hinge: {
    A: { elbow: [108, 84], hand: [110, 110] },
    B: { head: [146, 84], shoulder: [130, 94], hip: [84, 114], knee: [98, 150], elbow: [130, 120], hand: [130, 146] },
    loadAt: ["hand"],
  },
  deadlift: {
    A: { elbow: [108, 84], hand: [110, 110] },
    B: { head: [136, 92], shoulder: [122, 104], hip: [80, 132], knee: [112, 148], elbow: [122, 130], hand: [120, 160] },
    loadAt: ["hand"],
  },
  press: {
    base: { head: [156, 116], shoulder: [136, 122], hip: [84, 124], knee: [60, 122], foot: [56, 184] },
    A: { elbow: [138, 98], hand: [138, 74] },
    B: { elbow: [122, 140], hand: [134, 116] },
    bench: [60, 128, 92, 7], loadAt: ["hand"],
  },
  ohp: {
    A: { elbow: [90, 72], hand: [102, 56] },
    B: { elbow: [106, 34], hand: [102, 10] },
    loadAt: ["hand"],
  },
  ohpSeated: {
    base: SEATED,
    A: { elbow: [90, 94], hand: [102, 78] },
    B: { elbow: [106, 56], hand: [102, 32] },
    bench: [78, 133, 40, 7], loadAt: ["hand"],
  },
  row: {
    base: HINGED,
    A: { elbow: [128, 116], hand: [128, 142] },
    B: { elbow: [104, 102], hand: [116, 122] },
    loadAt: ["hand"],
  },
  pulldown: {
    base: SEATED,
    A: { elbow: [106, 54], hand: [110, 30] },
    B: { elbow: [92, 104], hand: [106, 84] },
    bench: [78, 133, 40, 7], cable: [["hand", [110, 0]]],
  },
  seatedRow: {
    base: { foot: [152, 150] },
    A: { head: [102, 72], shoulder: [98, 92], hip: [90, 142], knee: [124, 130], elbow: [120, 100], hand: [142, 104] },
    B: { head: [90, 70], shoulder: [90, 90], hip: [90, 142], knee: [124, 130], elbow: [70, 104], hand: [96, 108] },
    bench: [70, 147, 46, 7], cable: [["hand", [198, 140]]],
  },
  straightArm: {
    base: { head: [106, 38], shoulder: [104, 58], hip: [98, 112] },
    A: { elbow: [120, 40], hand: [136, 22] },
    B: { elbow: [110, 84], hand: [114, 108] },
    cable: [["hand", [160, 0]]],
  },
  facepull: {
    A: { elbow: [124, 64], hand: [148, 62] },
    B: { elbow: [82, 60], hand: [106, 42] },
    cable: [["hand", [198, 48]]],
  },
  curl: {
    A: { elbow: [106, 84], hand: [110, 108] },
    B: { elbow: [106, 84], hand: [122, 64] },
    loadAt: ["hand"],
  },
  pushdown: {
    base: { head: [104, 36], shoulder: [102, 58] },
    A: { elbow: [102, 86], hand: [122, 76] },
    B: { elbow: [102, 86], hand: [104, 112] },
    cable: [["hand", [130, 0]]],
  },
  ohExt: {
    A: { elbow: [106, 32], hand: [104, 8] },
    B: { elbow: [106, 32], hand: [86, 50] },
    loadAt: ["hand"],
  },
  lunge: {
    A: { head: [98, 36], shoulder: [98, 58], elbow: [105, 83], hand: [108, 107], hip: [98, 112], knee: [116, 150], foot: [130, 186], knee2: [84, 150], foot2: [66, 184] },
    B: { head: [100, 64], shoulder: [100, 86], elbow: [107, 111], hand: [110, 135], hip: [100, 140], knee: [130, 144], foot: [130, 186], knee2: [88, 180], foot2: [62, 180] },
    loadAt: ["hand"],
  },
  calf: {
    A: { foot: [100, 186], toe: [114, 188] },
    B: { head: [100, 26], shoulder: [100, 48], elbow: [107, 73], hand: [110, 97], hip: [100, 102], knee: [100, 140], foot: [100, 176], toe: [114, 188] },
    extraBones: [["foot", "toe"]], loadAt: ["hand"],
  },
  hipThrust: {
    base: { head: [160, 104], shoulder: [142, 116], foot: [64, 186] },
    A: { hip: [104, 156], knee: [72, 140], elbow: [124, 148], hand: [104, 150] },
    B: { hip: [106, 120], knee: [66, 132], elbow: [126, 126], hand: [106, 114] },
    bench: [130, 122, 44, 7], loadAt: ["hand"],
  },
  plank: {
    base: { head: [152, 148], shoulder: [136, 156], elbow: [136, 182], hand: [154, 183], knee: [64, 168], foot: [38, 180] },
    A: { hip: [90, 162] },
    B: { hip: [90, 158], head: [152, 146], shoulder: [136, 154] },
  },
  crunch: {
    base: { hip: [90, 178], knee: [70, 150], foot: [52, 182] },
    A: { head: [150, 172], shoulder: [132, 176], elbow: [146, 160], hand: [152, 166] },
    B: { head: [138, 150], shoulder: [122, 162], elbow: [136, 144], hand: [142, 152] },
  },
  raise: {
    view: "front",
    A: {},
    B: { lel: [62, 64], lha: [40, 66], rel: [138, 64], rha: [160, 66] },
    loadAt: ["lha", "rha"],
  },
  fly: {
    view: "front",
    A: { lel: [62, 66], lha: [40, 60], rel: [138, 66], rha: [160, 60] },
    B: { lel: [80, 84], lha: [96, 98], rel: [120, 84], rha: [104, 98] },
    cable: [["lha", [6, 12]], ["rha", [194, 12]]],
  },
};

function resolvePose(def, which) {
  const front = def.view === "front";
  const p = Object.assign({}, front ? FRONT_STAND : STAND, def.base || {}, def[which]);
  if (!front) {
    if (!(def[which].knee2 || (def.base && def.base.knee2))) p.knee2 = p.knee;
    if (!(def[which].foot2 || (def.base && def.base.foot2))) p.foot2 = p.foot;
  }
  return p;
}

class MoveAnim {
  constructor(key, load) {
    this.def = ANIMS[key] || ANIMS.curl;
    this.load = load;
    this.A = resolvePose(this.def, "A");
    this.B = resolvePose(this.def, "B");
    const front = this.def.view === "front";
    this.bones = (front ? FRONT_BONES : SIDE_BONES).concat(this.def.extraBones || []);
    this.el = document.createElementNS(SVGNS, "svg");
    this.el.setAttribute("viewBox", "0 0 200 200");
    this.el.setAttribute("class", "anim");
    this.el.setAttribute("aria-label", "Movement animation");
    const mk = (tag, attrs, parent = this.el) => {
      const n = document.createElementNS(SVGNS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      parent.appendChild(n);
      return n;
    };
    mk("line", { x1: 0, y1: 189, x2: 200, y2: 189, class: "ground" });
    if (this.def.bench) {
      const [x, y, w, h] = this.def.bench;
      mk("rect", { x, y, width: w, height: h, rx: 2, class: "bench" });
      mk("line", { x1: x + 8, y1: y + h, x2: x + 8, y2: 189, class: "bench-leg" });
      mk("line", { x1: x + w - 8, y1: y + h, x2: x + w - 8, y2: 189, class: "bench-leg" });
    }
    this.cables = (this.def.cable || []).map(([pt, anchor]) => ({
      pt, anchor, line: mk("line", { class: "cable" }),
    }));
    this.lines = this.bones.map(([a, b, far]) => ({ a, b, line: mk("line", { class: far ? "bone far" : "bone" }) }));
    this.headEl = mk("circle", { r: 11, class: "head" });
    this.loads = (this.def.loadAt || []).map((pt) => {
      let node;
      if (load === "bar") node = mk("circle", { r: 11, class: "plate" });
      else if (load === "db") node = mk("rect", { width: 18, height: 8, rx: 3, class: "db" });
      else node = null;
      return { pt, node };
    }).filter((l) => l.node);
    this.t0 = performance.now();
    this.period = 2600;
    this.running = false;
    this.frame(this.t0);
  }
  pose(t) {
    // ease in-out back and forth; hold briefly at each end
    const ph = (t % this.period) / this.period;
    const k = (1 - Math.cos(ph * Math.PI * 2)) / 2;
    const p = {};
    for (const key in this.A) {
      const a = this.A[key], b = this.B[key] || a;
      p[key] = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    return p;
  }
  frame(now) {
    const p = this.pose(now - this.t0);
    for (const l of this.lines) {
      const a = p[l.a], b = p[l.b];
      if (!a || !b) continue;
      l.line.setAttribute("x1", a[0]); l.line.setAttribute("y1", a[1]);
      l.line.setAttribute("x2", b[0]); l.line.setAttribute("y2", b[1]);
    }
    for (const c of this.cables) {
      const a = p[c.pt];
      c.line.setAttribute("x1", a[0]); c.line.setAttribute("y1", a[1]);
      c.line.setAttribute("x2", c.anchor[0]); c.line.setAttribute("y2", c.anchor[1]);
    }
    this.headEl.setAttribute("cx", p.head[0]);
    this.headEl.setAttribute("cy", p.head[1]);
    for (const l of this.loads) {
      const [x, y] = p[l.pt];
      if (this.load === "bar") { l.node.setAttribute("cx", x); l.node.setAttribute("cy", y); }
      else { l.node.setAttribute("x", x - 9); l.node.setAttribute("y", y - 4); }
    }
  }
  start() {
    if (this.running) return;
    this.running = true;
    const loop = (now) => {
      if (!this.running) return;
      this.frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }
}
