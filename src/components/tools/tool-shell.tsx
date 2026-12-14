import { TOOLS, type ToolMeta } from "@/lib/tools/catalog";
import Link from "next/link";
import type { ReactNode } from "react";

export function ToolShell({
  tool,
  children,
}: {
  tool: ToolMeta;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-2xl space-y-8 px-4 py-12 sm:px-6">
      <div className="space-y-3">
        <Link
          href="/tools"
          className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          ← Semua tools / ツール一覧
        </Link>
        <p className="text-3xl" aria-hidden>
          {tool.icon}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{tool.titleId}</h1>
        <p className="text-sm text-zinc-500">{tool.titleJa}</p>
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tool.blurbId}
        </p>
      </div>

      {children}

      <section className="space-y-3 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
          Tools lain / 他のツール
        </h2>
        <div className="flex flex-wrap gap-2">
          {TOOLS.filter((t) => t.slug !== tool.slug).map((t) => (
            <Link
              key={t.slug}
              href={t.href}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-emerald-300 hover:text-emerald-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
            >
              {t.icon} {t.titleId}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export function ToolField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
        {label}
      </span>
      {children}
      {hint ? (
        <span className="block text-xs text-zinc-500">{hint}</span>
      ) : null}
    </label>
  );
}

export function toolInputClassName() {
  return "w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none ring-emerald-500/30 focus:border-emerald-500 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50";
}

export function ToolResultCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
        {title}
      </p>
      <div className="mt-3 space-y-2">{children}</div>
    </div>
  );
}

export function ToolDisclaimer({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-amber-200/80 bg-amber-50/80 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
      {children}
    </p>
  );
}
