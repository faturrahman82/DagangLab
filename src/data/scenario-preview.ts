import type { Difficulty } from "@/lib/supabase/types";

type ScenarioPreview = {
  title: string;
  description: string;
  difficulty: Difficulty;
  capital: string;
  targetMarket: string;
  challenge: string;
};

export const scenarioPreviews: ScenarioPreview[] = [
  {
    title: "Warung Kopi Dekat Kampus",
    description:
      "Atur harga kopi, stok harian, dan promo bundling untuk mahasiswa.",
    difficulty: "mudah",
    capital: "Rp500.000",
    targetMarket: "Mahasiswa dan staf kampus",
    challenge: "Jaga margin tanpa kehilangan pelanggan sensitif harga.",
  },
  {
    title: "Seblak Frozen Rumahan",
    description:
      "Kelola stok frozen, promosi WhatsApp, dan permintaan akhir pekan.",
    difficulty: "sedang",
    capital: "Rp650.000",
    targetMarket: "Anak kos dan keluarga muda",
    challenge: "Hindari stok berlebih saat bahan baku berubah harga.",
  },
  {
    title: "Thrift Shop Online",
    description:
      "Mainkan strategi foto produk, harga satuan, dan promosi tren.",
    difficulty: "sedang",
    capital: "Rp800.000",
    targetMarket: "Remaja dan mahasiswa",
    challenge: "Barang unik, stok terbatas, kompetitor agresif.",
  },
];
