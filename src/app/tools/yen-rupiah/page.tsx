import { YenRupiahCalculator } from "@/components/tools/yen-rupiah-calculator";
import { ToolShell } from "@/components/tools/tool-shell";
import { getTool } from "@/lib/tools/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const tool = getTool("yen-rupiah");

export const metadata: Metadata = {
  title: "Konversi Yen ke Rupiah — kalkulator gratis | JastipJP",
  description:
    "Hitung cepat Yen ↔ Rupiah. Kurs bisa diubah sesuai bank atau money changer kamu.",
};

export default function YenRupiahToolPage() {
  if (!tool) notFound();
  return (
    <ToolShell tool={tool}>
      <YenRupiahCalculator />
    </ToolShell>
  );
}
