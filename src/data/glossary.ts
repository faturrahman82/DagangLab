export type GlossaryTerm = {
  example: string;
  term: string;
  meaning: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    example: "Jika demand naik tapi stok kurang, ada potensi penjualan yang hilang.",
    meaning: "Perkiraan minat atau jumlah pembeli terhadap produkmu.",
    term: "Demand",
  },
  {
    example: "Omzet Rp700.000 belum tentu profit besar kalau biaya promo dan stok tinggi.",
    meaning: "Total uang masuk dari penjualan sebelum dikurangi biaya.",
    term: "Omzet",
  },
  {
    example: "Profit turun saat biaya produksi dan promo lebih besar dari tambahan omzet.",
    meaning: "Keuntungan setelah omzet dikurangi semua biaya.",
    term: "Profit",
  },
  {
    example: "Harga Rp12.500 dengan biaya Rp6.500 punya margin lebih sehat daripada harga terlalu rendah.",
    meaning: "Selisih antara harga jual dan biaya per produk.",
    term: "Margin",
  },
  {
    example: "Restock 20 berarti kamu menambah 20 item stok sebelum hari berjalan.",
    meaning: "Menambah persediaan barang agar bisa memenuhi permintaan.",
    term: "Restock",
  },
  {
    example: "Stok tersisa 18 menandakan barang belum habis dan modal masih tertahan.",
    meaning: "Jumlah barang yang tersedia atau tersisa untuk dijual.",
    term: "Stok",
  },
  {
    example: "Budget promo Rp20.000 bisa menaikkan demand, tapi jangan sampai menggerus profit.",
    meaning: "Dana yang kamu keluarkan untuk promosi agar pelanggan tertarik membeli.",
    term: "Budget promo",
  },
  {
    example: "Diskon 5% bisa menarik pembeli, tapi margin per item jadi lebih kecil.",
    meaning: "Potongan harga dari harga jual normal.",
    term: "Diskon",
  },
  {
    example: "Saat market mood kompetitif, pelanggan lebih mudah membandingkan harga.",
    meaning: "Suasana pasar akibat event hari itu yang memengaruhi perilaku pelanggan.",
    term: "Market mood",
  },
  {
    example: "Event bahan baku naik membuat biaya produksi naik dan profit lebih tertekan.",
    meaning: "Kejadian spesifik pada hari simulasi yang memengaruhi kondisi bisnis.",
    term: "Event pasar",
  },
  {
    example: "Jika pelanggan sensitif harga, menaikkan harga terlalu jauh bisa menurunkan demand.",
    meaning: "Seberapa kuat pelanggan bereaksi terhadap perubahan harga.",
    term: "Price sensitivity",
  },
  {
    example: "Saat promo lebih efektif, budget kecil bisa memberi tambahan demand yang lebih terasa.",
    meaning: "Seberapa besar pengaruh promosi terhadap kenaikan demand.",
    term: "Promo effect",
  },
  {
    example: "Biaya produksi naik membuat profit turun walau jumlah produk terjual sama.",
    meaning: "Biaya untuk membuat atau menyediakan satu produk.",
    term: "Biaya produksi",
  },
  {
    example: "Rating 4.3/5 menunjukkan pelanggan cukup puas dengan kualitas dan layanan.",
    meaning: "Ukuran kepuasan pelanggan terhadap keputusan produk dan layananmu.",
    term: "Rating pelanggan",
  },
  {
    example: "Supplier telat bisa membuat restock tidak masuk penuh.",
    meaning: "Pihak yang menyediakan bahan baku atau produk untuk bisnismu.",
    term: "Supplier",
  },
  {
    example: "Cash balance turun jika profit negatif atau terlalu banyak belanja stok.",
    meaning: "Sisa uang kas yang masih bisa dipakai untuk keputusan berikutnya.",
    term: "Cash balance",
  },
  {
    example: "Revenue di engine sama seperti omzet, yaitu uang masuk dari produk terjual.",
    meaning: "Pendapatan kotor dari penjualan sebelum dikurangi biaya.",
    term: "Revenue",
  },
  {
    example: "Cost terdiri dari biaya produk, restock, dan promo.",
    meaning: "Total biaya yang keluar untuk menjalankan keputusan hari itu.",
    term: "Cost",
  },
  {
    example: "Profit Rp3.800 berarti hampir impas, tapi belum cukup sehat.",
    meaning: "Kondisi saat omzet hampir sama dengan total biaya, sehingga untung sangat kecil atau nol.",
    term: "Break-even / Impas",
  },
  {
    example: "Promo Rp50.000 bagus kalau tambahan profitnya lebih besar dari biaya promo.",
    meaning: "Cara sederhana melihat apakah biaya yang dikeluarkan memberi hasil yang sepadan.",
    term: "ROI sederhana",
  },
];
