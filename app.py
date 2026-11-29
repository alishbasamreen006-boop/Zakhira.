"""Zakhira backend: Flask API + static site. Run: python app.py"""
import json, os, hashlib, secrets, threading, time, smtplib, ssl
from email.message import EmailMessage
from datetime import date, timedelta
from functools import wraps
from flask import Flask, request, jsonify, send_from_directory

# Settings can live in a file named .env next to app.py (one KEY=value per line)
if os.path.exists(".env"):
    for line in open(".env", encoding="utf-8"):
        if "=" in line and not line.strip().startswith("#"):
            k, v = line.split("=", 1); os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))

app = Flask(__name__, static_folder="static")
app.config["SEND_FILE_MAX_AGE_DEFAULT"] = 0   # always fetch the newest page, never a stale cached copy
DB, LOCK = "db.json", threading.Lock()
FIELDS = {"assets": ("type", "amount", "note"), "loans": ("kind", "person", "amount", "due"),
          "income": ("category", "amount", "date"), "expenses": ("category", "amount", "date"),
          "goals": ("name", "target", "saved"), "giving": ("type", "amount", "to", "date")}
NUMS = {"amount", "target", "saved"}
NEEDS = {"Food", "Rent", "Bills", "Transport", "Education", "Health"}

def load():
    d = json.load(open(DB)) if os.path.exists(DB) else {}
    d.setdefault("users", {}); d.setdefault("tokens", {})
    return d

def save(d):
    json.dump(d, open(DB, "w"), indent=1)

def pw_hash(pw, salt):
    return hashlib.pbkdf2_hmac("sha256", pw.encode(), bytes.fromhex(salt), 200_000).hex()

def auth(fn):
    @wraps(fn)
    def wrap(*a, **k):
        with LOCK:
            db = load()
            u = db["users"].get(db["tokens"].get(request.headers.get("X-Token", ""), ""))
            if not u:
                return jsonify(error="Please log in again."), 401
            res = fn(u, *a, **k)
            save(db)
            return res
    return wrap

def next_zakat(iso):
    try: d = date.fromisoformat(iso)
    except ValueError: d = date.today()
    while d < date.today(): d += timedelta(days=354)   # Hijri year
    return d.isoformat()

def summary(u):
    r = u["rates"]; by = {}
    for a in u["assets"]:
        v = a["amount"] * (r["gold"] if a["type"] == "Gold" else r["silver"] if a["type"] == "Silver" else 1)
        by[a["type"]] = by.get(a["type"], 0) + v
    assets = sum(by.values())
    owed = sum(l["amount"] for l in u["loans"] if l["kind"] == "owed_to_me")
    debt = sum(l["amount"] for l in u["loans"] if l["kind"] == "i_owe")
    if owed: by["Owed to me"] = owed
    net = assets + owed - debt
    nisab = 612.36 * r["silver"]
    zakat = round(net * 0.025) if nisab and net >= nisab else 0
    paid = sum(g["amount"] for g in u["giving"] if g["type"] == "Zakat")
    inc = sum(i["amount"] for i in u["income"]); exp = sum(e["amount"] for e in u["expenses"])
    save_rate = min(max((inc - exp) / inc, 0) / 0.2, 1) if inc else 0
    zscore = 1 if not zakat else min(paid / zakat, 1)
    gscore = sum(min(g["saved"] / g["target"], 1) for g in u["goals"]) / len(u["goals"]) if u["goals"] else 0
    return dict(assets=assets, owed=owed, debt=debt, net=net, nisab=nisab, zakat=zakat, paid=paid,
                remaining=max(zakat - paid, 0), by_type=by, income=inc, expenses=exp,
                given=sum(g["amount"] for g in u["giving"]), next_zakat=next_zakat(u["zakat_date"]),
                score=round(save_rate * 40 + zscore * 30 + gscore * 30),
                needs=sum(e["amount"] for e in u["expenses"] if e["category"] in NEEDS))

@app.get("/")
def landing(): return send_from_directory("static", "landing.html")

@app.get("/app")
def home(): return send_from_directory("static", "index.html")

