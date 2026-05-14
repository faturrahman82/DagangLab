import type { Difficulty } from "@/lib/supabase/types";

export type DemoScenario = {
  id: string;
  slug: string;
  title: string;
  businessType: string;
  difficulty: Difficulty;
  startingCapital: number;
  estimatedDays: number;
  targetMarket: string;
  description: string;
  mainChallenge: string;
  marketCondition: string;
  competitorCondition: string;
  winCondition: string;
  recommendedPrice: number;
};

export const demoScenarios: DemoScenario[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    slug: "warung-kopi-kampus",
    title: "Warung Kopi Dekat Kampus",
    businessType: "Makanan & Minuman",
    difficulty: "mudah",
    startingCapital: 500000,
    estimatedDays: 7,
    targetMarket: "Mahasiswa dan staf kampus",
    description:
      "Kelola warung kopi kecil dekat kampus. Target pelanggan sensitif harga, tapi suka promo bundling.",
    mainChallenge: "Menjaga harga tetap terjangkau sambil mempertahankan margin.",
    marketCondition: "Ramai pagi dan sore, turun saat hujan.",
    competitorCondition: "Kedai sebelah sering memberi diskon.",
    winCondition: "Profit minimal Rp250.000 dan rating di atas 4.2.",
    recommendedPrice: 12000,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    slug: "seblak-frozen-rumahan",
    title: "Seblak Frozen Rumahan",
    businessType: "Makanan Beku",
    difficulty: "sedang",
    startingCapital: 650000,
    estimatedDays: 14,
    targetMarket: "Anak kos dan keluarga muda",
    description:
      "Bangun usaha seblak frozen rumahan dengan penjualan utama lewat WhatsApp dan Instagram.",
    mainChallenge: "Mengatur stok frozen agar tidak berlebih dan tetap cepat terjual.",
    marketCondition: "Permintaan naik saat akhir pekan dan cuaca hujan.",
    competitorCondition: "Kompetitor menjual paket hemat dengan ongkir murah.",
    winCondition: "Profit minimal Rp500.000 dan stok terbuang di bawah 10%.",
    recommendedPrice: 17000,
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    slug: "thrift-shop-online",
    title: "Thrift Shop Online",
    businessType: "Fashion",
    difficulty: "sedang",
    startingCapital: 800000,
    estimatedDays: 14,
    targetMarket: "Remaja dan mahasiswa",
    description:
      "Kelola thrift shop online dengan stok terbatas, foto produk, dan promosi media sosial.",
    mainChallenge: "Memilih harga dan promo yang tepat untuk barang unik dengan stok satuan.",
    marketCondition: "Permintaan sangat dipengaruhi tren dan kualitas foto.",
    competitorCondition: "Banyak penjual lain memasang harga agresif.",
    winCondition: "Skor keputusan 75 dan rating pelanggan minimal 4.0.",
    recommendedPrice: 55000,
  },
  {
    id: "00000000-0000-4000-8000-000000000004",
    slug: "toko-camilan-sekolah",
    title: "Toko Camilan Sekolah",
    businessType: "Makanan Ringan",
    difficulty: "mudah",
    startingCapital: 350000,
    estimatedDays: 7,
    targetMarket: "Siswa sekolah dan orang tua",
    description: "Jalankan toko camilan kecil dengan harga murah dan stok cepat berputar.",
    mainChallenge: "Menghindari kehabisan stok saat jam istirahat.",
    marketCondition: "Ramai pada hari sekolah, turun saat libur.",
    competitorCondition: "Kantin lain punya menu lebih banyak.",
    winCondition: "Pertahankan stok aman dan capai profit Rp150.000.",
    recommendedPrice: 5000,
  },
  {
    id: "00000000-0000-4000-8000-000000000005",
    slug: "buket-bunga-mini",
    title: "Buket Bunga Mini",
    businessType: "Kerajinan",
    difficulty: "sulit",
    startingCapital: 900000,
    estimatedDays: 14,
    targetMarket: "Mahasiswa, pasangan muda, dan panitia acara",
    description: "Kelola usaha buket bunga mini untuk wisuda, ulang tahun, dan acara sekolah.",
    mainChallenge: "Memprediksi permintaan musiman dan menjaga kualitas bahan.",
    marketCondition: "Permintaan melonjak saat wisuda dan akhir pekan.",
    competitorCondition: "Kompetitor unggul di desain dan pengiriman cepat.",
    winCondition: "Profit Rp700.000 dengan rating di atas 4.3.",
    recommendedPrice: 45000,
  },
];

export const demoAchievements = [
  "Profit Pertama",
  "Anti Rugi 3 Hari",
  "Master Restock",
  "Raja Promo",
  "Harga Tepat",
];

export const demoChartData = [
  { day: "H1", omzet: 180000, profit: 42000, rating: 4.1 },
  { day: "H2", omzet: 220000, profit: 58000, rating: 4.3 },
  { day: "H3", omzet: 190000, profit: 39000, rating: 4.0 },
  { day: "H4", omzet: 280000, profit: 87000, rating: 4.5 },
  { day: "H5", omzet: 310000, profit: 102000, rating: 4.6 },
];
