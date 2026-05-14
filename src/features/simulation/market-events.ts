export type MarketEventImpact = {
  costMultiplier: number;
  demandMultiplier: number;
  priceSensitivityMultiplier: number;
  promoEffectMultiplier: number;
  ratingDelta: number;
  restockFulfillmentMultiplier: number;
};

export type MarketEvent = {
  badge: string;
  description: string;
  impact: MarketEventImpact;
  mood: string;
  title: string;
};

export const EVENT_HELP_TEXT =
  "Event hari ini adalah kejadian spesifik yang sedang terjadi di bisnis atau pasar. Event ini memengaruhi angka simulasi, bukan hanya teks.";

export const MARKET_MOOD_HELP_TEXT =
  "Market mood adalah suasana pasar akibat event hari ini. Mood membantu membaca bagaimana pelanggan merespons harga, promo, stok, dan layanan.";

const impactHelpTexts: Record<string, string> = {
  "Biaya produksi naik":
    "Biaya per item ikut naik. Omzet bisa tetap besar, tetapi profit lebih mudah turun jika harga, stok, atau promo terlalu agresif.",
  "Biaya produksi turun":
    "Biaya per item lebih ringan. Kamu punya ruang lebih aman untuk menguji promo kecil atau menambah stok.",
  "Demand cenderung naik":
    "Peluang pembelian lebih besar. Pastikan stok cukup agar demand tidak terbuang.",
  "Demand cenderung turun":
    "Minat beli sedang melemah. Restock dan promo besar perlu dipikirkan ulang agar modal tidak tertahan.",
  "Pelanggan lebih sensitif harga":
    "Harga terlalu tinggi lebih mudah menurunkan demand. Jaga harga dekat rekomendasi atau beri value tambahan.",
  "Pelanggan lebih toleran harga":
    "Pelanggan lebih menerima harga sedikit tinggi. Ada peluang menaikkan margin secara hati-hati.",
  "Promo kurang efektif":
    "Budget promo tidak sekuat biasanya dalam menaikkan demand. Fokus ke harga, stok, dan layanan.",
  "Promo lebih efektif":
    "Promo punya dampak lebih besar terhadap demand. Gunakan secukupnya agar biaya tidak menggerus profit.",
  "Rating lebih tertekan":
    "Pelanggan lebih mudah kecewa. Kualitas produk dan layanan perlu dijaga.",
  "Rating terbantu":
    "Kondisi pasar membantu persepsi pelanggan. Manfaatkan dengan keputusan yang stabil.",
  "Restock lebih menguntungkan":
    "Restock lebih menguntungkan dari biasanya. Tetap jaga agar stok tidak terlalu menumpuk.",
  "Restock tidak masuk penuh":
    "Tidak semua stok tambahan tersedia. Jangan terlalu mengandalkan restock besar untuk mengejar demand.",
};

type BusinessCategory = "coffee" | "flower" | "frozen_food" | "snack" | "thrift";

const neutralImpact: MarketEventImpact = {
  costMultiplier: 1,
  demandMultiplier: 1,
  priceSensitivityMultiplier: 1,
  promoEffectMultiplier: 1,
  ratingDelta: 0,
  restockFulfillmentMultiplier: 1,
};

const event = (
  title: string,
  mood: string,
  description: string,
  impact: Partial<MarketEventImpact>,
): MarketEvent => ({
  badge: "Event Pasar",
  description,
  impact: { ...neutralImpact, ...impact },
  mood,
  title,
});

