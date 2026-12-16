/* ==========================================================================
   Dapur Safa Catering — Logika Aplikasi (Vanilla JS + jQuery 3.7.1 + AJAX)
   Dikembangkan oleh: Safa Faujil Ihya (NIM: 241091700319 | Absen 23)
   Tema 23: Website Pemesanan Katering (Project UAS Pemrograman Web 1)
   ========================================================================== */

// 1. Variabel & Tipe Data Array of Objects untuk Paket, Layanan, dan Seed Pesanan
const STORAGE_KEY_ORDERS = "dapurSafaOrders";

const daftarPaketKatering = [
  {
    kode: "PKT-HEMAT",
    nama: "Nasi Box Hemat",
    kategori: "Nasi Box",
    harga: 25000,
    minimalPorsi: 10,
    deskripsi:
      "Pilihan praktis dan ekonomis untuk acara kampus, pengajian, maupun rapat harian dengan ayam goreng serundeng kelapa gurih.",
    menu: [
      "Nasi Putih Tabur Bawang Goreng",
      "Ayam Goreng Serundeng Kelapa",
      "Tempe Goreng Gurih",
      "Lalapan Timun & Sambal Bromo"
    ],
    gambar: "src/assets/images/nasi_ayam_goreng_serundeng_a0fd7cef.jpg"
  },
  {
    kode: "PKT-RAPAT",
    nama: "Paket Rapat & Seminar",
    kategori: "Nasi Box",
    harga: 38000,
    minimalPorsi: 10,
    deskripsi:
      "Paket box kraft eksklusif untuk rapat instansi, workshop, dan seminar resmi lengkap dengan kuah empal gentong dan lauk daging.",
    menu: [
      "Nasi Bungkus Daun Pisang",
      "Kuah Empal Gentong & Paru Goreng",
      "Kering Teri Balado, Tahu & Tempe",
      "Buah Jeruk, Lalapan & Sambal Cup"
    ],
    gambar: "src/assets/images/nasi_empal_gentong_paru_ea95aeb7.jpg"
  },
  {
    kode: "PKT-PRASMANAN",
    nama: "Prasmanan Hajatan",
    kategori: "Prasmanan",
    harga: 55000,
    minimalPorsi: 30,
    deskripsi:
      "Layanan buffet prasmanan klasik dengan tata mangkuk tembikar Nusantara, aneka lauk hangat, sayuran segar, dan dekorasi buah.",
    menu: [
      "Nasi Putih & Pilihan Lauk Daging",
      "Bihun Goreng & Urap Sayur Segar",
      "Tumis Buncis, Tahu & Tempe",
      "Buah Tropis & Tata Gerabah Klasik"
    ],
    gambar: "src/assets/images/prasmanan_nusantara_klasik_269d8ccf.jpg"
  }
];

const daftarLayananPenyajian = [
  {
    kode: "LAYANAN-BOX",
    nama: "Nasi Box / Kemasan Individual",
    labelRingkas: "Nasi Box Individual",
    deskripsiBiaya: "Gratis biaya kemasan"
  },
  {
    kode: "LAYANAN-PRASMANAN-LENGKAP",
    nama: "Prasmanan Lengkap (Termasuk Pemanas, Piring & Pramusaji)",
    labelRingkas: "Prasmanan Lengkap",
    deskripsiBiaya: "Rp 150.000 jika < 50 porsi, gratis jika >= 50 porsi"
  },
  {
    kode: "LAYANAN-DROPOFF",
    nama: "Prasmanan Drop-Off (Antar Wadah Saja)",
    labelRingkas: "Prasmanan Drop-Off",
    deskripsiBiaya: "Gratis biaya layanan"
  }
];

const contohPesananAwal = [
  {
    id: "ORD-20261201",
    modePesanan: "paket",
    labelMode: "Paket Katering",
    detailMenu: "Paket Rapat & Seminar",
    daftarItemCustom: [],
    namaPemesan: "Ratna Dewi (PT Krakatau Medika)",
    email: "ratna.dewi@krakataumedika.co.id",
    telepon: "081288341120",
    kodeLayanan: "LAYANAN-BOX",
    namaLayanan: "Nasi Box Individual",
    jenisAcara: "Rapat / Seminar",
    hargaSatuan: 38000,
    jumlahPorsi: 60,
    tanggalAcara: "2026-12-18",
    jamPengiriman: "08:15",
    alamatPengiriman: "Gedung Serbaguna Krakatau, Jl. Semang Raya, Kota Cilegon",
    catatanKhusus: "Mohon disiapkan meja penerima konsumsi dan sambal terpisah 10 kotak.",
    subtotal: 2280000,
    biayaLayanan: 0,
    persenDiskon: 10,
    nominalDiskon: 228000,
    totalAkhir: 2052000
  },
  {
    id: "ORD-20261202",
    modePesanan: "custom",
    labelMode: "Custom Menu",
    detailMenu: "Racikan Custom (4 Item)",
    daftarItemCustom: [
      { kategori: "karbohidrat", nama: "Nasi Liwet", harga: 8000 },
      { kategori: "lauk", nama: "Rendang Daging", harga: 22000 },
      { kategori: "sayur", nama: "Perkedel Kentang", harga: 4000 },
      { kategori: "dessert", nama: "Es Teh Manis", harga: 3000 }
    ],
    namaPemesan: "Hendra Wijaya (Keluarga PCI)",
    email: "hendra.wijaya@gmail.com",
    telepon: "085719004421",
    kodeLayanan: "LAYANAN-PRASMANAN-LENGKAP",
    namaLayanan: "Prasmanan Lengkap",
    jenisAcara: "Syukuran Keluarga",
    hargaSatuan: 37000,
    jumlahPorsi: 40,
    tanggalAcara: "2026-12-22",
    jamPengiriman: "11:00",
    alamatPengiriman: "Perumahan Pondok Cilegon Indah Blok D2 No. 14, Cilegon",
    catatanKhusus: "Level pedas sedang untuk rendang, siapkan piring anak 8 buah.",
    subtotal: 1480000,
    biayaLayanan: 150000,
    persenDiskon: 0,
    nominalDiskon: 0,
    totalAkhir: 1630000
  }
];

// 2. Fungsi Reusable (Format Mata Uang, Pencarian BREAK, Kalkulasi, Validasi)
function formatRupiah(angka) {
  const nilai = Number(angka) || 0;
  return "Rp " + nilai.toLocaleString("id-ID");
}

function dapatkanTanggalHariIniISO() {
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tanggal = String(sekarang.getDate()).padStart(2, "0");
  return tahun + "-" + bulan + "-" + tanggal;
}

/**
 * Mencari paket katering berdasarkan kode menggunakan perulangan FOR + BREAK
 */
function cariPaketByKode(kodePaket, sumberPaket) {
  const daftar = Array.isArray(sumberPaket) ? sumberPaket : daftarPaketKatering;
  let paketDitemukan = null;

  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].kode === kodePaket) {
      paketDitemukan = daftar[i];
      break;
    }
  }

  return paketDitemukan;
}

/**
 * Mencari variasi menu AJAX berdasarkan ID menggunakan perulangan FOR + BREAK
 */
function cariMenuAjaxById(idMenu, sumberMenu) {
  const daftar = Array.isArray(sumberMenu) ? sumberMenu : [];
  let menuDitemukan = null;

  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].id === idMenu) {
      menuDitemukan = daftar[i];
      break;
    }
  }

  return menuDitemukan;
}

/**
 * Mencari layanan penyajian berdasarkan kode menggunakan perulangan FOR + BREAK
 */
function cariLayananByKode(kodeLayanan, sumberLayanan) {
  const daftar = Array.isArray(sumberLayanan) ? sumberLayanan : daftarLayananPenyajian;
  let layananDitemukan = null;

  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i].kode === kodeLayanan) {
      layananDitemukan = daftar[i];
      break;
    }
  }

  return layananDitemukan;
}

/**
 * Menentukan persentase diskon otomatis dengan percabangan IF / ELSE IF / ELSE
 */
function hitungPersentaseDiskon(jumlahPorsi) {
  const porsi = Number(jumlahPorsi) || 0;
  if (porsi >= 100) {
    return 15;
  } else if (porsi >= 50) {
    return 10;
  } else {
    return 0;
  }
}

/**
 * Menghitung biaya layanan penyajian (Prasmanan Lengkap: Rp 150.000 jika < 50 porsi)
 */
function hitungBiayaLayanan(kodeLayanan, jumlahPorsi) {
  const porsi = Number(jumlahPorsi) || 0;
  if (kodeLayanan === "LAYANAN-PRASMANAN-LENGKAP") {
    if (porsi > 0 && porsi < 50) {
      return 150000;
    }
    return 0;
  }
  return 0;
}

/**
 * Menghitung harga satuan dan kelengkapan Lauk Utama pada mode Custom Menu
 */
function hitungCustomMenu(daftarItemTerpilih) {
  const items = Array.isArray(daftarItemTerpilih) ? daftarItemTerpilih : [];
  let hargaPerPorsi = 0;
  let memilikiLaukUtama = false;
  const daftarNama = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    hargaPerPorsi += Number(item.harga) || 0;
    if (item.kategori === "lauk") {
      memilikiLaukUtama = true;
    }
    daftarNama.push(item.nama);
  }

  return {
    hargaPerPorsi: hargaPerPorsi,
    jumlahItem: items.length,
    memilikiLaukUtama: memilikiLaukUtama,
    daftarNama: daftarNama
  };
}

/**
 * Kalkulasi biaya real-time untuk seluruh 3 mode pesanan + layanan + diskon bertingkat
 */
function hitungSimulasiBiayaLengkap(opsi) {
  const mode = opsi && opsi.modePesanan ? opsi.modePesanan : "paket";
  const porsi = Math.max(0, Math.floor(Number(opsi && opsi.jumlahPorsi) || 0));
  const kodeLayanan = opsi && opsi.kodeLayanan ? opsi.kodeLayanan : "";
  const layanan = cariLayananByKode(kodeLayanan, daftarLayananPenyajian);

  let labelMode = "Paket Katering";
  let detailMenu = "Belum dipilih";
  let hargaSatuan = 0;
  let menuSiap = false;
  let daftarItemCustom = [];

  if (mode === "paket") {
    labelMode = "Paket Katering";
    const paket = cariPaketByKode(opsi.kodePaket, opsi.sumberPaket || daftarPaketKatering);
    if (paket) {
      detailMenu = paket.nama;
      hargaSatuan = paket.harga;
      menuSiap = true;
    }
  } else if (mode === "satuan") {
    labelMode = "Menu Satuan";
    const menu = cariMenuAjaxById(opsi.idMenuSatuan, opsi.sumberMenuAjax || []);
    if (menu) {
      detailMenu = menu.nama;
      hargaSatuan = menu.harga;
      menuSiap = true;
    }
  } else if (mode === "custom") {
    labelMode = "Custom Menu";
    daftarItemCustom = Array.isArray(opsi.customItems) ? opsi.customItems : [];
    const ringkasCustom = hitungCustomMenu(daftarItemCustom);
    hargaSatuan = ringkasCustom.hargaPerPorsi;
    if (ringkasCustom.jumlahItem > 0) {
      detailMenu = ringkasCustom.daftarNama.join(", ");
      menuSiap = ringkasCustom.memilikiLaukUtama;
    } else {
      detailMenu = "Belum ada item dicentang";
    }
  }

  const subtotal = menuSiap ? hargaSatuan * porsi : 0;
  const persenDiskon = menuSiap ? hitungPersentaseDiskon(porsi) : 0;
  const nominalDiskon = Math.round((subtotal * persenDiskon) / 100);
  const biayaLayanan = layanan ? hitungBiayaLayanan(layanan.kode, porsi) : 0;
  const totalAkhir = Math.max(0, subtotal - nominalDiskon + biayaLayanan);

  return {
    modePesanan: mode,
    labelMode: labelMode,
    detailMenu: detailMenu,
    daftarItemCustom: daftarItemCustom,
    namaLayanan: layanan ? layanan.labelRingkas : "Belum dipilih",
    hargaSatuan: hargaSatuan,
    jumlahPorsi: porsi,
    subtotal: subtotal,
    biayaLayanan: biayaLayanan,
    persenDiskon: persenDiskon,
    nominalDiskon: nominalDiskon,
    totalAkhir: totalAkhir,
    menuSiap: menuSiap
  };
}

// Alias kompatibel untuk fungsi simulasi sebelumnya
function hitungSimulasiBiaya(kodePaket, jumlahPorsi, sumberPaket) {
  const hasil = hitungSimulasiBiayaLengkap({
    modePesanan: "paket",
    kodePaket: kodePaket,
    jumlahPorsi: jumlahPorsi,
    sumberPaket: sumberPaket
  });
  return {
    paketDitemukan: hasil.menuSiap,
    namaPaket: hasil.detailMenu,
    hargaSatuan: hasil.hargaSatuan,
    jumlahPorsi: hasil.jumlahPorsi,
    subtotal: hasil.subtotal,
    persenDiskon: hasil.persenDiskon,
    nominalDiskon: hasil.nominalDiskon,
    totalAkhir: hasil.totalAkhir
  };
}

