# Website STT Yowana Bagasasi Bekasi

Website profil resmi STT Yowana Bagasasi Bekasi dengan tampilan Elegant Balinese Modern Luxury, warna maroon dan gold, serta desain responsif untuk ponsel dan desktop.

## File website
- `index.html` — isi halaman, profil, visi-misi, sosial media, kegiatan, dokumentasi, dan lokasi.
- `style.css` — desain, warna, tipografi, dan tampilan responsif.
- `script.js` — menu navigasi mobile dan tahun otomatis.
- `images/` — tempat menyimpan foto dokumentasi asli organisasi.

## Tautan resmi
- Instagram: https://www.instagram.com/sttyb.patb/
- TikTok: https://www.tiktok.com/@sttyb.patb
- YouTube: https://youtube.com/@sttyowanabagasi

## Publikasi gratis dengan GitHub Pages
Repository: https://github.com/sttyowanabagasasi/official

1. Buka **Settings** pada repository.
2. Pilih **Pages** pada menu kiri.
3. Di bagian **Build and deployment**, pastikan **Source** adalah **GitHub Actions**.
4. Setiap perubahan pada branch `main` akan memicu workflow publikasi secara otomatis.
5. Setelah workflow berhasil, website dapat dibuka di: https://sttyowanabagasasi.github.io/official/

## Cara mengedit website
1. Buka https://github.com/sttyowanabagasasi/official
2. Klik file `index.html` untuk mengubah teks dan tautan.
3. Klik file `style.css` untuk mengubah warna, ukuran, dan tata letak.
4. Klik file `script.js` untuk mengubah interaksi menu.
5. Klik ikon pensil, lakukan perubahan, lalu pilih **Commit changes**.
6. GitHub Actions akan menerbitkan pembaruan setelah proses build selesai.

## Menambahkan dokumentasi foto
1. Unggah foto kegiatan ke folder `images/`.
2. Buka `index.html` dan cari bagian `gallery-grid`.
3. Ganti placeholder galeri dengan elemen gambar, misalnya:
   `<figure><img src="images/nama-foto.jpg" alt="Dokumentasi kegiatan"><figcaption>Nama kegiatan · Tahun</figcaption></figure>`
4. Gunakan foto milik organisasi dan pastikan seluruh anggota yang tampak telah menyetujui publikasinya.

## Catatan konten
Informasi profil, visi, tautan media sosial, dan alamat telah dimasukkan berdasarkan data yang diberikan. Bagian dokumentasi masih berupa placeholder dan perlu diganti dengan foto kegiatan aktual organisasi. Periksa kembali alamat dan detail organisasi sebelum publikasi resmi.

Status: konfigurasi GitHub Pages telah dikonfirmasi oleh pemilik repository; commit ini memicu ulang proses deployment.
