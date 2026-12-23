# Shepherd — Worship Studio

Upload the contents of this folder directly to the root of your GitHub repository. Everything is pre-wired for **GitHub Pages** (instant installable offline app), **Android APK** (Capacitor), and **Desktop ↔ Phone LAN Remote** (`server/lan-relay.mjs`).

## 1. Go Live on GitHub Pages
1. Unzip and drag all files inside into your GitHub repository root (push to `main`).
2. Open **Settings → Pages → Source → GitHub Actions** (or **Deploy from a branch → `main` / `(root)`**).
3. Visit your live URL — install Shepherd directly onto Android, iOS, or Desktop via the browser menu (**Add to Home Screen / Install App**).

## 2. Build Android APK (Optional)
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

## 3. Desktop ↔ Phone LAN Remote Server (Optional)
```bash
npm install
node server/lan-relay.mjs
```
