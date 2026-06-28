# curhat.in

App curhat Gen-Z dengan AI bestie, mood tracker, jurnal, dan vent timer.

## Struktur project

```
curhat-in/
├── index.html       ← UI utama (HTML/CSS/JS, jalan di browser)
├── api/
│   └── chat.js      ← serverless function, proxy aman ke Anthropic API
├── package.json
├── vercel.json
└── .gitignore
```

## Cara kerja

- **Frontend** (`index.html`) murni HTML/CSS/JS, gak butuh build step.
- **Storage** mood/jurnal/vent history pakai `localStorage` browser — data tersimpan
  per-device/per-browser. Kalau temen lo ganti device atau clear browser data,
  history-nya hilang. (Upgrade ke database kayak Supabase nanti kalau perlu cross-device.)
- **Chat AI** lewat `api/chat.js`, serverless function yang nyimpen API key
  Anthropic di server (env var), terus neruskan request ke `api.anthropic.com`.
  Frontend gak pernah nyentuh API key langsung — jadi aman dibagi ke siapapun.

## Langkah deploy ke Vercel (gratis)

### 1. Dapetin API key Anthropic
- Buka https://console.anthropic.com, login/daftar.
- Menu **API Keys** → **Create Key** → copy key-nya (`sk-ant-api03-...`).
- Pastikan billing/credit udah aktif di console (ini akun pay-as-you-go,
  beda dari subscription Claude Pro/Max biasa).

### 2. Siapin akun Vercel
- Daftar gratis di https://vercel.com (bisa pakai akun GitHub).

### 3. Push project ini ke GitHub
```bash
cd curhat-in
git init
git add .
git commit -m "init curhat.in"
git branch -M main
git remote add origin <url-repo-github-lo>
git push -u origin main
```

### 4. Import ke Vercel
- Di dashboard Vercel, klik **Add New → Project**.
- Pilih repo GitHub yang baru lo push.
- Sebelum klik Deploy, buka bagian **Environment Variables**, tambahkan:
  - Key: `ANTHROPIC_API_KEY`
  - Value: (paste API key dari langkah 1)
- Klik **Deploy**.

### 5. Selesai
- Vercel kasih lo URL publik (misal `curhat-in.vercel.app`).
- Share link itu ke temen-temen — mereka bisa langsung pakai tanpa install
  apapun, tanpa perlu akun Claude.

## Catatan biaya

Tiap chat yang dikirim temen lo bakal kena biaya kecil dari API key Anthropic
lo (charge ke billing console lo, bukan gratis seperti Claude.ai biasa).
Untuk sekadar dibagi ke beberapa teman, biayanya biasanya kecil (recehan dolar),
tapi worth dipantau di halaman usage console kalau linknya tersebar luas.

## Upgrade selanjutnya (opsional)
- Ganti `localStorage` → Supabase/Firebase kalau mau history nyambung lintas device.
- Tambah rate-limiting per-IP di `api/chat.js` kalau khawatir ada yang spam.
- Custom domain (misal `curhat.in` beneran) bisa disambungkan langsung dari
  dashboard Vercel → Settings → Domains.

