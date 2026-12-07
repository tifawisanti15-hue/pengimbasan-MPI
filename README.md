# Penguatan Digitalisasi Pembelajaran

Presentasi infografis interaktif 16:9 dan panduan workshop 240 menit (*Dari Optimalisasi Aset Sekolah hingga Pengembangan Media Pembelajaran Interaktif Berbasis AI dan STEM*) dengan dukungan **Ekspor ke Google Slides**, **Impor PPTX Sumber**, dan **Unduh PPTX**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:3000`.

## Push ke GitHub

```bash
git init
git add .
git commit -m "Initial commit: Penguatan Digitalisasi Pembelajaran"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

## Deploy ke Vercel

1. Masuk ke [Vercel](https://vercel.com) dan pilih **Add New → Project**.
2. Impor repositori GitHub Anda.
3. Pastikan pengaturan build (sudah otomatis melalui `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**.

### Catatan untuk Fitur Google Slides di Domain Vercel

Agar tombol **Sign in with Google** dan **Ekspor Google Slides** berjalan di domain produksi (`*.vercel.app`):
1. Buka **Firebase Console** → proyek `gen-lang-client-0423537094` (atau proyek Firebase Anda sendiri jika menggunakan `VITE_FIREBASE_*` di Vercel Environment Variables).
2. Masuk ke **Authentication → Settings → Authorized domains**.
3. Tambahkan domain aplikasi Vercel Anda (misalnya `nama-proyek.vercel.app`).
