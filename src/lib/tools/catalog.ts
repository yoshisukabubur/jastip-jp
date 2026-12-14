export type ToolSlug =
  | "jastip"
  | "yen-rupiah"
  | "gaji"
  | "tabungan"
  | "biaya-hidup";

export type ToolMeta = {
  slug: ToolSlug;
  href: `/tools/${ToolSlug}`;
  icon: string;
  titleId: string;
  titleJa: string;
  blurbId: string;
  blurbJa: string;
  badge?: string;
};

export const TOOLS: ToolMeta[] = [
  {
    slug: "jastip",
    href: "/tools/jastip",
    icon: "🛍️",
    titleId: "Kalkulator Jastip",
    titleJa: "買い物代行の価格計算",
    blurbId: "Hitung harga jual, fee, dan ongkir otomatis. Siap copy ke WhatsApp.",
    blurbJa: "販売価格・手数料・送料を自動計算。WhatsApp用文も生成。",
    badge: "Populer",
  },
  {
    slug: "yen-rupiah",
    href: "/tools/yen-rupiah",
    icon: "💱",
    titleId: "Konversi Yen ↔ Rupiah",
    titleJa: "円・ルピア換算",
    blurbId: "Hitung cepat Yen ke Rupiah (kurs bisa diubah sendiri).",
    blurbJa: "円→ルピアをすぐ換算（レートは手入力可）。",
  },
  {
    slug: "gaji",
    href: "/tools/gaji",
    icon: "💴",
    titleId: "Kalkulator Gaji Jepang",
    titleJa: "日本の給料・手取り計算",
    blurbId: "Perkiraan gaji bersih setelah asuransi & pajak (estimasi).",
    blurbJa: "社会保険・税金後の手取り目安（簡易計算）。",
    badge: "Baru",
  },
  {
    slug: "tabungan",
    href: "/tools/tabungan",
    icon: "🏦",
    titleId: "Kalkulator Tabungan",
    titleJa: "貯金シミュレーション",
    blurbId: "Berapa yang terkumpul jika menabung tiap bulan sampai pulang?",
    blurbJa: "毎月貯めたら帰国までにいくらになる？",
  },
  {
    slug: "biaya-hidup",
    href: "/tools/biaya-hidup",
    icon: "🏠",
    titleId: "Kalkulator Biaya Hidup",
    titleJa: "生活費計算",
    blurbId: "Estimasi biaya hidup bulanan di Jepang + sisa gaji.",
    blurbJa: "日本の月々生活費と残り手取りの目安。",
  },
];

export function getTool(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

/** Default Yen→IDR rate (user can override). Update occasionally. */
export const DEFAULT_YEN_TO_IDR = 108;
