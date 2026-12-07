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
1. Buka dashboard admin di https://sttyowanabagasasi.github.io/official/admin/ dan hubungkan GitHub dengan token pribadi pengelola.
2. Pada bagian Galeri dokumentasi kegiatan, buka kartu yang sudah ada atau klik **+ Tambah dokumentasi**.
3. Isi nama dan tanggal kegiatan serta deskripsi opsional. Tambahkan 1–5 foto JPEG, PNG, atau WebP, sekaligus atau bertahap.
4. Foto pertama tampil sebagai sampul; gunakan **Jadikan sampul** pada foto lain untuk menggantinya. Foto dapat diganti atau dihapus satu per satu.
5. Pilih **Pratinjau perubahan**, lalu **Simpan ke GitHub**. Setelah deployment berhasil, foto tampil di website; klik gambar untuk melihat ukuran penuh.
6. Gunakan foto milik organisasi dan pastikan seluruh anggota yang tampak telah menyetujui publikasinya.

## Catatan konten
Informasi profil, visi, tautan media sosial, dan alamat telah dimasukkan berdasarkan data yang diberikan. Dokumentasi kegiatan dapat dikelola melalui dashboard admin; ketika belum ada kartu, website menampilkan placeholder. Periksa kembali alamat dan detail organisasi sebelum publikasi resmi.

Status: konfigurasi GitHub Pages telah dikonfirmasi oleh pemilik repository; commit ini memicu ulang proses deployment.

## Google Search Console dan mesin pencari
- Halaman publik memakai URL kanonis `https://sttyowanabagasasi.github.io/official/`, metadata SEO, Open Graph, dan data terstruktur organisasi.
- Sitemap: https://sttyowanabagasasi.github.io/official/sitemap.xml — hanya memuat halaman publik utama. Bagian navigasi dengan fragmen (#profil, #dokumentasi) bukan halaman terpisah.
- Dashboard admin dan salinan website lama menggunakan `noindex`.
- Website menggunakan project GitHub Pages di subfolder /official/. Aturan robots.txt efektif hanya pada root hostname, sehingga tidak ditambahkan robots.txt yang menyesatkan di /official/.
- Daftarkan properti **Awalan URL** di https://search.google.com/search-console/ dengan URL publik di atas. Pilih Tag HTML, masukkan nilai content pada menu Google & SEO di dashboard admin, simpan, lalu verifikasi setelah deployment.
- Kirim sitemap.xml di menu Sitemaps dan ajukan pengindeksan halaman utama via Inspeksi URL. Untuk Bing, gunakan https://www.bing.com/webmasters/ dan impor properti Search Console yang sudah terverifikasi.
- Google dan Bing menentukan waktu crawling dan pengindeksan; publikasi GitHub Pages bukan jaminan tampil atau peringkat tertentu.