function validasiEmail(email) {
  const teks = String(email || "").trim();
  const polaEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return polaEmail.test(teks);
}

function validasiNomorTeleponIndonesia(telepon) {
  const bersih = String(telepon || "").replace(/[\s\-()]/g, "");
  const polaTelepon = /^(08[0-9]{8,12}|628[0-9]{8,11})$/;
  return polaTelepon.test(bersih);
}

function validasiFormPesanan(dataInput, tanggalHariIni, sumberMenuAjax) {
  const errors = {};
  const mode = String(dataInput.modePesanan || "paket");
  const nama = String(dataInput.namaPemesan || "").trim();
  const email = String(dataInput.email || "").trim();
  const telepon = String(dataInput.telepon || "").trim();
  const jumlahPorsi = Number(dataInput.jumlahPorsi);
  const kodeLayanan = String(dataInput.kodeLayanan || "").trim();
  const jenisAcara = String(dataInput.jenisAcara || "").trim();
  const tanggalAcara = String(dataInput.tanggalAcara || "").trim();
  const jamPengiriman = String(dataInput.jamPengiriman || "").trim();
  const alamat = String(dataInput.alamatPengiriman || "").trim();
  const batasHariIni = tanggalHariIni || dapatkanTanggalHariIniISO();

  if (mode === "paket") {
    if (!dataInput.kodePaket || !cariPaketByKode(dataInput.kodePaket, daftarPaketKatering)) {
      errors.paket = "Silakan pilih salah satu paket katering unggulan.";
    }
  } else if (mode === "satuan") {
    if (!dataInput.idMenuSatuan || !cariMenuAjaxById(dataInput.idMenuSatuan, sumberMenuAjax || [])) {
      errors.satuan = "Silakan pilih menu satuan dari daftar variasi menu AJAX.";
    }
  } else if (mode === "custom") {
    const ringkasCustom = hitungCustomMenu(dataInput.customItems);
    if (!ringkasCustom.memilikiLaukUtama) {
      errors.custom = "Mode Custom Menu wajib memilih minimal 1 Lauk Utama.";
    }
  }

  if (nama.length < 3) {
    errors.nama = "Nama pemesan wajib diisi (minimal 3 karakter).";
  }

  if (!email) {
    errors.email = "Alamat email wajib diisi.";
  } else if (!validasiEmail(email)) {
    errors.email = "Format email tidak valid (contoh: nama@domain.com).";
  }

  if (!telepon) {
    errors.telepon = "Nomor telepon/WhatsApp wajib diisi.";
  } else if (!validasiNomorTeleponIndonesia(telepon)) {
    errors.telepon = "Gunakan nomor Indonesia valid diawali 08 atau 62 (10–14 digit).";
  }

  if (Number.isNaN(jumlahPorsi) || jumlahPorsi < 10) {
    errors.jumlah = "Jumlah pesanan minimal adalah 10 porsi.";
  }

  if (!kodeLayanan || !cariLayananByKode(kodeLayanan, daftarLayananPenyajian)) {
    errors.layanan = "Silakan pilih jenis layanan penyajian.";
  }

  if (!jenisAcara) {
    errors.acara = "Silakan pilih jenis acara.";
  }

  if (!tanggalAcara) {
    errors.tanggal = "Tanggal acara wajib dipilih.";
  } else if (tanggalAcara < batasHariIni) {
    errors.tanggal = "Tanggal acara tidak boleh berada di masa lalu.";
  }

  if (!jamPengiriman) {
    errors.jam = "Jam pengiriman wajib diisi.";
  }

  if (alamat.length < 10) {
    errors.alamat = "Alamat lengkap pengiriman wajib diisi minimal 10 karakter.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors: errors
  };
}

/**
 * Menyaring daftar pesanan berdasarkan kata kunci menggunakan FOR + CONTINUE
 */
function filterPesananDenganContinue(daftar, kataKunci) {
  const sumber = Array.isArray(daftar) ? daftar : [];
  const query = String(kataKunci || "").trim().toLowerCase();
  const hasil = [];

  for (let i = 0; i < sumber.length; i++) {
    const item = sumber[i];
    if (query !== "") {
      const namaCustom = Array.isArray(item.daftarItemCustom)
        ? item.daftarItemCustom.map(function (c) {
            return c.nama;
          }).join(" ")
        : "";
      const gabungan = (
        String(item.namaPemesan || "") +
        " " +
        String(item.detailMenu || item.namaPaket || "") +
        " " +
        namaCustom +
        " " +
        String(item.namaLayanan || "") +
        " " +
        String(item.jenisAcara || "") +
        " " +
        String(item.alamatPengiriman || item.catatan || "") +
        " " +
        String(item.telepon || "") +
        " " +
        String(item.tanggalAcara || "")
      ).toLowerCase();

      if (gabungan.indexOf(query) === -1) {
        continue;
      }
    }
    hasil.push(item);
  }

  return hasil;
}

/**
 * Menghitung rekapitulasi total pesanan, porsi, subtotal, diskon, biaya layanan, dan total akhir
 */
function hitungRingkasanArsipPesanan(daftarOrder) {
  const sumber = Array.isArray(daftarOrder) ? daftarOrder : [];
  let totalPorsi = 0;
  let totalSubtotal = 0;
  let totalDiskon = 0;
  let totalBiayaLayanan = 0;
  let totalAkhir = 0;

  for (let i = 0; i < sumber.length; i++) {
    const item = sumber[i] || {};
    totalPorsi += Number(item.jumlahPorsi) || 0;
    totalSubtotal += Number(item.subtotal) || 0;
    totalDiskon += Number(item.nominalDiskon) || 0;
    totalBiayaLayanan += Number(item.biayaLayanan) || 0;
    totalAkhir += Number(item.totalAkhir) || 0;
  }

  return {
    totalPesanan: sumber.length,
    totalPorsi: totalPorsi,
    totalSubtotal: totalSubtotal,
    totalDiskon: totalDiskon,
    totalBiayaLayanan: totalBiayaLayanan,
    totalAkhir: totalAkhir
  };
}

/**
 * Membersihkan karakter non-ASCII agar aman di font Type1 Helvetica PDF
 */
