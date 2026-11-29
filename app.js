const $ = s => document.querySelector(s), V = $("#view");
const rs = n => "Rs " + Math.round(n || 0).toLocaleString("en-PK");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const today = () => new Date().toISOString().slice(0, 10);
let T = localStorage.getItem("zk_token"), D, S, page = "dashboard", charts = [], mode = "login";

async function api(path, method = "GET", body) {
  const r = await fetch("/api/" + path, {method, headers: {"Content-Type": "application/json", "X-Token": T || ""}, body: body && JSON.stringify(body)});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { if (r.status === 401) logout(); throw new Error(j.error || "Something went wrong."); }
  return j;
}
function toast(m) { const t = $("#toast"); t.textContent = tr(m); t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2200); }
function logout() { localStorage.removeItem("zk_token"); T = null; $("#app").hidden = true; $("#auth").hidden = false; }

/* ---------- auth ---------- */
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("on", x === b));
  $("#authForm").classList.toggle("mode-reg", mode === "register"); $("#authBtn").textContent = mode === "login" ? "Log in" : "Create account"; walk($("#authForm"));
});
$("#authForm").onsubmit = async e => {
  e.preventDefault(); $("#authErr").textContent = "";
  try { const j = await api(mode, "POST", Object.fromEntries(new FormData(e.target))); T = j.token; localStorage.setItem("zk_token", T); start(); }
  catch (x) { $("#authErr").textContent = tr(x.message); }
};
$("#logout").onclick = logout;
$("#theme").onclick = () => { const d = document.documentElement, dark = d.dataset.theme !== "dark"; d.dataset.theme = dark ? "dark" : "light"; $("#theme").textContent = dark ? "Light mode" : "Dark mode"; walk($("#theme")); render(); };

/* ---------- page config ---------- */
const CATS = ["Food","Rent","Bills","Transport","Education","Health","Family","Fun","Other"];
const PAGES = {
  dashboard: {t: "Dashboard"}, zakat: {t: "Zakat"},
  assets: {t: "Assets", sub: "Enter gold and silver in grams. Everything else in rupees.", coll: "assets",
    f: [["type","Type",["Cash","Bank","Gold","Silver","Shares/funds","Business inventory","Property for trade"]],["amount","Amount","number"],["note","Note","text"]], cols: ["type","amount","note"]},
  income: {t: "Income", coll: "income", f: [["category","Source",["Salary","Business","Other"]],["amount","Amount","number"],["date","Date","date"]], cols: ["category","amount","date"]},
  expenses: {t: "Expenses", coll: "expenses", f: [["category","Category",CATS],["amount","Amount","number"],["date","Date","date"]], cols: ["category","amount","date"]},
  goals: {t: "Goals", coll: "goals"},
  loans: {t: "Loans", sub: "Money owed to you counts toward zakat. Money you owe is subtracted.", coll: "loans", del: "Settle",
    f: [["kind","Type",[["owed_to_me","Owed to me"],["i_owe","I owe"]]],["person","Person","text"],["amount","Amount","number"],["due","Due date","date"]], cols: ["kind","person","amount","due"]},
  giving: {t: "Giving", sub: "Zakat entries reduce what you still owe on the Zakat page.", coll: "giving",
    f: [["type","Type",["Zakat","Sadaqah","Fidya","Kaffara","Fitrana"]],["amount","Amount","number"],["to","Given to","text"],["date","Date","date"]], cols: ["type","amount","to","date"]},
};
$("#nav").innerHTML = Object.entries(PAGES).map(([k, p]) => `<button data-p="${k}">${p.t}</button>`).join("");
$("#nav").onclick = e => { if (e.target.dataset.p) { page = e.target.dataset.p; render(); } };

