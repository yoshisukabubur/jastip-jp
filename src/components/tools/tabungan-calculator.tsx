"use client";

import {
  ToolDisclaimer,
  ToolField,
  ToolResultCard,
  toolInputClassName,
} from "@/components/tools/tool-shell";
import { calcSavings, yenToIdr } from "@/lib/tools/calculations";
import { DEFAULT_YEN_TO_IDR } from "@/lib/tools/catalog";
import { formatIdr, formatYen, parseNumberInput } from "@/lib/tools/format";
import { useMemo, useState } from "react";

export function TabunganCalculator() {
  const [monthly, setMonthly] = useState("50000");
  const [months, setMonths] = useState("12");
  const [starting, setStarting] = useState("0");
  const [rate, setRate] = useState(String(DEFAULT_YEN_TO_IDR));

  const result = useMemo(
    () =>
      calcSavings({
        monthlySaveYen: parseNumberInput(monthly),
        months: parseNumberInput(months),
        startingYen: parseNumberInput(starting),
      }),
    [monthly, months, starting],
  );

  const rateN = parseNumberInput(rate) || DEFAULT_YEN_TO_IDR;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <ToolField label="Tabungan per bulan (Yen)">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={monthly}
            onChange={(e) => setMonthly(e.target.value)}
          />
        </ToolField>
        <ToolField label="Berapa bulan?" hint="Contoh: 12 / 24 / 36">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={months}
            onChange={(e) => setMonths(e.target.value)}
          />
        </ToolField>
        <ToolField label="Saldo awal (Yen)" hint="Opsional">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={starting}
            onChange={(e) => setStarting(e.target.value)}
          />
        </ToolField>
        <ToolField label="Kurs (1 Yen = ? Rupiah)">
          <input
            inputMode="decimal"
            className={toolInputClassName()}
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </ToolField>
      </div>

      <div className="flex flex-wrap gap-2">
        {[6, 12, 24, 36].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setMonths(String(n))}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            {n} bulan
          </button>
        ))}
      </div>

      <ToolResultCard title="Total tabungan / 合計貯蓄">
        <p className="text-2xl font-semibold text-emerald-800 dark:text-emerald-300">
          {formatYen(result.totalYen)}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          ≈ {formatIdr(yenToIdr(result.totalYen, rateN))}
        </p>
        <p className="mt-2 text-xs text-zinc-500">
          {formatYen(result.monthly)} × {result.months} bulan
          {parseNumberInput(starting) > 0
            ? ` + saldo awal ${formatYen(parseNumberInput(starting))}`
            : ""}
        </p>
      </ToolResultCard>

      <ToolDisclaimer>
        Tidak termasuk bunga / investasi. Hanya hitungan sederhana untuk
        perencanaan pulang ke Indonesia.
        利息は含みません。帰国計画の目安です。
      </ToolDisclaimer>
    </div>
  );
}
