import Link from "next/link";

export function DbUnavailableNotice({
  title = "Papan belum tersedia sementara / 掲示板は一時停止中",
}: {
  title?: string;
}) {
  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-6 text-center dark:border-amber-900 dark:bg-amber-950/40">
      <p className="font-semibold text-amber-950 dark:text-amber-100">{title}</p>
      <p className="mt-2 text-sm text-amber-900/90 dark:text-amber-100/90">
        Database sedang maintenance. Sementara itu, coba tools gratis dulu.
        <span className="mt-1 block text-xs">
          DB復旧中です。先に無料の計算ツールをご利用ください。
        </span>
      </p>
      <Link
        href="/tools"
        className="mt-4 inline-flex rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        Buka Tools →
      </Link>
    </div>
  );
}