/* ---------- rendering ---------- */
async function start() {
  try { const j = await api("data"); D = j.data; S = j.summary; } catch { return; }
  $("#auth").hidden = true; $("#app").hidden = false; $("#who").textContent = D.name + " · " + D.fiqh; render();
}
async function reload() { const j = await api("data"); D = j.data; S = j.summary; render(); }
function render() {
  if (!D) return; charts.forEach(c => c.destroy()); charts = [];
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.p === page));
  const p = PAGES[page];
  V.innerHTML = `<h2>${p.t}</h2><p class="sub">${p.sub || ""}</p>` + ({dashboard: dash, zakat: zakatPage, goals: goalsPage}[page] || (() => crud(p)))();
  bind(p); walk(V); document.querySelectorAll("[data-v]").forEach(count);
}
function cell(c, x) {
  if (c === "amount") return x.type === "Gold" || x.type === "Silver" ? x.amount + " g" : rs(x.amount);
  if (c === "kind") return x.kind === "owed_to_me" ? "Owed to me" : "I owe";
  return esc(x[c]);
}
function crud(p) {
  const inputs = p.f.map(([k, l, t]) => `<label>${l}` + (Array.isArray(t)
    ? `<select name="${k}">${t.map(o => Array.isArray(o) ? `<option value="${o[0]}">${o[1]}</option>` : `<option value="${o}">${o}</option>`).join("")}</select>`
    : `<input name="${k}" type="${t}" ${t === "number" ? 'step="any" min="0"' : ""} ${t === "date" ? `value="${today()}"` : ""} ${k !== "note" ? "required" : ""}>`) + "</label>").join("");
  const rows = D[p.coll].slice().reverse().map(x => `<tr>${p.cols.map(c => `<td class="${c === "amount" ? "num" : ""}">${cell(c, x)}</td>`).join("")}<td class="num"><button class="link" data-del="${x.id}">${p.del || "Remove"}</button></td></tr>`).join("")
    || `<tr><td colspan="9" class="empty">Nothing here yet. Add your first entry above.</td></tr>`;
  return `<form class="form panel" id="addForm">${inputs}<button class="btn">Add</button></form>
  <div class="panel"><table><tr>${p.cols.map(c => `<th class="${c === "amount" ? "num" : ""}">${c[0].toUpperCase() + c.slice(1)}</th>`).join("")}<th></th></tr>${rows}</table></div>`;
}
function bind(p) {
  const f = $("#addForm");
  if (f) f.onsubmit = async e => { e.preventDefault(); try { await api(p.coll, "POST", Object.fromEntries(new FormData(f))); toast("Saved"); reload(); } catch (x) { toast(x.message); } };
  V.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => { await api(`${p.coll}/${b.dataset.del}`, "DELETE"); reload(); });
  const s = $("#sample"); if (s) s.onclick = async () => { await api("sample", "POST"); reload(); };
  const r = $("#rates"); if (r) r.onsubmit = async e => { e.preventDefault(); try { await api("rates", "PUT", Object.fromEntries(new FormData(r))); toast("Rates saved"); reload(); } catch (x) { toast(x.message); } };
  V.querySelectorAll("[data-sav]").forEach(b => b.onclick = async () => { const v = b.previousElementSibling.value; try { await api("goals/" + b.dataset.sav, "PATCH", {add: v}); reload(); } catch (x) { toast(x.message); } });
  V.querySelectorAll("[data-mo]").forEach(i => i.oninput = () => { const g = D.goals.find(x => x.id === i.dataset.mo); i.nextElementSibling.textContent = i.value > 0 ? rs(Math.max(g.target - g.saved, 0) / i.value) + L(" per month", " ماہانہ") : ""; });
}
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
function dash() {
  const empty = !D.assets.length && !D.income.length;
  const nz = new Date(S.next_zakat).toLocaleDateString(LANG === "ur" ? "ur-PK" : "en-GB", {day: "numeric", month: "long", year: "numeric"});
  setTimeout(draw, 0);
  return `<div class="hero"><h2>${L("Assalamu alaikum, ", "السلام علیکم، ")}${esc(D.name.split(" ")[0])}</h2><p>${L("Your next zakat date is ", "آپ کی اگلی زکوٰۃ کی تاریخ ")}${nz}${L(".", "۔")}</p></div>
  ${empty ? `<div class="panel" style="margin-bottom:18px">Your dashboard is empty. Add an asset to begin, or <button class="link" id="sample">load sample data</button> to see how it looks.</div>` : ""}
  <div class="tiles">${[["Net worth", S.net], ["Zakat due", S.zakat], ["Still to pay", S.remaining], ["Saved this period", S.income - S.expenses], ["Given", S.given]].map(([l, v]) => `<div class="tile"><small>${l}</small><span class="big" data-v="${v}">${rs(v)}</span></div>`).join("")}</div>
  <div class="grid2"><div class="panel"><h3>Barakah score</h3><div class="ring" style="--p:${S.score}"><span>${S.score}</span></div><p class="note" style="text-align:center">Savings rate 40, zakat paid 30, goals 30</p></div>
  <div class="panel"><h3>Coming up</h3>${upcoming()}</div></div>
  <div class="grid2"><div class="panel"><h3>Where your wealth sits</h3><canvas id="c1" height="200"></canvas></div><div class="panel"><h3>Income and expenses by month</h3><canvas id="c2" height="200"></canvas></div></div>`;
}
function upcoming() {
  const items = [{d: S.next_zakat, t: tr("Zakat date")}, ...D.loans.filter(l => l.due).map(l => ({d: l.due, t: `${l.kind === "i_owe" ? L("Pay", "ادا کریں:") : L("Collect from", "وصول کریں:")} ${l.person}`}))].sort((a, b) => a.d.localeCompare(b.d));
  return items.map(i => { const days = Math.round((new Date(i.d) - new Date(today())) / 864e5);
    return `<div class="due"><span>${esc(i.t)}</span><span class="${days < 0 ? "red" : days <= 7 ? "amber" : ""}">${days < 0 ? L("Overdue", "گزر چکا") : days === 0 ? L("Today", "آج") : L("in " + days + " days", days + " دن میں")}</span></div>`; }).join("");
}
function draw() {
  if (page !== "dashboard" || !window.Chart) return;
  const k = Object.keys(S.by_type); if (!$("#c1")) return;
  charts.push(new Chart($("#c1"), {type: "doughnut", data: {labels: k.map(tr), datasets: [{data: k.map(x => S.by_type[x]), backgroundColor: ["#0b5d45","#b88a2a","#3fbf93","#d9aa4a","#6b8f7e","#8c6d1f","#9fc9b4"], borderColor: css("--panel")}]}, options: {plugins: {legend: {position: "right", labels: {color: css("--ink")}}}}}));
  const m = {}; D.income.forEach(i => (m[i.date.slice(0, 7)] ||= [0, 0])[0] += i.amount); D.expenses.forEach(i => (m[i.date.slice(0, 7)] ||= [0, 0])[1] += i.amount);
  const ms = Object.keys(m).sort();
  charts.push(new Chart($("#c2"), {type: "bar", data: {labels: ms, datasets: [{label: tr("Income"), data: ms.map(x => m[x][0]), backgroundColor: css("--em")}, {label: tr("Expenses"), data: ms.map(x => m[x][1]), backgroundColor: css("--gold")}]}, options: {scales: {x: {ticks: {color: css("--mute")}}, y: {ticks: {color: css("--mute")}}}, plugins: {legend: {labels: {color: css("--ink")}}}}}));
}
function zakatPage() {
  const ok = S.zakat > 0, r = D.rates;
  return `<form class="form panel" id="rates"><label>Gold rate per gram (Rs)<input name="gold" type="number" step="any" min="0" value="${r.gold}" required></label><label>Silver rate per gram (Rs)<input name="silver" type="number" step="any" min="0" value="${r.silver}" required></label><button class="btn">Save rates</button></form>
  <div class="grid2"><div class="panel"><h3>How we got this</h3><table>${[["Assets", S.assets], ["Money owed to you", S.owed], ["Money you owe", -S.debt]].map(([l, v]) => `<tr><td>${l}</td><td class="num">${rs(v)}</td></tr>`).join("")}<tr class="total"><td>Net wealth</td><td class="num">${rs(S.net)}</td></tr><tr><td>Nisab (612.36 g silver)</td><td class="num">${rs(S.nisab)}</td></tr></table></div>
  <div class="panel"><h3>Zakat due</h3><div class="result">${rs(S.zakat)}</div><p>${!S.nisab ? L("Enter the silver rate to check nisab.", "نصاب جانچنے کے لیے چاندی کا ریٹ لکھیں۔") : ok ? L("Your net wealth is at or above nisab, so 2.5% is due.", "آپ کی خالص دولت نصاب کے برابر یا زیادہ ہے، اس لیے 2.5 فیصد واجب ہے۔") : L("Your net wealth is below nisab, so no zakat is due.", "آپ کی خالص دولت نصاب سے کم ہے، اس لیے زکوٰۃ واجب نہیں۔")}</p><table><tr><td>Paid so far</td><td class="num">${rs(S.paid)}</td></tr><tr class="total"><td>Still to pay</td><td class="num">${rs(S.remaining)}</td></tr></table></div></div>
  <p class="note">${L("This is a guide, not a fatwa. Rulings differ between schools (" + D.fiqh + " selected). Please confirm with a qualified scholar.", "یہ رہنمائی ہے، فتویٰ نہیں۔ مسالک میں احکام مختلف ہو سکتے ہیں (منتخب: " + tr(D.fiqh) + ")۔ براہِ کرم کسی مستند عالم سے تصدیق کریں۔")}</p>`;
}
function goalsPage() {
  const form = crud({coll: "goals", f: [["name","Goal",["Hajj","Umrah","Qurbani","Emergency fund","House","Education","Custom"]],["target","Target","number"],["saved","Saved so far","number"]], cols: []}).split('<div class="panel">')[0];
  return form + (D.goals.map(g => { const p = Math.min(g.saved / g.target * 100, 100);
    return `<div class="panel goal"><h3>${esc(g.name)} <small style="font-weight:400;color:var(--mute)">${rs(g.saved)} / ${rs(g.target)}</small></h3><div class="bar"><i style="width:${p}%"></i></div>${Math.round(p)}% ${L("saved", "محفوظ")}
    <div class="row2"><input type="number" min="0" placeholder="${L("Add savings", "بچت لکھیں")}"><button class="btn" data-sav="${g.id}">Add savings</button><input type="number" min="1" placeholder="${L("Months", "مہینے")}" data-mo="${g.id}"><span class="note" style="align-self:center"></span><button class="link" style="margin-inline-start:auto" data-del="${g.id}">Remove</button></div></div>`; }).join("")
    || `<div class="panel empty">No goals yet. Set a target for Hajj, an emergency fund or anything else.</div>`);
}
page = "dashboard"; if (T) start();

