"use client";

import React, { useMemo, useState } from "react";

type AgentStatus = "Active" | "Inactive" | "Suspended";

type AgentRow = {
  id: string;
  nickname: string;
  loginName: string;
  remark: string;
  positionTakingPct: number; // 0..100
  ptDateFrom: string;
  dateCreated: string;
  cashBalanceBDT: number;
  creditBalanceBDT: number;
  upline: string;
  directMembers: number;
  directAgents: number;
  status: AgentStatus;
  lastLogin: string;
};

const STATUS_STYLES: Record<AgentStatus, string> = {
  Active: "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20",
  Inactive: "bg-zinc-500/10 text-zinc-300 ring-1 ring-zinc-400/20",
  Suspended: "bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20",
};

const formatBDT = (n: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format(n);

function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
        className,
      ].join(" ")}
    >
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
      className={[
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition",
        styles,
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/60">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
      />
    </label>
  );
}

function ActionMenu({
  onView,
  onEdit,
  onDisable,
}: {
  onView: () => void;
  onEdit: () => void;
  onDisable: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((s) => !s)}
        className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
      >
        Actions ▾
      </button>

      {open && (
        <div
          className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]/95 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur"
          onMouseLeave={() => setOpen(false)}
        >
          <button
            onClick={() => {
              onView();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-white/85 hover:bg-white/5"
          >
            View
          </button>
          <button
            onClick={() => {
              onEdit();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-white/85 hover:bg-white/5"
          >
            Edit Remark
          </button>
          <button
            onClick={() => {
              onDisable();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-rose-300 hover:bg-rose-500/10"
          >
            Disable
          </button>
        </div>
      )}
    </div>
  );
}

function PTPill({ value, hidden }: { value: number; hidden: boolean }) {
  return (
    <div className="min-w-[180px]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-white/65">{hidden ? "**%" : `${value}%`}</span>
        <span className="text-[11px] text-white/45">{hidden ? "Hidden" : "PT"}</span>
      </div>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400/70 to-fuchsia-400/70 transition-all"
          style={{ width: `${hidden ? 8 : Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}

const DUMMY_AGENTS: AgentRow[] = [
  {
    id: "a_2001",
    nickname: "agentA",
    loginName: "AGT90001",
    remark: "Top performer",
    positionTakingPct: 35,
    ptDateFrom: "2026-01-01",
    dateCreated: "2025-12-20 10:11",
    cashBalanceBDT: 12500.5,
    creditBalanceBDT: 0,
    upline: "-",
    directMembers: 12,
    directAgents: 2,
    status: "Active",
    lastLogin: "2026-01-11 22:41",
  },
  {
    id: "a_2002",
    nickname: "agentB",
    loginName: "AGT90002",
    remark: "Needs review",
    positionTakingPct: 28,
    ptDateFrom: "2026-01-05",
    dateCreated: "2025-12-27 15:30",
    cashBalanceBDT: 5400,
    creditBalanceBDT: 200,
    upline: "agentA",
    directMembers: 8,
    directAgents: 1,
    status: "Inactive",
    lastLogin: "2026-01-09 09:10",
  },
  {
    id: "a_2003",
    nickname: "agentC",
    loginName: "AGT90003",
    remark: "Suspicious activity",
    positionTakingPct: 18,
    ptDateFrom: "2026-01-03",
    dateCreated: "2025-12-30 21:05",
    cashBalanceBDT: 0,
    creditBalanceBDT: 0,
    upline: "agentA",
    directMembers: 0,
    directAgents: 0,
    status: "Suspended",
    lastLogin: "2026-01-08 12:02",
  },
];

export default function AgentListPage() {
  const [nickname, setNickname] = useState("");
  const [loginName, setLoginName] = useState("");

  // Search apply behavior
  const [applied, setApplied] = useState({ nickname: "", loginName: "" });

  // Toggle to mimic your “PT hidden **” behavior
  const [showPT, setShowPT] = useState(false);

  const rows = useMemo(() => {
    const n = applied.nickname.trim().toLowerCase();
    const l = applied.loginName.trim().toLowerCase();

    return DUMMY_AGENTS.filter((a) => {
      const okN = !n || a.nickname.toLowerCase().includes(n);
      const okL = !l || a.loginName.toLowerCase().includes(l);
      return okN && okL;
    });
  }, [applied]);

  const reset = () => {
    setNickname("");
    setLoginName("");
    setApplied({ nickname: "", loginName: "" });
  };

  return (
    <div className="min-h-screen bg-[#0b1220]">
      {/* background glow */}
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-28 right-10 h-72 w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-white/50">Agents</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Agent List
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Total: {rows.length}
            </Pill>

            <button
              onClick={() => setShowPT((s) => !s)}
              className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              {showPT ? "Hide PT" : "Show PT"}
            </button>
          </div>
        </div>

        {/* Filter */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <p className="mt-1 text-xs text-white/50">
                Search agents by nickname or login name.
              </p>
            </div>
            <span className="text-xs text-white/35">⌄</span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input
              label="Nickname"
              value={nickname}
              onChange={setNickname}
              placeholder="e.g. agentA"
            />
            <Input
              label="Login Name"
              value={loginName}
              onChange={setLoginName}
              placeholder="e.g. AGT90001"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => setApplied({ nickname, loginName })}>
              Search
            </Button>
            <Button variant="danger" onClick={reset}>
              Reset
            </Button>
          </div>
        </section>

        {/* Table */}
        <section className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between p-5">
            <div>
              <h3 className="text-sm font-semibold text-white">Results</h3>
              <p className="mt-1 text-xs text-white/50">
                Wide table with agent details (scroll horizontally).
              </p>
            </div>

            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Rows: {rows.length}
            </Pill>
          </div>

          <div className="border-t border-white/10" />

          <div className="overflow-x-auto">
            <table className="min-w-[1400px] w-full">
              <thead className="bg-white/[0.02]">
                <tr className="text-left text-xs font-semibold text-white/60">
                  <th className="px-5 py-3">Nickname</th>
                  <th className="px-5 py-3">Login Name</th>
                  <th className="px-5 py-3">Remark</th>
                  <th className="px-5 py-3">Position Taking %</th>
                  <th className="px-5 py-3">PT % Date From</th>
                  <th className="px-5 py-3">Date Created</th>
                  <th className="px-5 py-3">Cash Balance</th>
                  <th className="px-5 py-3">Credit Balance</th>
                  <th className="px-5 py-3">Upline</th>
                  <th className="px-5 py-3">Direct Members</th>
                  <th className="px-5 py-3">Direct Agents</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Last Login</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {rows.length === 0 ? (
                  <tr>
                    <td className="px-5 py-10" colSpan={14}>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                        <p className="text-sm font-semibold text-white">No data found</p>
                        <p className="mt-1 text-xs text-white/50">
                          Try different keywords or reset the filters.
                        </p>
                        <div className="mt-4 flex justify-center gap-2">
                          <Button onClick={reset}>Reset Filters</Button>
                          <Button
                            variant="primary"
                            onClick={() => setApplied({ nickname: "", loginName: "" })}
                          >
                            Show All
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  rows.map((a) => (
                    <tr key={a.id} className="text-sm text-white/85 hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-semibold text-white">{a.nickname}</td>
                      <td className="px-5 py-4 font-mono text-white/85">{a.loginName}</td>

                      <td className="px-5 py-4 text-white/70">
                        <span className="line-clamp-1">{a.remark}</span>
                      </td>

                      <td className="px-5 py-4">
                        <PTPill value={a.positionTakingPct} hidden={!showPT} />
                      </td>

                      <td className="px-5 py-4 text-white/70">{a.ptDateFrom}</td>
                      <td className="px-5 py-4 text-white/70">{a.dateCreated}</td>

                      <td className="px-5 py-4 text-white/85">
                        {formatBDT(a.cashBalanceBDT)}
                      </td>
                      <td className="px-5 py-4 text-white/85">
                        {formatBDT(a.creditBalanceBDT)}
                      </td>

                      <td className="px-5 py-4 text-white/70">{a.upline}</td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/75 ring-1 ring-white/10">
                          {a.directMembers}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/75 ring-1 ring-white/10">
                          {a.directAgents}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <Pill className={STATUS_STYLES[a.status]}>{a.status}</Pill>
                      </td>

                      <td className="px-5 py-4 text-white/70">{a.lastLogin}</td>

                      <td className="px-5 py-4">
                        <ActionMenu
                          onView={() => alert(`View: ${a.loginName}`)}
                          onEdit={() => alert(`Edit remark: ${a.loginName}`)}
                          onDisable={() => alert(`Disable: ${a.loginName}`)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-white/10" />
          <div className="flex items-center justify-between p-5 text-xs text-white/45">
            <span>Total {rows.length} data(s)</span>
            <span className="hidden sm:inline">Tip: scroll horizontally for more columns</span>
          </div>
        </section>
      </div>
    </div>
  );
}