function bersihkanTeksPdf(teks) {
  return String(teks == null ? "" : teks)
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u00b7/g, "|")
    .replace(/\u00d7/g, "x")
    .replace(/\u2265/g, ">=")
    .replace(/\u2264/g, "<=")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeStringPdf(teks) {
  return bersihkanTeksPdf(teks)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/**
 * Membungkus teks panjang menjadi array baris sesuai batas karakter per kolom
 */
function bungkusTeksPdf(teks, maxChars) {
  const bersih = bersihkanTeksPdf(teks);
  if (!bersih) return ["-"];

  const batas = Math.max(8, Number(maxChars) || 30);
  const kataList = bersih.split(" ");
  const barisList = [];
  let barisSaatIni = "";

  for (let i = 0; i < kataList.length; i++) {
    let kata = kataList[i];
    if (kata.length > batas) {
      if (barisSaatIni) {
        barisList.push(barisSaatIni);
        barisSaatIni = "";
      }
      while (kata.length > batas) {
        barisList.push(kata.slice(0, batas));
        kata = kata.slice(batas);
      }
      barisSaatIni = kata;
      continue;
    }

    const kandidat = barisSaatIni ? barisSaatIni + " " + kata : kata;
    if (kandidat.length <= batas) {
      barisSaatIni = kandidat;
    } else {
      barisList.push(barisSaatIni);
      barisSaatIni = kata;
    }
  }

  if (barisSaatIni) {
    barisList.push(barisSaatIni);
  }

  return barisList.length > 0 ? barisList : ["-"];
}

function formatMetadataArsip(tanggalObj) {
  const dt = tanggalObj instanceof Date && !Number.isNaN(tanggalObj.getTime())
    ? tanggalObj
    : new Date();
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  const hh = String(dt.getHours()).padStart(2, "0");
  const min = String(dt.getMinutes()).padStart(2, "0");
  return {
    tanggalISO: yyyy + "-" + mm + "-" + dd,
    nomorArsip: "ARSIP-DSC-" + yyyy + mm + dd + "-" + hh + min,
    tanggalCetakLabel: dd + "/" + mm + "/" + yyyy + " " + hh + ":" + min + " WIB"
  };
}

/**
 * Menghasilkan dokumen PDF 1.4 (A4 Landscape) murni JS untuk arsip daftar pesanan localStorage
 */
function buatKontenPdfArsip(daftarOrder, tanggalObj) {
  const pesananList = Array.isArray(daftarOrder) ? daftarOrder : [];
  const ringkasan = hitungRingkasanArsipPesanan(pesananList);
  const meta = formatMetadataArsip(tanggalObj);

  function cmdTeks(x, y, teks, fontAlias, ukuran, rgb) {
    const warna = rgb || "0.18 0.13 0.11";
    return (
      "BT /" +
      fontAlias +
      " " +
      ukuran +
      " Tf " +
      warna +
      " rg " +
      x +
      " " +
      y +
      " Td (" +
      escapeStringPdf(teks) +
      ") Tj ET\n"
    );
  }

  function cmdKotakIsi(x, yBottom, w, h, rgbFill, rgbStroke) {
    let out = rgbFill + " rg " + x + " " + yBottom + " " + w + " " + h + " re f\n";
    if (rgbStroke) {
      out += rgbStroke + " RG 0.8 w " + x + " " + yBottom + " " + w + " " + h + " re S\n";
    }
    return out;
  }

  function cmdHeaderTabel(yTop) {
    let s = cmdKotakIsi(36, yTop - 22, 770, 22, "0.18 0.13 0.11", "0.18 0.13 0.11");
    const yText = yTop - 15;
    s += cmdTeks(42, yText, "No", "F2", 8.5, "1.00 1.00 1.00");
    s += cmdTeks(72, yText, "Pemesan & Lokasi", "F2", 8.5, "1.00 1.00 1.00");
    s += cmdTeks(254, yText, "Mode & Detail Menu", "F2", 8.5, "1.00 1.00 1.00");
    s += cmdTeks(446, yText, "Layanan & Jadwal", "F2", 8.5, "1.00 1.00 1.00");
    s += cmdTeks(596, yText, "Porsi", "F2", 8.5, "1.00 1.00 1.00");
    s += cmdTeks(662, yText, "Rincian & Total Biaya", "F2", 8.5, "1.00 1.00 1.00");
    return s;
  }

  function buatHalamanAwal() {
    let s = "";
    s += cmdKotakIsi(36, 556, 770, 4, "0.85 0.42 0.15", null);
    s += cmdTeks(36, 538, "DAPUR SAFA CATERING", "F2", 15, "0.18 0.13 0.11");
    s += cmdTeks(
      36,
      524,
      "Jl. SA Tirtayasa No. 23, Jombang Wetan, Kota Cilegon | Telp: 0812-8823-2410 | dapursafa.catering@gmail.com",
      "F1",
      8,
      "0.42 0.36 0.33"
    );
    s += cmdTeks(592, 539, "No. Arsip: " + meta.nomorArsip, "F2", 8.5, "0.18 0.13 0.11");
    s += cmdTeks(592, 525, "Dicetak: " + meta.tanggalCetakLabel, "F1", 8, "0.42 0.36 0.33");
    s += "0.18 0.13 0.11 RG 1.2 w 36 515 m 806 515 l S\n";
    s += cmdTeks(
      36,
      497,
      "NOTA RESMI & ARSIP DAFTAR PESANAN KATERING PANITIA",
      "F2",
      11.5,
      "0.18 0.13 0.11"
    );
    s += cmdKotakIsi(36, 462, 770, 26, "1.00 0.98 0.96", "0.92 0.86 0.82");
    s += cmdTeks(
      46,
      472,
      "Total Pesanan: " + ringkasan.totalPesanan + " Pesanan",
      "F2",
      9,
      "0.18 0.13 0.11"
    );
    s += cmdTeks(
      275,
      472,
      "Total Porsi: " + ringkasan.totalPorsi + " Porsi",
      "F2",
      9,
      "0.18 0.13 0.11"
    );
    s += cmdTeks(
      520,
      472,
      "Total Nilai Estimasi: " + formatRupiah(ringkasan.totalAkhir),
      "F2",
      9.5,
      "0.72 0.33 0.09"
    );
    s += cmdHeaderTabel(452);
    return { stream: s, yCursor: 430 };
  }

  function buatHalamanLanjutan() {
    let s = "";
    s += cmdKotakIsi(36, 556, 770, 3, "0.85 0.42 0.15", null);
    s += cmdTeks(
      36,
      542,
      "DAPUR SAFA CATERING - Lanjutan Arsip Pesanan (" + meta.nomorArsip + ")",
      "F2",
      10,
      "0.18 0.13 0.11"
    );
    s += cmdHeaderTabel(528);
    return { stream: s, yCursor: 506 };
  }

  const halamanStreams = [];
  let halamanAktif = buatHalamanAwal();

  for (let i = 0; i < pesananList.length; i++) {
    const order = pesananList[i] || {};
    const customNames = Array.isArray(order.daftarItemCustom)
      ? order.daftarItemCustom.map(function (c) {
          return c.nama;
        }).join(", ")
      : "";

    const kolPemesan = []
      .concat(bungkusTeksPdf(order.namaPemesan || "-", 33))
      .concat(bungkusTeksPdf((order.telepon || "-") + " | " + (order.email || "-"), 33))
      .concat(bungkusTeksPdf(order.alamatPengiriman || "-", 33));
    if (order.catatanKhusus) {
      kolPemesan.push.apply(kolPemesan, bungkusTeksPdf("Catatan: " + order.catatanKhusus, 33));
    }

    const judulMenu =
      order.modePesanan === "custom"
        ? "Custom Menu (" + (Array.isArray(order.daftarItemCustom) ? order.daftarItemCustom.length : 0) + " Item)"
        : order.detailMenu || "-";
    const kolMenu = []
      .concat(bungkusTeksPdf("[" + (order.labelMode || "Paket") + "] " + judulMenu, 35));
    if (customNames) {
      kolMenu.push.apply(kolMenu, bungkusTeksPdf("Item: " + customNames, 35));
    }

    const kolLayanan = []
      .concat(bungkusTeksPdf(order.namaLayanan || "-", 26))
      .concat(bungkusTeksPdf("Acara: " + (order.jenisAcara || "-"), 26))
      .concat(
        bungkusTeksPdf(
          (order.tanggalAcara || "-") + " | " + (order.jamPengiriman || "-") + " WIB",
          26
        )
      );

    const kolPorsi = [
      (order.jumlahPorsi || 0) + " porsi",
      Number(order.persenDiskon) > 0 ? "Disc " + order.persenDiskon + "%" : "Normal"
    ];

    const kolTotal = [
      formatRupiah(order.totalAkhir),
      "Sub: " + formatRupiah(order.subtotal)
    ];
    if (Number(order.biayaLayanan) > 0) {
      kolTotal.push("+Layanan: " + formatRupiah(order.biayaLayanan));
    }
    if (Number(order.nominalDiskon) > 0) {
      kolTotal.push("-Disc: " + formatRupiah(order.nominalDiskon));
    }

    const maxLines = Math.max(
      1,
      kolPemesan.length,
      kolMenu.length,
      kolLayanan.length,
      kolPorsi.length,
      kolTotal.length
    );
    const lineHeight = 11;
    const rowHeight = maxLines * lineHeight + 12;
    const yTopRow = halamanAktif.yCursor;

    if (yTopRow - rowHeight < 68) {
      halamanStreams.push(halamanAktif.stream);
      halamanAktif = buatHalamanLanjutan();
    }

    const yRowStart = halamanAktif.yCursor;
    const yBottomRow = yRowStart - rowHeight;
    const fillWarna = i % 2 === 1 ? "1.00 0.98 0.96" : "1.00 1.00 1.00";
    halamanAktif.stream += cmdKotakIsi(36, yBottomRow, 770, rowHeight, fillWarna, "0.92 0.86 0.82");

    const yBase = yRowStart - 13;
    halamanAktif.stream += cmdTeks(42, yBase, String(i + 1), "F2", 8.5, "0.18 0.13 0.11");

    for (let l1 = 0; l1 < kolPemesan.length; l1++) {
      halamanAktif.stream += cmdTeks(
        72,
        yBase - l1 * lineHeight,
        kolPemesan[l1],
        l1 === 0 ? "F2" : "F1",
        l1 === 0 ? 8.3 : 7.6,
        l1 === 0 ? "0.18 0.13 0.11" : "0.42 0.36 0.33"
      );
    }

    for (let l2 = 0; l2 < kolMenu.length; l2++) {
      halamanAktif.stream += cmdTeks(
        254,
        yBase - l2 * lineHeight,
        kolMenu[l2],
        l2 === 0 ? "F2" : "F1",
        l2 === 0 ? 8.2 : 7.6,
        l2 === 0 ? "0.18 0.13 0.11" : "0.42 0.36 0.33"
      );
    }

    for (let l3 = 0; l3 < kolLayanan.length; l3++) {
      halamanAktif.stream += cmdTeks(
        446,
        yBase - l3 * lineHeight,
        kolLayanan[l3],
        l3 === 0 ? "F2" : "F1",
        l3 === 0 ? 8.2 : 7.6,
        l3 === 0 ? "0.18 0.13 0.11" : "0.42 0.36 0.33"
      );
    }

    for (let l4 = 0; l4 < kolPorsi.length; l4++) {
      halamanAktif.stream += cmdTeks(
        596,
        yBase - l4 * lineHeight,
        kolPorsi[l4],
        l4 === 0 ? "F2" : "F1",
        l4 === 0 ? 8.2 : 7.6,
        l4 === 0 ? "0.18 0.13 0.11" : "0.12 0.48 0.30"
      );
    }

    for (let l5 = 0; l5 < kolTotal.length; l5++) {
      halamanAktif.stream += cmdTeks(
        662,
        yBase - l5 * lineHeight,
        kolTotal[l5],
        l5 === 0 ? "F2" : "F1",
        l5 === 0 ? 8.5 : 7.6,
        l5 === 0 ? "0.72 0.33 0.09" : "0.42 0.36 0.33"
      );
    }

    halamanAktif.yCursor = yBottomRow;
  }

  // Pastikan ruang cukup untuk Grand Total & Blok Tanda Tangan
  if (halamanAktif.yCursor < 145) {
    halamanStreams.push(halamanAktif.stream);
    halamanAktif = buatHalamanLanjutan();
  }

  const yTotalBottom = halamanAktif.yCursor - 28;
  halamanAktif.stream += cmdKotakIsi(36, yTotalBottom, 770, 24, "0.99 0.92 0.87", "0.85 0.42 0.15");
  halamanAktif.stream += cmdTeks(
    44,
    yTotalBottom + 8,
    "GRAND TOTAL REKAPITULASI ARSIP (" + ringkasan.totalPesanan + " Pesanan)",
    "F2",
    9,
    "0.18 0.13 0.11"
  );
  halamanAktif.stream += cmdTeks(
    596,
    yTotalBottom + 8,
    ringkasan.totalPorsi + " porsi",
    "F2",
    9,
    "0.18 0.13 0.11"
  );
  halamanAktif.stream += cmdTeks(
    662,
    yTotalBottom + 8,
    formatRupiah(ringkasan.totalAkhir),
    "F2",
    9.5,
    "0.72 0.33 0.09"
  );

  const ySignTop = yTotalBottom - 22;
  halamanAktif.stream += cmdTeks(130, ySignTop, "Penanggung Jawab Dapur,", "F1", 8.5, "0.42 0.36 0.33");
  halamanAktif.stream += cmdTeks(560, ySignTop, "Diterima / Arsip Panitia Acara,", "F1", 8.5, "0.42 0.36 0.33");
  halamanAktif.stream += "0.18 0.13 0.11 RG 0.8 w 110 " + (ySignTop - 42) + " m 270 " + (ySignTop - 42) + " l S\n";
  halamanAktif.stream += "0.18 0.13 0.11 RG 0.8 w 540 " + (ySignTop - 42) + " m 720 " + (ySignTop - 42) + " l S\n";
  halamanAktif.stream += cmdTeks(
    118,
    ySignTop - 54,
    "Safa Faujil Ihya (NIM 241091700319)",
    "F2",
    8.5,
    "0.18 0.13 0.11"
  );
  halamanAktif.stream += cmdTeks(570, ySignTop - 54, "Ketua / Sekretaris Panitia", "F2", 8.5, "0.18 0.13 0.11");

  halamanStreams.push(halamanAktif.stream);

  const totalHalaman = halamanStreams.length;
  for (let p = 0; p < totalHalaman; p++) {
    halamanStreams[p] += "0.92 0.86 0.82 RG 0.8 w 36 42 m 806 42 l S\n";
    halamanStreams[p] += cmdTeks(
      36,
      28,
      "Arsip Resmi Dapur Safa Catering | Sumber: localStorage (dapurSafaOrders)",
      "F1",
      7.5,
      "0.42 0.36 0.33"
    );
    halamanStreams[p] += cmdTeks(
      724,
      28,
      "Halaman " + (p + 1) + " dari " + totalHalaman,
      "F1",
      7.5,
      "0.42 0.36 0.33"
    );
  }

  // Susun objek PDF 1.4 dengan tabel xref byte-accurate
  const objects = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

  const pageObjectIds = [];
  let nextId = 5;
  for (let p = 0; p < totalHalaman; p++) {
    const pageId = nextId++;
    const contentId = nextId++;
    pageObjectIds.push(pageId);
    const streamData = halamanStreams[p];
    objects[contentId] =
      "<< /Length " + streamData.length + " >>\nstream\n" + streamData + "endstream";
    objects[pageId] =
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " +
      contentId +
      " 0 R >>";
  }

  objects[2] =
    "<< /Type /Pages /Kids [" +
    pageObjectIds
      .map(function (id) {
        return id + " 0 R";
      })
      .join(" ") +
    "] /Count " +
    pageObjectIds.length +
    " >>";

  let pdfOutput = "%PDF-1.4\n";
  const offsets = [0];
  const totalObj = nextId - 1;
  for (let objId = 1; objId <= totalObj; objId++) {
    offsets[objId] = pdfOutput.length;
    pdfOutput += objId + " 0 obj\n" + objects[objId] + "\nendobj\n";
  }

  const xrefStart = pdfOutput.length;
  pdfOutput += "xref\n0 " + (totalObj + 1) + "\n";
  pdfOutput += "0000000000 65535 f \n";
  for (let objId = 1; objId <= totalObj; objId++) {
    pdfOutput += String(offsets[objId]).padStart(10, "0") + " 00000 n \n";
  }

  pdfOutput +=
    "trailer\n<< /Size " +
    (totalObj + 1) +
    " /Root 1 0 R >>\nstartxref\n" +
    xrefStart +
    "\n%%EOF\n";

  return {
    pdfString: pdfOutput,
    namaFile: "Arsip-Pesanan-Dapur-Safa-" + meta.tanggalISO + ".pdf",
    nomorArsip: meta.nomorArsip,
    tanggalCetakLabel: meta.tanggalCetakLabel,
    ringkasan: ringkasan
  };
}

/**
 * Menghitung CRC-16/CCITT-FALSE sesuai standar EMVCo QRIS Bank Indonesia
 */
function hitungCrc16Ccitt(teks) {
  let crc = 0xFFFF;
  const input = String(teks || "");
  for (let i = 0; i < input.length; i++) {
    crc ^= (input.charCodeAt(i) & 0xFF) << 8;
    for (let b = 0; b < 8; b++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function formatTlvQris(tag, nilai) {
  const str = String(nilai == null ? "" : nilai);
  return tag + String(str.length).padStart(2, "0") + str;
}

/**
 * Membentuk string payload EMVCo QRIS dinamis dengan nominal tagihan & referensi arsip
 */
function buatPayloadQris(nominalRupiah, nomorReferensi) {
  const nominal = Math.max(0, Math.round(Number(nominalRupiah) || 0));
  const refBersih =
    bersihkanTeksPdf(nomorReferensi || "ARSIP-DSC")
      .replace(/[^A-Za-z0-9\-]/g, "")
      .slice(0, 25) || "ARSIP-DSC";

  const infoMerchant =
    formatTlvQris("00", "ID.CO.QRIS.WWW") +
    formatTlvQris("01", "936009140024109170") +
    formatTlvQris("02", "ID20241091700319") +
    formatTlvQris("03", "UMI");

  const dataTambahan = formatTlvQris("01", refBersih);

  let payload =
    formatTlvQris("00", "01") +
    formatTlvQris("01", nominal > 0 ? "12" : "11") +
    formatTlvQris("26", infoMerchant) +
    formatTlvQris("52", "5812") +
    formatTlvQris("53", "360");

  if (nominal > 0) {
    payload += formatTlvQris("54", String(nominal));
  }

  payload +=
    formatTlvQris("58", "ID") +
    formatTlvQris("59", "DAPUR SAFA CATERING") +
    formatTlvQris("60", "CILEGON") +
    formatTlvQris("61", "42411") +
    formatTlvQris("62", dataTambahan) +
    "6304";

  return payload + hitungCrc16Ccitt(payload);
}

/**
 * Encoder QR Code ISO/IEC 18004 (Byte Mode, Error Correction Level M, Versi 1-12) murni JavaScript
 */
const QR_SPEC_EC_M = [
  null,
  { total: 26, ec: 10, g1b: 1, g1d: 16, g2b: 0, g2d: 0, align: [] },
  { total: 44, ec: 16, g1b: 1, g1d: 28, g2b: 0, g2d: 0, align: [6, 18] },
  { total: 70, ec: 26, g1b: 1, g1d: 44, g2b: 0, g2d: 0, align: [6, 22] },
  { total: 100, ec: 18, g1b: 2, g1d: 32, g2b: 0, g2d: 0, align: [6, 26] },
  { total: 134, ec: 24, g1b: 2, g1d: 43, g2b: 0, g2d: 0, align: [6, 30] },
  { total: 172, ec: 16, g1b: 4, g1d: 27, g2b: 0, g2d: 0, align: [6, 34] },
  { total: 196, ec: 18, g1b: 4, g1d: 31, g2b: 0, g2d: 0, align: [6, 22, 38] },
  { total: 242, ec: 22, g1b: 2, g1d: 38, g2b: 2, g2d: 39, align: [6, 24, 42] },
  { total: 292, ec: 22, g1b: 3, g1d: 36, g2b: 2, g2d: 37, align: [6, 26, 46] },
  { total: 346, ec: 26, g1b: 4, g1d: 43, g2b: 1, g2d: 44, align: [6, 28, 50] },
  { total: 404, ec: 30, g1b: 1, g1d: 50, g2b: 4, g2d: 51, align: [6, 30, 54] },
  { total: 466, ec: 22, g1b: 6, g1d: 36, g2b: 2, g2d: 37, align: [6, 32, 58] }
];

function buatTabelGalois256() {
  const exp = new Array(512);
  const log = new Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    exp[i] = x;
    log[x] = i;
    x <<= 1;
    if (x & 0x100) {
      x ^= 0x11d;
    }
  }
  for (let i = 255; i < 512; i++) {
    exp[i] = exp[i - 255];
  }
  return { exp: exp, log: log };
}

const QR_GF256 = buatTabelGalois256();

function qrGfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return QR_GF256.exp[QR_GF256.log[a] + QR_GF256.log[b]];
}

function qrRsGeneratorPoly(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = QR_GF256.exp[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= qrGfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function qrRsEncodeBlock(dataBytes, ecLen) {
  const gen = qrRsGeneratorPoly(ecLen);
  const msg = dataBytes.concat(new Array(ecLen).fill(0));
  for (let i = 0; i < dataBytes.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= qrGfMul(gen[j], coef);
      }
    }
  }
  return msg.slice(dataBytes.length);
}

function buatMatriksQrCode(teks) {
  const str = String(teks || "");
  const bytes = [];
  for (let i = 0; i < str.length; i++) {
    bytes.push(str.charCodeAt(i) & 0xFF);
  }

  let version = 1;
  let spec = null;
  for (let v = 1; v < QR_SPEC_EC_M.length; v++) {
    const s = QR_SPEC_EC_M[v];
    const totalDataCodewords = s.g1b * s.g1d + s.g2b * s.g2d;
    const ccBits = v <= 9 ? 8 : 16;
    const requiredBits = 4 + ccBits + bytes.length * 8;
    if (requiredBits <= totalDataCodewords * 8) {
      version = v;
      spec = s;
      break;
    }
  }

  if (!spec) {
    version = QR_SPEC_EC_M.length - 1;
    spec = QR_SPEC_EC_M[version];
  }

  const totalDataCodewords = spec.g1b * spec.g1d + spec.g2b * spec.g2d;
  const ccBits = version <= 9 ? 8 : 16;
  const maxPayloadBytes = Math.floor((totalDataCodewords * 8 - 4 - ccBits) / 8);
  const inputBytes = bytes.slice(0, maxPayloadBytes);

  const bitBuffer = [];
  function pushBits(val, len) {
    for (let b = len - 1; b >= 0; b--) {
      bitBuffer.push((val >> b) & 1);
    }
  }

  pushBits(0b0100, 4); // Mode Byte
  pushBits(inputBytes.length, ccBits);
  for (let i = 0; i < inputBytes.length; i++) {
    pushBits(inputBytes[i], 8);
  }

  const maxBits = totalDataCodewords * 8;
  const terminatorLen = Math.min(4, maxBits - bitBuffer.length);
  pushBits(0, terminatorLen);
  while (bitBuffer.length % 8 !== 0) {
    bitBuffer.push(0);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bitBuffer.length < maxBits) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx++;
  }

  const allDataCodewords = [];
  for (let i = 0; i < bitBuffer.length; i += 8) {
    let byteVal = 0;
    for (let b = 0; b < 8; b++) {
      byteVal = (byteVal << 1) | bitBuffer[i + b];
    }
    allDataCodewords.push(byteVal);
  }

  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < spec.g1b; b++) {
    const blk = allDataCodewords.slice(offset, offset + spec.g1d);
    offset += spec.g1d;
    dataBlocks.push(blk);
    ecBlocks.push(qrRsEncodeBlock(blk, spec.ec));
  }
  for (let b = 0; b < spec.g2b; b++) {
    const blk = allDataCodewords.slice(offset, offset + spec.g2d);
    offset += spec.g2d;
    dataBlocks.push(blk);
    ecBlocks.push(qrRsEncodeBlock(blk, spec.ec));
  }

  const interleaved = [];
  const maxDataLen = Math.max(spec.g1d, spec.g2d);
  for (let col = 0; col < maxDataLen; col++) {
    for (let b = 0; b < dataBlocks.length; b++) {
      if (col < dataBlocks[b].length) {
        interleaved.push(dataBlocks[b][col]);
      }
    }
  }
  for (let col = 0; col < spec.ec; col++) {
    for (let b = 0; b < ecBlocks.length; b++) {
      interleaved.push(ecBlocks[b][col]);
    }
  }

  const codeBits = [];
  for (let i = 0; i < interleaved.length; i++) {
    for (let b = 7; b >= 0; b--) {
      codeBits.push((interleaved[i] >> b) & 1);
    }
  }

  const size = version * 4 + 17;
  const matrix = Array.from({ length: size }, function () {
    return new Array(size).fill(0);
  });
  const reserved = Array.from({ length: size }, function () {
    return new Array(size).fill(false);
  });

  function setFunctionModule(r, c, val) {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      matrix[r][c] = val ? 1 : 0;
      reserved[r][c] = true;
    }
  }

  function drawFinder(r0, c0) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const rr = r0 + dr;
        const cc = c0 + dc;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFunctionModule(rr, cc, inOuter && (onBorder || inInner) ? 1 : 0);
      }
    }
  }

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    const bit = i % 2 === 0 ? 1 : 0;
    setFunctionModule(6, i, bit);
    setFunctionModule(i, 6, bit);
  }

  setFunctionModule(4 * version + 9, 8, 1);

  if (spec.align.length > 0) {
    const coords = spec.align;
    for (let ia = 0; ia < coords.length; ia++) {
      for (let ja = 0; ja < coords.length; ja++) {
        const ar = coords[ia];
        const ac = coords[ja];
        if (reserved[ar][ac]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunctionModule(ar + dr, ac + dc, dark ? 1 : 0);
          }
        }
      }
    }
  }

  // Cadangkan area Format Info (15 bit) & Version Info (18 bit untuk v >= 7)
  for (let i = 0; i <= 8; i++) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    if (i < 7) reserved[size - 1 - i][8] = true;
  }

  if (version >= 7) {
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 3; j++) {
        reserved[i][size - 11 + j] = true;
        reserved[size - 11 + j][i] = true;
      }
    }
  }

  // Tempatkan bit data dalam pola zig-zag kanonik
  let bitIdx = 0;
  let upward = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!reserved[r][c]) {
          matrix[r][c] = bitIdx < codeBits.length ? codeBits[bitIdx] : 0;
          bitIdx++;
        }
      }
    }
    upward = !upward;
  }

  function kondisiMask(maskId, r, c) {
    switch (maskId) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }

  function terapkanFormatDanVersi(grid, maskId) {
    // EC Level M = 00 -> data 5 bit: (0b00 << 3) | maskId
    let d = maskId & 0x7;
    let rem = d << 10;
    for (let i = 4; i >= 0; i--) {
      if (rem & (1 << (i + 10))) {
        rem ^= 0x537 << i;
      }
    }
    const formatBits = ((d << 10) | rem) ^ 0x5412;

    for (let i = 0; i <= 5; i++) grid[8][i] = (formatBits >> (14 - i)) & 1;
    grid[8][7] = (formatBits >> 8) & 1;
    grid[8][8] = (formatBits >> 7) & 1;
    grid[7][8] = (formatBits >> 6) & 1;
    for (let i = 9; i < 15; i++) grid[14 - i][8] = (formatBits >> (14 - i)) & 1;

    for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = (formatBits >> (14 - i)) & 1;
    for (let i = 7; i < 15; i++) grid[8][size - 15 + i] = (formatBits >> (14 - i)) & 1;

    if (version >= 7) {
      let vRem = version << 12;
      for (let i = 5; i >= 0; i--) {
        if (vRem & (1 << (i + 12))) {
          vRem ^= 0x1f25 << i;
        }
      }
      const vBits = (version << 12) | vRem;
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        grid[a][b] = bit;
        grid[b][a] = bit;
      }
    }
  }

  function hitungPenalti(grid) {
    let penalty = 0;
    let darkCount = 0;

    for (let r = 0; r < size; r++) {
      let runLen = 1;
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) darkCount++;
        if (c > 0) {
          if (grid[r][c] === grid[r][c - 1]) {
            runLen++;
          } else {
            if (runLen >= 5) penalty += 3 + (runLen - 5);
            runLen = 1;
          }
        }
      }
      if (runLen >= 5) penalty += 3 + (runLen - 5);
    }

    for (let c = 0; c < size; c++) {
      let runLen = 1;
      for (let r = 1; r < size; r++) {
        if (grid[r][c] === grid[r - 1][c]) {
          runLen++;
        } else {
          if (runLen >= 5) penalty += 3 + (runLen - 5);
          runLen = 1;
        }
      }
      if (runLen >= 5) penalty += 3 + (runLen - 5);
    }

    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    const ratio = (darkCount * 100) / (size * size);
    const prev5 = Math.abs(Math.floor(ratio / 5) * 5 - 50) / 5;
    const next5 = Math.abs(Math.ceil(ratio / 5) * 5 - 50) / 5;
    penalty += Math.min(prev5, next5) * 10;

    return penalty;
  }

  let bestMatrix = matrix;
  let bestPenalty = Infinity;

  for (let maskId = 0; maskId < 8; maskId++) {
    const candidate = matrix.map(function (row, r) {
      return row.map(function (val, c) {
        if (reserved[r][c]) return val;
        return kondisiMask(maskId, r, c) ? val ^ 1 : val;
      });
    });
    terapkanFormatDanVersi(candidate, maskId);
    const p = hitungPenalti(candidate);
    if (p < bestPenalty) {
      bestPenalty = p;
      bestMatrix = candidate;
    }
  }

  return bestMatrix;
}

