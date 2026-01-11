"use client";

import React, { useMemo, useState } from "react";

type Status = "Active" | "Inactive" | "Suspended";

type MemberRow = {
  id: string;
  nickname: string;
  loginName: string;
  dateCreated: string;
  upline: string;
  downlines: number;
  status: Status;
  lastLogin: string;
};

const STATUS_STYLES: Record<Status, string> = {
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
  disabled,
}: {
  children: React.ReactNode;
  variant?: "default" | "primary" | "danger";
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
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
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition",
        styles,
        disabled ? "opacity-50 cursor-not-allowed hover:bg-white/5" : "",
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

function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0b1220] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg bg-white/5 px-2 py-1 text-xs text-white/70 ring-1 ring-white/10 hover:bg-white/10"
          >
            ✕
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

const DUMMY_MEMBERS: MemberRow[] = [
  {
    id: "m_3001",
    nickname: "johnny",
    loginName: "XXXXXX6767",
    dateCreated: "2026-01-02 11:20",
    upline: "agentA",
    downlines: 3,
    status: "Active",
    lastLogin: "2026-01-11 21:12",
  },
  {
    id: "m_3002",
    nickname: "rahim",
    loginName: "SBM47498",
    dateCreated: "2026-01-05 14:33",
    upline: "agentB",
    downlines: 0,
    status: "Active",
    lastLogin: "2026-01-11 23:01",
  },
  {
    id: "m_3003",
    nickname: "sadia",
    loginName: "SBM47011",
    dateCreated: "2026-01-06 19:10",
    upline: "agentC",
    downlines: 1,
    status: "Suspended",
    lastLogin: "2026-01-08 13:22",
  },
  {
    id: "m_3004",
    nickname: "maria",
    loginName: "SBM47373",
    dateCreated: "2026-01-03 08:05",
    upline: "agentA",
    downlines: 2,
    status: "Inactive",
    lastLogin: "2026-01-09 10:40",
  },
];

export default function AddAgentPage() {
  const [nickname, setNickname] = useState("");
  const [loginName, setLoginName] = useState("");

  // Search apply behavior
  const [applied, setApplied] = useState({ nickname: "", loginName: "" });

  // Modal
  const [selected, setSelected] = useState<MemberRow | null>(null);
  const [open, setOpen] = useState(false);

  // Add agent form fields (dummy)
  const [remark, setRemark] = useState("");
  const [ptPct, setPtPct] = useState("30");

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

  const openAdd = (m: MemberRow) => {
    setSelected(m);
    setRemark("");
    setPtPct("30");
    setOpen(true);
  };

  const confirmAdd = () => {
    if (!selected) return;

    // 🔥 Replace with your real API call later
    alert(
      `Added Agent!\n\nLogin: ${selected.loginName}\nNickname: ${selected.nickname}\nRemark: ${remark || "-"}\nPT%: ${ptPct}%`
    );
    setOpen(false);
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
            <p className="text-xs text-white/50">Agents</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Add Agent
            </h1>
          </div>

          <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
            Results: {rows.length}
          </Pill>
        </div>

        {/* Filter */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <p className="mt-1 text-xs text-white/50">
                Find a member, then click “Add as Agent”.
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
              <h3 className="text-sm font-semibold text-white">Member Results</h3>
              <p className="mt-1 text-xs text-white/50">
                Select a member to promote as agent.
              </p>
            </div>
            <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
              Total: {rows.length}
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
                        <p className="text-sm font-semibold text-white">No data found</p>
                        <p className="mt-1 text-xs text-white/50">
                          Try another nickname/login name or reset filters.
                        </p>
                        <div className="mt-4 flex justify-center gap-2">
                          <Button onClick={reset}>Reset</Button>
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
                      <td className="px-5 py-4 font-semibold text-white">{m.nickname}</td>
                      <td className="px-5 py-4 font-mono text-white/85">{m.loginName}</td>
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
                        <Button
                          variant="primary"
                          onClick={() => openAdd(m)}
                          disabled={m.status !== "Active"}
                        >
                          Add as Agent
                        </Button>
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
            <span className="hidden sm:inline">Only Active members can be promoted</span>
          </div>
        </section>

        {/* Modal */}
        <Modal
          open={open}
          title={selected ? `Promote to Agent: ${selected.loginName}` : "Promote to Agent"}
          onClose={() => setOpen(false)}
        >
          {selected ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-white/50">Member</p>
                  <Pill className={STATUS_STYLES[selected.status]}>{selected.status}</Pill>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {selected.nickname}{" "}
                  <span className="font-mono text-white/70">({selected.loginName})</span>
                </p>
                <p className="mt-1 text-xs text-white/45">
                  Upline: {selected.upline} • Downlines: {selected.downlines}
                </p>
              </div>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-white/60">Remark</span>
                <input
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder="e.g. promoted by admin, verified"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-white/60">
                  Position Taking (%)
                </span>
                <input
                  value={ptPct}
                  onChange={(e) => setPtPct(e.target.value.replace(/[^\d]/g, "").slice(0, 3))}
                  placeholder="0 - 100"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10"
                />
                <p className="mt-2 text-xs text-white/45">Allowed range: 0 to 100</p>
              </label>

              <div className="flex gap-2">
                <Button onClick={() => setOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={confirmAdd}>
                  Confirm Add
                </Button>
              </div>
            </div>
          ) : null}
        </Modal>
      </div>
    </div>
  );
}
