import { BiayaHidupCalculator } from "@/components/tools/biaya-hidup-calculator";
import { ToolShell } from "@/components/tools/tool-shell";
import { getTool } from "@/lib/tools/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const tool = getTool("biaya-hidup");

export const metadata: Metadata = {
  title: "Kalkulator Biaya Hidup Jepang — sewa, makan, sisa gaji | JastipJP",
  description:
    "Estimasi biaya hidup bulanan di Jepang dan sisa gaji setelah pengeluaran.",
};

export default function BiayaHidupToolPage() {
  if (!tool) notFound();
  return (
    <ToolShell tool={tool}>
      <BiayaHidupCalculator />
    </ToolShell>
  );
}
