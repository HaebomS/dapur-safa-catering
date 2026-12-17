# Dapur Safa Catering — Website Pemesanan Katering Nusantara

Proyek Ujian Akhir Semester (UAS) **Pemrograman Web 1** dengan tema **Website Pemesanan Katering**.

- **Nama Pengembang:** Safa Faujil Ihya
- **NIM:** 241091700319
- **Nomor Absensi:** 23
- **Tema Proyek:** Tema 23 — Website Pemesanan Katering
- **Lokasi Layanan:** Kota Cilegon & Kota Serang, Banten

---

## Deskripsi & Tujuan Website

**Dapur Safa Catering** adalah aplikasi web interaktif berbasis *front-end* yang dirancang untuk mempermudah pelanggan perorangan, panitia kampus, maupun instansi dalam memesan layanan katering acara. Website ini bertujuan menyajikan informasi paket dan variasi menu secara transparan, menghitung simulasi total biaya beserta diskon otomatis berdasarkan jumlah porsi, memvalidasi data pemesanan, serta mengelola riwayat pesanan secara langsung di browser menggunakan `localStorage`.

---

## Fitur Utama

- **3 Mode Pemesanan Fleksibel:**
  - **Opsi A — Paket Katering:** Memilih langsung dari 3 paket unggulan (`Nasi Box Hemat`, `Paket Rapat & Seminar`, `Prasmanan Hajatan`).
  - **Opsi B — Menu Satuan (AJAX):** Tombol **"Pesan Menu Ini"** pada setiap kartu variasi menu hasil AJAX otomatis mengaktifkan mode Menu Satuan, mengisi pilihan menu, menghitung harga, dan mengarahkan layar ke formulir.
  - **Opsi C — Custom Menu (Racik Sendiri):** Panel checkbox interaktif dengan efek jQuery `.slideDown()` berisi pilihan Karbohidrat, Lauk Utama (wajib minimal 1), Sayur & Pendamping, serta Dessert & Minuman dengan kalkulasi harga per porsi otomatis.
- **Detail Layanan Penyajian & Jadwal Acara:** Mendukung pilihan `Nasi Box / Kemasan Individual` (gratis), `Prasmanan Lengkap` (+Rp 150.000 jika < 50 porsi, gratis jika >= 50 porsi), dan `Prasmanan Drop-Off` (gratis), ditambah jenis acara, tanggal acara, jam pengiriman, alamat lengkap, serta catatan tingkat kepedasan.
- **Ringkasan Biaya Real-Time & Diskon Bertingkat:** Menampilkan Mode Pesanan, Detail Menu/Item Custom, Jenis Layanan, Harga per Porsi, Jumlah Porsi, Biaya Layanan, Diskon Otomatis (`10%` untuk >= 50 porsi, `15%` untuk >= 100 porsi), dan Total Akhir.
- **Manajemen Daftar Pesanan (`localStorage`):** Tabel pesanan dengan pencarian real-time (`.keyup()` + loop `continue`), penghapusan per baris (`.on("click")` + `.fadeOut()` + `.remove()`), hapus semua, log aktivitas sesi (`.append()`), tombol **Ekspor PDF**, serta **Cetak Nota Resmi** dengan animasi jQuery yang menampilkan pratinjau dokumen formal berkop surat dan **QR Code QRIS dinamis** otomatis sesuai total tagihan.
- **Desain Responsif:** Tampilan menyesuaikan secara optimal pada layar komputer (desktop), tablet, maupun smartphone.

---

## Teknologi yang Digunakan

1. **HTML5 Semantik** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
2. **CSS3 Eksternal** (Sistem warna 60-30-10, Flexbox, CSS Grid, Glassmorphism, Media Queries)
3. **JavaScript (ES6)** (Variabel, operator, percabangan `if/else`, fungsi reusable, array of objects, perulangan `for` dengan `break` dan `continue`, manipulasi DOM `createElement`/`appendChild`, `addEventListener`, `preventDefault`, `localStorage`)
4. **jQuery 3.7.1 (CDN)** (Selector ID/class/tag, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.fadeIn()`, `.fadeOut()`, `.slideDown()`, `.slideUp()`, `.slideToggle()`, event `.click()`, `.keyup()`, `.focus()`, `.blur()`, serta event delegation `.on()`)
5. **AJAX & JSON** (`$.ajax()` untuk memuat data variasi menu dari `data.json` tanpa memuat ulang halaman)

---

## Video Demonstrasi & Penjelasan Kode
Simak demonstrasi fitur aplikasi dan penjelasan struktur kode melalui tautan berikut:
* [Tonton Video Penjelasan Proyek](https://drive.google.com/drive/folders/1K7pBxzBDeqBSc20K3wDCSNVVkzXvidmp?usp=sharing)

---

## Struktur Folder & Berkas

```text
Safa_Faujil_Ihya_241091700319_Catering/
├── index.html              # Struktur utama halaman (HTML5 Semantik)
├── style.css               # Desain tampilan responsif (Desktop, Tablet, Mobile)
├── script.js               # Logika JavaScript ES6, DOM, Event, jQuery, & AJAX
├── data.json               # Katalog variasi menu katering Nusantara (JSON)
├── README.md               # Dokumentasi lengkap proyek UAS
├── public/                 # Aset gambar variasi menu katalog AJAX
└── src/
    └── assets/
        ├── images/         # Aset foto utama & paket katering
        └── screenshot/     # Dokumentasi tangkapan layar website