const globalMarketEvents: MarketEvent[] = [
  event(
    "Kompetitor diskon sore ini",
    "Kompetitif",
    "Kompetitor memberi diskon besar. Pelanggan lebih membandingkan harga, jadi margin dan promo perlu dijaga.",
    { demandMultiplier: 0.95, priceSensitivityMultiplier: 1.2 },
  ),
  event(
    "Produkmu ramai dibicarakan",
    "Viral lokal",
    "Konten produkmu ramai dibagikan. Permintaan naik cepat, tetapi stok dan layanan bisa ikut tertekan.",
    { demandMultiplier: 1.18, ratingDelta: -0.03 },
  ),
  event(
    "Cuaca mengubah pola beli",
    "Hujan ringan",
    "Cuaca hujan membuat pelanggan lebih selektif. Produk yang terasa cocok tetap dicari, tapi pembelian impulsif turun.",
    { demandMultiplier: 0.93, promoEffectMultiplier: 1.08 },
  ),
  event(
    "Bahan baku naik",
    "Biaya naik",
    "Harga bahan baku naik dari supplier. Penjualan bisa tetap normal, tetapi biaya per produk ikut menekan profit.",
    { costMultiplier: 1.12 },
  ),
  event(
    "Area sekitar mendadak ramai",
    "Keramaian lokal",
    "Ada aktivitas ramai di sekitar lokasi. Demand naik, tapi stok harus cukup agar peluang penjualan tidak hilang.",
    { demandMultiplier: 1.14 },
  ),
  event(
    "Antrean mulai dikeluhkan",
    "Komplain layanan",
    "Beberapa pelanggan mengeluh soal antrean. Demand tidak turun besar, tetapi rating lebih sensitif terhadap layanan.",
    { ratingDelta: -0.12 },
  ),
  event(
    "Restock tidak datang penuh",
    "Supplier telat",
    "Supplier datang terlambat sehingga tidak semua restock langsung tersedia. Keputusan stok harus lebih konservatif.",
    { restockFulfillmentMultiplier: 0.55 },
  ),
  event(
    "Daya beli pelanggan naik",
    "Tanggal gajian",
    "Banyak pelanggan baru menerima uang bulanan. Mereka lebih siap membeli jika penawaran terasa bernilai.",
    { demandMultiplier: 1.14, priceSensitivityMultiplier: 0.9 },
  ),
  event(
    "Tren produk baru muncul",
    "Tren baru",
    "Tren produk baru sedang naik. Promo menjadi lebih efektif, tetapi harga terlalu mahal tetap membuat pelanggan ragu.",
    { promoEffectMultiplier: 1.22, priceSensitivityMultiplier: 1.08 },
  ),
  event(
    "Influencer lokal merekomendasikanmu",
    "Review positif",
    "Seorang micro-influencer memberi review positif. Demand dan rating terbantu, tetapi stok harus siap.",
    { demandMultiplier: 1.2, ratingDelta: 0.08 },
  ),
  event(
    "Jalan sekitar macet",
    "Akses sulit",
    "Akses menuju lokasi terganggu. Demand turun, sehingga biaya promo perlu dipertimbangkan ulang.",
    { demandMultiplier: 0.82, promoEffectMultiplier: 0.88 },
  ),
  event(
    "Event komunitas sekitar lokasi",
    "Komunitas ramai",
    "Ada event komunitas di sekitar lokasi. Demand naik dan promo kecil bisa lebih terasa dampaknya.",
    { demandMultiplier: 1.12, promoEffectMultiplier: 1.12 },
  ),
  event(
    "Kompetitor kehabisan stok",
    "Peluang pasar",
    "Kompetitor kehabisan stok produk populer. Ini peluang menaikkan penjualan jika stokmu siap.",
    { demandMultiplier: 1.24, priceSensitivityMultiplier: 0.86 },
  ),
  event(
    "Promo pembayaran digital",
    "Cashback aktif",
    "Platform pembayaran memberi cashback. Pelanggan lebih responsif, jadi promo internal tidak perlu terlalu besar.",
    { demandMultiplier: 1.08, promoEffectMultiplier: 1.16 },
  ),
  event(
    "Pola kunjungan berubah",
    "Jam ramai pendek",
    "Jam ramai lebih pendek karena jadwal pelanggan berubah. Demand turun sedikit, tapi layanan cepat menjaga rating.",
    { demandMultiplier: 0.9, ratingDelta: 0.04 },
  ),
  event(
    "Harga pasar mulai perang",
    "Perang harga",
    "Beberapa penjual menurunkan harga bersamaan. Pelanggan makin sensitif dan harga tinggi lebih berisiko.",
    { demandMultiplier: 0.92, priceSensitivityMultiplier: 1.28 },
  ),
  event(
    "Kualitas supplier membaik",
    "Bahan bagus",
    "Supplier memberi bahan lebih stabil. Biaya sedikit turun dan pengalaman pelanggan terbantu.",
    { costMultiplier: 0.95, ratingDelta: 0.05 },
  ),
  event(
    "Pelanggan ramai tapi hemat",
    "Rame hemat",
    "Jumlah calon pelanggan naik, tetapi mereka lebih mencari paket bernilai. Promo yang tepat bisa bekerja baik.",
    { demandMultiplier: 1.08, priceSensitivityMultiplier: 1.14, promoEffectMultiplier: 1.12 },
  ),
  event(
    "Ongkos operasional naik",
    "Operasional mahal",
    "Biaya harian meningkat karena kebutuhan operasional. Profit lebih sulit naik walau omzet stabil.",
    { costMultiplier: 1.08 },
  ),
  event(
    "Pelanggan loyal kembali",
    "Loyalitas naik",
    "Pelanggan lama mulai kembali. Rating terbantu dan harga sedikit lebih ditoleransi.",
    { demandMultiplier: 1.08, priceSensitivityMultiplier: 0.92, ratingDelta: 0.06 },
  ),
  event(
    "Ramai karena akhir pekan",
    "Akhir pekan",
    "Traffic pelanggan meningkat. Stok dan layanan perlu siap agar demand tidak terbuang.",
    { demandMultiplier: 1.17 },
  ),
  event(
    "Hari kerja sepi",
    "Sepi ringan",
    "Aktivitas pelanggan menurun. Promo bisa membantu, tapi budget besar belum tentu efisien.",
    { demandMultiplier: 0.86, promoEffectMultiplier: 0.95 },
  ),
  event(
    "Supplier memberi bonus kecil",
    "Bonus stok",
    "Supplier memberi kondisi lebih baik. Restock masuk penuh dan biaya sedikit lebih ringan.",
    { costMultiplier: 0.96, restockFulfillmentMultiplier: 1.08 },
  ),
  event(
    "Review negatif kompetitor",
    "Kompetitor turun",
    "Kompetitor mendapat review buruk. Pelanggan lebih terbuka mencoba usahamu.",
    { demandMultiplier: 1.15, priceSensitivityMultiplier: 0.9 },
  ),
  event(
    "Pelanggan menuntut kualitas",
    "Kualitas disorot",
    "Pelanggan lebih kritis terhadap kualitas. Rating lebih mudah turun kalau keputusan layanan kurang baik.",
    { ratingDelta: -0.08, priceSensitivityMultiplier: 1.05 },
  ),
  event(
    "Promo kompetitor kurang berhasil",
    "Promo pesaing lemah",
    "Promo kompetitor tidak terlalu menarik. Kamu punya ruang untuk menjaga harga tanpa terlalu banyak diskon.",
    { demandMultiplier: 1.06, priceSensitivityMultiplier: 0.94 },
  ),
  event(
    "Permintaan mendadak naik",
    "Lonjakan demand",
    "Ada lonjakan pembelian mendadak. Stok menjadi faktor utama untuk menangkap omzet.",
    { demandMultiplier: 1.26, ratingDelta: -0.04 },
  ),
  event(
    "Konsumen mulai bosan",
    "Perlu variasi",
    "Pelanggan mulai mencari variasi. Promo tetap membantu, tetapi efeknya tidak sekuat biasanya.",
    { demandMultiplier: 0.92, promoEffectMultiplier: 0.9 },
  ),
  event(
    "Harga sewa naik sementara",
    "Tekanan biaya",
    "Biaya tempat/operasional naik sementara. Strategi margin harus lebih ketat.",
    { costMultiplier: 1.1 },
  ),
  event(
    "Rekomendasi dari pelanggan",
    "Word of mouth",
    "Pelanggan puas mulai merekomendasikan usahamu. Demand dan rating terbantu.",
    { demandMultiplier: 1.13, ratingDelta: 0.07 },
  ),
];

