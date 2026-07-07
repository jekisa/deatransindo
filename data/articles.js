// ============================================================
// data/articles.js — Edit this file to add or update articles
// ============================================================
//
// HOW TO ADD A NEW ARTICLE:
//   1. Copy one of the existing objects below
//   2. Paste it at the top of the array (or anywhere)
//   3. Change every field: id, slug, title, category, excerpt,
//      author, date, readTime, image, featured, and content
//   4. The slug becomes the URL: /blog/your-slug-here
//
// FIELDS:
//   id        — unique number (increment from last)
//   slug      — URL-friendly string, no spaces (use hyphens)
//   title     — article headline
//   category  — one of: 'industry-insights' | 'business-tips' | 'guides' | 'sustainability'
//   excerpt   — short description shown on the blog list page
//   author    — author name
//   date      — publish date as 'YYYY-MM-DD'
//   readTime  — estimated read time in minutes (number)
//   image     — URL to header image (can use Unsplash or your own)
//   featured  — true = shown in Featured section, false = regular grid
//   content   — full article body as JSX (use <p>, <h2>, <ul>, <li>, etc.)
// ============================================================

import React from 'react';

export const articles = [
  {
    id: 1,
    slug: 'logistics-trends-2025',
    title: 'Tren Logistik yang Perlu Diperhatikan di Tahun 2025',
    category: 'industry-insights',
    excerpt:
      'Jelajahi tren terbaru yang membentuk industri logistik pada tahun 2025, dari pengoptimalan bertenaga AI hingga solusi pengiriman berkelanjutan.',
    author: 'Jeki sauwani',
    date: '2025-11-10',
    readTime: 5,
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
    featured: true,
    content: (
      <>
        <p>
          Industri logistik sedang mengalami transformasi bersejarah. Memasuki
          tahun 2025, beberapa tren utama muncul yang akan membentuk masa depan
          pengiriman barang dan manajemen rantai pasok.
        </p>

        <h2>1. Optimasi Rute Berbasis AI</h2>
        <p>
          Kecerdasan buatan merevolusi cara perusahaan mengoptimalkan rute
          pengiriman. Algoritma pembelajaran mesin menganalisis sejumlah besar
          data untuk memprediksi pola lalu lintas, kondisi cuaca, dan potensi
          keterlambatan, yang memungkinkan perusahaan menghemat biaya bahan
          bakar dan mengurangi emisi karbon.
        </p>
        <p>
          Integrasi AI dalam platform logistik memungkinkan penyesuaian rute
          secara real-time dan pemeliharaan prediktif, memastikan pengiriman
          tiba tepat waktu sekaligus meminimalkan biaya operasional.
        </p>

        <h2>2. Solusi Pengiriman Berkelanjutan</h2>
        <p>
          Kepedulian terhadap lingkungan mendorong penerapan praktik pelayaran
          ramah lingkungan. Kendaraan listrik, biofuel, dan program kompensasi
          karbon menjadi standar dalam industri ini. Perusahaan yang menerapkan
          keberlanjutan tidak hanya mengurangi dampak lingkungan mereka, tetapi
          juga menarik pelanggan yang peduli lingkungan.
        </p>

        <h2>3. Blockchain untuk Transparansi Rantai Pasokan</h2>
        <p>
          Teknologi Blockchain semakin populer untuk menciptakan catatan rantai
          pasokan yang transparan dan anti-rusak. Teknologi ini memungkinkan
          semua pemangku kepentingan untuk mengakses informasi real-time tentang
          status pengiriman, mengurangi penipuan, dan meningkatkan akuntabilitas.
        </p>

        <h2>4. Inovasi Pengiriman Jarak Jauh</h2>
        <p>
          Maraknya e-commerce telah menciptakan tantangan baru untuk pengiriman
          jarak dekat. Pengiriman drone, kendaraan otonom, dan pusat pemenuhan
          mikro merupakan solusi inovatif yang sedang dieksplorasi perusahaan
          untuk memenuhi ekspektasi pelanggan akan waktu pengiriman yang lebih
          cepat.
        </p>

        <h2>Kesimpulan</h2>
        <p>
          Industri logistik pada tahun 2025 ditandai oleh inovasi teknologi dan
          fokus pada keberlanjutan. Perusahaan yang mengadopsi tren ini sejak
          dini akan memperoleh keunggulan kompetitif dalam hal efisiensi,
          penghematan biaya, dan kepuasan pelanggan.
        </p>
      </>
    ),
  },
  {
    id: 2,
    slug: 'supply-chain-optimization',
    title: 'Cara Mengoptimalkan Rantai Pasokan Anda',
    category: 'business-tips',
    excerpt:
      'Temukan strategi praktis untuk menyederhanakan rantai pasokan Anda dan mengurangi biaya operasional tanpa mengorbankan kualitas.',
    author: 'Jeki sauwani',
    date: '2025-11-08',
    readTime: 7,
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
    featured: true,
    content: (
      <>
        <p>
          Rantai pasokan yang dioptimalkan dengan baik sangat penting bagi
          kesuksesan bisnis. Rantai pasokan ini mengurangi biaya, meningkatkan
          kepuasan pelanggan, dan meningkatkan efisiensi operasional. Berikut
          adalah strategi praktis untuk merampingkan rantai pasokan Anda.
        </p>

        <h2>1. Terapkan Visibilitas Real-Time</h2>
        <p>
          Berinvestasilah dalam perangkat lunak manajemen rantai pasokan yang
          menyediakan visibilitas real-time ke setiap tahapan operasi Anda. Hal
          ini memungkinkan Anda untuk mengidentifikasi hambatan dengan cepat dan
          membuat keputusan yang tepat untuk mengoptimalkan proses.
        </p>

        <h2>2. Perkuat Hubungan dengan Pemasok</h2>
        <p>
          Bangun kemitraan yang kuat dengan pemasok Anda. Komunikasi yang
          teratur, penetapan harga yang adil, dan pembayaran tepat waktu
          menciptakan rasa saling percaya dan dapat menghasilkan kualitas
          layanan yang lebih baik dan persyaratan yang lebih menguntungkan.
        </p>

        <h2>3. Optimalkan Tingkat Inventaris</h2>
        <p>
          Menemukan keseimbangan yang tepat antara memiliki inventaris yang
          cukup dan menghindari kelebihan stok sangatlah penting. Gunakan alat
          peramalan permintaan untuk memprediksi kebutuhan pelanggan secara
          akurat dan menyesuaikan tingkat inventaris sebagaimana mestinya.
        </p>

        <h2>4. Otomatiskan Proses yang Berulang</h2>
        <p>
          Otomatisasi mengurangi kesalahan manusia dan meningkatkan efisiensi.
          Dari pemrosesan pesanan hingga manajemen gudang, identifikasi area di
          mana otomatisasi dapat menyederhanakan operasi dan mengurangi biaya.
        </p>

        <h2>5. Tinjau dan Optimalkan Rute Secara Berkala</h2>
        <p>
          Analisis rute pengiriman dan kinerja operator secara berkala.
          Peningkatan kecil dalam logistik dapat menghasilkan penghematan biaya
          yang signifikan dari waktu ke waktu.
        </p>

        <h2>Kesimpulan</h2>
        <p>
          Optimalisasi rantai pasokan adalah proses berkelanjutan yang
          membutuhkan pemantauan dan penyesuaian berkelanjutan. Dengan
          menerapkan strategi ini, Anda akan menciptakan rantai pasokan yang
          lebih efisien dan hemat biaya.
        </p>
      </>
    ),
  },
  {
    id: 3,
    slug: 'sustainable-shipping',
    title: 'Sustainable Shipping: Masa Depan Hijau',
    category: 'sustainability',
    excerpt:
      'Pelajari tentang praktik pengiriman ramah lingkungan dan bagaimana bisnis Anda dapat berkontribusi pada masa depan yang lebih berkelanjutan.',
    author: 'Jeki sauwani',
    date: '2025-11-05',
    readTime: 6,
    image:
      'https://images.unsplash.com/photo-1759354017689-cf8b886b9f41?q=80&w=1071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D=crop',
    featured: false,
    content: (
      <>
        <p>
          Perubahan iklim dan isu lingkungan sedang membentuk kembali industri
          pelayaran. Perusahaan semakin banyak mengadopsi praktik berkelanjutan,
          dan pelanggan menuntut pilihan yang ramah lingkungan. Mari kita
          jelajahi bagaimana bisnis Anda dapat menjadi ramah lingkungan.
        </p>

        <h2>Dampak Pengiriman terhadap Lingkungan</h2>
        <p>
          Industri logistik dan pengiriman menyumbang sekitar 11% dari emisi
          karbon global. Dengan mengadopsi praktik berkelanjutan, bisnis dapat
          mengurangi jejak lingkungan mereka secara signifikan.
        </p>

        <h2>Pilihan Pengiriman Ramah Lingkungan</h2>
        <p>
          Beberapa alternatif pengiriman ramah lingkungan tersedia saat ini,
          termasuk pengiriman terkonsolidasi untuk mengurangi emisi secara
          keseluruhan, menggunakan transportasi kereta api untuk jarak jauh, dan
          memilih mitra pengiriman yang berkomitmen pada keberlanjutan.
        </p>

        <h2>Program Kompensasi Karbon</h2>
        <p>
          Banyak perusahaan berinvestasi dalam program kompensasi karbon untuk
          menetralkan emisi pengiriman mereka. Program-program ini mendukung
          proyek energi terbarukan dan upaya konservasi lingkungan di seluruh
          dunia.
        </p>

        <h2>Manfaat Pengiriman Ramah Lingkungan</h2>
        <p>
          Selain manfaat lingkungan, praktik pengiriman berkelanjutan dapat
          menghasilkan penghematan biaya melalui peningkatan efisiensi,
          peningkatan reputasi merek, dan peningkatan loyalitas pelanggan dari
          konsumen yang peduli lingkungan.
        </p>

        <h2>Mulai Sekarang</h2>
        <p>
          Mulailah dengan melakukan audit lingkungan terhadap praktik pengiriman
          Anda saat ini. Identifikasi area yang dapat ditingkatkan dan tetapkan
          tujuan keberlanjutan yang realistis untuk organisasi Anda.
        </p>
      </>
    ),
  },
  {
    id: 4,
    slug: 'international-shipping-guide',
    title: 'Panduan Lengkap Pengiriman Internasional',
    category: 'guides',
    excerpt:
      'Jelajahi kompleksitas pengiriman internasional dengan panduan komprehensif kami yang mencakup peraturan, dokumentasi, dan praktik terbaik.',
    author: 'Jeki sauwani',
    date: '2025-11-02',
    readTime: 8,
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&fit=crop',
    featured: false,
    content: (
      <>
        <p>
          Pengiriman internasional bisa rumit dengan berbagai peraturan,
          persyaratan bea cukai, dan dokumentasi. Panduan komprehensif ini akan
          membantu Anda menavigasi prosesnya dengan lancar.
        </p>

        <h2>Memahami Peraturan Pengiriman Internasional</h2>
        <p>
          Setiap negara memiliki peraturan yang berbeda yang mengatur impor dan
          ekspor. Sangat penting untuk memahami tarif, perjanjian perdagangan,
          dan persyaratan kepatuhan untuk rute pengiriman spesifik Anda.
        </p>

        <h2>Dokumentasi Penting</h2>
        <p>
          Dokumen penting untuk pengiriman internasional meliputi bill of
          lading, faktur komersial, daftar pengepakan, dan sertifikat asal.
          Pastikan semua dokumen akurat dan lengkap untuk menghindari
          keterlambatan.
        </p>

        <h2>Proses Pengurusan Bea Cukai</h2>
        <p>
          Pengurusan bea cukai merupakan langkah penting dalam pengiriman
          internasional. Bekerjasamalah dengan broker bea cukai berpengalaman
          yang memahami peraturan setempat dan dapat memfasilitasi pengurusan
          kiriman Anda dengan lancar.
        </p>

        <h2>Penjelasan Incoterms</h2>
        <p>
          Incoterms mendefinisikan tanggung jawab pembeli dan penjual dalam
          transaksi internasional. Memahami istilah-istilah seperti FOB, CIF,
          dan DDP sangat penting untuk komunikasi yang jelas dan menghindari
          perselisihan.
        </p>

        <h2>Pertimbangan Asuransi</h2>
        <p>
          Pengiriman internasional menghadapi berbagai risiko selama transit.
          Pertimbangkan asuransi kargo komprehensif untuk melindungi barang Anda
          dari kehilangan, kerusakan, atau pencurian.
        </p>

        <h2>Best Practices</h2>
        <p>
          Rencanakan pengiriman jauh-jauh hari, simpan catatan terperinci,
          bekerja sama dengan mitra tepercaya, dan selalu ikuti perkembangan
          peraturan perdagangan untuk memastikan operasi pengiriman internasional
          yang sukses.
        </p>
      </>
    ),
  },
  {
    id: 5,
    slug: 'warehouse-management-systems',
    title: 'Sistem Manajemen Gudang Modern Dijelaskan',
    category: 'business-tips',
    excerpt:
      'Memahami teknologi WMS dan bagaimana teknologi ini dapat merevolusi operasi pergudangan dan manajemen inventaris Anda.',
    author: 'Jeki sauwani',
    date: '2025-10-30',
    readTime: 6,
    image:
      'https://images.unsplash.com/photo-1627309366653-2dedc084cdf1?q=80&w=1966&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D=crop',
    featured: false,
    content: (
      <>
        <p>
          Sistem Manajemen Gudang (WMS) telah menjadi alat penting bagi operasi
          logistik modern. Memahami cara kerja dan manfaatnya dapat membantu
          Anda mengoptimalkan operasi gudang.
        </p>

        <h2>Apa itu Sistem Manajemen Gudang?</h2>
        <p>
          WMS adalah perangkat lunak yang mengelola operasi dan inventaris
          gudang. WMS melacak tingkat inventaris, memantau pergerakan stok, dan
          mengoptimalkan proses pengambilan dan pengemasan.
        </p>

        <h2>Fitur Utama WMS Modern</h2>
        <p>
          Platform WMS modern menawarkan pelacakan inventaris secara real-time,
          rute pengambilan otomatis, pemindaian kode batang, manajemen
          multi-gudang, dan integrasi dengan sistem bisnis lain untuk operasi
          yang lancar.
        </p>

        <h2>Manfaat Menerapkan WMS</h2>
        <p>
          WMS meningkatkan akurasi inventaris, mengurangi kesalahan pengambilan,
          meningkatkan efisiensi gudang, dan menyediakan data berharga untuk
          pengambilan keputusan. Peningkatan ini menghasilkan penghematan biaya
          dan kepuasan pelanggan yang lebih baik.
        </p>

        <h2>Pertimbangan Implementasi</h2>
        <p>
          Implementasi WMS yang sukses membutuhkan perencanaan yang matang,
          pelatihan karyawan, dan migrasi data yang tepat. Pilih sistem yang
          skalabel dengan bisnis Anda dan terintegrasi dengan baik dengan sistem
          yang sudah ada.
        </p>

        <h2>Masa Depan Manajemen Gudang</h2>
        <p>
          Teknologi yang sedang berkembang seperti AI, robotika, dan IoT sedang
          mentransformasi operasional gudang. Platform WMS modern semakin banyak
          menggabungkan teknologi ini untuk lebih meningkatkan efisiensi dan
          akurasi.
        </p>
      </>
    ),
  },
  {
    id: 6,
    slug: 'customs-clearance-tips',
    title: '5 Tips Penting untuk Proses Bea Cukai yang Lancar',
    category: 'guides',
    excerpt:
      'Kuasai proses bea cukai dengan kiat-kiat praktis yang akan membantu mempercepat pengiriman Anda dan menghindari penundaan.',
    author: 'Jeki sauwani',
    date: '2025-10-28',
    readTime: 5,
    image:
      'https://images.unsplash.com/photo-1532635042-a6f6ad4745f9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D=crop',
    featured: false,
    content: (
      <>
        <p>
          Pengurusan bea cukai merupakan langkah penting dalam pengiriman
          internasional yang sering kali menyebabkan keterlambatan dan
          komplikasi. Lima tips penting ini akan membantu memastikan pengiriman
          Anda melewati bea cukai dengan lancar dan efisien.
        </p>

        <h2>1. Dokumentasi yang Akurat</h2>
        <p>
          Pastikan semua dokumentasi akurat, lengkap, dan konsisten. Ini
          termasuk faktur komersial, daftar pengepakan, konosemen, dan sertifikat
          asal apa pun. Perbedaan dapat mengakibatkan penahanan dan
          keterlambatan.
        </p>

        <h2>2. Klasifikasi Barang dengan Benar</h2>
        <p>
          Klasifikasi tarif barang Anda yang tepat sangatlah penting.
          Klasifikasi yang salah dapat menyebabkan kelebihan pembayaran bea atau
          keterlambatan bea cukai. Jika ragu, konsultasikan dengan pialang bea
          cukai.
        </p>

        <h2>3. Bekerja Sama dengan Pialang Bea Cukai</h2>
        <p>
          Seorang pialang bea cukai yang berkualifikasi memiliki keahlian dalam
          regulasi dan dapat mengelola proses pengurusan bea cukai secara
          efisien. Mereka juga dapat membantu Anda mengidentifikasi peluang
          penghematan bea dan memastikan kepatuhan.
        </p>

        <h2>4. Nyatakan Semua Nilai dengan Jujur</h2>
        <p>
          Memberikan penilaian palsu dapat mengakibatkan penalti yang serius.
          Selalu nyatakan nilai komersial barang Anda yang sebenarnya. Ini juga
          membantu membangun hubungan berdasarkan kepercayaan dengan otoritas bea
          cukai.
        </p>

        <h2>5. Rencanakan Waktu Tunggu</h2>
        <p>
          Siapkan waktu yang cukup dalam jadwal pengiriman Anda untuk
          memperhitungkan pembebasan bea cukai. Jangan berharap pengiriman akan
          langsung diproses setelah tiba. Perencanaan ke depan mencegah tekanan
          tenggat waktu dan biaya yang terburu-buru.
        </p>

        <h2>Kesimpulan</h2>
        <p>
          Dengan mengikuti tips ini, Anda dapat meningkatkan pengalaman bea
          cukai Anda secara signifikan dan mengurangi keterlambatan dalam
          pengiriman internasional Anda.
        </p>
      </>
    ),
  },
];

export function getArticleBySlug(slug) {
  return articles.find((a) => a.slug === slug) || null;
}
