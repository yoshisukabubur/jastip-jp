import { TabunganCalculator } from "@/components/tools/tabungan-calculator";
import { ToolShell } from "@/components/tools/tool-shell";
import { getTool } from "@/lib/tools/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const tool = getTool("tabungan");

export const metadata: Metadata = {
  title: "Kalkulator Tabungan Jepang — simulasikan pulang ke Indonesia | JastipJP",
  description:
    "Hitung berapa yang terkumpul jika menabung tiap bulan sampai pulang ke Indonesia.",
};

export default function TabunganToolPage() {
  if (!tool) notFound();
  return (
    <ToolShell tool={tool}>
      <TabunganCalculator />
    </ToolShell>
  );
}