const categoryMarketEvents: Record<BusinessCategory, MarketEvent[]> = {
  coffee: [
    event("Jam ngopi antar kelas", "Kampus ramai", "Mahasiswa punya jeda antar kelas. Kopi cepat saji lebih dicari, tapi antrean harus dijaga.", { demandMultiplier: 1.18, ratingDelta: -0.03 }),
    event("Kompetitor rilis es kopi murah", "Perang kopi", "Kedai lain merilis es kopi murah. Harga tinggi lebih berisiko dan promo bundling jadi penting.", { demandMultiplier: 0.94, priceSensitivityMultiplier: 1.24, promoEffectMultiplier: 1.1 }),
    event("Cuaca dingin sore hari", "Minuman hangat naik", "Cuaca dingin membuat minuman hangat lebih diminati. Demand naik tanpa perlu promo terlalu besar.", { demandMultiplier: 1.14, promoEffectMultiplier: 0.95 }),
    event("Mesin kopi perlu servis", "Operasional terganggu", "Mesin kopi kurang optimal sehingga biaya dan layanan sedikit tertekan.", { costMultiplier: 1.08, ratingDelta: -0.08 }),
    event("Bundling kopi camilan viral", "Bundling dicari", "Paket kopi dan camilan sedang disukai. Promo bundling lebih efektif dari diskon biasa.", { demandMultiplier: 1.1, promoEffectMultiplier: 1.24 }),
    event("Biji kopi supplier terbatas", "Bahan terbatas", "Supplier hanya bisa memenuhi sebagian restock. Stok harus diatur lebih hati-hati.", { restockFulfillmentMultiplier: 0.7, costMultiplier: 1.06 }),
  ],
  snack: [
    event("Jam istirahat sekolah ramai", "Istirahat padat", "Pembeli datang dalam waktu pendek. Stok dan layanan cepat sangat menentukan.", { demandMultiplier: 1.2, ratingDelta: -0.04 }),
    event("Kantin sebelah paket hemat", "Harga sensitif", "Pelanggan sekolah membandingkan harga paket. Diskon kecil bisa membantu, tapi margin tipis.", { demandMultiplier: 0.95, priceSensitivityMultiplier: 1.22 }),
    event("Larangan jajanan terlalu manis", "Aturan sekolah", "Sekolah mulai membatasi camilan terlalu manis. Demand turun kecuali produk terasa lebih aman.", { demandMultiplier: 0.86, ratingDelta: -0.03 }),
    event("Camilan pedas sedang tren", "Tren pedas", "Camilan pedas ramai dicari. Promo varian pedas lebih efektif hari ini.", { demandMultiplier: 1.16, promoEffectMultiplier: 1.18 }),
    event("Supplier kemasan naik harga", "Kemasan mahal", "Biaya kemasan naik. Profit lebih mudah tertekan jika harga tidak disesuaikan.", { costMultiplier: 1.09 }),
    event("Orang tua murid ramai beli", "Pembeli tambahan", "Selain siswa, orang tua ikut membeli. Demand naik dan harga sedikit lebih ditoleransi.", { demandMultiplier: 1.12, priceSensitivityMultiplier: 0.95 }),
  ],
  frozen_food: [
    event("Freezer boros listrik", "Biaya dingin naik", "Biaya penyimpanan meningkat. Stok berlebih lebih berisiko terhadap profit.", { costMultiplier: 1.12 }),
    event("Pesanan WhatsApp meningkat", "Order online ramai", "Pelanggan banyak pesan lewat chat. Demand naik, tapi stok harus siap.", { demandMultiplier: 1.17 }),
    event("Kurir terlambat antar", "Distribusi lambat", "Pengiriman melambat. Rating bisa tertekan dan sebagian restock tidak langsung siap.", { restockFulfillmentMultiplier: 0.78, ratingDelta: -0.08 }),
    event("Promo paket keluarga dicari", "Paket besar", "Pelanggan mencari paket hemat keluarga. Promo lebih efektif dari penurunan harga satuan.", { demandMultiplier: 1.1, promoEffectMultiplier: 1.22 }),
    event("Bahan frozen naik harga", "Modal naik", "Harga bahan frozen naik. Profit perlu dijaga lewat harga dan stok yang lebih presisi.", { costMultiplier: 1.14 }),
    event("Kompetitor stok kosong", "Peluang reseller", "Kompetitor kehabisan stok. Pelanggan lebih toleran harga selama stokmu tersedia.", { demandMultiplier: 1.22, priceSensitivityMultiplier: 0.88 }),
  ],
  thrift: [
    event("Drop barang unik masuk", "Stok unik", "Ada stok unik yang menarik perhatian. Demand dan rating terbantu jika harga tidak terlalu agresif.", { demandMultiplier: 1.16, ratingDelta: 0.06 }),
    event("Foto produk viral", "Visual kuat", "Konten foto produk mendapat banyak interaksi. Promo media sosial jauh lebih efektif.", { demandMultiplier: 1.14, promoEffectMultiplier: 1.24 }),
    event("Ongkir marketplace naik", "Ongkir mahal", "Ongkir naik membuat pelanggan lebih sensitif harga total.", { demandMultiplier: 0.9, priceSensitivityMultiplier: 1.18 }),
    event("Tren outfit kampus naik", "Tren fashion", "Tema outfit tertentu sedang dicari. Demand naik untuk barang yang terasa relevan.", { demandMultiplier: 1.18 }),
    event("Komplain ukuran barang", "Ekspektasi ukuran", "Beberapa pelanggan ragu karena ukuran tidak jelas. Rating lebih sensitif terhadap kualitas layanan.", { ratingDelta: -0.1 }),
    event("Flash sale pesaing", "Diskon fashion", "Pesaing mengadakan flash sale. Harga tinggi lebih berisiko, promo perlu tepat sasaran.", { demandMultiplier: 0.94, priceSensitivityMultiplier: 1.24, promoEffectMultiplier: 1.1 }),
  ],
  flower: [
    event("Musim wisuda ramai", "Wisuda naik", "Permintaan buket meningkat tajam. Stok bahan dan layanan cepat sangat penting.", { demandMultiplier: 1.24, ratingDelta: -0.04 }),
    event("Bunga segar naik harga", "Bahan mahal", "Harga bunga segar naik. Margin perlu dijaga agar profit tidak tergerus.", { costMultiplier: 1.16 }),
    event("Pesanan mendadak banyak", "Order dadakan", "Banyak pelanggan memesan untuk hari yang sama. Demand naik, tapi layanan lebih tertekan.", { demandMultiplier: 1.18, ratingDelta: -0.08 }),
    event("Tren buket snack viral", "Tren buket", "Buket snack sedang viral. Promo kreatif lebih efektif dan harga lebih ditoleransi.", { demandMultiplier: 1.14, promoEffectMultiplier: 1.18, priceSensitivityMultiplier: 0.92 }),
    event("Supplier pita terlambat", "Aksesori telat", "Sebagian bahan aksesori terlambat masuk. Restock tidak sepenuhnya tersedia.", { restockFulfillmentMultiplier: 0.72 }),
    event("Review desain bagus", "Desain dipuji", "Desain buket mendapat pujian. Rating terbantu dan pelanggan lebih percaya.", { demandMultiplier: 1.1, ratingDelta: 0.09 }),
  ],
};

