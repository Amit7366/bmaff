"use client";

import React, { useMemo, useState } from "react";

type Txn = {
  id: string;
  dateTime: string; // "YYYY-MM-DD HH:mm:ss"
  type: string;
  debit: number;
  credit: number;
  txnNo: string;
};

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

function Card({
  title,
  subtitle,
  children,
  right,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          {subtitle ? <p className="mt-1 text-xs text-white/50">{subtitle}</p> : null}
        </div>
        {right}
      </div>
      <div className="border-t border-white/10" />
      {children}
    </section>
  );
}

function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={["inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium", className].join(" ")}>
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {children}
    </span>
  );
}

function Amount({ value }: { value: number }) {
  const isZero = value === 0;
  const isNeg = value < 0;
  return (
    <span
      className={[
        "tabular-nums",
        isNeg ? "text-rose-300" : isZero ? "text-white/60" : "text-emerald-300",
      ].join(" ")}
    >
      {isNeg ? "-" : ""}
      {money(Math.abs(value))}
    </span>
  );
}

// ✅ Dummy data (keep [] to show NO DATA FOUND)
const DUMMY: Txn[] = [
  // {
  //   id: "t1",
  //   dateTime: "2026-01-11 22:02:10",
  //   type: "Credit Adjustment",
  //   debit: 0,
  //   credit: 5000,
  //   txnNo: "CR-20260111-0001",
  // },
  // {
  //   id: "t2",
  //   dateTime: "2026-01-11 23:10:44",
  //   type: "Debit Adjustment",
  //   debit: 1200,
  //   credit: 0,
  //   txnNo: "DB-20260111-0002",
  // },
];

export default function CreditTransactionPage() {
  const [rows] = useState<Txn[]>(DUMMY);

  const totals = useMemo(() => {
    const debit = rows.reduce((s, r) => s + r.debit, 0);
    const credit = rows.reduce((s, r) => s + r.credit, 0);
    return { debit, credit };
  }, [rows]);

  return (
    <div className="min-h-screen bg-[#0b1220]">
      {/* background glow */}
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-28 right-10 h-72 w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-white/50">Reports</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Credit Transaction
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Rows: {rows.length}
            </Pill>
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Debit: {money(totals.debit)}
            </Pill>
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Credit: {money(totals.credit)}
            </Pill>
          </div>
        </div>

        {/* Table */}
        <div className="mt-6">
          <Card title="Transactions" subtitle="Debit / Credit movement history">
            <div className="overflow-x-auto">
              <table className="min-w-[980px] w-full">
                <thead className="bg-white/[0.02]">
                  <tr className="text-left text-xs font-semibold text-white/60">
                    <th className="px-5 py-3">Date Time</th>
                    <th className="px-5 py-3">Transaction Type</th>
                    <th className="px-5 py-3 text-right">Debit</th>
                    <th className="px-5 py-3 text-right">Credit</th>
                    <th className="px-5 py-3">Transaction Number</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-10">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                          <p className="text-sm font-semibold text-white">NO DATA FOUND</p>
                          <p className="mt-1 text-xs text-white/50">
                            No credit transactions available for this account.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    rows.map((r) => (
                      <tr key={r.id} className="text-sm text-white/85 hover:bg-white/[0.03]">
                        <td className="px-5 py-4 text-white/80">{r.dateTime}</td>
                        <td className="px-5 py-4 font-medium text-white">{r.type}</td>
                        <td className="px-5 py-4 text-right">
                          <Amount value={r.debit} />
                        </td>
                        <td className="px-5 py-4 text-right">
                          <Amount value={r.credit} />
                        </td>
                        <td className="px-5 py-4 font-mono text-white/70">{r.txnNo}</td>
                      </tr>
                    ))
                  )}

                  {/* totals row (optional) */}
                  <tr className="bg-white/[0.01] text-sm">
                    <td className="px-5 py-4 font-semibold text-white">Total</td>
                    <td className="px-5 py-4 text-white/40">—</td>
                    <td className="px-5 py-4 text-right font-semibold">
                      <Amount value={totals.debit} />
                    </td>
                    <td className="px-5 py-4 text-right font-semibold">
                      <Amount value={totals.credit} />
                    </td>
                    <td className="px-5 py-4 text-white/40">—</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border-t border-white/10" />
            <div className="flex items-center justify-between p-5 text-xs text-white/45">
              <span>Total {rows.length} data(s)</span>
              <span className="hidden sm:inline">Amounts are formatted with 2 decimals</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
