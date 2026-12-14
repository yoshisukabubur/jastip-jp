import { JastipCalculator } from "@/components/tools/jastip-calculator";
import { ToolShell } from "@/components/tools/tool-shell";
import { getTool } from "@/lib/tools/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const tool = getTool("jastip");

export const metadata: Metadata = {
  title: "Kalkulator Jastip Jepang — hitung harga jual | JastipJP",
  description:
    "Hitung harga jual jastip Jepang otomatis: barang + fee + ongkir. Salin teks WhatsApp dalam 1 klik.",
};

export default function JastipToolPage() {
  if (!tool) notFound();
  return (
    <ToolShell tool={tool}>
      <JastipCalculator />
    </ToolShell>
  );
}