export function normalizeBusinessType(businessType?: string | null): BusinessCategory | null {
  const normalized = businessType?.toLowerCase() ?? "";

  if (/(kopi|coffee|kampus|warung)/.test(normalized)) return "coffee";
  if (/(camilan|snack|sekolah|kantin)/.test(normalized)) return "snack";
  if (/(frozen|beku|seblak)/.test(normalized)) return "frozen_food";
  if (/(thrift|fashion|baju|pakaian)/.test(normalized)) return "thrift";
  if (/(buket|bunga|flower)/.test(normalized)) return "flower";

  return null;
}

export function getMarketEventForDay(dayNumber: number, businessType?: string | null) {
  const safeDay = Math.max(1, dayNumber);
  const category = normalizeBusinessType(businessType);
  const categoryEvents = category ? categoryMarketEvents[category] : [];
  const eventPool = categoryEvents.length
    ? interleaveEvents(categoryEvents, globalMarketEvents)
    : globalMarketEvents;

  return eventPool[(safeDay - 1) % eventPool.length];
}

function interleaveEvents(primaryEvents: MarketEvent[], fallbackEvents: MarketEvent[]) {
  const result: MarketEvent[] = [];
  const maxLength = Math.max(primaryEvents.length, fallbackEvents.length);

  for (let index = 0; index < maxLength; index += 1) {
    if (primaryEvents[index]) result.push(primaryEvents[index]);
    if (fallbackEvents[index]) result.push(fallbackEvents[index]);
  }

  return result;
}

