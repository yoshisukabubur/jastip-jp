"use client";

import {
  ToolDisclaimer,
  ToolField,
  ToolResultCard,
  toolInputClassName,
} from "@/components/tools/tool-shell";
import { calcLivingCost, yenToIdr } from "@/lib/tools/calculations";
import { DEFAULT_YEN_TO_IDR } from "@/lib/tools/catalog";
import { formatIdr, formatYen, parseNumberInput } from "@/lib/tools/format";
import { useMemo, useState } from "react";

const PRESETS = {
  hemat: {
    label: "Hemat / 節約",
    rent: "45000",
    utilities: "8000",
    food: "30000",
    transport: "10000",
    phone: "3000",
    other: "10000",
  },
  biasa: {
    label: "Biasa / 標準",
    rent: "60000",
    utilities: "10000",
    food: "40000",
    transport: "15000",
    phone: "4000",
    other: "15000",
  },
  nyaman: {
    label: "Nyaman / 余裕",
    rent: "80000",
    utilities: "12000",
    food: "55000",
    transport: "20000",
    phone: "5000",
    other: "25000",
  },
} as const;

export function BiayaHidupCalculator() {
  const [rent, setRent] = useState<string>(PRESETS.biasa.rent);
  const [utilities, setUtilities] = useState<string>(PRESETS.biasa.utilities);
  const [food, setFood] = useState<string>(PRESETS.biasa.food);
  const [transport, setTransport] = useState<string>(PRESETS.biasa.transport);
  const [phone, setPhone] = useState<string>(PRESETS.biasa.phone);
  const [other, setOther] = useState<string>(PRESETS.biasa.other);
  const [salary, setSalary] = useState("170000");
  const [rate, setRate] = useState(String(DEFAULT_YEN_TO_IDR));

  const result = useMemo(
    () =>
      calcLivingCost({
        rent: parseNumberInput(rent),
        utilities: parseNumberInput(utilities),
        food: parseNumberInput(food),
        transport: parseNumberInput(transport),
        phone: parseNumberInput(phone),
        other: parseNumberInput(other),
        netSalaryYen: parseNumberInput(salary),
      }),
    [rent, utilities, food, transport, phone, other, salary],
  );

  const rateN = parseNumberInput(rate) || DEFAULT_YEN_TO_IDR;

  function applyPreset(key: keyof typeof PRESETS) {
    const p = PRESETS[key];
    setRent(p.rent);
    setUtilities(p.utilities);
    setFood(p.food);
    setTransport(p.transport);
    setPhone(p.phone);
    setOther(p.other);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            {PRESETS[key].label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ToolField label="Sewa / 家賃 (Yen)">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={rent}
            onChange={(e) => setRent(e.target.value)}
          />
        </ToolField>
        <ToolField label="Listrik/air/gas / 光熱費">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={utilities}
            onChange={(e) => setUtilities(e.target.value)}
          />
        </ToolField>
        <ToolField label="Makan / 食費">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={food}
            onChange={(e) => setFood(e.target.value)}
          />
        </ToolField>
        <ToolField label="Transport / 交通">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
          />
        </ToolField>
        <ToolField label="HP / 携帯">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </ToolField>
        <ToolField label="Lainnya / その他">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={other}
            onChange={(e) => setOther(e.target.value)}
          />
        </ToolField>
        <ToolField
          label="Gaji bersih (Yen)"
          hint="Opsional — untuk hitung sisa"
        >
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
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

      <ToolResultCard title="Total biaya hidup / 生活費合計">
        <p className="text-2xl font-semibold text-emerald-800 dark:text-emerald-300">
          {formatYen(result.total)}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          ≈ {formatIdr(yenToIdr(result.total, rateN))} / bulan
        </p>
        {result.salary > 0 ? (
          <div className="mt-3 border-t border-emerald-200/80 pt-3 dark:border-emerald-900/50">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Sisa setelah biaya / 残り
            </p>
            <p
              className={`text-xl font-semibold ${
                result.leftover >= 0
                  ? "text-emerald-800 dark:text-emerald-300"
                  : "text-red-700 dark:text-red-300"
              }`}
            >
              {formatYen(result.leftover)}
            </p>
            <p className="text-xs text-zinc-500">
              ≈ {formatIdr(yenToIdr(result.leftover, rateN))}
            </p>
          </div>
        ) : null}
      </ToolResultCard>

      <ToolDisclaimer>
        Angka preset adalah contoh untuk kota sedang di Jepang. Tokyo bisa lebih
        mahal. Sesuaikan dengan daerahmu.
        プリセットは目安です。東京はもっと高い場合があります。
      </ToolDisclaimer>
    </div>
  );
}
