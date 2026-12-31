/* Gym Plan app: rendering, tracking, timers. Plain JS, data in localStorage. */
(() => {
  "use strict";

  /* ---------- Storage ---------- */
  const STORE_KEY = "gymapp.v1";
  const TIMER_KEY = "gymapp.cardioTimer";
  const blank = () => ({ logs: {}, cardio: {}, bw: [] });

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && typeof s === "object") return Object.assign(blank(), s);
    } catch (e) { /* ignore */ }
    return blank();
  }
  let store = loadStore();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
    catch (e) { toast("Could not save. Storage may be full or blocked."); }
  }

  /* ---------- Dates ----------
     Night training: before 4am still counts as the previous day. */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const weekIdx = (d) => (d.getDay() + 6) % 7; // Mon = 0
  function effNow() {
    const d = new Date();
    if (d.getHours() < 4) d.setDate(d.getDate() - 1);
    d.setHours(12, 0, 0, 0);
    return d;
  }
  function dateForIdx(idx) {
    const now = effNow();
    const d = new Date(now);
    d.setDate(now.getDate() - weekIdx(now) + idx);
    return d;
  }
  const todayIdx = () => weekIdx(effNow());
  const fmtShort = (isoStr) => {
    const [y, m, d] = isoStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  };
  const fmtTime = (sec) => {
    sec = Math.max(0, Math.ceil(sec));
    return `${Math.floor(sec / 60)}:${pad(sec % 60)}`;
  };
  const fmtRest = (s) => (s % 60 ? `${Math.floor(s / 60)}:${pad(s % 60)}` : `${s / 60} min`);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Log helpers ---------- */
  function getSets(date, exId) {
    const ex = EXERCISES[exId];
    const day = store.logs[date] || {};
    const arr = (day[exId] && day[exId].slice()) || [];
    while (arr.length < ex.sets) arr.push({ w: "", r: "", done: false });
    return arr;
  }
  function putSet(date, exId, i, patch) {
    const sets = getSets(date, exId);
    sets[i] = Object.assign({}, sets[i], patch);
    store.logs[date] = store.logs[date] || {};
    store.logs[date][exId] = sets;
    save();
    return sets;
  }
  function lastFor(exId, beforeDate) {
    const dates = Object.keys(store.logs).filter((d) => d < beforeDate).sort().reverse();
    for (const d of dates) {
      const sets = store.logs[d][exId];
      if (sets && sets.some((s) => s.w !== "" || (s.done && s.r !== ""))) return { date: d, sets };
    }
    return null;
  }
  function dayDone(date, idx) {
    const plan = WEEK[idx];
    let total = 0, done = 0;
    for (const id of plan.ex) {
      const sets = getSets(date, id);
      total += sets.length;
      done += sets.filter((s) => s.done).length;
    }
    return { total, done };
  }
  const setText = (s) => (s.w !== "" ? `${s.w}${s.r !== "" ? "×" + s.r : ""}` : s.r !== "" ? `${s.r} reps` : "–");

  /* ---------- UI state ---------- */
  const ui = { tab: "train", day: todayIdx(), open: null, foodDay: todayIdx(), cardioDay: todayIdx() };
  let activeAnim = null;
  const view = document.getElementById("view");

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => (t.hidden = true), 2600);
  }

  /* ---------- Sound / vibration ---------- */
  let actx;
  function unlockAudio() {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
    } catch (e) { /* no audio */ }
  }
  function beep(times = 1, freq = 880) {
    try {
      unlockAudio();
      if (!actx) return;
      for (let i = 0; i < times; i++) {
        const t = actx.currentTime + i * 0.22;
        const o = actx.createOscillator(), g = actx.createGain();
        o.frequency.value = freq;
        o.type = "sine";
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.4, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(actx.destination);
        o.start(t); o.stop(t + 0.2);
      }
    } catch (e) { /* ignore */ }
    if (navigator.vibrate) navigator.vibrate(times > 1 ? [200, 100, 200] : 200);
  }
  document.addEventListener("pointerdown", unlockAudio, { once: true });

  /* ---------- Wake lock (keeps the screen on during timers) ---------- */
  let wakeLock = null;
  async function keepAwake(on) {
    try {
      if (on && "wakeLock" in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request("screen");
        wakeLock.addEventListener("release", () => (wakeLock = null));
      } else if (!on && wakeLock) {
        await wakeLock.release();
        wakeLock = null;
      }
    } catch (e) { /* not supported */ }
  }

  /* ---------- Tabs ---------- */
  const TITLES = { train: "Train", cardio: "Night cardio", food: "Food", progress: "Progress" };
  function setTab(tab) {
    ui.tab = tab;
    document.querySelectorAll(".tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    render();
    window.scrollTo(0, 0);
  }
  document.querySelector(".tabbar").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tab]");
    if (b) setTab(b.dataset.tab);
  });

  function render() {
    if (activeAnim) { activeAnim.stop(); activeAnim = null; }
    document.getElementById("title").textContent = TITLES[ui.tab];
    const plan = WEEK[todayIdx()];
    document.getElementById("subtitle").textContent =
      `Today: ${plan.name}`;
    ({ train: renderTrain, cardio: renderCardio, food: renderFood, progress: renderProgress })[ui.tab]();
  }

  function chipsHTML(sel, withStatus) {
    const t = todayIdx();
    return `<div class="chips" role="tablist">${WEEK.map((p, i) => {
      let dot = "";
      if (withStatus && p.ex.length) {
        const { total, done } = dayDone(iso(dateForIdx(i)), i);
        dot = done === 0 ? "" : done >= total ? "all" : "some";
      }
      return `<button type="button" class="chip${i === sel ? " sel" : ""}${i === t ? " today" : ""}" data-day="${i}" role="tab" aria-selected="${i === sel}">
        <span class="d">${p.day}</span><span class="n">${p.ex.length ? p.name : "Rest"}</span>${withStatus ? `<span class="dot ${dot}"></span>` : ""}
      </button>`;
    }).join("")}</div>`;
  }

  /* =========================================================
     TRAIN
     ========================================================= */
  const CHEV = `<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  const TICK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>`;

  function renderTrain() {
    const idx = ui.day;
    const plan = WEEK[idx];
    const date = iso(dateForIdx(idx));
    let h = chipsHTML(idx, true);

    if (!plan.ex.length) {
      h += `<div class="card dayhead"><h2>Rest day</h2><div class="focus">${esc(plan.focus)}</div>
        <div class="note">Muscles grow while you rest. Sleep 7–9 hours, keep protein high and drink plenty of water.</div></div>
        <div class="section-title">Easy stretching (10 min, optional)</div>
        <div class="card"><ul class="tips">
          <li>Chest stretch in a doorway: 30 s each side</li>
          <li>Hanging lat stretch or child's pose: 30 s × 2</li>
          <li>Hip flexor lunge stretch: 30 s each side</li>
          <li>Hamstring stretch (foot on bench): 30 s each side</li>
          <li>Calf stretch against a wall: 30 s each side</li>
          <li>Quad stretch standing: 30 s each side</li>
        </ul></div>
        ${cardioTeaser(idx)}`;
      view.innerHTML = h;
      return;
    }

    const { total, done } = dayDone(date, idx);
    h += `<div class="card dayhead">
        <div class="row between"><h2>${esc(plan.name)}</h2><span class="pill${done >= total ? " done" : ""}" id="dayCount">${done}/${total} sets</span></div>
        <div class="focus">${esc(plan.focus)} · ${fmtShort(date)}</div>
        <div class="progressbar"><div id="dayBar" style="width:${(done / total) * 100}%"></div></div>
        <div class="note"><b>Warm up first:</b> 5 min easy bike, then 1–2 light sets of the first exercise.
        <br><b>Progress:</b> when you hit the top of the rep range on all sets, add 2.5 kg (barbell) or go to the next dumbbell.</div>
      </div>`;

    plan.ex.forEach((id, n) => {
      const ex = EXERCISES[id];
      const sets = getSets(date, id);
      const complete = sets.every((s) => s.done);
      const last = lastFor(id, date);
      const est = estimateKg(id, bodyKg());
      const lastTxt = last ? `Last (${fmtShort(last.date)}): ${last.sets.map(setText).join(" · ")}`
        : est ? `Start ≈ ${estimateText(id, est)}` : "Start with bodyweight";
      h += `<article class="card ex${complete ? " complete" : ""}${ui.open === id ? " open" : ""}" data-ex="${id}">
        <button type="button" class="ex-head" data-act="toggle" aria-expanded="${ui.open === id}">
          <span class="ex-num">${complete ? "✓" : n + 1}</span>
          <span class="ex-title"><h3>${esc(ex.name)}</h3>
            <div class="ex-meta">${ex.sets} sets × ${esc(ex.reps)} · rest ${fmtRest(ex.rest)}</div>
            ${lastTxt ? `<div class="ex-last">${esc(lastTxt)}</div>` : ""}
          </span>${CHEV}
        </button>
        <div class="ex-body"></div>
      </article>`;
    });
    h += cardioTeaser(idx);
    view.innerHTML = h;
    if (ui.open) {
      const card = view.querySelector(`.ex[data-ex="${ui.open}"]`);
      if (card) fillExBody(card, ui.open, date);
    }
  }

  function cardioTeaser(idx) {
    const c = CARDIO[WEEK[idx].cardio];
    const doneC = store.cardio[iso(dateForIdx(idx))];
    return `<div class="section-title">After training: night cardio</div>
      <button type="button" class="card" data-act="gocardio" style="width:100%;text-align:left;color:inherit">
        <div class="row between"><b>${esc(c.title)}</b><span class="pill ${pillCls(c.type)}">${doneC ? "Done ✓" : c.type}</span></div>
        <div class="muted small" style="margin-top:4px">${totalMin(c)} min · ${esc(c.kit)} · tap to open timer</div>
      </button>`;
  }

  function fillExBody(card, id, date) {
    const ex = EXERCISES[id];
    const body = card.querySelector(".ex-body");
    const sets = getSets(date, id);
    const last = lastFor(id, date);
    const names = (arr) => arr.map((m) => MUSCLE_NAMES[m]).join(", ");
    const guide = GUIDE[id];
    const est = estimateKg(id, bodyKg());

    body.innerHTML = `
      <div class="anim-wrap" data-slot="anim"><div class="anim-key"><span><i class="k-hot"></i>Moving part</span><span>Tap to pause</span></div></div>
      <div class="figs">
        <div class="fig" data-slot="front"><span class="cap">Front</span></div>
        <div class="fig" data-slot="back"><span class="cap">Back</span></div>
      </div>
      <div class="legend">
        <span class="lm"><i></i><b>Main:</b>&nbsp;${esc(names(ex.main))}</span>
        ${ex.helper.length ? `<span class="lh"><i></i><b>Helpers:</b>&nbsp;${esc(names(ex.helper))}</span>` : ""}
      </div>
      <div class="sets">
        <div class="sets-head"><span style="text-align:center">Set</span><span style="text-align:center">kg</span><span style="text-align:center">Reps</span><span></span></div>
        ${sets.map((s, i) => {
          const ls = last && last.sets[i];
          const phW = ls && ls.w !== "" ? ls.w : est ? String(est) : "BW";
          const phR = ls && ls.r !== "" ? ls.r : ex.reps.split(/[–\s]/)[0];
          return `<div class="set${s.done ? " done" : ""}" data-i="${i}">
            <span class="sn">${i + 1}</span>
            <input type="text" inputmode="decimal" aria-label="Set ${i + 1} weight in kg" data-f="w" value="${esc(s.w)}" placeholder="${esc(phW)}">
            <input type="text" inputmode="numeric" aria-label="Set ${i + 1} reps" data-f="r" value="${esc(s.r)}" placeholder="${esc(phR)}">
            <button type="button" class="tick" data-act="tick" aria-label="Mark set ${i + 1} done" aria-pressed="${s.done}">${TICK}</button>
          </div>`;
        }).join("")}
        <div class="lastline">${last ? `Last time (${fmtShort(last.date)}): <b>${esc(last.sets.map(setText).join(" · "))}</b>` : "No log yet. The grey numbers are a starting suggestion. Type your own if it feels too easy or too hard."}</div>
        <div class="startbox"><b>Suggested start for ${bodyKg()} kg body weight:</b> ${esc(est ? estimateText(id, est) : estimateText(id, 0))}.
          <span class="muted">Pick a weight you can lift for all reps with 2–3 reps still in the tank.${bwLogged() ? "" : " Log your weight in Progress to update this."}</span></div>
      </div>
      <div class="subhead">How to do it</div>
      <ol class="steps">${guide.steps.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
      <div class="subhead">Beginner mistakes</div>
      <div class="mistakes">${guide.mistakes.map(([bad, fix]) => `<div class="mk"><div class="bad">✕ ${esc(bad)}</div><div class="fix">✓ ${esc(fix)}</div></div>`).join("")}</div>
      <div class="alt"><b>Easier option:</b> ${esc(ex.alt)}</div>`;

    body.querySelector('[data-slot="front"]').prepend(bodySVG("front", ex.main, ex.helper));
    body.querySelector('[data-slot="back"]').prepend(bodySVG("back", ex.main, ex.helper));
    if (activeAnim) activeAnim.stop();
    activeAnim = new MoveAnim(ex.anim, ex.load);
    body.querySelector('[data-slot="anim"]').prepend(activeAnim.el);
    activeAnim.start();
  }

  function updateDayProgress() {
    const idx = ui.day, date = iso(dateForIdx(idx));
    const { total, done } = dayDone(date, idx);
    const c = document.getElementById("dayCount");
    if (c) { c.textContent = `${done}/${total} sets`; c.classList.toggle("done", done >= total); }
    const bar = document.getElementById("dayBar");
    if (bar) bar.style.width = `${(done / total) * 100}%`;
    const chip = view.querySelector(`.chip[data-day="${idx}"] .dot`);
    if (chip) chip.className = `dot ${done === 0 ? "" : done >= total ? "all" : "some"}`;
    if (done === total && total > 0) toast("Workout complete! Now tap the cardio card below.");
  }

  /* ---------- Train events ---------- */
  view.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip[data-day]");
    if (chip) {
      const d = Number(chip.dataset.day);
      if (ui.tab === "train") { ui.day = d; ui.open = null; }
      else if (ui.tab === "food") ui.foodDay = d;
      else if (ui.tab === "cardio") ui.cardioDay = d;
      render();
      return;
    }
    const act = e.target.closest("[data-act]");
    if (!act) return;
    const a = act.dataset.act;

    if (a === "toggle") {
      const card = act.closest(".ex");
      const id = card.dataset.ex;
      const date = iso(dateForIdx(ui.day));
      const opening = ui.open !== id;
      view.querySelectorAll(".ex.open").forEach((c) => {
        c.classList.remove("open");
        c.querySelector(".ex-head").setAttribute("aria-expanded", "false");
        c.querySelector(".ex-body").innerHTML = "";
      });
      if (activeAnim) { activeAnim.stop(); activeAnim = null; }
      ui.open = opening ? id : null;
      if (opening) {
        card.classList.add("open");
        act.setAttribute("aria-expanded", "true");
        fillExBody(card, id, date);
        requestAnimationFrame(() => card.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
      return;
    }

    if (a === "tick") {
      const row = act.closest(".set");
      const card = act.closest(".ex");
      const id = card.dataset.ex;
      const i = Number(row.dataset.i);
      const date = iso(dateForIdx(ui.day));
      const wIn = row.querySelector('[data-f="w"]');
      const rIn = row.querySelector('[data-f="r"]');
      const nowDone = !row.classList.contains("done");
      const patch = { done: nowDone };
      if (nowDone) {
        // Fill empty fields from the placeholder (last time's numbers / target reps)
        if (wIn.value.trim() === "" && wIn.placeholder !== "BW") wIn.value = wIn.placeholder;
        if (rIn.value.trim() === "") rIn.value = rIn.placeholder;
        patch.w = wIn.value.trim();
        patch.r = rIn.value.trim();
      }
      const sets = putSet(date, id, i, patch);
      row.classList.toggle("done", nowDone);
      act.setAttribute("aria-pressed", String(nowDone));
      const complete = sets.every((s) => s.done);
      card.classList.toggle("complete", complete);
      card.querySelector(".ex-num").textContent = complete ? "✓" : WEEK[ui.day].ex.indexOf(id) + 1;
      if (nowDone) {
        if (navigator.vibrate) navigator.vibrate(30);
        startRest(EXERCISES[id].rest);
      }
      updateDayProgress();
      return;
    }

    if (a === "gocardio") { ui.cardioDay = ui.tab === "train" ? ui.day : todayIdx(); setTab("cardio"); return; }
    if (a in cardioActions) { cardioActions[a](act); return; }
    if (a in progressActions) { progressActions[a](act); return; }
  });

  view.addEventListener("change", (e) => {
    const inp = e.target;
    if (inp.matches(".set input")) {
      const row = inp.closest(".set");
      const id = inp.closest(".ex").dataset.ex;
      const val = inp.value.trim().replace(",", ".");
      inp.value = val;
      putSet(iso(dateForIdx(ui.day)), id, Number(row.dataset.i), { [inp.dataset.f]: val });
    } else if (inp.id === "bwInput") {
      // body weight handled by button
    }
  });

  /* ---------- Rest timer ---------- */
  const restbar = document.getElementById("restbar");
  const restTime = document.getElementById("restTime");
  let restEnd = 0, restTick = null, restHideT = null;
  function startRest(sec) {
    clearTimeout(restHideT);
    restEnd = Date.now() + sec * 1000;
    restbar.hidden = false;
    restbar.classList.remove("finished");
    restbar.querySelector(".rest-label").textContent = "Rest";
    clearInterval(restTick);
    restTick = setInterval(updateRest, 250);
    updateRest();
  }
  function updateRest() {
    const left = (restEnd - Date.now()) / 1000;
    restTime.textContent = fmtTime(left);
    if (left <= 0) {
      clearInterval(restTick);
      restbar.classList.add("finished");
      restbar.querySelector(".rest-label").textContent = "Go!";
      restTime.textContent = "Next set";
      beep(2);
      restHideT = setTimeout(stopRest, 4000);
    }
  }
  function stopRest() {
    clearInterval(restTick);
    clearTimeout(restHideT);
    restbar.hidden = true;
  }
  restbar.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-rest]");
    if (!b) return;
    const v = b.dataset.rest;
    if (v === "skip") return stopRest();
    if (restbar.classList.contains("finished")) return;
    restEnd += Number(v) * 1000;
    updateRest();
  });

  /* =========================================================
     CARDIO
     ========================================================= */
  const pillCls = (type) => (type === "Intervals" ? "hard" : type === "Moderate" ? "mod" : "easy");
  const totalMin = (c) => Math.round(c.segments.reduce((a, s) => a + s[1], 0));

  // Timer state persisted so a page reload / phone lock doesn't lose it.
  let timer = loadTimer();
  let timerTick = null;
  function loadTimer() {
    try { const t = JSON.parse(localStorage.getItem(TIMER_KEY)); if (t && CARDIO[t.key] && WEEK[t.day]) return t; } catch (e) { /* ignore */ }
    return null;
  }
  function saveTimer() {
    try {
      if (timer) localStorage.setItem(TIMER_KEY, JSON.stringify(timer));
      else localStorage.removeItem(TIMER_KEY);
    } catch (e) { /* ignore */ }
  }
  const isMine = (t) => !!t && t.day === ui.cardioDay && t.key === WEEK[ui.cardioDay].cardio;
  const elapsed = (t) => (t.acc + (t.startedAt ? Date.now() - t.startedAt : 0)) / 1000;
  function timerInfo(t) {
    const c = CARDIO[t.key];
    const e = elapsed(t);
    let acc = 0;
    for (let i = 0; i < c.segments.length; i++) {
      const len = c.segments[i][1] * 60;
      if (e < acc + len) return { i, left: acc + len - e, totalLeft: totalMin(c) * 60 - e, done: false };
      acc += len;
    }
    return { i: c.segments.length - 1, left: 0, totalLeft: 0, done: true };
  }

  function renderCardio() {
    const idx = ui.cardioDay;
    const key = WEEK[idx].cardio;
    const c = CARDIO[key];
    const date = iso(dateForIdx(idx));
    let h = chipsHTML(idx, false);
    h += `<div class="card">
      <div class="row between"><h2 style="font-size:20px">${esc(c.title)}</h2><span class="pill ${pillCls(c.type)}">${c.type}</span></div>
      <div class="muted small" style="margin-top:4px">${WEEK[idx].day} after ${esc(WEEK[idx].name)} · ${totalMin(c)} min · ${esc(c.kit)}</div>
      <p style="margin:8px 0 0">${esc(c.desc)}</p>
    </div>
    <div class="card timer" id="timer"></div>
    <div class="card"><div class="subhead" style="margin-top:0">Session steps</div>
      <ul class="tips">${groupSegments(c).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="row" style="margin-top:12px">
        <button type="button" class="btn ${store.cardio[date] ? "" : "primary"}" data-act="cardioDone" style="flex:1">${store.cardio[date] ? "Done ✓ (tap to undo)" : "Mark cardio done"}</button>
      </div>
    </div>
    <div class="section-title">This week's cardio</div>
    <div class="cardio-list">${WEEK.map((p, i) => {
      const cc = CARDIO[p.cardio];
      const d = store.cardio[iso(dateForIdx(i))];
      return `<button type="button" class="card${i === idx ? " sel" : ""}" data-day="${i}" data-act="pickCardio">
        <span class="cl-day">${p.day}</span>
        <span class="cl-main"><b>${esc(cc.title)}</b><div class="muted small">${totalMin(cc)} min · ${esc(cc.kit)}</div></span>
        <span class="pill ${d ? "done" : pillCls(cc.type)}">${d ? "✓" : cc.type}</span>
      </button>`;
    }).join("")}</div>
    <div class="note">Why moderate cardio? You're building muscle, so cardio stays short. It helps your heart and recovery without eating into your gains. Two interval days keep your fitness sharp.</div>`;
    view.innerHTML = h;
    drawTimer();
  }

  function groupSegments(c) {
    const out = [];
    const segs = c.segments;
    let i = 0;
    while (i < segs.length) {
      const s = segs[i];
      if (/^Round 1:/.test(s[0])) {
        let rounds = 0;
        const hard = s[1], easy = segs[i + 1][1];
        while (i < segs.length && /^Round \d+:/.test(segs[i][0])) { i += 2; rounds++; }
        out.push(`${rounds} rounds: ${fmtSeg(hard)} hard + ${fmtSeg(easy)} easy`);
      } else {
        out.push(`${s[0]}: ${fmtSeg(s[1])}`);
        i++;
      }
    }
    return out;
  }
  const fmtSeg = (m) => (m < 1 ? `${m * 60} s` : Number.isInteger(m) ? `${m} min` : `${Math.floor(m)} min ${Math.round((m % 1) * 60)} s`);

  function drawTimer() {
    const el = document.getElementById("timer");
    if (!el) return;
    const key = WEEK[ui.cardioDay].cardio;
    const c = CARDIO[key];
    const t = isMine(timer) ? timer : { key, day: ui.cardioDay, acc: 0, startedAt: 0 };
    const info = timerInfo(t);
    const seg = c.segments[info.i];
    const next = c.segments[info.i + 1];
    const running = !!t.startedAt;
    const otherRunning = timer && !isMine(timer) && (timer.startedAt || elapsed(timer) > 0) && !timerInfo(timer).done;
    el.className = `card timer ${info.done ? "" : seg[2]}`;
    el.innerHTML = `
      <div class="seg-name">${info.done ? "Finished! Great work." : esc(seg[0])}</div>
      <div class="big">${fmtTime(info.done ? 0 : info.left)}</div>
      <div class="next">${info.done ? "" : next ? `Next: ${esc(next[0])} (${fmtSeg(next[1])})` : "Last part"}</div>
      <div class="total">Total left ${fmtTime(info.totalLeft)}</div>
      <div class="segbar">${c.segments.map((s, i) => `<span class="${s[2]}${i < info.i || info.done ? " past" : ""}${i === info.i && !info.done ? " cur" : ""}" style="flex:${s[1]}"></span>`).join("")}</div>
      <div class="ctrls">
        <button type="button" class="btn" data-act="timerReset">Reset</button>
        <button type="button" class="btn primary" data-act="timerToggle">${info.done ? "Restart" : running ? "Pause" : elapsed(t) > 0 ? "Resume" : "Start"}</button>
        <button type="button" class="btn" data-act="timerSkip" ${info.done ? "disabled" : ""}>Skip</button>
      </div>
      ${otherRunning ? `<div class="muted small" style="margin-top:8px">Another timer is in progress (${WEEK[timer.day].day}: ${esc(CARDIO[timer.key].title)}). Starting this one replaces it.</div>` : ""}`;
  }

  let lastSeg = -1;
  function runTimerLoop() {
    clearInterval(timerTick);
    if (!timer || !timer.startedAt) return;
    lastSeg = timerInfo(timer).i;
    timerTick = setInterval(() => {
      if (!timer || !timer.startedAt) { clearInterval(timerTick); return; }
      const info = timerInfo(timer);
      if (info.done) {
        timer.acc = totalMin(CARDIO[timer.key]) * 60 * 1000;
        timer.startedAt = 0;
        const date = iso(dateForIdx(timer.day));
        store.cardio[date] = true; save();
        saveTimer();
        beep(3, 1046);
        keepAwake(false);
        clearInterval(timerTick);
        toast("Cardio done! Time for your post-workout meal.");
        if (ui.tab === "cardio") renderCardio();
        return;
      }
      if (info.i !== lastSeg) {
        const kind = CARDIO[timer.key].segments[info.i][2];
        beep(kind === "hard" ? 3 : 2, kind === "hard" ? 1175 : 880);
        lastSeg = info.i;
      }
      if (ui.tab === "cardio") drawTimer();
    }, 250);
  }

  const cardioActions = {
    timerToggle() {
      unlockAudio();
      const key = WEEK[ui.cardioDay].cardio;
      if (!isMine(timer)) timer = { key, day: ui.cardioDay, acc: 0, startedAt: 0 };
      const info = timerInfo(timer);
      if (info.done) { timer = { key, day: ui.cardioDay, acc: 0, startedAt: 0 }; }
      if (timer.startedAt) {
        timer.acc += Date.now() - timer.startedAt;
        timer.startedAt = 0;
        keepAwake(false);
      } else {
        timer.startedAt = Date.now();
        keepAwake(true);
        beep(1);
      }
      saveTimer();
      runTimerLoop();
      drawTimer();
    },
    timerReset() {
      if (isMine(timer)) { timer = null; saveTimer(); clearInterval(timerTick); keepAwake(false); }
      drawTimer();
    },
    timerSkip() {
      if (!isMine(timer)) return;
      const c = CARDIO[timer.key];
      const info = timerInfo(timer);
      const endOfSeg = c.segments.slice(0, info.i + 1).reduce((a, s) => a + s[1] * 60, 0);
      timer.acc = endOfSeg * 1000 + 50;
      if (timer.startedAt) timer.startedAt = Date.now();
      saveTimer();
      drawTimer();
    },
    cardioDone() {
      const date = iso(dateForIdx(ui.cardioDay));
      if (store.cardio[date]) delete store.cardio[date];
      else store.cardio[date] = true;
      save();
      renderCardio();
    },
    pickCardio(btn) { ui.cardioDay = Number(btn.dataset.day); renderCardio(); window.scrollTo({ top: 0, behavior: "smooth" }); },
  };

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && timer && timer.startedAt) keepAwake(true);
  });

  /* =========================================================
     FOOD
     ========================================================= */
  const latestBw = () => (store.bw.length ? store.bw[store.bw.length - 1].kg : null);
  const bwLogged = () => store.bw.length > 0;
  const bodyKg = () => latestBw() || DEFAULT_BW;

  function renderFood() {
    const idx = ui.foodDay;
    const m = MEALS[idx];
    const bw = latestBw();
    const rest = !WEEK[idx].ex.length;
    let h = `<div class="card">
      <div class="subhead" style="margin-top:0">Your daily targets</div>
      <div class="calc" style="margin-top:8px">
        <label for="foodBw" class="muted small">Body weight</label>
        <input id="foodBw" type="text" inputmode="decimal" placeholder="kg" value="${bw ? esc(bw) : ""}">
        <button type="button" class="btn" data-act="saveBwFood">Save</button>
      </div>
      ${bw ? `<div class="stat-grid">
        <div class="stat"><div class="v">${Math.round(bw * 1.6)}–${Math.round(bw * 2)} g</div><div class="l">Protein per day</div></div>
        <div class="stat"><div class="v">${Math.round(bw * 35 / 50) * 50}–${Math.round(bw * 40 / 50) * 50}</div><div class="l">Rough kcal per day (starting point)</div></div>
      </div>
      <div class="muted small" style="margin-top:8px">Roughly: 3 eggs ≈ 18 g protein · a piece of chicken/fish/beef (palm size) ≈ 25 g · moi moi wrap ≈ 8 g · cup of beans ≈ 15 g.</div>`
      : `<div class="muted small" style="margin-top:8px">Enter your weight to see protein and calorie targets.</div>`}
    </div>`;
    h += chipsHTML(idx, false);
    const slots = [
      ["breakfast", "Breakfast", "7–9 am", ""],
      ["lunch", "Lunch", "1–2 pm", ""],
      ["snack", "Snack", "4–5 pm", ""],
      ["pre", "Pre-workout", "60–90 min before", "pre"],
      ["post", "Post-workout dinner", "after cardio", "post"],
      ["bed", "Before bed", "optional", ""],
    ];
    h += `<div class="card"><div class="row between" style="margin-bottom:8px"><b>${WEEK[idx].day}: ${esc(WEEK[idx].name)}</b>${rest ? `<span class="pill easy">Rest day</span>` : `<span class="pill mod">Training day</span>`}</div>
      ${slots.filter(([k]) => !(rest && k === "pre")).map(([k, label, when, cls]) => rest && k === "post" ? ["post", "Dinner", "evening", ""] : [k, label, when, cls]).map(([k, label, when, cls]) => `<div class="meal ${cls}"><div class="when">${label}<small>${when}</small></div><div>${esc(m[k])}</div></div>`).join("")}
    </div>
    <div class="section-title">Pre-workout options (night training)</div>
    <div class="card"><ul class="tips">${PRE_OPTIONS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="muted small" style="margin-top:8px">Keep it light: carbs + some protein, not too oily or spicy so your stomach is settled.</div></div>
    <div class="section-title">Post-workout options</div>
    <div class="card"><ul class="tips">${POST_OPTIONS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="muted small" style="margin-top:8px">Late dinner is fine. Your muscles need protein + carbs to recover overnight.</div></div>
    <div class="section-title">Tips</div>
    <div class="card"><ul class="tips">${FOOD_TIPS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
    view.innerHTML = h;
  }

  /* =========================================================
     PROGRESS
     ========================================================= */
  function renderProgress() {
    const t = todayIdx();
    let h = `<div class="section-title" style="margin-top:4px">This week</div>
      <div class="card"><div class="week7">${WEEK.map((p, i) => {
        const date = iso(dateForIdx(i));
        let main = "–";
        if (p.ex.length) {
          const { total, done } = dayDone(date, i);
          main = done >= total ? `<span class="ok">✓</span>` : `${done}/${total}`;
        } else main = "Rest";
        const c = store.cardio[date] ? `<span class="ok">♥</span>` : `<span class="muted">♡</span>`;
        return `<div${i === t ? ' style="outline:1px solid #4a5160"' : ""}><b>${p.day}</b>${main}<br>${c}</div>`;
      }).join("")}</div>
      <div class="muted small" style="margin-top:8px">Top: sets done · ♥ = cardio done</div></div>`;

    // Workouts count
    const workoutDays = Object.keys(store.logs).filter((d) => Object.values(store.logs[d]).some((sets) => sets.some((s) => s.done)));
    const cardioDays = Object.keys(store.cardio).length;
    h += `<div class="stat-grid" style="margin-top:0;margin-bottom:12px">
      <div class="stat"><div class="v">${workoutDays.length}</div><div class="l">Workouts logged</div></div>
      <div class="stat"><div class="v">${cardioDays}</div><div class="l">Cardio sessions</div></div></div>`;

    // Body weight
    const bwList = store.bw.slice(-8).reverse();
    h += `<div class="section-title">Body weight</div><div class="card">
      <div class="bwform"><input id="bwInput" type="text" inputmode="decimal" placeholder="kg" aria-label="Body weight in kg">
      <button type="button" class="btn primary" data-act="saveBw" style="flex:1">Log today's weight</button></div>
      ${bwList.length ? `<div class="bwlist">${bwList.map((b, i) => {
        const prev = bwList[i + 1];
        const diff = prev ? (b.kg - prev.kg).toFixed(1) : null;
        return `<div><span>${fmtShort(b.date)}</span><span><b>${b.kg} kg</b>${diff !== null ? ` <span class="muted small">(${diff > 0 ? "+" : ""}${diff})</span>` : ""}</span></div>`;
      }).join("")}</div>` : `<div class="muted small" style="margin-top:8px">Weigh in the morning 2–3× a week. Aim for +0.25–0.5 kg per week.</div>`}
    </div>`;

    // Lifts
    h += `<div class="section-title">Lifts (best and last)</div><div class="card">`;
    const ids = [...new Set(WEEK.flatMap((p) => p.ex))];
    let any = false;
    for (const id of ids) {
      const dates = Object.keys(store.logs).filter((d) => store.logs[d][id] && store.logs[d][id].some((s) => s.w !== "")).sort();
      if (!dates.length) continue;
      any = true;
      let best = 0, bestReps = "";
      for (const d of dates) for (const s of store.logs[d][id]) {
        const w = parseFloat(s.w);
        if (w > best) { best = w; bestReps = s.r; }
      }
      const lastD = dates[dates.length - 1];
      const lastSets = store.logs[lastD][id].filter((s) => s.w !== "");
      const top = lastSets.reduce((a, s) => (parseFloat(s.w) > parseFloat(a.w) ? s : a), lastSets[0]);
      h += `<div class="prog-row"><div><div class="nm">${esc(EXERCISES[id].name)}</div>
        <div class="muted small">Last ${fmtShort(lastD)}: ${esc(setText(top))} · ${dates.length} session${dates.length > 1 ? "s" : ""}</div></div>
        <div class="rt">Best<br><b>${best} kg</b>${bestReps ? ` × ${esc(bestReps)}` : ""}</div></div>`;
    }
    if (!any) h += `<div class="muted">No weights logged yet. Open an exercise on the Train tab and tick off your sets.</div>`;
    h += `</div>`;

    h += `<div class="section-title">Backup</div><div class="card">
      <div class="muted small" style="margin-bottom:10px">Your data is saved only on this phone (in this browser). Export a backup now and then.</div>
      <div class="btn-row">
        <button type="button" class="btn" data-act="exportData">Export backup</button>
        <label class="btn" style="display:inline-flex;align-items:center">Import backup<input type="file" accept="application/json,.json" id="importFile" hidden></label>
        <button type="button" class="btn danger" data-act="resetData">Reset all</button>
      </div></div>`;
    view.innerHTML = h;
    const f = document.getElementById("importFile");
    f.addEventListener("change", importData);
  }

  function logBw(raw) {
    const kg = parseFloat(String(raw).replace(",", "."));
    if (!(kg > 25 && kg < 300)) { toast("Enter your weight in kg, e.g. 68.5"); return false; }
    const date = iso(effNow());
    store.bw = store.bw.filter((b) => b.date !== date);
    store.bw.push({ date, kg: Math.round(kg * 10) / 10 });
    store.bw.sort((a, b) => (a.date < b.date ? -1 : 1));
    save();
    toast("Weight saved");
    return true;
  }

  function importData() {
    const file = this.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (!d || typeof d.logs !== "object") throw new Error("bad");
        if (!confirm("Replace your current data with this backup?")) return;
        store = Object.assign(blank(), d);
        save();
        toast("Backup imported");
        render();
      } catch (e) { toast("That file is not a valid backup."); }
    };
    r.readAsText(file);
  }

  const progressActions = {
    saveBw() { if (logBw(document.getElementById("bwInput").value)) renderProgress(); },
    saveBwFood() { if (logBw(document.getElementById("foodBw").value)) renderFood(); },
    exportData() {
      const blob = new Blob([JSON.stringify(store, null, 1)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `gym-backup-${iso(new Date())}.json`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    },
    resetData() {
      if (!confirm("Delete ALL your logged sets, cardio and weights? This cannot be undone.")) return;
      store = blank();
      save();
      render();
      toast("All data cleared");
    },
  };

  /* ---------- Boot ---------- */
  render();
  if (timer && timer.startedAt) { keepAwake(true); runTimerLoop(); }
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