export function describeMarketEventImpact(impact: MarketEventImpact) {
  const descriptions: string[] = [];

  if (impact.demandMultiplier !== 1) {
    descriptions.push(
      impact.demandMultiplier > 1 ? "Demand cenderung naik" : "Demand cenderung turun",
    );
  }
  if (impact.costMultiplier !== 1) {
    descriptions.push(impact.costMultiplier > 1 ? "Biaya produksi naik" : "Biaya produksi turun");
  }
  if (impact.restockFulfillmentMultiplier !== 1) {
    descriptions.push(
      impact.restockFulfillmentMultiplier > 1
        ? "Restock lebih menguntungkan"
        : "Restock tidak masuk penuh",
    );
  }
  if (impact.promoEffectMultiplier !== 1) {
    descriptions.push(
      impact.promoEffectMultiplier > 1 ? "Promo lebih efektif" : "Promo kurang efektif",
    );
  }
  if (impact.priceSensitivityMultiplier !== 1) {
    descriptions.push(
      impact.priceSensitivityMultiplier > 1
        ? "Pelanggan lebih sensitif harga"
        : "Pelanggan lebih toleran harga",
    );
  }
  if (impact.ratingDelta !== 0) {
    descriptions.push(impact.ratingDelta > 0 ? "Rating terbantu" : "Rating lebih tertekan");
  }

  return descriptions;
}

