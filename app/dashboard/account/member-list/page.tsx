"use client";

import React, { useMemo, useState } from "react";

type MemberStatus = "Active" | "Inactive" | "Suspended";

type Member = {
  id: string;
  nickname: string;
  loginName: string;
  dateCreated: string; // ISO or display
  upline: string;
  downlines: number;
  status: MemberStatus;
  lastLogin: string;
};

const STATUS_STYLES: Record<MemberStatus, string> = {
  Active: "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20",
  Inactive: "bg-zinc-500/10 text-zinc-300 ring-1 ring-zinc-400/20",
  Suspended: "bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20",
};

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
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "default" | "primary" | "danger";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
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
  onDisable,
  onDelete,
}: {
  onView: () => void;
  onDisable: () => void;
  onDelete: () => void;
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
              onDisable();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-white/85 hover:bg-white/5"
          >
            Disable
          </button>
          <button
            onClick={() => {
              onDelete();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-rose-300 hover:bg-rose-500/10"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

const DUMMY_MEMBERS: Member[] = [
  {
    id: "m_1001",
    nickname: "johnny",
    loginName: "XXXXXX6767",
    dateCreated: "2026-01-02 11:20",
    upline: "agentA",
    downlines: 3,
    status: "Active",
    lastLogin: "2026-01-11 21:12",
  },
  {
    id: "m_1002",
    nickname: "maria",
    loginName: "SBM47373",
    dateCreated: "2026-01-03 08:05",
    upline: "agentA",
    downlines: 0,
    status: "Inactive",
    lastLogin: "2026-01-09 10:40",
  },
  {
    id: "m_1003",
    nickname: "rahim",
    loginName: "SBM47498",
    dateCreated: "2026-01-05 14:33",
    upline: "agentB",
    downlines: 7,
    status: "Active",
    lastLogin: "2026-01-11 23:01",
  },
  {
    id: "m_1004",
    nickname: "sadia",
    loginName: "SBM47011",
    dateCreated: "2026-01-06 19:10",
    upline: "agentC",
    downlines: 1,
    status: "Suspended",
    lastLogin: "2026-01-08 13:22",
  },
  {
    id: "m_1005",
    nickname: "tanvir",
    loginName: "SBM46990",
    dateCreated: "2026-01-08 09:45",
    upline: "agentA",
    downlines: 2,
    status: "Active",
    lastLogin: "2026-01-10 16:50",
  },
];

export default function MemberListPage() {
  const [nickname, setNickname] = useState("");
  const [loginName, setLoginName] = useState("");

  // simulate "Search" behavior
  const [applied, setApplied] = useState({ nickname: "", loginName: "" });

  const rows = useMemo(() => {
    const n = applied.nickname.trim().toLowerCase();
    const l = applied.loginName.trim().toLowerCase();

    return DUMMY_MEMBERS.filter((m) => {
      const okN = !n || m.nickname.toLowerCase().includes(n);
      const okL = !l || m.loginName.toLowerCase().includes(l);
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

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-white/50">Members</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Member List
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Total: {rows.length}
            </Pill>
          </div>
        </div>

        {/* Filter Card */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <p className="mt-1 text-xs text-white/50">
                Search members by nickname or login name.
              </p>
            </div>

            <span className="text-xs text-white/35">⌄</span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input
              label="Nickname"
              value={nickname}
              onChange={setNickname}
              placeholder="e.g. johnny"
            />
            <Input
              label="Login Name"
              value={loginName}
              onChange={setLoginName}
              placeholder="e.g. SBM47498"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button
              variant="primary"
              onClick={() => setApplied({ nickname, loginName })}
            >
              Search
            </Button>
            <Button variant="danger" onClick={reset}>
              Reset
            </Button>

            <div className="ml-auto flex items-center gap-2 text-xs text-white/45">
              <span className="hidden sm:inline">Tip:</span>
              <span>Press “Search” to apply filters.</span>
            </div>
          </div>
        </section>

        {/* Table Card */}
        <section className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between p-5">
            <div>
              <h3 className="text-sm font-semibold text-white">Results</h3>
              <p className="mt-1 text-xs text-white/50">
                Showing members that match your filters.
              </p>
            </div>

            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Rows: {rows.length}
            </Pill>
          </div>

          <div className="border-t border-white/10" />

          <div className="overflow-x-auto">
            <table className="min-w-[980px] w-full">
              <thead className="bg-white/[0.02]">
                <tr className="text-left text-xs font-semibold text-white/60">
                  <th className="px-5 py-3">Nickname</th>
                  <th className="px-5 py-3">Login Name</th>
                  <th className="px-5 py-3">Date Created</th>
                  <th className="px-5 py-3">Upline</th>
                  <th className="px-5 py-3">Downlines</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Last Login</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {rows.length === 0 ? (
                  <tr>
                    <td className="px-5 py-10" colSpan={8}>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                        <p className="text-sm font-semibold text-white">
                          No data found
                        </p>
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
                  rows.map((m) => (
                    <tr key={m.id} className="text-sm text-white/85 hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-semibold text-white">
                        {m.nickname}
                      </td>
                      <td className="px-5 py-4 font-mono text-white/85">
                        {m.loginName}
                      </td>
                      <td className="px-5 py-4 text-white/70">{m.dateCreated}</td>
                      <td className="px-5 py-4 text-white/70">{m.upline}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full bg-white/5 px-2 py-0.5 text-xs text-white/75 ring-1 ring-white/10">
                          {m.downlines}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <Pill className={STATUS_STYLES[m.status]}>{m.status}</Pill>
                      </td>
                      <td className="px-5 py-4 text-white/70">{m.lastLogin}</td>
                      <td className="px-5 py-4">
                        <ActionMenu
                          onView={() => alert(`View: ${m.loginName}`)}
                          onDisable={() => alert(`Disable: ${m.loginName}`)}
                          onDelete={() => alert(`Delete: ${m.loginName}`)}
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
            <span className="hidden sm:inline">Modern dark table • Tailwind UI</span>
          </div>
        </section>
      </div>
    </div>
  );
}
