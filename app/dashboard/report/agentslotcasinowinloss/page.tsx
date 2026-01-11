"use client";

import React, { useMemo, useState } from "react";

type CompanyRow = {
  company: string;
  sales: number;
  payout: number;
};

type AgentProfitRow = {
  agent: string;
  sales: number;
  commission: number;
  expenses: number;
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

function Button({
  children,
  variant = "default",
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "default" | "primary" | "danger";
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const styles =
    variant === "primary"
      ? "bg-cyan-500/90 hover:bg-cyan-500 text-[#071018] ring-1 ring-cyan-300/30"
      : variant === "danger"
      ? "bg-rose-500/90 hover:bg-rose-500 text-white ring-1 ring-rose-300/30"
      : "bg-white/5 hover:bg-white/10 text-white/85 ring-1 ring-white/10";

  return (
    <button
      type={type}
      onClick={onClick}
      className={["inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition", styles].join(" ")}
    >
      {children}
    </button>
  );
}

function DateInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/60">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/90 outline-none focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
      />
    </label>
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

function NetProfit({ value }: { value: number }) {
  const good = value >= 0;
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1",
        good
          ? "bg-emerald-500/10 text-emerald-300 ring-emerald-400/20"
          : "bg-rose-500/10 text-rose-300 ring-rose-400/20",
      ].join(" ")}
    >
      {good ? "+" : "-"}
      {money(Math.abs(value))}
    </span>
  );
}

// ✅ Dummy data (replace with API)
const COMPANY_ROWS: CompanyRow[] = [
  { company: "SLOT", sales: 43_691_904_872.55, payout: 42_555_469_731.91 },
  { company: "SLOT2", sales: 17_410_261_607.72, payout: 17_305_987_325.25 },
  { company: "SLOT3", sales: 40_006_746_425.25, payout: 39_086_263_117.59 },
  { company: "LIVE CASINO", sales: 36_443_385_297.0, payout: 36_333_996_755.59 },
  { company: "LIVE CASINO2", sales: 3_845_825_379.0, payout: 3_745_468_471.69 },
  { company: "FISHING", sales: 542_571_737.4, payout: 534_829_518.1 },
  { company: "POKER", sales: 0, payout: 0 },
  { company: "HORSEBOOK", sales: 0, payout: 0 },
  { company: "CRICKETS", sales: 25_612_922_951.55, payout: 25_536_082_236.39 },
];

// ✅ Dummy: leave empty to show "NO DATA FOUND"
const AGENT_ROWS: AgentProfitRow[] = [];