/**
 * Menghasilkan markup SVG vektor tajam dari payload teks QRIS
 */
function buatSvgQrCode(teks) {
  const matriks = buatMatriksQrCode(teks);
  const n = matriks.length;
  const margin = 2;
  const viewSize = n + margin * 2;
  let pathData = "";

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matriks[r][c] === 1) {
        pathData += "M" + (c + margin) + "," + (r + margin) + "h1v1h-1z";
      }
    }
  }

  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    viewSize +
    " " +
    viewSize +
    '" shape-rendering="crispEdges" aria-hidden="true">' +
    '<rect width="' +
    viewSize +
    '" height="' +
    viewSize +
    '" fill="#FFFFFF"/>' +
    '<path d="' +
    pathData +
    '" fill="#2E211B"/>' +
    "</svg>"
  );
}

const NOMOR_WHATSAPP_ADMIN = "6287884595684";

/**
 * Menyusun pesan WhatsApp siap kirim berdasarkan pesanan yang dipilih pengguna.
 */
function buatPesanWhatsAppPesanan(pesanan) {
  const daftarBaris = [
    "Halo Dapur Safa Catering, saya ingin memesan katering dengan rincian berikut:",
    "",
    "- Jenis Pesanan: " + (pesanan.labelMode || "Paket Katering"),
    "- Menu Dipilih: " + (pesanan.detailMenu || "-"),
  ];

  if (Array.isArray(pesanan.daftarItemCustom) && pesanan.daftarItemCustom.length > 0) {
    const namaItem = [];
    for (let i = 0; i < pesanan.daftarItemCustom.length; i++) {
      if (pesanan.daftarItemCustom[i] && pesanan.daftarItemCustom[i].nama) {
        namaItem.push(pesanan.daftarItemCustom[i].nama);
      }
    }
    if (namaItem.length > 0) {
      daftarBaris.push("- Rincian Item Custom: " + namaItem.join(", "));
    }
  }

  daftarBaris.push(
    "- Jumlah Porsi: " + pesanan.jumlahPorsi + " porsi",
    "- Layanan Penyajian: " + (pesanan.namaLayanan || "-"),
    "- Jenis Acara: " + (pesanan.jenisAcara || "-"),
    "- Jadwal Pengiriman: " +
      (pesanan.tanggalAcara || "-") +
      " pukul " +
      (pesanan.jamPengiriman || "-") +
      " WIB",
    "- Nama Pemesan: " + (pesanan.namaPemesan || "-"),
    "- No. Telepon / WA: " + (pesanan.telepon || "-"),
    "- Alamat Pengiriman: " + (pesanan.alamatPengiriman || "-")
  );

  if (pesanan.catatanKhusus) {
    daftarBaris.push("- Catatan Khusus: " + pesanan.catatanKhusus);
  }

  let barisTotal = "- Estimasi Total Biaya: " + formatRupiah(pesanan.totalAkhir || 0);
  if (Number(pesanan.persenDiskon) > 0) {
    barisTotal += " (Sudah termasuk diskon " + pesanan.persenDiskon + "%)";
  }
  daftarBaris.push(barisTotal, "", "Mohon konfirmasi ketersediaannya ya, terima kasih!");

  return daftarBaris.join("\n");
}

