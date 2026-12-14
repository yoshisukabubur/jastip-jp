import { DEFAULT_YEN_TO_IDR } from "./catalog";

export function yenToIdr(yen: number, rate = DEFAULT_YEN_TO_IDR): number {
  return yen * rate;
}

export function idrToYen(idr: number, rate = DEFAULT_YEN_TO_IDR): number {
  if (rate <= 0) return 0;
  return idr / rate;
}

export type JastipInput = {
  priceYen: number;
  rate: number;
  feePercent: number;
  shippingIdr: number;
  extraIdr?: number;
};

export type JastipResult = {
  costIdr: number;
  feeIdr: number;
  shippingIdr: number;
  extraIdr: number;
  sellPriceIdr: number;
  profitIdr: number;
};

export function calcJastip(input: JastipInput): JastipResult {
  const costIdr = yenToIdr(input.priceYen, input.rate);
  const feeIdr = (costIdr * input.feePercent) / 100;
  const shippingIdr = Math.max(0, input.shippingIdr);
  const extraIdr = Math.max(0, input.extraIdr ?? 0);
  const sellPriceIdr = costIdr + feeIdr + shippingIdr + extraIdr;
  return {
    costIdr,
    feeIdr,
    shippingIdr,
    extraIdr,
    sellPriceIdr,
    profitIdr: feeIdr,
  };
}

export function buildJastipWhatsAppText(opts: {
  itemName?: string;
  priceYen: number;
  result: JastipResult;
  rate: number;
}): string {
  const name = opts.itemName?.trim() || "Barang jastip";
  const lines = [
    `🇯🇵 Jastip Jepang — ${name}`,
    `Harga barang: ${Math.round(opts.result.costIdr).toLocaleString("id-ID")} (≈ ¥${Math.round(opts.priceYen).toLocaleString("ja-JP")})`,
    `Fee jastip: ${Math.round(opts.result.feeIdr).toLocaleString("id-ID")}`,
    `Ongkir: ${Math.round(opts.result.shippingIdr).toLocaleString("id-ID")}`,
  ];
  if (opts.result.extraIdr > 0) {
    lines.push(
      `Biaya lain: ${Math.round(opts.result.extraIdr).toLocaleString("id-ID")}`,
    );
  }
  lines.push(
    `*Total: ${Math.round(opts.result.sellPriceIdr).toLocaleString("id-ID")}*`,
    `Kurs: 1 JPY ≈ ${opts.rate} IDR`,
    "Terima kasih 🙏",
  );
  return lines.join("\n");
}

/**
 * Simplified Japan employee take-home estimate (monthly).
 * Not tax advice — rough guide for planning.
 */
export type SalaryInput = {
  grossYen: number;
  dependents?: number;
};

export type SalaryResult = {
  healthInsurance: number;
  pension: number;
  employmentInsurance: number;
  socialTotal: number;
  taxableIncome: number;
  incomeTax: number;
  residenceTax: number;
  netYen: number;
  deductionsTotal: number;
};

export function calcJapanSalaryTakeHome(input: SalaryInput): SalaryResult {
  const gross = Math.max(0, input.grossYen);
  const healthInsurance = gross * 0.05;
  const pension = gross * 0.0915;
  const employmentInsurance = gross * 0.0055;
  const socialTotal = healthInsurance + pension + employmentInsurance;

  // Rough deduction for dependents (simplified)
  const dependents = Math.max(0, input.dependents ?? 0);
  const basicDeductionMonthly = 40000 + dependents * 15000;
  const taxableIncome = Math.max(0, gross - socialTotal - basicDeductionMonthly);

  // Progressive income tax (monthly approx of annual brackets / 12)
  let incomeTax = 0;
  if (taxableIncome > 0) {
    const annualTaxable = taxableIncome * 12;
    let annualTax = 0;
    if (annualTaxable <= 1_950_000) {
      annualTax = annualTaxable * 0.05;
    } else if (annualTaxable <= 3_300_000) {
      annualTax = 97_500 + (annualTaxable - 1_950_000) * 0.1;
    } else if (annualTaxable <= 6_950_000) {
      annualTax = 232_500 + (annualTaxable - 3_300_000) * 0.2;
    } else if (annualTaxable <= 9_000_000) {
      annualTax = 962_500 + (annualTaxable - 6_950_000) * 0.23;
    } else {
      annualTax = 1_434_000 + (annualTaxable - 9_000_000) * 0.33;
    }
    incomeTax = annualTax / 12;
  }

  // Residence tax ~10% of previous-year taxable / 12 (approx current)
  const residenceTax = taxableIncome * 0.1;

  const deductionsTotal =
    socialTotal + incomeTax + residenceTax;
  const netYen = Math.max(0, gross - deductionsTotal);

  return {
    healthInsurance,
    pension,
    employmentInsurance,
    socialTotal,
    taxableIncome,
    incomeTax,
    residenceTax,
    netYen,
    deductionsTotal,
  };
}

export type SavingsInput = {
  monthlySaveYen: number;
  months: number;
  startingYen?: number;
};

export function calcSavings(input: SavingsInput) {
  const monthly = Math.max(0, input.monthlySaveYen);
  const months = Math.max(0, Math.floor(input.months));
  const starting = Math.max(0, input.startingYen ?? 0);
  const totalYen = starting + monthly * months;
  return { totalYen, months, monthly };
}

export type LivingCostInput = {
  rent: number;
  utilities: number;
  food: number;
  transport: number;
  phone: number;
  other: number;
  netSalaryYen?: number;
};

export function calcLivingCost(input: LivingCostInput) {
  const total =
    Math.max(0, input.rent) +
    Math.max(0, input.utilities) +
    Math.max(0, input.food) +
    Math.max(0, input.transport) +
    Math.max(0, input.phone) +
    Math.max(0, input.other);
  const salary = Math.max(0, input.netSalaryYen ?? 0);
  const leftover = salary - total;
  return { total, leftover, salary };
}