export default function DailyWinlossPage() {
  const [date, setDate] = useState("2026-01-10");
  const [appliedDate, setAppliedDate] = useState("2026-01-10");

  // In real app: fetch based on appliedDate
  const companyRows = COMPANY_ROWS;
  const agentRows = AGENT_ROWS;

  const totals = useMemo(() => {
    const sales = companyRows.reduce((s, r) => s + r.sales, 0);
    const payout = companyRows.reduce((s, r) => s + r.payout, 0);
    return { sales, payout, net: sales - payout };
  }, [companyRows]);

  const agentTotals = useMemo(() => {
    const sales = agentRows.reduce((s, r) => s + r.sales, 0);
    const commission = agentRows.reduce((s, r) => s + r.commission, 0);
    const expenses = agentRows.reduce((s, r) => s + r.expenses, 0);
    const net = sales - commission - expenses;
    return { sales, commission, expenses, net };
  }, [agentRows]);

  const onReset = () => {
    setDate(appliedDate);
  };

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
              Daily Winloss
            </h1>
          </div>

          <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
            Date: {appliedDate}
          </Pill>
        </div>

        {/* Filter */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <p className="mt-1 text-xs text-white/50">Select a date and load the report.</p>
            </div>
            <span className="text-xs text-white/35">⌄</span>
          </div>

          <div className="mt-5 max-w-sm">
            <DateInput label="Date" value={date} onChange={setDate} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => setAppliedDate(date)}>
              Search
            </Button>
            <Button variant="danger" onClick={onReset}>
              Reset
            </Button>
          </div>
        </section>

        {/* Company Winloss */}
        <div className="mt-4 space-y-4">
          <Card
            title={`Company Winloss`}
            subtitle={appliedDate}
            right={
              <div className="flex flex-wrap items-center gap-2">
                <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
                  Sales: {money(totals.sales)}
                </Pill>
                <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
                  Payout: {money(totals.payout)}
                </Pill>
                <Pill className="bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20">
                  Net: {money(totals.net)}
                </Pill>
              </div>
            }
          >
            <div className="overflow-x-auto">
              <table className="min-w-[820px] w-full">
                <thead className="bg-white/[0.02]">
                  <tr className="text-left text-xs font-semibold text-white/60">
                    <th className="px-5 py-3">Company</th>
                    <th className="px-5 py-3 text-right">Sales</th>
                    <th className="px-5 py-3 text-right">Payout</th>
                    <th className="px-5 py-3 text-right">Net Profit</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {/* Settlement row */}
                  <tr className="bg-white/[0.01] text-sm text-white/85">
                    <td className="px-5 py-4 font-semibold text-white">Settlement</td>
                    <td className="px-5 py-4 text-right font-semibold">{money(totals.sales)}</td>
                    <td className="px-5 py-4 text-right font-semibold">{money(totals.payout)}</td>
                    <td className="px-5 py-4 text-right">
                      <NetProfit value={totals.net} />
                    </td>
                  </tr>

                  {companyRows.map((r) => {
                    const net = r.sales - r.payout;
                    return (
                      <tr key={r.company} className="text-sm text-white/85 hover:bg-white/[0.03]">
                        <td className="px-5 py-4 font-medium text-white">{r.company}</td>
                        <td className="px-5 py-4 text-right text-white/80">{money(r.sales)}</td>
                        <td className="px-5 py-4 text-right text-white/80">{money(r.payout)}</td>
                        <td className="px-5 py-4 text-right">
                          <NetProfit value={net} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border-t border-white/10" />
            <div className="flex items-center justify-between p-5 text-xs text-white/45">
              <span>Rows: {companyRows.length}</span>
              <span className="hidden sm:inline">Numbers are formatted for readability</span>
            </div>
          </Card>

          {/* Agent Profit Sharing */}
          <Card title="Agent Profit Sharing" subtitle={appliedDate}>
            <div className="overflow-x-auto">
              <table className="min-w-[980px] w-full">
                <thead className="bg-white/[0.02]">
                  <tr className="text-left text-xs font-semibold text-white/60">
                    <th className="px-5 py-3">Agent</th>
                    <th className="px-5 py-3 text-right">Sales</th>
                    <th className="px-5 py-3 text-right">Agent Commission</th>
                    <th className="px-5 py-3 text-right">Agent Expenses</th>
                    <th className="px-5 py-3 text-right">Agent Net Profit</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {agentRows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-10">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                          <p className="text-sm font-semibold text-white">NO DATA FOUND</p>
                          <p className="mt-1 text-xs text-white/50">
                            There is no agent profit sharing record for this date.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    agentRows.map((a) => {
                      const net = a.sales - a.commission - a.expenses;
                      return (
                        <tr key={a.agent} className="text-sm text-white/85 hover:bg-white/[0.03]">
                          <td className="px-5 py-4 font-medium text-white">{a.agent}</td>
                          <td className="px-5 py-4 text-right text-white/80">{money(a.sales)}</td>
                          <td className="px-5 py-4 text-right text-white/80">{money(a.commission)}</td>
                          <td className="px-5 py-4 text-right text-white/80">{money(a.expenses)}</td>
                          <td className="px-5 py-4 text-right">
                            <NetProfit value={net} />
                          </td>
                        </tr>
                      );
                    })
                  )}

                  {/* Total row */}
                  <tr className="bg-white/[0.01] text-sm">
                    <td className="px-5 py-4 font-semibold text-white">Total</td>
                    <td className="px-5 py-4 text-right font-semibold text-white">{money(agentTotals.sales)}</td>
                    <td className="px-5 py-4 text-right font-semibold text-white">{money(agentTotals.commission)}</td>
                    <td className="px-5 py-4 text-right font-semibold text-white">{money(agentTotals.expenses)}</td>
                    <td className="px-5 py-4 text-right">
                      <NetProfit value={agentTotals.net} />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border-t border-white/10" />
            <div className="flex items-center justify-between p-5 text-xs text-white/45">
              <span>Rows: {agentRows.length}</span>
              <span className="hidden sm:inline">Net = Sales - Commission - Expenses</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
