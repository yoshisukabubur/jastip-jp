import { GajiCalculator } from "@/components/tools/gaji-calculator";
import { ToolShell } from "@/components/tools/tool-shell";
import { getTool } from "@/lib/tools/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const tool = getTool("gaji");

export const metadata: Metadata = {
  title: "Kalkulator Gaji Jepang — perkiraan gaji bersih | JastipJP",
  description:
    "Estimasi gaji bersih di Jepang setelah asuransi dan pajak. Juga dalam Rupiah.",
};

export default function GajiToolPage() {
  if (!tool) notFound();
  return (
    <ToolShell tool={tool}>
      <GajiCalculator />
    </ToolShell>
  );
}
