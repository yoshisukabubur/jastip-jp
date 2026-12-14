"use client";

import {
  ToolDisclaimer,
  ToolField,
  ToolResultCard,
  toolInputClassName,
} from "@/components/tools/tool-shell";
import { idrToYen, yenToIdr } from "@/lib/tools/calculations";
import { DEFAULT_YEN_TO_IDR } from "@/lib/tools/catalog";
import { formatIdr, formatYen, parseNumberInput } from "@/lib/tools/format";
import { useMemo, useState } from "react";

export function YenRupiahCalculator() {
  const [yen, setYen] = useState("10000");
  const [idr, setIdr] = useState("");
  const [rate, setRate] = useState(String(DEFAULT_YEN_TO_IDR));
  const [lastEdited, setLastEdited] = useState<"yen" | "idr">("yen");

  const rateN = parseNumberInput(rate) || DEFAULT_YEN_TO_IDR;

  const result = useMemo(() => {
    if (lastEdited === "yen") {
      const y = parseNumberInput(yen);
      return { yen: y, idr: yenToIdr(y, rateN) };
    }
    const i = parseNumberInput(idr);
    return { yen: idrToYen(i, rateN), idr: i };
  }, [yen, idr, rateN, lastEdited]);

  return (
    <div className="space-y-6">
      <ToolField label="Kurs (1 Yen = ? Rupiah)">
        <input
          inputMode="decimal"
          className={toolInputClassName()}
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </ToolField>

      <div className="grid gap-4 sm:grid-cols-2">
        <ToolField label="Yen (JPY)">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={lastEdited === "yen" ? yen : String(Math.round(result.yen) || "")}
            onChange={(e) => {
              setLastEdited("yen");
              setYen(e.target.value);
            }}
          />
        </ToolField>
        <ToolField label="Rupiah (IDR)">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={
              lastEdited === "idr" ? idr : String(Math.round(result.idr) || "")
            }
            onChange={(e) => {
              setLastEdited("idr");
              setIdr(e.target.value);
            }}
          />
        </ToolField>
      </div>

      <ToolResultCard title="Hasil / 結果">
        <p className="text-2xl font-semibold text-emerald-800 dark:text-emerald-300">
          {formatYen(result.yen)} ≈ {formatIdr(result.idr)}
        </p>
        <p className="text-xs text-zinc-500">
          1 JPY ≈ {rateN} IDR · 1 IDR ≈ {(1 / rateN).toFixed(4)} JPY
        </p>
      </ToolResultCard>

      <div className="flex flex-wrap gap-2">
        {[1000, 5000, 10000, 50000, 100000].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              setLastEdited("yen");
              setYen(String(n));
            }}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-emerald-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            ¥{n.toLocaleString("ja-JP")}
          </button>
        ))}
      </div>

      <ToolDisclaimer>
        Kurs default hanya perkiraan. Update sesuai bank / money changer kamu.
        デフォルトレートは目安です。実際のレートに合わせてください。
      </ToolDisclaimer>
    </div>
  );
}