@app.post("/api/register")
def register():
    b = request.get_json(force=True); email = b.get("email", "").strip().lower()
    if "@" not in email or len(b.get("password", "")) < 6:
        return jsonify(error="Enter a valid email and a password of 6 or more characters."), 400
    with LOCK:
        db = load()
        if email in db["users"]: return jsonify(error="This email is already registered."), 400
        salt = secrets.token_hex(16)
        db["users"][email] = blank(email, b.get("name", "Friend"), salt, pw_hash(b["password"], salt),
                                   b.get("fiqh", "Hanafi"), b.get("zakat_date"))
        tok = secrets.token_hex(24); db["tokens"][tok] = email; save(db)
    return jsonify(token=tok)

@app.post("/api/login")
def login():
    b = request.get_json(force=True)
    with LOCK:
        db = load(); u = db["users"].get(b.get("email", "").strip().lower())
        if not u or pw_hash(b.get("password", ""), u["salt"]) != u["hash"]:
            return jsonify(error="Email or password is not correct."), 400
        tok = secrets.token_hex(24); db["tokens"][tok] = u["email"]; save(db)
    return jsonify(token=tok)

@app.get("/api/data")
@auth
def data(u):
    return jsonify(data={k: v for k, v in u.items() if k not in ("salt", "hash")}, summary=summary(u))

@app.put("/api/rates")
@auth
def rates(u):
    b = request.get_json(force=True)
    try: u["rates"] = dict(gold=max(float(b["gold"]), 0), silver=max(float(b["silver"]), 0))
    except (KeyError, ValueError): return jsonify(error="Enter both rates as numbers."), 400
    return jsonify(ok=True)

@app.post("/api/sample")
@auth
def sample(u):
    t = date.today(); iso = lambda n: (t - timedelta(days=n)).isoformat()
    u["rates"] = dict(gold=21000, silver=260)
    u["assets"] = [dict(id=secrets.token_hex(4), type=a, amount=v, note=n) for a, v, n in
        [("Cash", 80000, "Home"), ("Bank", 450000, "Savings account"), ("Gold", 40, "Wedding jewellery"), ("Shares/funds", 200000, "Islamic fund")]]
    u["income"] = [dict(id=secrets.token_hex(4), category="Salary", amount=180000, date=iso(n)) for n in (5, 35, 65)]
    u["expenses"] = [dict(id=secrets.token_hex(4), category=c, amount=a, date=iso(n)) for c, a, n in
        [("Rent", 50000, 4), ("Food", 30000, 6), ("Bills", 15000, 8), ("Fun", 12000, 10), ("Rent", 50000, 34), ("Food", 28000, 36), ("Rent", 50000, 64)]]
    u["goals"] = [dict(id=secrets.token_hex(4), name="Hajj", target=1500000, saved=400000),
                  dict(id=secrets.token_hex(4), name="Emergency fund", target=500000, saved=250000)]
    u["giving"] = [dict(id=secrets.token_hex(4), type="Zakat", amount=20000, to="Local madrasa", date=iso(20))]
    return jsonify(ok=True)

@app.post("/api/<coll>")
@auth
def add(u, coll):
    if coll not in FIELDS: return jsonify(error="Unknown section."), 404
    b = request.get_json(force=True); item = {"id": secrets.token_hex(4)}
    for k in FIELDS[coll]:
        v = b.get(k, "")
        if k in NUMS:
            try: v = float(v)
            except (TypeError, ValueError): return jsonify(error="Amounts must be numbers."), 400
            if v < 0 or (v == 0 and k != "saved"): return jsonify(error="Amounts must be above zero."), 400
        item[k] = v if k in NUMS else str(v)[:80]
    u[coll].append(item)
    return jsonify(ok=True)

@app.patch("/api/goals/<gid>")
@auth
def add_savings(u, gid):
    try: amt = float(request.get_json(force=True)["add"])
    except (KeyError, ValueError, TypeError): return jsonify(error="Enter an amount."), 400
    for g in u["goals"]:
        if g["id"] == gid: g["saved"] += amt
    return jsonify(ok=True)

@app.delete("/api/<coll>/<iid>")
@auth
def remove(u, coll, iid):
    if coll in FIELDS: u[coll] = [x for x in u[coll] if x["id"] != iid]
    return jsonify(ok=True)

