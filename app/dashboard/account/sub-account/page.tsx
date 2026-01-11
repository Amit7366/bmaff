"use client";

import React, { useMemo, useState } from "react";

type Status = "Active" | "Inactive" | "Suspended";

type SubAccount = {
  id: string;
  name: string;
  nickname: string;
  loginName: string;
  status: Status;
  lastLogin: string;
  permissions: {
    account: boolean;
    report: boolean;
    selfTransfer: boolean;
  };
};

const STATUS_STYLES: Record<Status, string> = {
  Active: "bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20",
  Inactive: "bg-zinc-500/10 text-zinc-300 ring-1 ring-zinc-400/20",
  Suspended: "bg-rose-500/10 text-rose-300 ring-1 ring-rose-400/20",
};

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
  variant?: "default" | "primary" | "danger" | "success";
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const styles =
    variant === "primary"
      ? "bg-cyan-500/90 hover:bg-cyan-500 text-[#071018] ring-1 ring-cyan-300/30"
      : variant === "danger"
      ? "bg-rose-500/90 hover:bg-rose-500 text-white ring-1 ring-rose-300/30"
      : variant === "success"
      ? "bg-emerald-500/90 hover:bg-emerald-500 text-[#071018] ring-1 ring-emerald-300/30"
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

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  hint,
  readOnly,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  hint?: string;
  readOnly?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium text-white/60">{label}</span>
      <input
        type={type}
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={[
          "w-full rounded-xl border bg-white/[0.03] px-3 py-2 text-sm text-white/90 outline-none placeholder:text-white/30",
          error ? "border-rose-400/40 focus:ring-2 focus:ring-rose-400/10" : "border-white/10 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/10",
          readOnly ? "opacity-80" : "",
        ].join(" ")}
      />
      {error ? <p className="mt-2 text-xs text-rose-300">{error}</p> : null}
      {hint && !error ? <p className="mt-2 text-xs text-white/45">{hint}</p> : null}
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
  options: { label: string; value: string }[];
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
          <option key={o.value} value={o.value} className="bg-[#0b1220]">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
      <div>
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="mt-0.5 text-xs text-white/45">Enable / disable permission</p>
      </div>

      <button
        onClick={() => onChange(!checked)}
        className={[
          "relative inline-flex h-9 w-[74px] items-center rounded-xl border px-1 transition",
          checked ? "border-emerald-400/30 bg-emerald-500/15" : "border-white/10 bg-white/5",
        ].join(" ")}
        aria-pressed={checked}
      >
        <span
          className={[
            "absolute left-1 top-1 grid h-7 w-9 place-items-center rounded-lg text-[11px] font-bold transition",
            checked ? "translate-x-[28px] bg-emerald-400/80 text-[#071018]" : "translate-x-0 bg-white/15 text-white/70",
          ].join(" ")}
        >
          {checked ? "ON" : "OFF"}
        </span>
      </button>
    </div>
  );
}

