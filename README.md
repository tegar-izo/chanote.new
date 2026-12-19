# ChaNote

Aplikasi jurnal harian sederhana yang berjalan di browser. Tulis catatan hari ini, simpan mood, dan lihat kembali arsip jurnal lama. Semua data disimpan di perangkat Anda.

## Fitur

- Tulis jurnal harian dengan pilihan mood: Senang, Biasa, Sedih.
- Baris pertama jurnal otomatis jadi judul di arsip.
- Arsip jurnal dengan pratinjau dan modal detail.
- Tambah refleksi pada jurnal hari sebelumnya, lengkap dengan tag.
- Jurnal hari ini tidak bisa direfleksikan sampai hari berikutnya.
- Export dan import data dalam format JSON.
- Hapus semua data jika diperlukan.
- Bisa dipasang sebagai aplikasi (PWA) dan dipakai offline.

## Teknologi

- Vue 3
- Vite
- vite-plugin-pwa
- Penyimpanan: `localStorage`

## Menjalankan di komputer

Pastikan Node.js versi 22 atau lebih baru sudah terpasang.

```sh
npm install
npm run dev
```

Buka alamat yang ditampilkan di terminal (biasanya `http://localhost:5173`).

## Skrip yang tersedia

| Skrip | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi |
| `npm run preview` | Menjalankan hasil build secara lokal |
| `npm run format` | Merapikan kode di folder `src/` |

## Build produksi

```sh
npm run build
```

Hasil build ada di folder `dist/`. Folder ini tidak perlu dimasukkan ke repository.

## PWA

Setelah build, aplikasi menyertakan manifest dan service worker. Saat dibuka lewat HTTPS, browser akan menawarkan pemasangan aplikasi. Data tetap tersimpan di perangkat.

Untuk uji lokal:

```sh
npm run build
npm run preview
```

## Data dan backup

Data jurnal disimpan di `localStorage` dengan kunci `daily_journals`. Karena disimpan di browser, data bisa hilang jika cache dibersihkan.

Gunakan fitur Export di halaman Pengaturan untuk menyimpan backup JSON. Untuk memulihkan, gunakan Import.

## Struktur proyek

```
src/
  App.vue
  main.js
  assets/
  components/
    HomeTab.vue
    ArchiveTab.vue
    SettingsTab.vue
    NavBottom.vue
    modalArchive.vue
  utils/
    journalStore.js
public/
  icon.svg
  icons/
```

## Catatan

- Aplikasi ini bersifat pribadi dan tidak memerlukan akun atau server.
- Jika Anda menambah fitur baru, jaga agar tetap sederhana dan mudah dipakai di ponsel.