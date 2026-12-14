import { TOOLS } from "@/lib/tools/catalog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tools Jepang — Kalkulator gratis untuk WNI | JastipJP",
  description:
    "Kalkulator jastip, konversi yen–rupiah, gaji Jepang, tabungan, dan biaya hidup. Gratis, tanpa login.",
};

export default function ToolsPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
      <div className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
          Tools / 便利ツール
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Alat gratis untuk hidup & belanja di Jepang
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          Tanpa login. Hitung jastip, gaji, tabungan, dan biaya hidup — dalam
          bahasa Indonesia.
          <span className="mt-1 block text-sm">
            ログイン不要。買い物代行・給料・貯金・生活費をインドネシア語で計算。
          </span>
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {TOOLS.map((tool) => (
          <Link
            key={tool.slug}
            href={tool.href}
            className="group relative rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-emerald-800"
          >
            {tool.badge ? (
              <span className="absolute right-4 top-4 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                {tool.badge}
              </span>
            ) : null}
            <p className="text-2xl" aria-hidden>
              {tool.icon}
            </p>
            <h2 className="mt-3 text-lg font-semibold tracking-tight group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
              {tool.titleId}
            </h2>
            <p className="text-xs text-zinc-500">{tool.titleJa}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {tool.blurbId}
            </p>
          </Link>
        ))}
      </div>

      <p className="text-center text-sm text-zinc-500">
        Masih ada papan jastip?{" "}
        <Link
          href="/wants"
          className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          Lihat Wants / Offers
        </Link>
      </p>
    </main>
  );
}
