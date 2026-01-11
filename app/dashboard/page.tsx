"use client";

import React, { useMemo, useState } from "react";

// ✅ Types
type AccountLevel = "Agent" | "Member" | "Admin";
type AccountStatus = "Active" | "Inactive" | "Suspended";

type UserProfile = {
  loginName: string;
  nickname: string;
  accountLevel: AccountLevel;
  accountStatus: AccountStatus;
  creditBalanceBDT: number;
};

type Downline = {
  directAgent: number;
  directMember: number;
  totalAgent: number;
  totalMember: number;
};

type PtItem = {
  key: string;
  label: string;
  valueOutOf100: number; // 0..100
};

const formatBDT = (n: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 2,
  }).format(n);

const statusPill = (status: AccountStatus) => {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20";
    case "Inactive":
      return "bg-zinc-500/10 text-zinc-300 ring-1 ring-zinc-400/20";
    case "Suspended":
      return "bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20";
    default:
      return "bg-zinc-500/10 text-zinc-300 ring-1 ring-zinc-400/20";
  }
};

function Card({
  title,
  icon,
  action,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
            {icon ?? <span className="text-white/70">▦</span>}
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">
              {title}
            </h2>
            <p className="text-xs text-white/50">Overview & details</p>
          </div>
        </div>
        {action}
      </div>

      {children}
    </section>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-xs text-white/60">{label}</span>
      <span
        className={[
          "text-sm text-white/90",
          mono ? "font-mono tracking-tight" : "font-medium",
        ].join(" ")}
      >
        {value}
      </span>
    </div>
  );
}

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs text-white/55">{label}</p>
      <p className="mt-1 text-xl font-semibold text-white">{value}</p>
      {sub ? <p className="mt-1 text-xs text-white/45">{sub}</p> : null}
    </div>
  );
}

export default function DashboardHomePage() {
  // ✅ Replace these with your API data
  const profile: UserProfile = {
    loginName: "XXXXXX6767",
    nickname: "johnny",
    accountLevel: "Agent",
    accountStatus: "Active",
    creditBalanceBDT: 0,
  };

  const downline: Downline = {
    directAgent: 0,
    directMember: 0,
    totalAgent: 0,
    totalMember: 0,
  };

  const ptItems: PtItem[] = [
    { key: "slot", label: "SLOT", valueOutOf100: 36 },
    { key: "casino", label: "CASINO", valueOutOf100: 40 },
    { key: "fishing", label: "FISHING", valueOutOf100: 28 },
    { key: "poker", label: "POKER", valueOutOf100: 22 },
    { key: "horse", label: "HORSE", valueOutOf100: 18 },
    { key: "crickets", label: "CRICKETS", valueOutOf100: 35 },
    { key: "promotion", label: "PROMOTION", valueOutOf100: 15 },
  ];

  const [showPT, setShowPT] = useState(false);

  const totals = useMemo(() => {
    const totalDownline = downline.totalAgent + downline.totalMember;
    const directDownline = downline.directAgent + downline.directMember;
    return { totalDownline, directDownline };
  }, [downline]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.loginName);
      // you can replace with sonner toast if you want
    } catch {}
  };

  return (
    <div className="min-h-screen bg-[#0b1220]">
      {/* subtle background glow */}
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute -top-24 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-28 right-10 h-72 w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-white/50">Dashboard</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Home Overview
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
                statusPill(profile.accountStatus),
              ].join(" ")}
            >
              <span className="size-1.5 rounded-full bg-current opacity-80" />
              {profile.accountStatus}
            </span>

            <span className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
              Level: <span className="ml-1 text-white/90">{profile.accountLevel}</span>
            </span>
          </div>
        </div>

        {/* Top stats */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Credit Balance" value={formatBDT(profile.creditBalanceBDT)} />
          <Stat label="Direct Downline" value={totals.directDownline} sub="Direct agents + members" />
          <Stat label="Total Downline" value={totals.totalDownline} sub="Total agents + members" />
          <Stat label="Login Name" value={<span className="font-mono">{profile.loginName}</span>} />
        </div>

        {/* Main grid */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {/* USER PROFILE */}
          <Card
            title="User Profile"
            icon={<span className="text-white/80">👤</span>}
            action={
              <button
                onClick={handleCopy}
                className="rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                Copy Login
              </button>
            }
          >
            <div className="divide-y divide-white/10">
              <Row label="Login Name" value={profile.loginName} mono />
              <Row label="Nickname" value={profile.nickname} />
              <Row label="Account Level" value={profile.accountLevel} />
              <Row
                label="Account Status"
                value={
                  <span className="inline-flex items-center rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/80 ring-1 ring-white/10">
                    {profile.accountStatus}
                  </span>
                }
              />
              <Row label="Credit Balance" value={formatBDT(profile.creditBalanceBDT)} />
            </div>
          </Card>

          {/* DOWNLINE DETAILS */}
          <Card
            title="Downline Details"
            icon={<span className="text-white/80">👥</span>}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/55">Direct Agent</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {downline.directAgent}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/55">Direct Member</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {downline.directMember}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/55">Total Agent</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {downline.totalAgent}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/55">Total Member</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {downline.totalMember}
                </p>
              </div>
            </div>
          </Card>

          {/* POSITION TAKING */}
          <Card
            title="Position Taking (PT)"
            icon={<span className="text-white/80">％</span>}
            action={
              <button
                onClick={() => setShowPT((s) => !s)}
                className="rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                {showPT ? "Hide" : "Show"}
              </button>
            }
          >
            <div className="space-y-3">
              {ptItems.map((it) => (
                <div
                  key={it.key}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{it.label}</p>
                      <p className="mt-1 text-xs text-white/50">
                        {showPT ? `${it.valueOutOf100} / 100` : "** / 100"}
                      </p>
                    </div>

                    <div className="w-40">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400/70 to-fuchsia-400/70 transition-all"
                          style={{ width: `${showPT ? it.valueOutOf100 : 8}%` }}
                        />
                      </div>
                      <p className="mt-2 text-right text-[11px] text-white/45">
                        {showPT ? `${it.valueOutOf100}%` : "Hidden"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Optional: Quick actions */}
          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
            <h3 className="text-sm font-semibold text-white">Quick Actions</h3>
            <p className="mt-1 text-xs text-white/50">
              Add your shortcuts (Deposit, Withdraw, Members, Reports, etc.)
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { title: "Deposit", desc: "Add balance / credit" },
                { title: "Withdraw", desc: "Request payout" },
                { title: "Members", desc: "Manage downline" },
                { title: "Reports", desc: "View performance" },
              ].map((x) => (
                <button
                  key={x.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:bg-white/[0.06]"
                >
                  <p className="text-sm font-semibold text-white">{x.title}</p>
                  <p className="mt-1 text-xs text-white/50">{x.desc}</p>
                  <p className="mt-3 text-xs font-medium text-white/70 group-hover:text-white">
                    Open →
                  </p>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