def blank(email, name, salt, h, fiqh="Hanafi", zd=None):
    return dict(name=(name or "Friend")[:40], email=email, salt=salt, hash=h, fiqh=fiqh,
                zakat_date=zd or date.today().isoformat(), rates=dict(gold=0, silver=0), **{c: [] for c in FIELDS})

def send_mail(to, subject, body):
    """Sends through SMTP when SMTP_HOST is set. Otherwise prints the email in the terminal (handy while testing)."""
    host = os.environ.get("SMTP_HOST", "")
    if not host:
        print(f"\n--- Zakhira test email ---\nTo: {to}\n{subject}\n{body}\n--------------------------\n"); return
    m = EmailMessage(); m["To"], m["Subject"] = to, subject
    m["From"] = os.environ.get("SMTP_FROM") or os.environ.get("SMTP_USER", "")
    m.set_content(body)
    with smtplib.SMTP(host, int(os.environ.get("SMTP_PORT", 587)), timeout=10) as s:
        s.starttls(context=ssl.create_default_context())
        s.login(os.environ.get("SMTP_USER", ""), os.environ.get("SMTP_PASS", "")); s.send_message(m)

@app.post("/api/forgot")
def forgot():
    b = request.get_json(force=True); email = b.get("email", "").strip().lower(); tok = None
    with LOCK:
        db = load()
        if email in db["users"]:
            tok = secrets.token_urlsafe(32)
            rs = {h: v for h, v in db.get("resets", {}).items() if v["exp"] > time.time()}
            rs[hashlib.sha256(tok.encode()).hexdigest()] = dict(email=email, exp=time.time() + 3600)
            db["resets"] = rs; save(db)
    if tok:   # same reply whether or not the email exists, so nobody can probe for accounts
        link = os.environ.get("BASE_URL", request.host_url.rstrip("/")) + "/app?reset=" + tok
        try:
            send_mail(email, "Reset your Zakhira password | ذخیرہ پاس ورڈ ری سیٹ",
                f"Open this link to choose a new password. It works for one hour:\n{link}\n\n"
                f"نیا پاس ورڈ بنانے کے لیے یہ لنک کھولیں۔ یہ ایک گھنٹے تک چلے گا:\n{link}\n\n"
                "If you did not ask for this, ignore this email. | اگر آپ نے یہ درخواست نہیں کی تو اس ای میل کو نظرانداز کر دیں۔")
        except Exception as e:
            print("Could not send email:", e)
    return jsonify(ok=True)

@app.post("/api/reset")
def reset():
    b = request.get_json(force=True); pw = b.get("password", "")
    if len(pw) < 6: return jsonify(error="Password must be at least 6 characters."), 400
    with LOCK:
        db = load(); h = hashlib.sha256(b.get("token", "").encode()).hexdigest(); r = db.get("resets", {}).get(h)
        if not r or r["exp"] < time.time(): return jsonify(error="This reset link is invalid or has expired."), 400
        u = db["users"][r["email"]]; u["salt"] = secrets.token_hex(16); u["hash"] = pw_hash(pw, u["salt"])
        del db["resets"][h]
        db["tokens"] = {t: e for t, e in db["tokens"].items() if e != r["email"]}   # log out other devices
        tok = secrets.token_hex(24); db["tokens"][tok] = r["email"]; save(db)
    return jsonify(token=tok)

if __name__ == "__main__":
    import argparse, socket
    p = argparse.ArgumentParser(description="Run Zakhira")
    p.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"), help="0.0.0.0 lets other devices connect")
    p.add_argument("--port", type=int, default=int(os.environ.get("PORT", 5000)))
    a = p.parse_args()
    print(f"\nZakhira is running. On this computer: http://localhost:{a.port}")
    if a.host in ("0.0.0.0", "::"):
        try:
            sk = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); sk.connect(("10.255.255.255", 1)); ip = sk.getsockname()[0]
        except OSError:
            ip = "YOUR-COMPUTER-IP"
        print(f"Other devices on the same Wi-Fi:  http://{ip}:{a.port}\n")
    try:
        from waitress import serve          # a safe server for real use
        serve(app, host=a.host, port=a.port)
    except ImportError:                      # fallback; debug mode only when kept private to this computer
        app.run(host=a.host, port=a.port, debug=a.host in ("127.0.0.1", "localhost"))
