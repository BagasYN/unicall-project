# UNICALL Full Final - Compact Meet UI

Ini full project lengkap, bukan patch.

## Struktur Project

```
├── frontend/          # React + Vite SPA (UI, SIBI, WebRTC)
│   ├── src/           # Source code React
│   ├── public/videos/ # 497 video SIBI
│   └── scripts/       # Generator data SIBI
├── backend/           # Express + Socket.IO signaling server
│   └── server/        # Signaling server (port 3001)
├── package.json       # Monorepo (npm workspaces)
└── .gitignore
```

## Fitur yang sudah ada

1. Video call real-time memakai WebRTC.
2. Server signaling memakai Socket.IO.
3. Chat real-time.
4. Kamus SIBI otomatis membaca semua video dari `frontend/public/videos`.
5. Nama file video otomatis menjadi kosakata.
6. Suara pengguna dengar selalu dideteksi.
7. Suara pengguna dengar → teks → chat → video SIBI kecil di pojok kanan bawah video.
8. Overlay video SIBI model interpreter TV:
   - kecil,
   - tanpa tulisan,
   - tampil satu per satu,
   - hilang otomatis setelah urutan selesai.
9. Pengguna tunarungu punya Kalimat Cepat.
10. Kalimat cepat pengguna tunarungu → chat → otomatis dibacakan sebagai suara di sisi pengguna dengar.
11. UI room dibuat lebih compact:
    - font lebih kecil,
    - panel kanan lebih rapat,
    - video/kamera peserta lebih dominan.

## Cara menjalankan

Buka dua terminal di folder project.

### Terminal 1 (Backend)

```bash
npm run server
```

Atau masuk ke folder backend:

```bash
cd backend
npm install
npm start
```

Server berjalan di:

```bash
http://localhost:3001
```

### Terminal 2 (Frontend)

```bash
npm run dev
```

Atau masuk ke folder frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di:

```bash
http://localhost:5173
```

## Cara test

1. Buka `http://localhost:5173`.
2. Login sebagai Pengguna Dengar.
3. Buka tab/incognito kedua.
4. Login sebagai Pengguna Tunarungu.
5. Gunakan room code yang sama.
6. Izinkan kamera dan mikrofon.
7. Di mode Pengguna Dengar, aktifkan deteksi suara.
8. Ucapkan kalimat yang sesuai nama video, contoh:
   `ibu makan`
9. Jika ada file:
   `frontend/public/videos/ibu.mp4`
   `frontend/public/videos/makan.mp4`
   maka video SIBI kecil akan muncul di pojok kanan bawah video pengguna dengar.
10. Di mode Pengguna Tunarungu, klik Kalimat Cepat. Pesan akan masuk chat dan dibacakan di sisi pengguna dengar.

## Cara menambah video SIBI

Masukkan semua video ke:

```bash
frontend/public/videos/
```

Contoh:

```bash
ibu.mp4
makan.mp4
terima-kasih.mp4
selamat-pagi.mp4
```

Lalu jalankan:

```bash
npm run sync-videos
npm run dev
```

Atau jika di folder frontend:

```bash
cd frontend
npm run sync-videos
npm run dev
```

Aturan nama file:

```bash
ibu.mp4              -> ibu
terima-kasih.mp4    -> terima kasih
selamat_pagi.mp4    -> selamat pagi
```

## Catatan

- Untuk kamera dan mikrofon, buka dari `localhost` atau HTTPS.
- Speech-to-text paling aman di Chrome/Edge.
- Untuk dipakai lintas perangkat secara publik, nanti perlu deploy frontend + server HTTPS.
