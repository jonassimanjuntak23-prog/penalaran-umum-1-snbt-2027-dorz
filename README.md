# PENALARAN UMUM GACOR MISTER JONAS 1

Platform web interaktif latihan dan try out persiapan **SNBT 2027** (Penalaran Umum) oleh **Mister Jonas**.

## Fitur Utama
- **Cover Pembuka Futuristik Akademik**: Tema putih, biru elektrik, toska, ungu, dan emas dengan navigasi langsung ke Latihan, Try Out, atau Lanjutkan Progres tersimpan.
- **30 Soal Verbatim dari PDF Asli**: Seluruh nomor, urutan, redaksi, tabel, dan stimulus grafik/diagram asli dari PDF dipertahankan penuh (29 slide; soal 24 dan 25 dikelompokkan bersama satu grafik stimulus asli).
- **Stimulus Asli Resolusi Tinggi**:
  - Tabel autentik (soal 2 dan 21).
  - Diagram garis & sebar asli ekstrak 300 DPI dari PDF (soal 22, 23, serta gabungan soal 24–25) dengan fitur perbesar gambar.
- **Mode Latihan & Try Out**:
  - Mode Latihan: tanpa batas waktu, bebas mengganti jawaban, pembahasan 6 bagian bisa dibuka per slide.
  - Mode Try Out: durasi hitung mundur dapat diatur (standar 30 menit sesuai PDF), tandai ragu-ragu, pembahasan disembunyikan selama ujian, auto-submit saat waktu habis, serta konfirmasi sebelum mengakhiri.
- **Pembahasan 6 Bagian**: Kunci jawaban, konsep penalaran, pembahasan formal, cara cepat, analisis opsi salah, serta kesimpulan dan tips jebakan SNBT (termasuk catatan verifikasi transparan untuk butir yang berpotensi ambigu/typo pada naskah PDF asli).
- **Narator Otomatis Bilingual (`Web Speech API`)**: Mendeteksi segmen bahasa Indonesia (`id-ID`) dan Inggris (`en-US`/`en-GB`), lengkap dengan tombol Dengarkan Soal, Pause/Lanjutkan, Stop, Dengarkan Pembahasan, dan pilihan kecepatan `0,8x / 1x / 1,2x / 1,5x`.
- **Estimasi Skor IRT 2PL (Skala 200–800)**: Menggunakan pendekatan Item Response Theory 2PL (estimasi EAP bounded dalam rentang 200–800). Dilengkapi catatan transparan bahwa parameter awal bersifat estimasi latihan, bukan skor resmi SNBT.
- **Penyimpanan Lokal & Reset Aman**: Tersimpan otomatis di `localStorage` (termasuk status timer Try Out saat browser direfresh) dengan konfirmasi reset progres.
- **Fullscreen API**: Tombol layar penuh dengan deteksi perubahan status dan pesan fallback jika tidak didukung browser.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Build & Preview Produksi
```bash
npm run build
npm run preview
```

## Deployment Vercel
- **Framework Preset**: Vite
- **Install Command**: `npm ci`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node.js**: LTS (20.x atau 22.x)

Pastikan `package-lock.json` selalu ter-commit bersama `package.json` dan tidak ada konfigurasi `cache-dir` yang tidak didukung pada `.npmrc`.
