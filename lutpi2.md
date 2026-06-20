# Product Requirement Document (PRD)
## Proyek: Website Lutfi Barbershop (LB)

---

## 1. Ringkasan Proyek (Project Overview)
* [cite_start]**Nama Produk:** Website Profil & Pemesanan Lutfi Barbershop (LB)[cite: 13].
* [cite_start]**Deskripsi:** Sebuah platform website satu halaman (Single Page Website) statis yang merepresentasikan layanan pangkas rambut kelas atas[cite: 1, 20]. [cite_start]Website ini berfokus pada kemudahan navigasi, kejelasan informasi layanan, estetika visual yang mewah, dan fitur pemesanan langsung[cite: 1, 31, 42].
* [cite_start]**Tujuan:** Membangun citra merek yang elegan, profesional, dan tepercaya guna menarik pelanggan modern yang mengutamakan kualitas perawatan (*grooming*) eksklusif[cite: 2, 19, 49, 50].

---

## 2. Tumpukan Teknologi & Batasan Arsitektur (Tech Stack & Constraints)
[cite_start]Website dikembangkan murni menggunakan teknologi sisi klien (*frontend*) tanpa adanya manajemen basis data atau pemrosesan sisi server[cite: 6, 7]:
* [cite_start]**Struktur Konten:** HTML5 Semantik[cite: 3, 134].
* [cite_start]**Gaya & Tata Letak:** CSS3 Vanilla murni (dilarang menggunakan framework seperti Bootstrap, Tailwind, dll.)[cite: 4].
* [cite_start]**Logika & Interaktivitas:** JavaScript Vanilla (Native JS)[cite: 5].
* [cite_start]**Arsitektur File:** Berkas wajib dipisahkan secara modular menjadi 3 bagian utama[cite: 8, 144]:
  * [cite_start]`index.html` (Struktur dokumen) [cite: 9, 141]
  * [cite_start]`style.css` (Gaya visual & Animasi) [cite: 10, 142]
  * [cite_start]`script.js` (Logika interaksi & Validasi) [cite: 11, 136, 143]

---

## 3. Identitas Visual & Panduan Desain (Branding & Design System)
[cite_start]Aplikasi wajib mengadopsi tema *Luxury Barbershop, Modern Minimalist,* dan *Black & White Premium*[cite: 16, 17, 18].

### 3.1 Palet Warna (Color Palette)
* [cite_start]**Hitam (`#000000`):** Warna latar belakang utama, memberikan kesan mewah[cite: 22].
* [cite_start]**Abu-abu Gelap (`#1A1A1A`):** Warna komponen, kontainer, atau kartu[cite: 24].
* [cite_start]**Putih (`#FFFFFF`):** Warna teks utama dan elemen kontras[cite: 23].
* [cite_start]**Silver (`#C0C0C0`):** Warna aksen, border, atau detail ornamen[cite: 25].

### 3.2 Tipografi (Typography)
* [cite_start]**Heading (Judul):** *Playfair Display* (Memberikan kesan klasik dan premium)[cite: 27, 30].
* [cite_start]**Body Text & UI:** *Poppins* atau *Montserrat* (Bersih, modern, dan keterbacaan tinggi)[cite: 28, 29].

---

## 4. Struktur Halaman & Fitur (Functional Requirements)

[cite_start]Website dirancang menggunakan pendekatan satu halaman yang terbagi menjadi 9 bagian utama di dalam file `index.html`[cite: 31]:

### 4.1. Navbar (Navigation Bar)
* [cite_start]**Komponen:** Logo LB, menu navigasi (Home, Tentang, Layanan, Galeri, Testimoni, Kontak), dan tombol aksen "Booking Sekarang"[cite: 34, 36, 37, 38, 39, 40, 41, 42].
* [cite_start]**Perilaku UI:** * Wajib bersifat *Sticky* (tetap berada di atas layar saat pengguna melakukan *scroll*)[cite: 45].
  * [cite_start]Responsif terhadap berbagai ukuran perangkat[cite: 44].
  * [cite_start]Memiliki efek *hover* yang elegan pada setiap tautan menu[cite: 46].

### 4.2. Hero Section
* [cite_start]**Komponen:** * Headline: *"Pangkas Rambut Premium untuk Pria Modern"* [cite: 49]
  * [cite_start]Subheadline: *"Rasakan pengalaman grooming eksklusif dengan barber profesional dan pelayanan terbaik."* [cite: 50]
  * [cite_start]Tombol Aksi (CTA): "Booking Sekarang" dan "Lihat Layanan"[cite: 51, 52, 53].
* [cite_start]**Perilaku UI:** Tampilan visual memenuhi layar penuh (*fullscreen*) [cite: 48][cite_start], menggunakan latar belakang bernuansa hitam mewah [cite: 55] [cite_start]berlapis *overlay* gelap [cite: 56][cite_start], disertai animasi masuk sederhana[cite: 57].

### 4.3. Tentang Kami (About Us)
* [cite_start]**Komponen:** Deskripsi singkat mengenai LB Barbershop [cite: 60][cite_start], penjelasan keunggulan layanan [cite: 61][cite_start], serta pengalaman barber profesional[cite: 62].
* [cite_start]**Elemen Visual:** Menampilkan 3 buah kartu keunggulan utama[cite: 63]:
  1. [cite_start]Barber Profesional [cite: 64]
  2. [cite_start]Peralatan Modern [cite: 65]
  3. [cite_start]Pelayanan Premium [cite: 66]

