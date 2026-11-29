# Zakhira website

Easiest: copy .env.example to .env, fill it in once, then double-click start.bat (Windows).
By hand: pip install -r requirements.txt, then python app.py (open http://127.0.0.1:5000). Press Ctrl+F5 if the page looks old.

## Address and port
  python app.py --host 0.0.0.0 --port 8000   reachable from other devices
HOST and PORT in .env work too. Same Wi-Fi: open http://COMPUTER-IP:PORT. From anywhere: use a tunnel
(cloudflared tunnel --url http://localhost:8000, or ngrok http 8000) or deploy to a host. Set BASE_URL to the public address.

## Password reset emails
Set SMTP_HOST, SMTP_USER, SMTP_PASS in .env (Gmail: smtp.gmail.com with an app password). Without them the reset link prints in the terminal.

## Start automatically
Windows: press Win+R, type shell:startup, put a shortcut to start.bat there.
