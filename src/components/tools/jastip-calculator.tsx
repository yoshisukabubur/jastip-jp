"use client";

import {
  ToolDisclaimer,
  ToolField,
  ToolResultCard,
  toolInputClassName,
} from "@/components/tools/tool-shell";
import {
  buildJastipWhatsAppText,
  calcJastip,
} from "@/lib/tools/calculations";
import { DEFAULT_YEN_TO_IDR } from "@/lib/tools/catalog";
import { formatIdr, formatYen, parseNumberInput } from "@/lib/tools/format";
import { useMemo, useState } from "react";

export function JastipCalculator() {
  const [itemName, setItemName] = useState("");
  const [priceYen, setPriceYen] = useState("2000");
  const [rate, setRate] = useState(String(DEFAULT_YEN_TO_IDR));
  const [feePercent, setFeePercent] = useState("20");
  const [shippingIdr, setShippingIdr] = useState("30000");
  const [extraIdr, setExtraIdr] = useState("0");
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () =>
      calcJastip({
        priceYen: parseNumberInput(priceYen),
        rate: parseNumberInput(rate) || DEFAULT_YEN_TO_IDR,
        feePercent: parseNumberInput(feePercent),
        shippingIdr: parseNumberInput(shippingIdr),
        extraIdr: parseNumberInput(extraIdr),
      }),
    [priceYen, rate, feePercent, shippingIdr, extraIdr],
  );

  const waText = useMemo(
    () =>
      buildJastipWhatsAppText({
        itemName,
        priceYen: parseNumberInput(priceYen),
        result,
        rate: parseNumberInput(rate) || DEFAULT_YEN_TO_IDR,
      }),
    [itemName, priceYen, result, rate],
  );

  async function copyText() {
    try {
      await navigator.clipboard.writeText(waText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy teks ini:", waText);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <ToolField label="Nama barang (opsional)">
          <input
            className={toolInputClassName()}
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Contoh: KitKat Jepang"
          />
        </ToolField>
        <ToolField label="Harga di Jepang (Yen)" hint="Harga belanja di toko">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={priceYen}
            onChange={(e) => setPriceYen(e.target.value)}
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
        <ToolField label="Fee jastip (%)" hint="Biasanya 10–30%">
          <input
            inputMode="decimal"
            className={toolInputClassName()}
            value={feePercent}
            onChange={(e) => setFeePercent(e.target.value)}
          />
        </ToolField>
        <ToolField label="Ongkir (Rupiah)">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={shippingIdr}
            onChange={(e) => setShippingIdr(e.target.value)}
          />
        </ToolField>
        <ToolField label="Biaya lain (Rupiah)" hint="Packing, tax, dll.">
          <input
            inputMode="numeric"
            className={toolInputClassName()}
            value={extraIdr}
            onChange={(e) => setExtraIdr(e.target.value)}
          />
        </ToolField>
      </div>

      <ToolResultCard title="Hasil / 結果">
        <Row label="Harga barang" value={formatIdr(result.costIdr)} />
        <Row label="Fee jastip" value={formatIdr(result.feeIdr)} />
        <Row label="Ongkir" value={formatIdr(result.shippingIdr)} />
        {result.extraIdr > 0 ? (
          <Row label="Biaya lain" value={formatIdr(result.extraIdr)} />
        ) : null}
        <div className="border-t border-emerald-200/80 pt-2 dark:border-emerald-900/50">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Total jual / 販売価格
          </p>
          <p className="text-2xl font-semibold text-emerald-800 dark:text-emerald-300">
            {formatIdr(result.sellPriceIdr)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Modal ≈ {formatYen(parseNumberInput(priceYen))} · Profit fee ≈{" "}
            {formatIdr(result.profitIdr)}
          </p>
        </div>
      </ToolResultCard>

      <div className="space-y-3">
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          Teks WhatsApp / LINE
        </p>
        <pre className="whitespace-pre-wrap rounded-2xl border border-zinc-200 bg-white p-4 text-sm leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
          {waText}
        </pre>
        <button
          type="button"
          onClick={() => void copyText()}
          className="w-full rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          {copied ? "Tersalin ✓ / コピーしました" : "Salin teks / コピー"}
        </button>
      </div>

      <ToolDisclaimer>
        Kurs bisa berubah setiap hari. Sesuaikan dengan kurs yang kamu pakai.
        Bukan saran keuangan / 為替は変動します。参考用です。
      </ToolDisclaimer>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
      <span className="font-medium text-zinc-900 dark:text-zinc-100">{value}</span>
    </div>
  );
}
