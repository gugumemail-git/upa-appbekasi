# Panduan Build Android — UPA - App Bekasi Yaumiyah

Paket ini berisi perbaikan PWA untuk repositori Vercel Anda serta proyek siap build untuk menghasilkan file `.apk` / `.aab`.

---

## Langkah 1 — Perbarui Repositori Vercel Anda
Salin seluruh isi folder `vercel-pwa-fix/` ke root repositori Vercel Anda (`index.html`, `manifest.json`, `sw.js`, `vercel.json`, `script.js`, `style.css`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, dan folder `.well-known/assetlinks.json`), lalu push ke GitHub / deploy ke Vercel.

Pastikan URL berikut bisa dibuka setelah deploy:
- https://upa-appbekasi.vercel.app/manifest.json
- https://upa-appbekasi.vercel.app/icon-512.png
- https://upa-appbekasi.vercel.app/.well-known/assetlinks.json

---

## Langkah 2 — Pilih Salah Satu Cara Build Android

### Opsi A: Bubblewrap TWA (Tercepat & Paling Ringan)
Cocok jika aplikasi langsung memuat web Vercel Anda lewat Chrome Custom Tabs (ukuran APK ~2 MB).

1. Install Bubblewrap CLI (butuh Node.js & JDK 17):
   ```bash
   npm i -g @bubblewrap/cli
   ```
2. Masuk ke folder `android-twa-bubblewrap/` lalu jalankan:
   ```bash
   bubblewrap update
   bubblewrap build
   ```
3. Setelah selesai, Bubblewrap akan menghasilkan `app-release-signed.apk` dan `app-release-bundle.aab`.
4. Ambil SHA-256 fingerprint dari `android.keystore`:
   ```bash
   keytool -list -v -keystore android.keystore -alias android
   ```
   Masukkan SHA-256 ke file `.well-known/assetlinks.json` di Vercel lalu re-deploy agar bar alamat Chrome hilang.

*(Alternatif tanpa CLI: buka **https://www.pwabuilder.com**, masukkan `https://upa-appbekasi.vercel.app`, klik Package for Stores → Android, lalu download paket APK/AAB-nya.)*

---

### Opsi B: Capacitor + Android Studio (Native Wrapper)
Cocok jika Anda ingin build langsung di Android Studio atau menambah plugin native di masa depan.
Mode terpilih saat ini: **Live URL Vercel (https://upa-appbekasi.vercel.app)**.

1. Masuk ke folder `android-capacitor/` dan install dependensi:
   ```bash
   npm install
   npx cap add android
   npx cap sync android
   ```
2. Buka proyek Android di Android Studio:
   ```bash
   npx cap open android
   ```
3. Di Android Studio, pilih menu **Build → Build Bundle(s) / APK(s) → Build APK(s)** untuk testing, atau **Generate Signed Bundle / APK** untuk rilis ke Google Play Store.
