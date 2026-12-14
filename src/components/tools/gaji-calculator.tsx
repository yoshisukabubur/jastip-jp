"use client";

import {
  ToolDisclaimer,
  ToolField,
  ToolResultCard,
  toolInputClassName,
} from "@/components/tools/tool-shell";
import { calcJapanSalaryTakeHome, yenToIdr } from "@/lib/tools/calculations";
import { DEFAULT_YEN_TO_IDR } from "@/lib/tools/catalog";
import { formatIdr, formatYen, parseNumberInput } from "@/lib/tools/format";
import { useMemo, useState } from "react";

export function GajiCalculator() {
  const [gross, setGross] = useState("200000");
  const [dependents, setDependents] = useState("0");
  const [rate, setRate] = useState(String(DEFAULT_YEN_TO_IDR));

  const result = useMemo(
    () =>
      calcJapanSalaryTakeHome({
        grossYen: parseNumberInput(gross),
        dependents: parseNumberInput(dependents),
      }),
    [gross, dependents],
  );

  const rateN = parseNumberInput(rate) || DEFAULT_YEN_TO_IDR;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <ToolField
          label="Gaji kotor / 額面月給 (Yen)"
          hint="Sebelum potongan"
        >
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={gross}
            onChange={(e) => setGross(e.target.value)}
          />
        </ToolField>
        <ToolField label="Tanggungan / 扶養人数" hint="0 jika sendiri">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={dependents}
            onChange={(e) => setDependents(e.target.value)}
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
        {[180000, 200000, 220000, 250000, 300000].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setGross(String(n))}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            ¥{n.toLocaleString("ja-JP")}
          </button>
        ))}
      </div>

      <ToolResultCard title="Perkiraan gaji bersih / 手取り目安">
        <p className="text-2xl font-semibold text-emerald-800 dark:text-emerald-300">
          {formatYen(result.netYen)}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          ≈ {formatIdr(yenToIdr(result.netYen, rateN))} / bulan
        </p>
        <div className="mt-3 space-y-1.5 border-t border-emerald-200/80 pt-3 text-sm dark:border-emerald-900/50">
          <Row label="Kesehatan / 健康保険" value={formatYen(result.healthInsurance)} />
          <Row label="Pensiun / 厚生年金" value={formatYen(result.pension)} />
          <Row
            label="Asuransi kerja / 雇用保険"
            value={formatYen(result.employmentInsurance)}
          />
          <Row label="Pajak penghasilan / 所得税" value={formatYen(result.incomeTax)} />
          <Row label="Pajak residensi / 住民税" value={formatYen(result.residenceTax)} />
          <Row label="Total potongan" value={formatYen(result.deductionsTotal)} />
        </div>
      </ToolResultCard>

      <ToolDisclaimer>
        Estimasi kasar untuk perencanaan. Pajak & asuransi berbeda tiap perusahaan,
        wilayah, dan status. Bukan saran pajak resmi.
        簡易シミュレーションです。実際の手取りは会社・自治体で異なります。
      </ToolDisclaimer>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
      <span className="font-medium text-zinc-900 dark:text-zinc-100">{value}</span>
    </div>
  );
}