/**
 * Menghasilkan URL WhatsApp (wa.me) dengan nomor admin dan teks pesanan ter-encode.
 */
function buatUrlWhatsAppPesanan(pesanan, nomorTujuan) {
  const nomorBersih = String(nomorTujuan || NOMOR_WHATSAPP_ADMIN).replace(/[^0-9]/g, "");
  const nomorWa = nomorBersih.startsWith("0")
    ? "62" + nomorBersih.slice(1)
    : nomorBersih || NOMOR_WHATSAPP_ADMIN;
  return "https://wa.me/" + nomorWa + "?text=" + encodeURIComponent(buatPesanWhatsAppPesanan(pesanan));
}

// ==========================================================================
// 3. Logika DOM, Penyimpanan localStorage, jQuery & AJAX (Hanya di Browser)
// ==========================================================================
if (typeof window !== "undefined" && typeof document !== "undefined") {
  let daftarPesanan = [];
  let cacheMenuAjax = [];
  let kategoriMenuAktif = "Semua";

  function normalisasiOrder(item) {
    const alamat = item.alamatPengiriman || item.catatan || "-";
    const detail = item.detailMenu || item.namaPaket || "Paket Katering";
    const layanan = item.namaLayanan || "Nasi Box Individual";
    return {
      id: item.id || "ORD-" + Date.now(),
      modePesanan: item.modePesanan || "paket",
      labelMode: item.labelMode || "Paket Katering",
      detailMenu: detail,
      daftarItemCustom: Array.isArray(item.daftarItemCustom) ? item.daftarItemCustom : [],
      namaPemesan: item.namaPemesan || "Pemesan",
      email: item.email || "-",
      telepon: item.telepon || "-",
      kodeLayanan: item.kodeLayanan || "LAYANAN-BOX",
      namaLayanan: layanan,
      jenisAcara: item.jenisAcara || "Acara Umum",
      hargaSatuan: Number(item.hargaSatuan) || 0,
      jumlahPorsi: Number(item.jumlahPorsi) || 0,
      tanggalAcara: item.tanggalAcara || "-",
      jamPengiriman: item.jamPengiriman || "09:00",
      alamatPengiriman: alamat,
      catatanKhusus: item.catatanKhusus || "",
      subtotal: Number(item.subtotal) || 0,
      biayaLayanan: Number(item.biayaLayanan) || 0,
      persenDiskon: Number(item.persenDiskon) || 0,
      nominalDiskon: Number(item.nominalDiskon) || 0,
      totalAkhir: Number(item.totalAkhir) || 0
    };
  }

  function muatPesananDariStorage() {
    try {
      const dataTersimpan = window.localStorage.getItem(STORAGE_KEY_ORDERS);
      if (dataTersimpan === null) {
        daftarPesanan = contohPesananAwal.slice();
        window.localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(daftarPesanan));
      } else {
        const parsed = JSON.parse(dataTersimpan);
        daftarPesanan = Array.isArray(parsed) ? parsed.map(normalisasiOrder) : [];
      }
    } catch (_err) {
      daftarPesanan = contohPesananAwal.slice();
    }
  }

  function simpanPesananKeStorage() {
    try {
      window.localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(daftarPesanan));
    } catch (_err) {
      // Abaikan jika browser membatasi localStorage
    }
  }

  function catatAktivitasSesi(pesan) {
    if (typeof $ === "undefined") return;
    const waktu = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const $item = $("<li>").addClass("activity-log-item");
    const $jam = $("<span>").addClass("log-time tabular-nums").text(waktu + " WIB");
    const $teks = $("<span>").text(pesan);
    $item.append($jam).append($teks);
    $("#activity-log-list").append($item);
  }

  function ambilModeAktif() {
    const checkedRadio = document.querySelector('input[name="modePesanan"]:checked');
    return checkedRadio ? checkedRadio.value : "paket";
  }

  function ambilCustomItemsTercentang() {
    const checkboxes = document.querySelectorAll(".custom-menu-checkbox:checked");
    const hasil = [];
    for (let i = 0; i < checkboxes.length; i++) {
      const cb = checkboxes[i];
      hasil.push({
        kategori: cb.getAttribute("data-kategori") || "lainnya",
        nama: cb.getAttribute("data-nama") || "Item Custom",
        harga: Number(cb.value) || 0
      });
    }
    return hasil;
  }

  function gantiModePesanan(modeBaru, gunakanAnimasi) {
    const radioTarget = document.querySelector('input[name="modePesanan"][value="' + modeBaru + '"]');
    if (radioTarget) {
      radioTarget.checked = true;
    }

    $(".mode-option-card").removeClass("is-selected");
    $('input[name="modePesanan"]:checked').closest(".mode-option-card").addClass("is-selected");

    const panels = {
      paket: $("#panel-mode-paket"),
      satuan: $("#panel-mode-satuan"),
      custom: $("#panel-mode-custom")
    };

    const keys = Object.keys(panels);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const $panel = panels[key];
      if (key === modeBaru) {
        if (gunakanAnimasi) {
          $panel.stop(true, true).slideDown(240);
        } else {
          $panel.show();
        }
      } else {
        if (gunakanAnimasi) {
          $panel.stop(true, true).slideUp(180);
        } else {
          $panel.hide();
        }
      }
    }

    perbaruiSimulatorBiaya();
  }

  /**
   * Merender kartu Paket Katering secara dinamis menggunakan DOM Vanilla JS
   */
  function renderPaketKatering() {
    const container = document.getElementById("package-grid");
    if (!container) return;
    container.innerHTML = "";

    for (let i = 0; i < daftarPaketKatering.length; i++) {
      const paket = daftarPaketKatering[i];

      const article = document.createElement("article");
      article.className = "package-card";

      const imgFrame = document.createElement("div");
      imgFrame.className = "image-frame";

      const img = document.createElement("img");
      img.src = paket.gambar;
      img.alt = "Paket " + paket.nama + " Dapur Safa Catering";
      img.setAttribute("referrerpolicy", "no-referrer");

      const fallback = document.createElement("div");
      fallback.className = "image-fallback";
      fallback.style.display = "none";
      fallback.textContent = paket.nama;

      img.onerror = function () {
        img.style.display = "none";
        fallback.style.display = "flex";
      };

      imgFrame.appendChild(img);
      imgFrame.appendChild(fallback);

      if (paket.kode === "PKT-RAPAT") {
        const featuredBadge = document.createElement("span");
        featuredBadge.className = "card-featured-badge";
        featuredBadge.textContent = "Terlaris";
        imgFrame.appendChild(featuredBadge);
      }

      const priceBadge = document.createElement("span");
      priceBadge.className = "card-price-badge tabular-nums";
      priceBadge.textContent = formatRupiah(paket.harga) + " / porsi";
      imgFrame.appendChild(priceBadge);

      article.appendChild(imgFrame);

      const body = document.createElement("div");
      body.className = "card-body";

      const catText = document.createElement("span");
      catText.className = "card-cat-text";
      catText.textContent = paket.kategori;

      const title = document.createElement("h3");
      title.textContent = paket.nama;

      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = paket.deskripsi;

      const ul = document.createElement("ul");
      ul.className = "card-items-list";
      for (let j = 0; j < paket.menu.length; j++) {
        const li = document.createElement("li");
        li.textContent = paket.menu[j];
        ul.appendChild(li);
      }

      const footerRow = document.createElement("div");
      footerRow.className = "card-footer-row";

      const minSpan = document.createElement("span");
      minSpan.className = "card-min-porsi";
      minSpan.textContent = "Min. " + paket.minimalPorsi + " Porsi";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-card-action btn-pilih-paket";
      btn.setAttribute("data-kode", paket.kode);
      btn.textContent = "Pilih Paket \u2192";

      footerRow.appendChild(minSpan);
      footerRow.appendChild(btn);

      body.appendChild(catText);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(ul);
      body.appendChild(footerRow);

      article.appendChild(body);
      container.appendChild(article);
    }
  }

  function isiOpsiPaketSelect() {
    const selectEl = document.getElementById("paket-pesanan");
    if (!selectEl) return;

    while (selectEl.options.length > 1) {
      selectEl.remove(1);
    }

    for (let i = 0; i < daftarPaketKatering.length; i++) {
      const paket = daftarPaketKatering[i];
      const option = document.createElement("option");
      option.value = paket.kode;
      option.textContent = paket.nama + " (" + formatRupiah(paket.harga) + "/porsi)";
      selectEl.appendChild(option);
    }
  }

  function isiOpsiMenuSatuanSelect(daftarMenu) {
    const selectEl = document.getElementById("menu-satuan-select");
    if (!selectEl) return;

    while (selectEl.options.length > 1) {
      selectEl.remove(1);
    }

    for (let i = 0; i < daftarMenu.length; i++) {
      const menu = daftarMenu[i];
      const option = document.createElement("option");
      option.value = menu.id;
      option.textContent =
        menu.nama + " — " + menu.kategori + " (" + formatRupiah(menu.harga) + "/porsi)";
      selectEl.appendChild(option);
    }
  }

  function perbaruiSimulatorBiaya() {
    const modeAktif = ambilModeAktif();
    const kodePaket = $("#paket-pesanan").val() || "";
    const idMenuSatuan = $("#menu-satuan-select").val() || "";
    const customItems = ambilCustomItemsTercentang();
    const jumlahPorsi = Number($("#jumlah-porsi").val()) || 0;
    const kodeLayanan = $("#jenis-layanan").val() || "";

    const ringkasCustom = hitungCustomMenu(customItems);
    $("#custom-harga-per-porsi").text(formatRupiah(ringkasCustom.hargaPerPorsi));

    const hasil = hitungSimulasiBiayaLengkap({
      modePesanan: modeAktif,
      kodePaket: kodePaket,
      idMenuSatuan: idMenuSatuan,
      customItems: customItems,
      jumlahPorsi: jumlahPorsi,
      kodeLayanan: kodeLayanan,
      sumberPaket: daftarPaketKatering,
      sumberMenuAjax: cacheMenuAjax
    });

    $("#sim-mode-nama").text(hasil.labelMode);
    $("#sim-detail-menu").text(hasil.detailMenu);
    $("#sim-jenis-layanan").text(hasil.namaLayanan);
    $("#sim-harga-satuan").text(formatRupiah(hasil.hargaSatuan));
    $("#sim-jumlah-porsi").text(hasil.jumlahPorsi + " porsi");
    $("#sim-subtotal").text(formatRupiah(hasil.subtotal));
    $("#sim-biaya-layanan").text(
      hasil.biayaLayanan > 0 ? formatRupiah(hasil.biayaLayanan) : "Rp 0 (Gratis)"
    );
    $("#sim-diskon-persen").text(hasil.persenDiskon + "%");
    $("#sim-diskon-nominal").text("- " + formatRupiah(hasil.nominalDiskon));
    $("#sim-total-akhir").text(formatRupiah(hasil.totalAkhir));
  }

  function tampilkanBannerNotifikasi(tipe, judul, pesan, urlWhatsApp) {
    const $banner = $("#form-alert-banner");
    const $waLink = $("#alert-wa-link");
    $banner.removeClass("is-success is-error");
    $banner.addClass(tipe === "success" ? "is-success" : "is-error");
    $("#alert-title").text(judul);
    $("#alert-message").text(pesan);
    if (tipe === "success" && urlWhatsApp) {
      $waLink.attr("href", urlWhatsApp).show();
    } else {
      $waLink.hide();
    }
    $banner.stop(true, true).fadeIn(250);
  }

  function bersihkanErrorField() {
    const errorIds = [
      "error-paket",
      "error-satuan",
      "error-custom",
      "error-nama",
      "error-email",
      "error-telepon",
      "error-jumlah",
      "error-layanan",
      "error-acara",
      "error-tanggal",
      "error-jam",
      "error-alamat"
    ];
    for (let i = 0; i < errorIds.length; i++) {
      const el = document.getElementById(errorIds[i]);
      if (el) el.textContent = "";
    }
    $("#order-form input, #order-form select, #order-form textarea").removeClass("is-invalid");
  }

  function tampilkanErrorField(errors) {
    const mapping = {
      paket: { errorId: "error-paket", inputId: "paket-pesanan" },
      satuan: { errorId: "error-satuan", inputId: "menu-satuan-select" },
      custom: { errorId: "error-custom", inputId: null },
      nama: { errorId: "error-nama", inputId: "nama-pemesan" },
      email: { errorId: "error-email", inputId: "email-pemesan" },
      telepon: { errorId: "error-telepon", inputId: "telepon-pemesan" },
      jumlah: { errorId: "error-jumlah", inputId: "jumlah-porsi" },
      layanan: { errorId: "error-layanan", inputId: "jenis-layanan" },
      acara: { errorId: "error-acara", inputId: "jenis-acara" },
      tanggal: { errorId: "error-tanggal", inputId: "tanggal-acara" },
      jam: { errorId: "error-jam", inputId: "jam-pengiriman" },
      alamat: { errorId: "error-alamat", inputId: "alamat-pengiriman" }
    };

    const keys = Object.keys(errors);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (mapping[key]) {
        const errSpan = document.getElementById(mapping[key].errorId);
        const inputEl = mapping[key].inputId
          ? document.getElementById(mapping[key].inputId)
          : null;
        if (errSpan) errSpan.textContent = errors[key];
        if (inputEl) inputEl.classList.add("is-invalid");
      }
    }
  }

  function renderTabelPesanan(kataKunci) {
    const tbody = document.getElementById("tbody-pesanan");
    const emptyState = document.getElementById("empty-orders-state");
    const emptyText = document.getElementById("empty-orders-text");
    if (!tbody || !emptyState || !emptyText) return;

    tbody.innerHTML = "";
    const hasilFilter = filterPesananDenganContinue(daftarPesanan, kataKunci);

    let totalPorsiKeseluruhan = 0;
    for (let k = 0; k < daftarPesanan.length; k++) {
      totalPorsiKeseluruhan += Number(daftarPesanan[k].jumlahPorsi) || 0;
    }

    $("#total-pesanan-count").text(daftarPesanan.length);
    $("#total-porsi-count").text(totalPorsiKeseluruhan);

    if (hasilFilter.length === 0) {
      emptyState.style.display = "block";
      if (daftarPesanan.length === 0) {
        emptyText.textContent = "Belum ada pesanan katering yang tersimpan.";
      } else {
        emptyText.textContent =
          'Tidak ditemukan pesanan yang cocok dengan kata kunci "' + kataKunci + '".';
      }
      return;
    }

    emptyState.style.display = "none";

    for (let i = 0; i < hasilFilter.length; i++) {
      const order = hasilFilter[i];
      const tr = document.createElement("tr");
      tr.className = "order-row";
      tr.setAttribute("data-order-id", order.id);

      // Kolom 1: No
      const tdNo = document.createElement("td");
      tdNo.className = "tabular-nums";
      tdNo.textContent = String(i + 1);

      // Kolom 2: Pemesan & Alamat
      const tdPemesan = document.createElement("td");
      const spanNama = document.createElement("span");
      spanNama.className = "order-primary-text";
      spanNama.textContent = order.namaPemesan;
      const spanKontak = document.createElement("span");
      spanKontak.className = "order-sub-text";
      spanKontak.textContent = order.telepon + " · " + order.email;
      const spanAlamat = document.createElement("span");
      spanAlamat.className = "order-sub-text";
      spanAlamat.textContent = order.alamatPengiriman;
      tdPemesan.appendChild(spanNama);
      tdPemesan.appendChild(spanKontak);
      tdPemesan.appendChild(spanAlamat);
      if (order.catatanKhusus) {
        const spanCatatan = document.createElement("span");
        spanCatatan.className = "order-sub-text";
        spanCatatan.textContent = "Catatan: " + order.catatanKhusus;
        tdPemesan.appendChild(spanCatatan);
      }

      // Kolom 3: Jenis & Detail Menu (termasuk daftar item jika Custom Menu)
      const tdMenu = document.createElement("td");
      const spanMode = document.createElement("span");
      spanMode.className = "order-sub-text";
      spanMode.textContent = order.labelMode;
      const spanDetailMenu = document.createElement("span");
      spanDetailMenu.className = "order-primary-text";
      spanDetailMenu.textContent =
        order.modePesanan === "custom"
          ? "Custom Menu (" + order.daftarItemCustom.length + " Item)"
          : order.detailMenu;
      tdMenu.appendChild(spanMode);
      tdMenu.appendChild(spanDetailMenu);

      if (order.modePesanan === "custom" && order.daftarItemCustom.length > 0) {
        const ulCustom = document.createElement("ul");
        ulCustom.className = "custom-items-inline-list";
        for (let c = 0; c < order.daftarItemCustom.length; c++) {
          const li = document.createElement("li");
          li.textContent = order.daftarItemCustom[c].nama;
          ulCustom.appendChild(li);
        }
        tdMenu.appendChild(ulCustom);
      }

      // Kolom 4: Layanan & Jadwal (Tanggal + Jam)
      const tdLayanan = document.createElement("td");
      const spanLayanan = document.createElement("span");
      spanLayanan.className = "order-primary-text";
      spanLayanan.textContent = order.namaLayanan;
      const spanAcara = document.createElement("span");
      spanAcara.className = "order-sub-text";
      spanAcara.textContent = "Acara: " + order.jenisAcara;
      const spanJadwal = document.createElement("span");
      spanJadwal.className = "order-sub-text tabular-nums";
      spanJadwal.textContent = order.tanggalAcara + " · " + order.jamPengiriman + " WIB";
      tdLayanan.appendChild(spanLayanan);
      tdLayanan.appendChild(spanAcara);
      tdLayanan.appendChild(spanJadwal);

      // Kolom 5: Jumlah Porsi
      const tdJumlah = document.createElement("td");
      tdJumlah.className = "tabular-nums";
      const spanJml = document.createElement("span");
      spanJml.className = "order-primary-text";
      spanJml.textContent = order.jumlahPorsi + " porsi";
      const spanDisc = document.createElement("span");
      spanDisc.className = "order-sub-text";
      spanDisc.textContent =
        order.persenDiskon > 0 ? "Diskon " + order.persenDiskon + "%" : "Harga normal";
      tdJumlah.appendChild(spanJml);
      tdJumlah.appendChild(spanDisc);

      // Kolom 6: Total Biaya
      const tdTotal = document.createElement("td");
      tdTotal.className = "tabular-nums";
      const spanTotal = document.createElement("span");
      spanTotal.className = "order-primary-text";
      spanTotal.textContent = formatRupiah(order.totalAkhir);
      const spanSub = document.createElement("span");
      spanSub.className = "order-sub-text";
      spanSub.textContent = "Subtotal: " + formatRupiah(order.subtotal);
      tdTotal.appendChild(spanTotal);
      tdTotal.appendChild(spanSub);
      if (order.biayaLayanan > 0) {
        const spanFee = document.createElement("span");
        spanFee.className = "order-sub-text";
        spanFee.textContent = "+Layanan: " + formatRupiah(order.biayaLayanan);
        tdTotal.appendChild(spanFee);
      }

      // Kolom 7: Tombol Hapus
      const tdAksi = document.createElement("td");
      const btnHapus = document.createElement("button");
      btnHapus.type = "button";
      btnHapus.className = "btn-delete-row";
      btnHapus.setAttribute("data-id", order.id);
      btnHapus.setAttribute("aria-label", "Hapus pesanan " + order.namaPemesan);
      btnHapus.textContent = "Hapus";
      tdAksi.appendChild(btnHapus);

      tr.appendChild(tdNo);
      tr.appendChild(tdPemesan);
      tr.appendChild(tdMenu);
      tr.appendChild(tdLayanan);
      tr.appendChild(tdJumlah);
      tr.appendChild(tdTotal);
      tr.appendChild(tdAksi);

      tbody.appendChild(tr);
    }

    perbaruiDokumenNotaResmi(ambilPesananLangsungDariStorage());
  }

  function ambilPesananLangsungDariStorage() {
    try {
      const mentah = window.localStorage.getItem(STORAGE_KEY_ORDERS);
      if (mentah !== null) {
        const parsed = JSON.parse(mentah);
        if (Array.isArray(parsed)) {
          return parsed.map(normalisasiOrder);
        }
      }
    } catch (_err) {
      // Gunakan cache daftarPesanan jika akses localStorage dibatasi
    }
    return daftarPesanan.slice();
  }

  function tampilkanStatusEkspor(tipe, pesanHtml) {
    const $banner = $("#orders-export-status");
    if ($banner.length === 0) return;
    $banner
      .removeClass("status-info status-success status-error")
      .addClass(tipe === "success" ? "status-success" : "status-error")
      .html(pesanHtml)
      .stop(true, true)
      .fadeIn(220);
  }

  function perbaruiQrisNotaResmi(totalAkhirPesanan, nomorArsip) {
    const skema = String($("#nota-qris-skema").val() || "100");
    const nominalTagihan =
      skema === "50" ? Math.round((Number(totalAkhirPesanan) || 0) * 0.5) : Number(totalAkhirPesanan) || 0;
    const labelSkema =
      skema === "50" ? "Nominal Tagihan (Uang Muka / DP 50%)" : "Nominal Tagihan (Pelunasan 100%)";

    const payloadQris = buatPayloadQris(nominalTagihan, nomorArsip);
    const svgMarkup = buatSvgQrCode(payloadQris);

    $("#nota-qris-skema-label").text(labelSkema);
    $("#nota-qris-nominal").text(formatRupiah(nominalTagihan));
    $("#nota-qris-ref").text(nomorArsip);
    $("#nota-qris-svg-box").html(svgMarkup).attr("data-payload-length", String(payloadQris.length));
  }

  function perbaruiDokumenNotaResmi(sumberOrder) {
    const daftar = Array.isArray(sumberOrder) ? sumberOrder : ambilPesananLangsungDariStorage();
    const meta = formatMetadataArsip(new Date());
    const ringkasan = hitungRingkasanArsipPesanan(daftar);

    $("#nota-nomor-arsip").text(meta.nomorArsip);
    $("#nota-tanggal-cetak").text(meta.tanggalCetakLabel);
    $("#nota-total-pesanan").text(ringkasan.totalPesanan + " Pesanan");
    $("#nota-total-porsi").text(ringkasan.totalPorsi + " Porsi");
    $("#nota-total-nilai").text(formatRupiah(ringkasan.totalAkhir));
    $("#nota-footer-porsi").html("<strong>" + ringkasan.totalPorsi + " porsi</strong>");
    $("#nota-footer-total").html("<strong>" + formatRupiah(ringkasan.totalAkhir) + "</strong>");

    perbaruiQrisNotaResmi(ringkasan.totalAkhir, meta.nomorArsip);

    const tbodyNota = document.getElementById("nota-tbody-arsip");
    if (!tbodyNota) return;
    tbodyNota.innerHTML = "";

    for (let i = 0; i < daftar.length; i++) {
      const order = daftar[i];
      const tr = document.createElement("tr");

      const tdNo = document.createElement("td");
      tdNo.className = "tabular-nums";
      tdNo.textContent = String(i + 1);

      const tdPemesan = document.createElement("td");
      const sNama = document.createElement("span");
      sNama.className = "order-primary-text";
      sNama.textContent = order.namaPemesan;
      const sKontak = document.createElement("span");
      sKontak.className = "order-sub-text";
      sKontak.textContent = order.telepon + " · " + order.email;
      const sAlamat = document.createElement("span");
      sAlamat.className = "order-sub-text";
      sAlamat.textContent = order.alamatPengiriman;
      tdPemesan.appendChild(sNama);
      tdPemesan.appendChild(sKontak);
      tdPemesan.appendChild(sAlamat);
      if (order.catatanKhusus) {
        const sCat = document.createElement("span");
        sCat.className = "order-sub-text";
        sCat.textContent = "Catatan: " + order.catatanKhusus;
        tdPemesan.appendChild(sCat);
      }

      const tdMenu = document.createElement("td");
      const sMode = document.createElement("span");
      sMode.className = "order-sub-text";
      sMode.textContent = order.labelMode;
      const sDetail = document.createElement("span");
      sDetail.className = "order-primary-text";
      sDetail.textContent =
        order.modePesanan === "custom"
          ? "Custom Menu (" + order.daftarItemCustom.length + " Item)"
          : order.detailMenu;
      tdMenu.appendChild(sMode);
      tdMenu.appendChild(sDetail);

      if (order.modePesanan === "custom" && order.daftarItemCustom.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "custom-items-inline-list";
        for (let j = 0; j < order.daftarItemCustom.length; j++) {
          const li = document.createElement("li");
          li.textContent = order.daftarItemCustom[j].nama;
          ul.appendChild(li);
        }
        tdMenu.appendChild(ul);
      }

      const tdLayanan = document.createElement("td");
      const sLay = document.createElement("span");
      sLay.className = "order-primary-text";
      sLay.textContent = order.namaLayanan;
      const sAcara = document.createElement("span");
      sAcara.className = "order-sub-text";
      sAcara.textContent = "Acara: " + order.jenisAcara;
      const sJadwal = document.createElement("span");
      sJadwal.className = "order-sub-text tabular-nums";
      sJadwal.textContent = order.tanggalAcara + " · " + order.jamPengiriman + " WIB";
      tdLayanan.appendChild(sLay);
      tdLayanan.appendChild(sAcara);
      tdLayanan.appendChild(sJadwal);

      const tdPorsi = document.createElement("td");
      tdPorsi.className = "tabular-nums";
      const sPorsi = document.createElement("span");
      sPorsi.className = "order-primary-text";
      sPorsi.textContent = order.jumlahPorsi + " porsi";
      const sDiskon = document.createElement("span");
      sDiskon.className = "order-sub-text";
      sDiskon.textContent =
        order.persenDiskon > 0 ? "Diskon " + order.persenDiskon + "%" : "Harga normal";
      tdPorsi.appendChild(sPorsi);
      tdPorsi.appendChild(sDiskon);

      const tdTotal = document.createElement("td");
      tdTotal.className = "tabular-nums";
      const sTot = document.createElement("span");
      sTot.className = "order-primary-text";
      sTot.textContent = formatRupiah(order.totalAkhir);
      const sSub = document.createElement("span");
      sSub.className = "order-sub-text";
      sSub.textContent = "Subtotal: " + formatRupiah(order.subtotal);
      tdTotal.appendChild(sTot);
      tdTotal.appendChild(sSub);
      if (order.biayaLayanan > 0) {
        const sFee = document.createElement("span");
        sFee.className = "order-sub-text";
        sFee.textContent = "+Layanan: " + formatRupiah(order.biayaLayanan);
        tdTotal.appendChild(sFee);
      }

      tr.appendChild(tdNo);
      tr.appendChild(tdPemesan);
      tr.appendChild(tdMenu);
      tr.appendChild(tdLayanan);
      tr.appendChild(tdPorsi);
      tr.appendChild(tdTotal);
      tbodyNota.appendChild(tr);
    }
  }

  function eksporDaftarPesananKePdf() {
    const daftar = ambilPesananLangsungDariStorage();
    if (daftar.length === 0) {
      tampilkanStatusEkspor(
        "error",
        "<strong>Tidak dapat mengekspor PDF:</strong> Belum ada pesanan tersimpan di <code>localStorage</code>."
      );
      catatAktivitasSesi("Ekspor PDF dibatalkan karena belum ada pesanan tersimpan.");
      return null;
    }

    const hasilPdf = buatKontenPdfArsip(daftar, new Date());
    const blob = new Blob([hasilPdf.pdfString], { type: "application/pdf" });
    const urlObj = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = urlObj;
    link.download = hasilPdf.namaFile;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(function () {
      URL.revokeObjectURL(urlObj);
    }, 1500);

    tampilkanStatusEkspor(
      "success",
      "<strong>Arsip PDF Berhasil Diunduh:</strong> Berkas <code>" +
        hasilPdf.namaFile +
        "</code> (" +
        hasilPdf.ringkasan.totalPesanan +
        " pesanan · " +
        formatRupiah(hasilPdf.ringkasan.totalAkhir) +
        ") siap untuk arsip panitia."
    );
    catatAktivitasSesi(
      "Arsip PDF diekspor: " +
        hasilPdf.namaFile +
        " (" +
        hasilPdf.ringkasan.totalPesanan +
        " pesanan)."
    );
    return hasilPdf;
  }

  function bukaModalNotaResmi() {
    const daftar = ambilPesananLangsungDariStorage();
    if (daftar.length === 0) {
      tampilkanStatusEkspor(
        "error",
        "<strong>Nota Resmi kosong:</strong> Tambahkan minimal satu pesanan terlebih dahulu sebelum mencetak arsip panitia."
      );
      catatAktivitasSesi("Cetak Nota Resmi dibatalkan karena daftar pesanan masih kosong.");
      return;
    }

    perbaruiDokumenNotaResmi(daftar);
    const $dialog = $("#modal-nota-resmi");
    const dialogEl = $dialog.get(0);

    if (dialogEl && typeof dialogEl.showModal === "function") {
      if (!dialogEl.open) {
        const kurangiGerak =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (kurangiGerak) {
          $dialog.css({ opacity: 1, transform: "scale(1)" });
          dialogEl.showModal();
        } else {
          $dialog.stop(true, true).css({ opacity: 0, transform: "scale(0.9)" });
          dialogEl.showModal();
          $({ progress: 0 }).animate(
            { progress: 1 },
            {
              duration: 300,
              easing: "swing",
              step: function (now) {
                const skala = 0.9 + 0.1 * now;
                $dialog.css({
                  opacity: now,
                  transform: "scale(" + skala.toFixed(4) + ")"
                });
              },
              complete: function () {
                $dialog.css({ opacity: 1, transform: "scale(1)" });
              }
            }
          );
        }
      }
      catatAktivitasSesi(
        "Pratinjau Nota Resmi panitia & QRIS dibuka (" + daftar.length + " pesanan)."
      );
    } else {
      window.print();
    }
  }

  function tutupModalNotaResmi() {
    const $dialog = $("#modal-nota-resmi");
    const dialogEl = $dialog.get(0);
    if (!dialogEl || !dialogEl.open) return;

    const kurangiGerak =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (kurangiGerak) {
      dialogEl.close();
      $dialog.css({ opacity: "", transform: "" });
      return;
    }

    $({ progress: 1 }).animate(
      { progress: 0 },
      {
        duration: 180,
        easing: "swing",
        step: function (now) {
          const skala = 0.93 + 0.07 * now;
          $dialog.css({
            opacity: now,
            transform: "scale(" + skala.toFixed(4) + ")"
          });
        },
        complete: function () {
          if (dialogEl.open) {
            dialogEl.close();
          }
          $dialog.css({ opacity: "", transform: "" });
        }
      }
    );
  }

  function renderVariasiMenuAjax(kategori) {
    const grid = document.getElementById("ajax-menu-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const daftarTampil = [];
    for (let i = 0; i < cacheMenuAjax.length; i++) {
      const item = cacheMenuAjax[i];
      if (kategori !== "Semua" && item.kategori !== kategori) {
        continue; // Gunakan continue untuk melewati kategori yang tidak aktif
      }
      daftarTampil.push(item);
    }

    for (let j = 0; j < daftarTampil.length; j++) {
      const menu = daftarTampil[j];
      const article = document.createElement("article");
      article.className = "menu-card";

      const imgFrame = document.createElement("div");
      imgFrame.className = "image-frame";

      const img = document.createElement("img");
      img.src = menu.gambar;
      img.alt = menu.nama + " — Dapur Safa Catering";
      img.setAttribute("referrerpolicy", "no-referrer");

      const fallback = document.createElement("div");
      fallback.className = "image-fallback";
      fallback.style.display = "none";
      fallback.textContent = menu.nama;

      img.onerror = function () {
        img.style.display = "none";
        fallback.style.display = "flex";
      };

      imgFrame.appendChild(img);
      imgFrame.appendChild(fallback);

      if (menu.unggulan) {
        const badgeFav = document.createElement("span");
        badgeFav.className = "card-featured-badge";
        badgeFav.textContent = "Favorit";
        imgFrame.appendChild(badgeFav);
      }

      const priceBadge = document.createElement("span");
      priceBadge.className = "card-price-badge tabular-nums";
      priceBadge.textContent = formatRupiah(menu.harga) + " / porsi";
      imgFrame.appendChild(priceBadge);

      article.appendChild(imgFrame);

      const body = document.createElement("div");
      body.className = "card-body";

      const catText = document.createElement("span");
      catText.className = "card-cat-text";
      catText.textContent = menu.kategori;

      const title = document.createElement("h3");
      title.textContent = menu.nama;

      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = menu.deskripsi;

      const ul = document.createElement("ul");
      ul.className = "card-items-list";
      if (Array.isArray(menu.komposisi)) {
        for (let m = 0; m < menu.komposisi.length; m++) {
          const li = document.createElement("li");
          li.textContent = menu.komposisi[m];
          ul.appendChild(li);
        }
      }

      const footerRow = document.createElement("div");
      footerRow.className = "card-footer-row";

      const minSpan = document.createElement("span");
      minSpan.className = "card-min-porsi";
      minSpan.textContent = "Min. " + menu.minimalPorsi + " Porsi";

      const btnPesanMenu = document.createElement("button");
      btnPesanMenu.type = "button";
      btnPesanMenu.className = "btn-card-action btn-pesan-menu";
      btnPesanMenu.setAttribute("data-menu-id", menu.id);
      btnPesanMenu.textContent = "Pesan Menu Ini \u2192";

      footerRow.appendChild(minSpan);
      footerRow.appendChild(btnPesanMenu);

      body.appendChild(catText);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(ul);
      body.appendChild(footerRow);
      article.appendChild(body);
      grid.appendChild(article);
    }
  }

  /**
   * Memuat data variasi menu dari data.json secara asinkron dengan $.ajax()
   */
  function muatVariasiMenuAjax(kategoriTarget) {
    const $status = $("#ajax-status-banner");
    $status
      .removeClass("status-success status-error")
      .addClass("status-info")
      .text("Memperbarui daftar variasi menu terbaru untuk acara Anda...");

    $.ajax({
      url: "data.json",
      method: "GET",
      dataType: "json",
      cache: false,
      success: function (response) {
        if (response && Array.isArray(response.menuVariasi)) {
          cacheMenuAjax = response.menuVariasi;
          isiOpsiMenuSatuanSelect(cacheMenuAjax);
          renderVariasiMenuAjax(kategoriTarget || kategoriMenuAktif);
          perbaruiSimulatorBiaya();
          $status
            .removeClass("status-info status-error")
            .addClass("status-success")
            .html(
              "<strong>Menu Siap Dipilih:</strong> Tersedia " +
                cacheMenuAjax.length +
                " pilihan menu Nusantara terbaru untuk acara Anda."
            );
          catatAktivitasSesi(
            "Katalog menu AJAX dimuat (" + cacheMenuAjax.length + " variasi menu)."
          );
        } else {
          $status
            .removeClass("status-info status-success")
            .addClass("status-error")
            .text(
              "Maaf, daftar menu belum dapat ditampilkan saat ini. Silakan tekan Segarkan Daftar Menu."
            );
        }
      },
      error: function () {
        $status
          .removeClass("status-info status-success")
          .addClass("status-error")
          .text(
            "Maaf, daftar menu sedang tidak dapat dimuat. Silakan coba segarkan kembali beberapa saat lagi."
          );
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const tanggalInput = document.getElementById("tanggal-acara");
    const jamInput = document.getElementById("jam-pengiriman");
    const hariIniISO = dapatkanTanggalHariIniISO();
    if (tanggalInput) {
      tanggalInput.setAttribute("min", hariIniISO);
      tanggalInput.value = hariIniISO;
    }

    renderPaketKatering();
    isiOpsiPaketSelect();
    muatPesananDariStorage();
    renderTabelPesanan("");
    perbaruiSimulatorBiaya();

    // Listener perubahan mode layanan (Radio button)
    const modeRadios = document.querySelectorAll('input[name="modePesanan"]');
    for (let i = 0; i < modeRadios.length; i++) {
      modeRadios[i].addEventListener("change", function () {
        bersihkanErrorField();
        gantiModePesanan(this.value, true);
        catatAktivitasSesi("Mode pemesanan diubah ke: " + this.value + ".");
      });
    }

    // Listener kalkulasi real-time untuk input pilihan paket, menu satuan, layanan, porsi & custom checkbox
    const selectPaketEl = document.getElementById("paket-pesanan");
    const selectSatuanEl = document.getElementById("menu-satuan-select");
    const selectLayananEl = document.getElementById("jenis-layanan");
    const jumlahPorsiEl = document.getElementById("jumlah-porsi");

    if (selectPaketEl) selectPaketEl.addEventListener("change", perbaruiSimulatorBiaya);
    if (selectSatuanEl) selectSatuanEl.addEventListener("change", perbaruiSimulatorBiaya);
    if (selectLayananEl) selectLayananEl.addEventListener("change", perbaruiSimulatorBiaya);
    if (jumlahPorsiEl) jumlahPorsiEl.addEventListener("input", perbaruiSimulatorBiaya);

    const customCheckboxes = document.querySelectorAll(".custom-menu-checkbox");
    for (let c = 0; c < customCheckboxes.length; c++) {
      customCheckboxes[c].addEventListener("change", perbaruiSimulatorBiaya);
    }

    // Event listener Vanilla JS submit form dengan preventDefault() & validasi ketat
    const orderForm = document.getElementById("order-form");
    if (orderForm) {
      orderForm.addEventListener("submit", function (event) {
        event.preventDefault();
        bersihkanErrorField();

        const modeAktif = ambilModeAktif();
        const customItems = ambilCustomItemsTercentang();

        const dataForm = {
          modePesanan: modeAktif,
          kodePaket: $("#paket-pesanan").val(),
          idMenuSatuan: $("#menu-satuan-select").val(),
          customItems: customItems,
          namaPemesan: $("#nama-pemesan").val(),
          email: $("#email-pemesan").val(),
          telepon: $("#telepon-pemesan").val(),
          jumlahPorsi: $("#jumlah-porsi").val(),
          kodeLayanan: $("#jenis-layanan").val(),
          jenisAcara: $("#jenis-acara").val(),
          tanggalAcara: $("#tanggal-acara").val(),
          jamPengiriman: $("#jam-pengiriman").val(),
          alamatPengiriman: $("#alamat-pengiriman").val(),
          catatanKhusus: $("#catatan-khusus").val()
        };

        const hasilValidasi = validasiFormPesanan(
          dataForm,
          dapatkanTanggalHariIniISO(),
          cacheMenuAjax
        );

        if (!hasilValidasi.valid) {
          tampilkanErrorField(hasilValidasi.errors);
          tampilkanBannerNotifikasi(
            "error",
            "Periksa Kembali Formulir",
            "Masih terdapat kolom wajib yang belum valid atau Lauk Utama belum dipilih. Silakan lengkapi sesuai petunjuk."
          );
          return;
        }

        const simulasi = hitungSimulasiBiayaLengkap({
          modePesanan: modeAktif,
          kodePaket: dataForm.kodePaket,
          idMenuSatuan: dataForm.idMenuSatuan,
          customItems: customItems,
          jumlahPorsi: dataForm.jumlahPorsi,
          kodeLayanan: dataForm.kodeLayanan,
          sumberPaket: daftarPaketKatering,
          sumberMenuAjax: cacheMenuAjax
        });

        const pesananBaru = {
          id: "ORD-" + Date.now(),
          modePesanan: simulasi.modePesanan,
          labelMode: simulasi.labelMode,
          detailMenu: simulasi.detailMenu,
          daftarItemCustom: simulasi.daftarItemCustom,
          namaPemesan: String(dataForm.namaPemesan).trim(),
          email: String(dataForm.email).trim(),
          telepon: String(dataForm.telepon).replace(/[\s\-()]/g, ""),
          kodeLayanan: dataForm.kodeLayanan,
          namaLayanan: simulasi.namaLayanan,
          jenisAcara: dataForm.jenisAcara,
          hargaSatuan: simulasi.hargaSatuan,
          jumlahPorsi: simulasi.jumlahPorsi,
          tanggalAcara: dataForm.tanggalAcara,
          jamPengiriman: dataForm.jamPengiriman,
          alamatPengiriman: String(dataForm.alamatPengiriman).trim(),
          catatanKhusus: String(dataForm.catatanKhusus || "").trim(),
          subtotal: simulasi.subtotal,
          biayaLayanan: simulasi.biayaLayanan,
          persenDiskon: simulasi.persenDiskon,
          nominalDiskon: simulasi.nominalDiskon,
          totalAkhir: simulasi.totalAkhir
        };

        daftarPesanan.unshift(pesananBaru);
        simpanPesananKeStorage();

        const kataKunciSaatIni = String($("#search-pesanan").val() || "");
        renderTabelPesanan(kataKunciSaatIni);

        const urlWhatsApp = buatUrlWhatsAppPesanan(pesananBaru, NOMOR_WHATSAPP_ADMIN);

        tampilkanBannerNotifikasi(
          "success",
          "Pesanan Disimpan & Diarahkan ke WhatsApp",
          "Pesanan " +
            pesananBaru.labelMode +
            " (" +
            pesananBaru.detailMenu +
            ", " +
            pesananBaru.jumlahPorsi +
            " porsi) dengan estimasi akhir " +
            formatRupiah(pesananBaru.totalAkhir) +
            " telah dicatat. Halaman WhatsApp akan terbuka dengan pesan siap kirim.",
          urlWhatsApp
        );

        catatAktivitasSesi(
          "Pesanan " +
            pesananBaru.labelMode +
            " disimpan & diarahkan ke WhatsApp: " +
            pesananBaru.namaPemesan +
            " (" +
            pesananBaru.jumlahPorsi +
            " porsi)."
        );

        // Arahkan ke WhatsApp tanpa window.open() agar aman di preview iframe
        try {
          const tautanWa = document.createElement("a");
          tautanWa.href = urlWhatsApp;
          tautanWa.target = "_blank";
          tautanWa.rel = "noopener noreferrer";
          tautanWa.style.display = "none";
          document.body.appendChild(tautanWa);
          tautanWa.click();
          document.body.removeChild(tautanWa);
        } catch (errWa) {
          // Fallback tombol link WhatsApp sudah tersedia di banner sukses
        }

        orderForm.reset();
        if (tanggalInput) tanggalInput.value = dapatkanTanggalHariIniISO();
        if (jamInput) jamInput.value = "09:00";
        if (jumlahPorsiEl) jumlahPorsiEl.value = "20";
        gantiModePesanan("paket", false);
      });
    }

    // ======================================================================
    // 4. Interaksi jQuery 3.7.1 (Selector ID, Class, Tag, Effects & Events)
    // ======================================================================
    if (typeof $ !== "undefined") {
      muatVariasiMenuAjax("Semua");

      // Toggle Menu Mobile Hamburger (.click)
      $("#nav-toggle").click(function () {
        const $nav = $("#main-nav");
        const isOpen = $nav.hasClass("is-open");
        $nav.toggleClass("is-open");
        $(this).attr("aria-expanded", String(!isOpen));
      });

      // Tag Selector: tutup drawer navigasi mobile saat tautan menu diklik
      $("header nav a").click(function () {
        $("#main-nav").removeClass("is-open");
        $("#nav-toggle").attr("aria-expanded", "false");
      });

      // Event Delegation (.on): Pilih Paket Unggulan -> aktifkan Mode Paket + scroll ke Form
      $("#package-grid").on("click", ".btn-pilih-paket", function () {
        const kode = $(this).attr("data-kode");
        bersihkanErrorField();
        gantiModePesanan("paket", true);
        $("#paket-pesanan").val(kode);
        perbaruiSimulatorBiaya();

        const paket = cariPaketByKode(kode, daftarPaketKatering);
        if (paket) {
          catatAktivitasSesi("Paket unggulan dipilih ke form: " + paket.nama + ".");
        }
        const formSection = document.getElementById("form-pemesanan");
        if (formSection) {
          formSection.scrollIntoView({ behavior: "smooth" });
        }
      });

      // Event Delegation (.on): "Pesan Menu Ini" pada kartu menu AJAX -> Mode Menu Satuan + scroll
      $("#ajax-menu-grid").on("click", ".btn-pesan-menu", function () {
        const menuId = $(this).attr("data-menu-id");
        bersihkanErrorField();
        gantiModePesanan("satuan", true);
        $("#menu-satuan-select").val(menuId);
        perbaruiSimulatorBiaya();

        const menu = cariMenuAjaxById(menuId, cacheMenuAjax);
        if (menu) {
          catatAktivitasSesi("Menu satuan dipilih dari katalog AJAX: " + menu.nama + ".");
        }
        const formSection = document.getElementById("form-pemesanan");
        if (formSection) {
          formSection.scrollIntoView({ behavior: "smooth" });
        }
      });

      // Filter Kategori Variasi Menu AJAX (.click)
      $(".filter-btn").click(function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
        kategoriMenuAktif = $(this).attr("data-category") || "Semua";
        renderVariasiMenuAjax(kategoriMenuAktif);
        catatAktivitasSesi("Filter menu diubah ke kategori: " + kategoriMenuAktif + ".");
      });

      // Muat Ulang Menu AJAX (.click)
      $("#btn-reload-ajax").click(function () {
        muatVariasiMenuAjax(kategoriMenuAktif);
      });

      // Toggle Drawer Ketentuan Diskon & Biaya Layanan dengan .slideToggle()
      $("#btn-toggle-diskon").click(function () {
        const expanded = $(this).attr("aria-expanded") === "true";
        $(this).attr("aria-expanded", String(!expanded));
        $(this).find(".toggle-chevron").text(expanded ? "+" : "−");
        $("#diskon-drawer").slideToggle(220);
      });

      // Tutup Alert Banner dengan .fadeOut()
      $("#btn-close-alert").click(function () {
        $("#form-alert-banner").fadeOut(200);
      });

      // Reset Formulir Pemesanan (.click)
      $("#btn-reset-form").click(function () {
        if (orderForm) orderForm.reset();
        if (tanggalInput) tanggalInput.value = dapatkanTanggalHariIniISO();
        if (jamInput) jamInput.value = "09:00";
        if (jumlahPorsiEl) jumlahPorsiEl.value = "20";
        bersihkanErrorField();
        $("#form-alert-banner").fadeOut(180);
        gantiModePesanan("paket", true);
        catatAktivitasSesi("Formulir pemesanan direset.");
      });

      // JQuery .focus() dan .blur() pada kolom input formulir
      $("#order-form input, #order-form select, #order-form textarea")
        .focus(function () {
          $(this).addClass("is-focused");
        })
        .blur(function () {
          $(this).removeClass("is-focused");
        });

      // Pencarian Live Daftar Pesanan dengan .keyup()
      $("#search-pesanan").keyup(function () {
        const kataKunci = String($(this).val() || "");
        renderTabelPesanan(kataKunci);
      });

      // Event Delegation (.on) untuk tombol Hapus per baris dengan .fadeOut() + .remove()
      $("#tbody-pesanan").on("click", ".btn-delete-row", function () {
        const $btn = $(this);
        const idTarget = $btn.attr("data-id");
        const $row = $btn.closest("tr");

        let namaTerhapus = "pesanan";
        const daftarBaru = [];
        for (let i = 0; i < daftarPesanan.length; i++) {
          if (daftarPesanan[i].id === idTarget) {
            namaTerhapus = daftarPesanan[i].namaPemesan;
            continue;
          }
          daftarBaru.push(daftarPesanan[i]);
        }

        daftarPesanan = daftarBaru;
        simpanPesananKeStorage();

        $row.fadeOut(220, function () {
          $(this).remove();
          renderTabelPesanan(String($("#search-pesanan").val() || ""));
        });

        catatAktivitasSesi("Pesanan dihapus: " + namaTerhapus + ".");
      });

      // Tombol Hapus Semua Pesanan (.click)
      $("#btn-hapus-semua").click(function () {
        if (daftarPesanan.length === 0) return;
        const jumlahSebelumnya = daftarPesanan.length;
        daftarPesanan = [];
        simpanPesananKeStorage();
        $("table tbody tr").fadeOut(200, function () {
          $(this).remove();
          renderTabelPesanan("");
        });
        $("#search-pesanan").val("");
        $("#orders-export-status").fadeOut(180);
        catatAktivitasSesi("Semua pesanan (" + jumlahSebelumnya + " data) telah dibersihkan.");
      });

      // Tombol Ekspor PDF Arsip Panitia (.click)
      $("#btn-ekspor-pdf").click(function () {
        eksporDaftarPesananKePdf();
      });

      // Tombol Cetak Nota Resmi -> buka pratinjau Nota Resmi dari localStorage (.click)
      $("#btn-cetak-nota").click(function () {
        bukaModalNotaResmi();
      });

      // Tombol Cetak di dalam Modal Nota Resmi
      $("#btn-print-modal-nota").click(function () {
        perbaruiDokumenNotaResmi(ambilPesananLangsungDariStorage());
        catatAktivitasSesi("Dialog cetak Nota Resmi panitia dijalankan.");
        window.print();
      });

      // Tombol Unduh PDF dari dalam Modal Nota Resmi
      $("#btn-download-pdf-from-modal").click(function () {
        eksporDaftarPesananKePdf();
      });

      // Ubah skema nominal QRIS (Pelunasan 100% vs DP 50%) dengan animasi halus jQuery
      $("#nota-qris-skema").on("change", function () {
        const daftar = ambilPesananLangsungDariStorage();
        const ringkasan = hitungRingkasanArsipPesanan(daftar);
        const nomorArsip = $("#nota-nomor-arsip").text() || "ARSIP-DSC";
        const $box = $("#nota-qris-svg-box");

        $box.stop(true, true).fadeOut(120, function () {
          perbaruiQrisNotaResmi(ringkasan.totalAkhir, nomorArsip);
          $box.fadeIn(200);
        });
        catatAktivitasSesi(
          "Skema QRIS diubah ke: " + ($("#nota-qris-skema").val() === "50" ? "DP 50%" : "Pelunasan 100%") + "."
        );
      });

      // Tutup Modal Nota Resmi dengan transisi jQuery fade-out & scale
      $("#btn-close-nota-modal").click(function () {
        tutupModalNotaResmi();
      });

      // Tutup dialog jika klik area backdrop di luar sheet
      $("#modal-nota-resmi").on("click", function (event) {
        if (event.target === this && this.open) {
          tutupModalNotaResmi();
        }
      });

      // Bersihkan gaya animasi inline saat dialog ditutup via tombol Escape
      $("#modal-nota-resmi").on("cancel", function () {
        $(this).css({ opacity: "", transform: "" });
      });

      // Sinkronkan dokumen Nota Resmi jika pengguna menekan Ctrl+P langsung
      window.addEventListener("beforeprint", function () {
        perbaruiDokumenNotaResmi(ambilPesananLangsungDariStorage());
      });

      // Accordion FAQ Interaktif dengan .slideToggle()
      $(".faq-question").click(function () {
        const $btn = $(this);
        const $answer = $btn.next(".faq-answer");
        const isExpanded = $btn.attr("aria-expanded") === "true";

        $btn.attr("aria-expanded", String(!isExpanded));
        $btn.find(".faq-icon").text(isExpanded ? "+" : "−");
        $answer.slideToggle(220);
      });
    }
  });
}

// Ekspor fungsi murni untuk pengujian unit otomatis (Node.js)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    daftarPaketKatering,
    daftarLayananPenyajian,
    formatRupiah,
    cariPaketByKode,
    cariMenuAjaxById,
    cariLayananByKode,
    hitungPersentaseDiskon,
    hitungBiayaLayanan,
    hitungCustomMenu,
    hitungSimulasiBiaya,
    hitungSimulasiBiayaLengkap,
    validasiEmail,
    validasiNomorTeleponIndonesia,
    validasiFormPesanan,
    filterPesananDenganContinue,
    hitungRingkasanArsipPesanan,
    bersihkanTeksPdf,
    bungkusTeksPdf,
    buatKontenPdfArsip,
    hitungCrc16Ccitt,
    buatPayloadQris,
    buatMatriksQrCode,
    buatSvgQrCode,
    NOMOR_WHATSAPP_ADMIN,
    buatPesanWhatsAppPesanan,
    buatUrlWhatsAppPesanan
  };
}
