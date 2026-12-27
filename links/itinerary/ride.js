// Shared behaviour for every itinerary. Reads RIDE from the ride's own .js file.
(() => {
  const days = RIDE.days;
  const LINKS = "https://sujayalaspure.github.io/links/";
  const INSTAGRAM = "https://www.instagram.com/heysujayy";
  const $ = (q) => document.querySelector(q);

  // What the visitor types is kept in this browser only.
  const KEY = "ride-" + RIDE.id;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const S = { start: "", done: {}, pack: {}, stays: {}, spent: [], emergency: {}, ...saved };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
  const line = (x) => (Array.isArray(x) ? link(x[1], x[0]) : esc(x));
  const text = (x) => (Array.isArray(x) ? x[0] : x);
  const list = (items) => `<ul class="list">${items.map((x) => `<li>${line(x)}</li>`).join("")}</ul>`;
  const card = (title, items) => (items && items.length ? `<section class="card"><h3>${title}</h3>${list(items)}</section>` : "");
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");

  // Dates
  const dateOf = (i) => {
    if (!S.start) return null;
    const [y, m, d] = S.start.split("-").map(Number);
    return new Date(y, m - 1, d + i);
  };
  const fmt = (d, o) => d.toLocaleDateString("en-IN", o);
  const isoOf = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  const todayIndex = () => days.findIndex((_, i) => S.start && isoOf(dateOf(i)) === isoOf(new Date()));

  // Sunset in Indian time, good to a few minutes on flat ground.
  const sunset = (d, [lat, lon]) => {
    const r = Math.PI / 180;
    const n = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
    const g = ((2 * Math.PI) / 365) * (n - 1 + 0.25);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g);
    const ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(lat * r) * Math.cos(dec)) - Math.tan(lat * r) * Math.tan(dec)) / r;
    const m = Math.round(720 - 4 * (lon - ha) - eq + 330);
    return `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;
  };

  // Scenery: drawn from the day's highest point, so a new ride needs no artwork.
  const LOOKS = {
    plains: { sky: ["#fbe3c4", "#fef7ec"], hills: ["#d9e3cd", "#abc7aa", "#6f9f83", "#3b6f59"], size: 16 },
    hills: { sky: ["#c5e4ee", "#f3fbf9"], hills: ["#c6e0d6", "#90bfab", "#4e8b75", "#1f5748"], size: 42 },
    mountains: { sky: ["#b3d6f5", "#eff7fd"], hills: ["#cbdcea", "#8db0c9", "#4b7d88", "#1d4c52"], size: 62 },
    snow: { sky: ["#a5cbf2", "#e6f2fd"], hills: ["#ffffff", "#b7cfe6", "#5d85ad", "#1c3f67"], size: 84 },
    dawn: { sky: ["#f9bd90", "#fdebd3"], hills: ["#ecc9b8", "#b893a3", "#6d6089", "#2f3661"], size: 52 },
  };
  // A small rider with a pannier, wheels resting on y = 0.
  const BIKE = '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="-8" cy="-4.4" r="3.6"/><circle cx="8.4" cy="-4.4" r="3.6"/><path d="M8.4-4.4 5-12.6 7.4-14M-8-4.4-1.5-6H3L5.4-10.4"/><path d="M-3.6-10.6-1.4-17 4.8-13.4M-3-10.4 2-9.6.8-5" stroke-width="2.5"/></g><path d="M-9.6-11.2H4.6L3-7H-4.4Z" fill="currentColor"/><rect x="-12" y="-13.6" width="6" height="5" rx="1" fill="currentColor"/><circle cx=".2" cy="-20.2" r="2.9" fill="currentColor"/>';
  const scene = (i) => {
    const d = days[i];
    const early = /^[34]:.*AM/.test((d.times || [[""]])[0][0]);
    const look = LOOKS[early ? "dawn" : d.high < 1000 ? "plains" : d.high < 7000 ? "hills" : d.high < 12000 ? "mountains" : "snow"];
    let seed = (i + 1) * 7919;
    // The bike moves left to right as the trip goes on, staying inside the part phones show.
    const bikeX = 190 + (260 * i) / Math.max(1, days.length - 1);
    let bike = "";
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const layers = look.hills.map((color, k) => {
      const base = 176 + k * 32;
      const size = look.size * (1 - k * 0.2);
      const count = 5 + k;
      const step = 660 / count;
      const y = Array.from({ length: count + 1 }, (_, n) => base - size * (n % 2 ? 0.45 + rand() * 0.55 : -0.1 - rand() * 0.3));
      const soft = step * (look.size > 80 && !k ? 0.24 : 0.45);
      let path = `M-10 ${y[0].toFixed()}`;
      for (let n = 1; n <= count; n++) {
        const x = n * step - 10;
        if (k === 3 && bikeX > x - step && bikeX <= x) {
          const p = (bikeX - x + step) / step, rise = y[n] - y[n - 1];
          const tilt = Math.atan((rise * 6 * p * (1 - p)) / step) * (180 / Math.PI);
          bike = `<g class="bike" color="${color}"><g transform="translate(${bikeX.toFixed(1)} ${(y[n - 1] + rise * p * p * (3 - 2 * p) + 0.6).toFixed(1)}) rotate(${tilt.toFixed(1)})">${BIKE}</g></g>`;
        }
        path += `C${(x - step + soft).toFixed()} ${y[n - 1].toFixed()} ${(x - soft).toFixed()} ${y[n].toFixed()} ${x.toFixed()} ${y[n].toFixed()}`;
      }
      return `<path d="${path}V360H-10Z" fill="${color}"/>`;
    });
    return `<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${look.sky[0]}"/><stop offset=".65" stop-color="${look.sky[1]}"/></linearGradient></defs><rect y="-600" width="640" height="900" fill="${look.sky[0]}"/><rect width="640" height="300" fill="url(#sky)"/>${layers.join("")}${bike}</svg>`;
  };

  // Page
  $("#page").innerHTML = `
    <div class="side">
      <header class="card hero">
        <img src="${RIDE.image}" alt="" width="200" height="190">
        <h1>${esc(RIDE.name)}</h1>
        <p>${esc(RIDE.route)}<br>${days.length} days, ${esc(RIDE.distance)}</p>
        <p class="muted">${esc(RIDE.about)}</p>
        ${RIDE.ridden ? `<p class="muted">Ridden by ${link(INSTAGRAM, "@heysujayy")}, ${esc(RIDE.ridden)}</p>` : ""}
        ${RIDE.map ? `<a class="btn light" href="${esc(RIDE.map)}" target="_blank" rel="noopener">Full route in Maps</a>` : ""}
      </header>
      <section class="card start">
        <label for="start">When do you start?</label>
        <p class="muted" id="range"></p>
        <div class="row"><input type="date" id="start"><button class="btn light" id="clear">Clear</button></div>
      </section>
      <details class="card all"><summary>All ${days.length} days</summary><nav id="all" aria-label="All days"></nav>${RIDE.shorter ? `<p class="muted">${esc(RIDE.shorter)}</p>` : ""}</details>
    </div>
    <main>
      <nav class="strip" id="strip" aria-label="Days"></nav>
      <div id="day"></div>
      <h2>Before you go</h2>
      <details class="card"><summary>Packing list <small id="packed"></small></summary><div id="packing"></div></details>
      ${RIDE.prepare.map((p) => `<details class="card"><summary>${esc(p.title)}</summary>${list(p.items)}</details>`).join("")}
      <details class="card"><summary>Riding rules</summary>${list(RIDE.rules)}</details>
      <h2>Your trip</h2>
      <p class="muted" style="padding:0 8px 4px">What you type here stays in this browser.</p>
      <details class="card"><summary>Stays <small id="booked"></small></summary><div id="stays"></div></details>
      <details class="card"><summary>Expenses <small id="total"></small></summary>
        <form class="money" id="money"><select aria-label="Spent on"><option>Fuel</option><option>Food</option><option>Stay</option><option>Permit or ferry</option><option>Other</option></select><input type="number" min="1" step="any" required inputmode="decimal" placeholder="₹" aria-label="Amount in rupees"><button class="btn">Add</button></form>
        <ul class="spent" id="spent"></ul></details>
      <details class="card"><summary>Emergency card</summary><div class="form" id="emergency">
        <div class="pair"><a class="btn" href="tel:112">Call 112</a><a class="btn light" href="tel:108">Ambulance 108</a></div>
        <input data-k="blood" placeholder="Blood group" aria-label="Blood group"><input data-k="name" placeholder="Contact name" aria-label="Contact name"><input data-k="phone" type="tel" placeholder="Contact phone" aria-label="Contact phone"><input data-k="insurance" placeholder="Insurance or policy number" aria-label="Insurance or policy number">
        <a class="btn light" id="contact" hidden></a></div></details>
      <details class="card"><summary>Save or print</summary><div class="form">
        ${RIDE.offline ? "<p>This is your offline copy.</p>" : '<p class="muted">The saved page opens without signal. Map links still need Google Maps.</p><button class="btn" id="download">Save for offline</button>'}
        <button class="btn light" id="printAll">Print all days</button><p id="saveNote" role="status"></p></div></details>
    </main>
    <footer>${link(INSTAGRAM, "© Sujay Alaspure")} · <a href="${LINKS}">All my links</a></footer>`;

  let now = 0;
  const weather = {};

  function drawStrip() {
    $("#strip").innerHTML = days.map((d, i) => {
      const t = dateOf(i);
      const label = `Day ${i + 1}, ${esc(d.title)}${S.done[i] ? ", done" : ""}`;
      return `<button data-i="${i}" class="${S.done[i] ? "done" : ""}" aria-label="${label}" ${i === now ? 'aria-current="true"' : ""}>${t ? fmt(t, { weekday: "short" }) : "Day"}<b>${t ? t.getDate() : i + 1}</b></button>`;
    }).join("");
    const strip = $("#strip"), on = strip.children[now];
    strip.scrollLeft = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2;
    $("#all").innerHTML = days.map((d, i) => `<a href="#day-${i + 1}" ${i === now ? 'aria-current="true"' : ""}><b>${i + 1}</b><span>${esc(d.title)}</span><i>${d.km} km</i></a>`).join("");
    $("#range").textContent = S.start ? `${fmt(dateOf(0), { day: "numeric", month: "long" })} to ${fmt(dateOf(days.length - 1), { day: "numeric", month: "long", year: "numeric" })}` : "Every day moves to match.";
    $("#start").value = S.start;
    $("#clear").hidden = !S.start;
  }

  function drawDay() {
    const d = days[now], t = dateOf(now);
    const times = (d.times || []).map(([h, p]) => `<li><b class="${h ? "" : "halt"}">${h || "Halt"}</b><span>${esc(p)}</span></li>`).join("");
    const step = (i, word) => (days[i] ? `<button data-go="${i}"><small>${word}, day ${i + 1}</small>${esc(days[i].title)}</button>` : "");
    $("#day").innerHTML = `
      <article class="card today">
        <div class="scene">${scene(now)}<div><p>Day ${now + 1}${t ? ", " + fmt(t, { weekday: "long", day: "numeric", month: "long" }) : ""}</p><h2 id="title">${esc(d.title)}</h2><p>${d.km} km, ${esc(d.time)}${t ? `<br>Sunset ${sunset(t, d.at)}` : ""}<span id="weather"></span></p></div></div>
        <div class="body">
          ${d.warning ? `<div class="warn"><b>${esc(d.warning[0])}</b>${esc(d.warning[1])}</div>` : ""}
          <ul class="times">${times}</ul>
          ${d.via ? `<p class="via"><b>Route</b> ${esc(d.via)}</p>` : ""}
          <div class="acts"><a class="btn" href="${esc(d.map)}" target="_blank" rel="noopener">Open route in Maps</a><a class="btn light" id="share" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(message(now))}">Share on WhatsApp</a>
          <label class="check"><input type="checkbox" id="done" ${S.done[now] ? "checked" : ""}>Day done</label></div>
        </div>
      </article>
      <div class="pair">${card("Fuel", d.fuel)}${card("Sleep in " + esc(d.sleepIn), d.sleep)}</div>
      ${d.see ? `<section class="card"><h3>Stop and see</h3><ul class="list">${d.see.map(([n, w, u]) => `<li>${link(u, n)}${w ? `<span>${esc(w)}</span>` : ""}</li>`).join("")}</ul></section>` : ""}
      ${card("Take care", d.watch)}${card("Eat", d.eat)}${card("Good to know", d.tips)}${card("Plan B", d.planB)}
      <div class="nav">${step(now - 1, "Back")}${step(now + 1, "Next")}</div>`;
    showWeather(now, t, d);
  }

  // Forecasts only exist for the next two weeks. No signal, no line.
  async function showWeather(i, t, d) {
    if (!t) return;
    const away = (t - new Date().setHours(0, 0, 0, 0)) / 864e5;
    if (away < 0 || away > 14) return;
    const day = isoOf(t), key = i + day;
    try {
      weather[key] = weather[key] || (await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${d.at[0]}&longitude=${d.at[1]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&start_date=${day}&end_date=${day}`)).json()).daily;
      const w = weather[key];
      if (i === now && $("#weather")) $("#weather").textContent = `, ${Math.round(w.temperature_2m_min[0])} to ${Math.round(w.temperature_2m_max[0])}°C, ${w.precipitation_probability_max[0]}% rain`;
    } catch (e) {}
  }

  function message(i) {
    const d = days[i], t = dateOf(i);
    return [`${RIDE.name}, day ${i + 1}${t ? ` (${fmt(t, { day: "numeric", month: "short" })})` : ""}`, `${d.title}, ${d.km} km`, "",
      ...(d.times || []).map(([h, p]) => `${h || "Halt"}: ${p}`), "", `Map: ${d.map}`, "",
      `Sleep in ${d.sleepIn}:`, ...(d.sleep || []).map((x) => "- " + text(x) + (Array.isArray(x) ? ` ${x[1]}` : "")), "",
      `Full plan: ${LINKS}itinerary/${RIDE.id}.html#day-${i + 1}`, INSTAGRAM].join("\n");
  }

  function go(i, scroll) {
    now = Math.max(0, Math.min(days.length - 1, i));
    history.replaceState(null, "", "#day-" + (now + 1));
    drawStrip();
    drawDay();
    if (scroll) {
      const top = $("#day").getBoundingClientRect().top + scrollY - 88;
      scrollTo({ top, behavior: "instant" });
    }
  }
  const fromHash = () => { const m = /^#day-(\d+)$/.exec(location.hash); return m ? m[1] - 1 : -1; };

  $("#strip").onclick = (e) => { const b = e.target.closest("button"); if (b) { go(+b.dataset.i, scrollY > $("#strip").offsetTop); $("#strip").children[now].focus({ preventScroll: true }); } };
  $("#day").onclick = (e) => { const b = e.target.closest("[data-go]"); if (b) go(+b.dataset.go, true); };
  $("#day").onchange = (e) => { if (e.target.id === "done") { S.done[now] = e.target.checked; save(); drawStrip(); } };
  $("#all").onclick = (e) => { const a = e.target.closest("a"); if (a) { e.preventDefault(); go(a.hash.slice(5) - 1, true); } };
  $("#start").onchange = (e) => { S.start = e.target.value; save(); drawStrip(); drawDay(); drawStays(); };
  $("#clear").onclick = () => { S.start = ""; save(); drawStrip(); drawDay(); drawStays(); $("#start").focus(); };
  addEventListener("hashchange", () => { if (fromHash() >= 0) go(fromHash(), true); });

  // Packing
  const items = Object.values(RIDE.packing).flat();
  $("#packing").innerHTML = Object.entries(RIDE.packing).map(([g, l]) => `<div class="group"><h3>${esc(g)}</h3>${l.map((x) => `<label class="check"><input type="checkbox" value="${esc(x)}" ${S.pack[x] ? "checked" : ""}><span>${esc(x)}</span></label>`).join("")}</div>`).join("");
  const packed = () => ($("#packed").textContent = `${items.filter((x) => S.pack[x]).length} of ${items.length}`);
  $("#packing").onchange = (e) => { S.pack[e.target.value] = e.target.checked; save(); packed(); };
  packed();

  // Stays
  function drawStays() {
    $("#stays").innerHTML = days.slice(0, -1).map((d, i) => {
      const s = S.stays[i] || {}, t = dateOf(i), at = esc(d.sleepIn);
      return `<div class="stay" data-i="${i}"><label class="check"><input type="checkbox" data-k="on" ${s.on ? "checked" : ""}><span><b>${at}</b>, ${t ? fmt(t, { day: "numeric", month: "short" }) : "day " + (i + 1)}</span></label><div class="row"><input data-k="name" placeholder="Stay name" aria-label="Stay name, ${at}, day ${i + 1}" value="${esc(s.name || "")}"><input data-k="phone" type="tel" placeholder="Phone" aria-label="Phone, ${at}, day ${i + 1}" value="${esc(s.phone || "")}"></div></div>`;
    }).join("");
    booked();
  }
  const booked = () => ($("#booked").textContent = `${days.slice(0, -1).filter((_, i) => (S.stays[i] || {}).on).length} of ${days.length - 1} booked`);
  $("#stays").oninput = (e) => {
    const i = e.target.closest(".stay").dataset.i, k = e.target.dataset.k;
    (S.stays[i] = S.stays[i] || {})[k] = k === "on" ? e.target.checked : e.target.value;
    save(); booked();
  };
  drawStays();

  // Expenses
  function drawMoney() {
    $("#total").textContent = rupees(S.spent.reduce((a, x) => a + x.amount, 0));
    $("#spent").innerHTML = S.spent.map((x, i) => `<li>${esc(x.on)}<b>${rupees(x.amount)}</b><button data-i="${i}" aria-label="Remove ${esc(x.on)} ${rupees(x.amount)}">Remove</button></li>`).join("");
  }
  $("#money").onsubmit = (e) => {
    e.preventDefault();
    const [on, amount] = e.target.elements;
    if (!(+amount.value > 0)) return;
    S.spent.push({ on: on.value, amount: +amount.value });
    amount.value = ""; save(); drawMoney();
  };
  $("#spent").onclick = (e) => { if (e.target.dataset.i) { S.spent.splice(e.target.dataset.i, 1); save(); drawMoney(); } };
  drawMoney();

  // Emergency card
  function contact() {
    const c = $("#contact"), p = (S.emergency.phone || "").replace(/[^\d+]/g, "");
    c.hidden = !p;
    c.href = "tel:" + p;
    c.textContent = "Call " + (S.emergency.name || "my contact");
  }
  document.querySelectorAll("#emergency [data-k]").forEach((x) => {
    x.value = S.emergency[x.dataset.k] || "";
    x.oninput = () => { S.emergency[x.dataset.k] = x.value; save(); contact(); };
  });
  contact();

  // One self-contained file: the page with its style, data, script and picture folded in.
  if ($("#download")) $("#download").onclick = async () => {
    const note = $("#saveNote");
    const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r; };
    try {
      let html = await (await get(location.pathname)).text();
      const blob = await (await get(RIDE.image)).blob();
      const image = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); });
      const css = await (await get("ride.css")).text();
      html = html.replace('<link rel="stylesheet" href="ride.css">', () => `<style>${css}</style>`);
      for (const [tag, src] of [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]) {
        const js = await (await get(src)).text();
        const extra = src === "ride.js" ? `RIDE.offline = true; RIDE.image = "${image}";\n` : "";
        html = html.replace(tag, () => `<script>${extra}${js}<\/script>`);
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
      a.download = RIDE.id + ".html";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      note.textContent = "Saved. Open it once before you leave to check it.";
    } catch (e) {
      note.textContent = "Couldn't save it. Check your connection and try again.";
    }
  };

  addEventListener("beforeprint", () => {
    const row = (name, l) => (l && l.length ? `<p><b>${name}:</b> ${l.map((x) => esc(text(x))).join(". ")}</p>` : "");
    $("#print").innerHTML = `<h1>${esc(RIDE.name)}</h1>` + days.map((d, i) => {
      const t = dateOf(i);
      return `<section><h2>Day ${i + 1}: ${esc(d.title)}</h2><p>${t ? fmt(t, { weekday: "short", day: "numeric", month: "short" }) + ", " : ""}${d.km} km, ${esc(d.time)}</p>${d.warning ? row("Warning", [d.warning[1]]) : ""}${row("Route", d.via && [d.via])}${row("Stops", (d.times || []).map(([h, p]) => (h ? h + " " : "") + p))}${row("Fuel", d.fuel)}${row("Sleep", d.sleep)}${row("Eat", d.eat)}${row("Take care", d.watch)}${row("Good to know", d.tips)}${row("Plan B", d.planB)}</section>`;
    }).join("");
  });
  $("#printAll").onclick = () => print();

  if (matchMedia("(min-width: 1000px)").matches) $(".all").open = true;
  now = Math.min(days.length - 1, Math.max(0, fromHash() >= 0 ? fromHash() : todayIndex()));
  drawStrip();
  drawDay();
  if (fromHash() >= 0) go(now, true);
})();