### 4.4. Layanan (Services)
* [cite_start]**Komponen:** Menampilkan 6 jenis layanan dalam bentuk kartu modern[cite: 68, 69]:
  1. [cite_start]Haircut Premium [cite: 70]
  2. [cite_start]Hair Styling [cite: 71]
  3. [cite_start]Beard Trim [cite: 72]
  4. [cite_start]Hair Wash [cite: 73]
  5. [cite_start]Kids Haircut [cite: 74]
  6. [cite_start]Paket Lengkap Grooming [cite: 75]
* [cite_start]**Detail Kartu:** Setiap kartu wajib memuat Ikon, Nama layanan, Deskripsi singkat, dan Informasi harga resmi[cite: 76, 77, 78, 79, 80].

### 4.5. Galeri (Gallery)
* [cite_start]**Komponen:** Grid modern yang menampilkan 6 foto contoh model rambut pria terkini[cite: 82, 83]. [cite_start]Pengembang dapat menggunakan gambar *placeholder* jika diperlukan[cite: 86].
* [cite_start]**Perilaku UI:** Mendukung responsivitas tata letak grid dan memiliki efek *hover zoom* interaktif saat kursor diarahkan ke gambar[cite: 84, 85].

### 4.6. Testimoni (Testimonials)
* [cite_start]**Komponen:** Menyediakan 3 kartu ulasan pelanggan setia atas nama[cite: 88]:
  * [cite_start]Budi Santoso [cite: 90]
  * [cite_start]Andi Pratama [cite: 91]
  * [cite_start]Rizky Maulana [cite: 92]
* [cite_start]**Detail Kartu:** Masing-masing kartu harus memiliki foto profil *placeholder*, rating bintang visual, dan kalimat komentar singkat[cite: 93, 94, 95, 96].

### 4.7. CTA Section (Call to Action)
* [cite_start]**Komponen:** * Headline: *"Siap Tampil Lebih Percaya Diri?"* [cite: 98]
  * [cite_start]Subheadline: *"Booking sekarang dan dapatkan pengalaman pangkas rambut premium."* [cite: 99]
  * [cite_start]Tombol Utama: "Booking via WhatsApp"[cite: 101, 102].

### 4.8. Kontak (Contact & Location)
* [cite_start]**Informasi:** Alamat fisik, Nomor WhatsApp operasional, Tautan Instagram, dan rincian Jam Operasional[cite: 104, 105, 106, 107, 108].
* [cite_start]**Fitur Form Sederhana:** * Input field: Nama, Nomor HP, dan Pesan[cite: 109, 110, 111, 112].
  * [cite_start]Logika: Form divalidasi langsung melalui JavaScript (memastikan input terisi dengan format benar) tanpa pengiriman data ke database[cite: 113].

### 4.9. Footer
* [cite_start]**Komponen:** Logo LB Barbershop, Teks Hak Cipta (*Copyright*), Tautan Cepat (*Quick Links*), dan Ikon Media Sosial (*Social Media*)[cite: 114, 115, 116, 117, 118, 119].

---

## 5. Persyaratan Non-Fungsional (Non-Functional Requirements)

### 5.1 Interaktivitas & Animasi (CSS Animations)
[cite_start]Website harus mengimplementasikan animasi CSS sederhana untuk meningkatkan pengalaman pengguna[cite: 120, 121]:
* [cite_start]Efek *Fade In* saat halaman digulir (*scroll*)[cite: 122].
* [cite_start]Efek interaksi *Hover* pada komponen kartu dan tombol[cite: 123, 124].
* [cite_start]Fitur *Smooth scrolling* ketika menavigasi menu tautan[cite: 125].

### 5.2 Desain Responsif (Responsive Web Design)
[cite_start]Situs web harus dapat beradaptasi secara sempurna dan optimal pada tiga kategori resolusi layar perangkat berikut[cite: 126, 127]:
* [cite_start]Tampilan Desktop [cite: 128]
* [cite_start]Tampilan Tablet [cite: 129]
* [cite_start]Tampilan Mobile / Smartphone [cite: 130]
* [cite_start]**Teknis:** Menggunakan aturan Media Query bawaan dari CSS murni[cite: 131].

### 5.3 Standar Kualitas Kode (Code Quality)
* [cite_start]Struktur file HTML wajib menggunakan elemen semantik demi kegunaan dan aksesibilitas yang baik[cite: 134].
* [cite_start]Penulisan gaya CSS harus tersusun rapi, bersih, dan terstruktur[cite: 135].
* [cite_start]Seluruh kode logika interaksi wajib diisolasi penuh di dalam file berkas `script.js`[cite: 136].
* [cite_start]Memberikan komentar dokumentasi yang informatif pada setiap bagian (*section*) kode untuk memastikan struktur mudah diedit atau dimodifikasi oleh pemula[cite: 137, 138].

---

## 6. Kriteria Keberhasilan Dokumen Keluaran (Deliverables)
[cite_start]Hasil akhir proyek yang diserahkan wajib menyertakan kode sumber utuh tanpa adanya bagian kode yang terpotong dari ketiga komponen file terpisah berikut[cite: 139, 140, 144]:
1. [cite_start]**`index.html`** [cite: 141]
2. [cite_start]**`style.css`** [cite: 142]
3. [cite_start]**`script.js`** [cite: 143]

---
*Dokumen ini dibuat sebagai acuan baku dan cetak biru (blueprint) dalam pembuatan Website Lutfi Barbershop.*