function Modal({
  open,
  title,
  subtitle,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 p-4">
      <div className="mx-auto mt-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 p-5">
          <div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            {subtitle ? <p className="mt-1 text-xs text-white/50">{subtitle}</p> : null}
          </div>
          <button
            onClick={onClose}
            className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-white/70 ring-1 ring-white/10 hover:bg-white/10"
          >
            ✕ Close
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function ActionMenu({
  onEdit,
  onToggleActive,
  onDelete,
}: {
  onEdit: () => void;
  onToggleActive: () => void;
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
              onEdit();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-white/85 hover:bg-white/5"
          >
            Edit
          </button>
          <button
            onClick={() => {
              onToggleActive();
              setOpen(false);
            }}
            className="block w-full px-4 py-2 text-left text-sm text-white/85 hover:bg-white/5"
          >
            Toggle Active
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

// ✅ Dummy data
const DUMMY_SUBS: SubAccount[] = [
  {
    id: "sa_1",
    name: "Sub Admin 1",
    nickname: "sub1",
    loginName: "subA0185",
    status: "Active",
    lastLogin: "2026-01-11 22:02",
    permissions: { account: true, report: true, selfTransfer: false },
  },
  {
    id: "sa_2",
    name: "Report Viewer",
    nickname: "reports",
    loginName: "repX9021",
    status: "Inactive",
    lastLogin: "2026-01-09 09:10",
    permissions: { account: false, report: true, selfTransfer: false },
  },
  {
    id: "sa_3",
    name: "Cashier",
    nickname: "cashier",
    loginName: "cashA77",
    status: "Active",
    lastLogin: "2026-01-11 23:12",
    permissions: { account: true, report: false, selfTransfer: true },
  },
];

function hasLetter(s: string) {
  return /[a-zA-Z]/.test(s);
}

export default function SubAccountPage() {
  // Filters
  const [nickname, setNickname] = useState("");
  const [loginName, setLoginName] = useState("");
  const [applied, setApplied] = useState({ nickname: "", loginName: "" });

  // Table data state
  const [subs, setSubs] = useState<SubAccount[]>(DUMMY_SUBS);

  // Modal
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [formLogin, setFormLogin] = useState("");
  const [password, setPassword] = useState("");
  const [active, setActive] = useState<"Yes" | "No">("Yes");
  const [permAccount, setPermAccount] = useState(false);
  const [permReport, setPermReport] = useState(false);
  const [permSelf, setPermSelf] = useState(false);

  const loginError = useMemo(() => {
    if (!formLogin) return "";
    if (!hasLetter(formLogin)) return "Login name must include at lease 1 letter";
    return "";
  }, [formLogin]);

  const rows = useMemo(() => {
    const n = applied.nickname.trim().toLowerCase();
    const l = applied.loginName.trim().toLowerCase();

    return subs.filter((s) => {
      const okN = !n || s.nickname.toLowerCase().includes(n);
      const okL = !l || s.loginName.toLowerCase().includes(l);
      return okN && okL;
    });
  }, [subs, applied]);

  const resetFilter = () => {
    setNickname("");
    setLoginName("");
    setApplied({ nickname: "", loginName: "" });
  };

  const openCreate = () => {
    setEditingId(null);
    setName("");
    setFormLogin("");
    setPassword("");
    setActive("Yes");
    setPermAccount(false);
    setPermReport(false);
    setPermSelf(false);
    setOpen(true);
  };

  const openEdit = (row: SubAccount) => {
    setEditingId(row.id);
    setName(row.name);
    setFormLogin(row.loginName);
    setPassword(""); // keep blank for edit in UI
    setActive(row.status === "Active" ? "Yes" : "No");
    setPermAccount(row.permissions.account);
    setPermReport(row.permissions.report);
    setPermSelf(row.permissions.selfTransfer);
    setOpen(true);
  };

  const submit = () => {
    if (!name.trim()) return alert("Name is required");
    if (!formLogin.trim()) return alert("Login name is required");
    if (!hasLetter(formLogin)) return alert("Login name must include at least 1 letter");

    const nextStatus: Status = active === "Yes" ? "Active" : "Inactive";

    if (editingId) {
      setSubs((prev) =>
        prev.map((s) =>
          s.id === editingId
            ? {
                ...s,
                name: name.trim(),
                loginName: formLogin.trim(),
                nickname: name.trim().toLowerCase().replace(/\s+/g, ""),
                status: nextStatus,
                permissions: {
                  account: permAccount,
                  report: permReport,
                  selfTransfer: permSelf,
                },
              }
            : s
        )
      );
    } else {
      const newRow: SubAccount = {
        id: `sa_${Math.random().toString(16).slice(2)}`,
        name: name.trim(),
        nickname: name.trim().toLowerCase().replace(/\s+/g, ""),
        loginName: formLogin.trim(),
        status: nextStatus,
        lastLogin: "-",
        permissions: { account: permAccount, report: permReport, selfTransfer: permSelf },
      };
      setSubs((prev) => [newRow, ...prev]);
    }

    setOpen(false);
  };

  const toggleActiveRow = (id: string) => {
    setSubs((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "Active" ? "Inactive" : "Active" }
          : s
      )
    );
  };

  const deleteRow = (id: string) => {
    if (!confirm("Delete this sub account?")) return;
    setSubs((prev) => prev.filter((s) => s.id !== id));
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
            <p className="text-xs text-white/50">Accounts</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Sub Account List
            </h1>
          </div>
          <Pill className="bg-white/5 text-white/75 ring-1 ring-white/10">
            Total: {rows.length}
          </Pill>
        </div>

        {/* Filter */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <p className="mt-1 text-xs text-white/50">
                Search by nickname or login name.
              </p>
            </div>
            <span className="text-xs text-white/35">⌄</span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input label="Nickname" value={nickname} onChange={setNickname} placeholder="e.g. sub1" />
            <Input label="Login Name" value={loginName} onChange={setLoginName} placeholder="e.g. subA0185" />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => setApplied({ nickname, loginName })}>
              Search
            </Button>
            <Button variant="danger" onClick={resetFilter}>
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
                Manage sub accounts and permissions.
              </p>
            </div>

            <Button variant="success" onClick={openCreate}>
              + Add
            </Button>
          </div>

          <div className="border-t border-white/10" />

          <div className="overflow-x-auto">
            <table className="min-w-[920px] w-full">
              <thead className="bg-white/[0.02]">
                <tr className="text-left text-xs font-semibold text-white/60">
                  <th className="px-5 py-3">Nickname</th>
                  <th className="px-5 py-3">Login Name</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Last Login</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {rows.length === 0 ? (
                  <tr>
                    <td className="px-5 py-10" colSpan={5}>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
                        <p className="text-sm font-semibold text-white">No data found</p>
                        <p className="mt-1 text-xs text-white/50">
                          Try different filters or add a new sub account.
                        </p>
                        <div className="mt-4 flex justify-center gap-2">
                          <Button onClick={resetFilter}>Reset</Button>
                          <Button variant="success" onClick={openCreate}>
                            + Add
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  rows.map((s) => (
                    <tr key={s.id} className="text-sm text-white/85 hover:bg-white/[0.03]">
                      <td className="px-5 py-4 font-semibold text-white">{s.nickname}</td>
                      <td className="px-5 py-4 font-mono text-white/85">{s.loginName}</td>
                      <td className="px-5 py-4">
                        <Pill className={STATUS_STYLES[s.status]}>{s.status}</Pill>
                      </td>
                      <td className="px-5 py-4 text-white/70">{s.lastLogin}</td>
                      <td className="px-5 py-4">
                        <ActionMenu
                          onEdit={() => openEdit(s)}
                          onToggleActive={() => toggleActiveRow(s.id)}
                          onDelete={() => deleteRow(s.id)}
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
            <span className="hidden sm:inline">Permissions are managed per sub account</span>
          </div>
        </section>

        {/* Modal (Add / Edit) */}
        <Modal
          open={open}
          title={editingId ? "Sub Account — Edit" : "Sub Account — Add"}
          subtitle="Create or update a sub account and manage permissions."
          onClose={() => setOpen(false)}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Name" value={name} onChange={setName} placeholder="e.g. Sub Admin" />
            <Input
              label="Login Name"
              value={formLogin}
              onChange={setFormLogin}
              placeholder="e.g. subA0185"
              error={loginError || undefined}
              hint="Must include at least 1 letter"
            />
            <Input
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder={editingId ? "Leave blank to keep unchanged" : "Set a password"}
              type="password"
            />
            <Select
              label="Active"
              value={active}
              onChange={(v) => setActive(v as "Yes" | "No")}
              options={[
                { label: "Yes", value: "Yes" },
                { label: "No", value: "No" },
              ]}
            />
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-white">Permission Management</p>
            <p className="mt-1 text-xs text-white/50">
              Toggle what this sub account can access.
            </p>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <Toggle label="Account" checked={permAccount} onChange={setPermAccount} />
              <Toggle label="Report" checked={permReport} onChange={setPermReport} />
              <Toggle label="Self Transfer" checked={permSelf} onChange={setPermSelf} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button onClick={() => setOpen(false)}>Back</Button>
            <Button variant="primary" onClick={submit}>
              Submit
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
