// Growth data: 90-day user registration trend
export const GROWTH_DATA = (() => {
  const pts: number[] = [];
  const base = 58;
  for (let i = 0; i < 90; i++) {
    const trend = i * 0.9;
    const weekly = Math.sin((i / 7) * Math.PI * 2) * 9;
    const noise = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 14;
    pts.push(Math.max(20, Math.round(base + trend + weekly + Math.abs(noise))));
  }
  return pts;
})();

export const VOLUME_DATA = [
  { ccy: "IRR", count: 5140 },
  { ccy: "USD", count: 2210 },
  { ccy: "EUR", count: 1142 },
];

export const OVERVIEW_DATA = [
  { key: "users",  label: "Total Users",          value: 12847, sub: "registered via Telegram",          delta: "+4.2%" },
  { key: "rel",    label: "Active Relationships",  value: 3201,  sub: "pairs with ≥ 1 transaction",       delta: "+2.8%" },
  { key: "tx",     label: "Transactions (30d)",    value: 8492,  sub: "last 30 days",                     delta: "+11.6%" },
  { key: "splits", label: "Split Sessions (30d)",  value: 1156,  sub: "last 30 days",                     delta: "+6.1%" },
];

export const ACTIVITY_DATA = [
  { id: "tx_9f2a", type: "repayment", from: "Sara Müller",       to: "Ali Rezaei",        fromFa: null,          toFa: "علی رضایی",     amount: 45.00,     ccy: "USD", t: "2m ago"  },
  { id: "tx_8c1b", type: "loan",      from: "Mohammad Hosseini", to: "Reza Karimi",       fromFa: "محمد حسینی",  toFa: "رضا کریمی",     amount: 1200000,   ccy: "IRR", t: "14m ago" },
  { id: "tx_7d40", type: "split",     from: "Emma Johnson",      to: "James Park",        fromFa: null,          toFa: null,            amount: 18.50,     ccy: "EUR", t: "31m ago" },
  { id: "tx_6a93", type: "expense",   from: "Fatemeh Soltani",   to: "Niloofar Ahmadi",   fromFa: "فاطمه سلطانی",toFa: "نیلوفر احمدی",  amount: 850000,    ccy: "IRR", t: "1h ago"  },
  { id: "tx_5e22", type: "repayment", from: "James Park",        to: "Emma Johnson",      fromFa: null,          toFa: null,            amount: 120.00,    ccy: "USD", t: "2h ago"  },
  { id: "tx_4b71", type: "loan",      from: "Ali Rezaei",        to: "Fatemeh Soltani",   fromFa: "علی رضایی",   toFa: "فاطمه سلطانی",  amount: 32.00,     ccy: "EUR", t: "3h ago"  },
  { id: "tx_3f88", type: "split",     from: "Reza Karimi",       to: "Mohammad Hosseini", fromFa: "رضا کریمی",   toFa: "محمد حسینی",    amount: 2400000,   ccy: "IRR", t: "5h ago"  },
  { id: "tx_2a05", type: "expense",   from: "Sara Müller",       to: "James Park",        fromFa: null,          toFa: null,            amount: 64.20,     ccy: "USD", t: "6h ago"  },
  { id: "tx_1c93", type: "repayment", from: "Niloofar Ahmadi",   to: "Ali Rezaei",        fromFa: "نیلوفر احمدی",toFa: "علی رضایی",     amount: 500000,    ccy: "IRR", t: "8h ago"  },
  { id: "tx_0d47", type: "loan",      from: "Emma Johnson",      to: "Mohammad Hosseini", fromFa: null,          toFa: "محمد حسینی",    amount: 75.00,     ccy: "EUR", t: "11h ago" },
];

export const TX_TYPE_META: Record<string, { label: string; tone: string }> = {
  loan:      { label: "Loan",      tone: "neg"   },
  repayment: { label: "Repayment", tone: "pos"   },
  split:     { label: "Split",     tone: "gold"  },
  expense:   { label: "Expense",   tone: "muted" },
};

export function fmt(amount: number, ccy: string) {
  if (ccy === "IRR") return amount.toLocaleString("en-US") + " ﷼";
  const s = ccy === "USD" ? "$" : ccy === "EUR" ? "€" : "";
  return s + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
