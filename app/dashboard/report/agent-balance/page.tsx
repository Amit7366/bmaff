"use client";

import React, { useMemo, useState } from "react";

type Row = {
  id: string;
  nickname: string;
  loginName: string;
  cashBalance: number;
  creditBalance: number;
  downlinesBalances: number;
};

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={["inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium", className].join(" ")}>
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {children}
    </span>
  );
}

function Card({
  title,
  subtitle,
  right,
  children,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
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

function Amount({ value }: { value: number }) {
  const isNeg = value < 0;
  const isZero = value === 0;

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

// ✅ Dummy data (replace with API)
const DUMMY: Row[] = [
  {
    id: "a1",
    nickname: "agentA",
    loginName: "AGT90001",
    cashBalance: 1200,
    creditBalance: 0,
    downlinesBalances: -5000,
  },
  {
    id: "a2",
    nickname: "agentB",
    loginName: "AGT90002",
    cashBalance: 0,
    creditBalance: 0,
    downlinesBalances: 0,
  },
  {
    id: "a3",
    nickname: "agentC",
    loginName: "AGT90003",
    cashBalance: -2500,
    creditBalance: -300,
    downlinesBalances: -150,
  },
  {
    id: "a4",
    nickname: "agentD",
    loginName: "AGT90004",
    cashBalance: 300,
    creditBalance: 0,
    downlinesBalances: 120,
  },
];

export default function AgentBalanceNegativePage() {
  // optional: allow turning filter on/off (still default true)
  const [onlyNegative, setOnlyNegative] = useState(true);

  const rows = useMemo(() => {
    const withTotal = DUMMY.map((r) => ({
      ...r,
      total: r.cashBalance + r.creditBalance + r.downlinesBalances,
    }));

    return onlyNegative ? withTotal.filter((r) => r.total < 0) : withTotal;
  }, [onlyNegative]);

  const totals = useMemo(() => {
    const cash = rows.reduce((s, r) => s + r.cashBalance, 0);
    const credit = rows.reduce((s, r) => s + r.creditBalance, 0);
    const downlines = rows.reduce((s, r) => s + r.downlinesBalances, 0);
    const total = cash + credit + downlines;
    return { cash, credit, downlines, total };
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
              Agent Balance
            </h1>
            <p className="mt-1 text-xs text-white/50">
              Only show negative amount
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Rows: {rows.length}
            </Pill>

            <button
              onClick={() => setOnlyNegative((s) => !s)}
              className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              {onlyNegative ? "Showing: Negative Only" : "Showing: All"}
            </button>
          </div>
        </div>

        {/* Table card */}
        <div className="mt-6">
          <Card
            title="Balances"
            subtitle="Cash + Credit + Downlines = Total Balances"
            right={
              <Pill className="bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20">
                Negative Only
              </Pill>
            }
          >
            <div className="overflow-x-auto">
              <table className="min-w-[980px] w-full">
                <thead className="bg-white/[0.02]">
                  <tr className="text-left text-xs font-semibold text-white/60">
                    <th className="px-5 py-3">Nickname</th>
                    <th className="px-5 py-3">Login Name</th>
                    <th className="px-5 py-3 text-right">Cash Balance</th>
                    <th className="px-5 py-3 text-right">Credit Balance</th>
                    <th className="px-5 py-3 text-right">Downlines Balances</th>
                    <th className="px-5 py-3 text-right">Total Balances</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-10">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                          <p className="text-sm font-semibold text-white">No negative balances</p>
                          <p className="mt-1 text-xs text-white/50">
                            Everything looks clean for this dataset.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    rows.map((r) => {
                      const total = r.cashBalance + r.creditBalance + r.downlinesBalances;
                      return (
                        <tr key={r.id} className="text-sm text-white/85 hover:bg-white/[0.03]">
                          <td className="px-5 py-4 font-semibold text-white">{r.nickname}</td>
                          <td className="px-5 py-4 font-mono text-white/80">{r.loginName}</td>
                          <td className="px-5 py-4 text-right">
                            <Amount value={r.cashBalance} />
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Amount value={r.creditBalance} />
                          </td>
                          <td className="px-5 py-4 text-right">
                            <Amount value={r.downlinesBalances} />
                          </td>
                          <td className="px-5 py-4 text-right">
                            <span className="inline-flex items-center justify-end gap-2">
                              <NetChip total={total} />
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}

                  {/* TOTAL row */}
                  <tr className="bg-white/[0.01] text-sm">
                    <td className="px-5 py-4 font-semibold text-white">Total</td>
                    <td className="px-5 py-4 text-white/40">—</td>
                    <td className="px-5 py-4 text-right font-semibold">
                      <Amount value={totals.cash} />
                    </td>
                    <td className="px-5 py-4 text-right font-semibold">
                      <Amount value={totals.credit} />
                    </td>
                    <td className="px-5 py-4 text-right font-semibold">
                      <Amount value={totals.downlines} />
                    </td>
                    <td className="px-5 py-4 text-right font-semibold">
                      <NetChip total={totals.total} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border-t border-white/10" />
            <div className="flex items-center justify-between p-5 text-xs text-white/45">
              <span>Total {rows.length} data(s)</span>
              <span className="hidden sm:inline">Tip: negative totals are highlighted</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function NetChip({ total }: { total: number }) {
  const neg = total < 0;
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 tabular-nums",
        neg
          ? "bg-rose-500/10 text-rose-300 ring-rose-400/20"
          : "bg-emerald-500/10 text-emerald-300 ring-emerald-400/20",
      ].join(" ")}
    >
      {neg ? "-" : "+"}
      {money(Math.abs(total))}
    </span>
  );
}