export function getImpactHelpText(description: string) {
  return impactHelpTexts[description] ?? "Dampak ini ikut memengaruhi perhitungan hasil simulasi hari ini.";
}

export function buildMarketEventAdvice(impact: MarketEventImpact) {
  const advice: string[] = [];

  if (impact.demandMultiplier > 1) {
    advice.push("Siapkan stok cukup agar lonjakan demand tidak terbuang.");
  }
  if (impact.demandMultiplier < 1) {
    advice.push("Jangan terlalu agresif restock karena demand sedang berisiko turun.");
  }
  if (impact.costMultiplier > 1) {
    advice.push("Jaga margin: hindari diskon besar dan pertimbangkan harga sedikit lebih kuat.");
  }
  if (impact.costMultiplier < 1) {
    advice.push("Biaya lebih ringan, jadi kamu bisa menguji promo kecil atau stok sedikit lebih banyak.");
  }
  if (impact.restockFulfillmentMultiplier < 1) {
    advice.push("Restock tidak selalu masuk penuh, jadi prioritaskan stok yang paling mungkin cepat terjual.");
  }
  if (impact.promoEffectMultiplier > 1) {
    advice.push("Promo sedang lebih efektif; gunakan budget secukupnya, bukan asal besar.");
  }
  if (impact.promoEffectMultiplier < 1) {
    advice.push("Promo kurang efektif; lebih baik fokus ke harga, stok, dan layanan.");
  }
  if (impact.priceSensitivityMultiplier > 1) {
    advice.push("Pelanggan sensitif harga; jangan naikkan harga terlalu jauh dari rekomendasi pasar.");
  }
  if (impact.priceSensitivityMultiplier < 1) {
    advice.push("Pelanggan lebih toleran harga; ada ruang menaikkan margin secara hati-hati.");
  }
  if (impact.ratingDelta < 0) {
    advice.push("Rating sedang rentan; jaga kualitas produk dan layanan pelanggan.");
  }
  if (impact.ratingDelta > 0) {
    advice.push("Momentum rating bagus; manfaatkan dengan keputusan yang tetap stabil.");
  }

  return advice.length
    ? advice
    : ["Kondisi pasar relatif normal; fokus pada harga wajar, stok cukup, dan promo efisien."];
}