/* count-up and password toggle */
function count(el) {
  const v = +el.dataset.v; if (!v || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const t0 = performance.now();
  (function f(t) { const k = Math.min((t - t0) / 900, 1); el.textContent = rs(v * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
}
$("#showpw").onclick = () => { const i = document.querySelector("[name=password]"), h = i.type === "password"; i.type = h ? "text" : "password"; $("#showpw").textContent = h ? "Hide" : "Show"; walk($("#showpw")); };
window.afterLang = () => { if (D) render(); };
setLang(LANG);

/* forgot and reset password */
const BT = {login: "Log in", register: "Create account", forgot: "Send reset link", reset: "Set new password"};
function setMode(m) {
  mode = m; const f = $("#authForm"), er = $("#authErr");
  f.dataset.m = m; f.classList.toggle("mode-reg", m === "register");
  document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("on", x.dataset.mode === m));
  $("#authBtn").textContent = BT[m]; er.textContent = ""; er.classList.remove("ok"); walk(f);
}
document.querySelectorAll(".tabs button").forEach(b => b.onclick = () => setMode(b.dataset.mode));
$("#forgot").onclick = () => setMode("forgot");
$("#back").onclick = () => { history.replaceState(null, "", "/app"); setMode("login"); };
const RT = new URLSearchParams(location.search).get("reset");
$("#authForm").onsubmit = async e => {
  e.preventDefault(); const er = $("#authErr"), btn = $("#authBtn"), b = Object.fromEntries(new FormData(e.target));
  er.textContent = ""; er.classList.remove("ok"); btn.disabled = true;
  try {
    if (mode === "forgot") {
      await api("forgot", "POST", {email: b.email});
      er.textContent = L("If that email has an account, a reset link is on its way.", "اگر اس ای میل پر اکاؤنٹ ہے تو ری سیٹ لنک بھیج دیا گیا ہے۔"); er.classList.add("ok");
    } else {
      const j = await api(mode, "POST", mode === "reset" ? {token: RT, password: b.password} : b);
      T = j.token; localStorage.setItem("zk_token", T); history.replaceState(null, "", "/app"); start();
    }
  } catch (x) { er.textContent = tr(x.message); } finally { btn.disabled = false; }
};
if (RT) setMode("reset");
