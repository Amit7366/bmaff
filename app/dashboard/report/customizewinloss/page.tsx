"use client";

import React, { useMemo, useState } from "react";

type ViewMode = "Details" | "Summary";

type CompanyRow = {
  company: string;
  date: string; // YYYY-MM-DD
  sales: number;
  payout: number;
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
}: {
  children: React.ReactNode;
  variant?: "default" | "primary" | "danger";
  onClick?: () => void;
}) {
  const styles =
    variant === "primary"
      ? "bg-cyan-500/90 hover:bg-cyan-500 text-[#071018] ring-1 ring-cyan-300/30"
      : variant === "danger"
      ? "bg-rose-500/90 hover:bg-rose-500 text-white ring-1 ring-rose-300/30"
      : "bg-white/5 hover:bg-white/10 text-white/85 ring-1 ring-white/10";

  return (
    <button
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

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/60">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/90 outline-none focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#0b1220]">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function NetProfitBadge({ value }: { value: number }) {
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

// ✅ Dummy data (you will replace with API response)
const DUMMY: CompanyRow[] = [
  { date: "2026-01-09", company: "SLOT", sales: 1_200_000, payout: 1_050_000 },
  { date: "2026-01-09", company: "LIVE CASINO", sales: 900_000, payout: 940_000 },
  { date: "2026-01-09", company: "CRICKETS", sales: 300_000, payout: 200_000 },

  { date: "2026-01-10", company: "SLOT", sales: 1_900_000, payout: 1_650_000 },
  { date: "2026-01-10", company: "LIVE CASINO", sales: 1_100_000, payout: 1_020_000 },
  { date: "2026-01-10", company: "FISHING", sales: 80_000, payout: 72_000 },
];

function inRange(d: string, start: string, end: string) {
  return d >= start && d <= end; // works for YYYY-MM-DD
}

export default function CustomizeDailyWinlossPage() {
  // UI inputs
  const [startDate, setStartDate] = useState("2026-01-09");
  const [endDate, setEndDate] = useState("2026-01-09");
  const [viewMode, setViewMode] = useState<ViewMode>("Details");

  // applied filters (Search button)
  const [applied, setApplied] = useState({
    startDate: "2026-01-09",
    endDate: "2026-01-09",
    viewMode: "Details" as ViewMode,
  });

  const filtered = useMemo(() => {
    const s = applied.startDate;
    const e = applied.endDate;

    return DUMMY.filter((r) => inRange(r.date, s, e));
  }, [applied]);

  const summaryRows = useMemo(() => {
    // group by company and sum sales/payout across range
    const map = new Map<string, { company: string; sales: number; payout: number }>();

    for (const r of filtered) {
      const cur = map.get(r.company) ?? { company: r.company, sales: 0, payout: 0 };
      cur.sales += r.sales;
      cur.payout += r.payout;
      map.set(r.company, cur);
    }

    return Array.from(map.values()).sort((a, b) => a.company.localeCompare(b.company));
  }, [filtered]);

  const totals = useMemo(() => {
    const sales = summaryRows.reduce((s, r) => s + r.sales, 0);
    const payout = summaryRows.reduce((s, r) => s + r.payout, 0);
    const net = sales - payout;
    return { sales, payout, net };
  }, [summaryRows]);

  const shownRows = applied.viewMode === "Summary"
    ? summaryRows.map((r) => ({ ...r, date: "" }))
    : filtered;

  const reset = () => {
    setStartDate(applied.startDate);
    setEndDate(applied.endDate);
    setViewMode(applied.viewMode);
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
              Customize Daily Winloss
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Range: {applied.startDate} → {applied.endDate}
            </Pill>
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              View: {applied.viewMode}
            </Pill>
          </div>
        </div>

        {/* Filter Card */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <p className="mt-1 text-xs text-white/50">
                Choose a date range and view mode.
              </p>
            </div>
            <span className="text-xs text-white/35">⌄</span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <DateInput label="Start Date" value={startDate} onChange={setStartDate} />
            <DateInput label="End Date" value={endDate} onChange={setEndDate} />
            <Select
              label="View Mode"
              value={viewMode}
              onChange={(v) => setViewMode(v as ViewMode)}
              options={["Details", "Summary"]}
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button
              variant="primary"
              onClick={() => {
                // basic guard (optional)
                if (endDate < startDate) return alert("End Date must be >= Start Date");
                setApplied({ startDate, endDate, viewMode });
              }}
            >
              Search
            </Button>
            <Button variant="danger" onClick={reset}>
              Reset
            </Button>
          </div>
        </section>

        {/* Result */}
        <div className="mt-4 space-y-4">
          <Card
            title="Company Winloss"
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
              <table className="min-w-[860px] w-full">
                <thead className="bg-white/[0.02]">
                  <tr className="text-left text-xs font-semibold text-white/60">
                    <th className="px-5 py-3">Company</th>
                    <th className="px-5 py-3 text-right">Sales</th>
                    <th className="px-5 py-3 text-right">Payout</th>
                    <th className="px-5 py-3 text-right">Net Profit</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {/* Settlement row (like screenshot) */}
                  <tr className="bg-white/[0.01] text-sm text-white/85">
                    <td className="px-5 py-4 font-semibold text-white">
                      Settlement{" "}
                      <span className="ml-2 inline-flex items-center rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-white/60 ring-1 ring-white/10">
                        {applied.viewMode}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-semibold">{money(totals.sales)}</td>
                    <td className="px-5 py-4 text-right font-semibold">{money(totals.payout)}</td>
                    <td className="px-5 py-4 text-right">
                      <NetProfitBadge value={totals.net} />
                    </td>
                  </tr>

                  {/* Data rows */}
                  {shownRows.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-5 py-10">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                          <p className="text-sm font-semibold text-white">No data found</p>
                          <p className="mt-1 text-xs text-white/50">
                            Try a different date range or switch to Summary view.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    shownRows.map((r, idx) => {
                      const net = r.sales - r.payout;
                      return (
                        <tr key={`${r.company}-${r.date}-${idx}`} className="text-sm text-white/85 hover:bg-white/[0.03]">
                          <td className="px-5 py-4 font-medium text-white">
                            {r.company}
                            {applied.viewMode === "Details" ? (
                              <span className="ml-2 text-xs text-white/40">{r.date}</span>
                            ) : null}
                          </td>
                          <td className="px-5 py-4 text-right text-white/80">{money(r.sales)}</td>
                          <td className="px-5 py-4 text-right text-white/80">{money(r.payout)}</td>
                          <td className="px-5 py-4 text-right">
                            <NetProfitBadge value={net} />
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-white/10" />
            <div className="p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-semibold text-white">
                  TOTAL NET PROFIT : <span className="text-white">{money(totals.net)}</span>
                </p>
                <p className="text-xs text-white/45">
                  Net = Sales - Payout
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
