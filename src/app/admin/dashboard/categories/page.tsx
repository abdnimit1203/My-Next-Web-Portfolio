"use client";

import { useEffect, useState } from "react";
import { FiTag, FiPlus, FiChevronUp, FiChevronDown, FiEdit2, FiTrash2, FiCheck, FiX, FiLoader } from "react-icons/fi";
import { authedFetch } from "@/lib/authClient";
import { adminApi } from "@/lib/adminApi";
import type { Category, Project } from "@/lib/types";

const input =
  "w-full rounded-xl border border-white/15 bg-slate-900/70 p-3 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition";

async function send(path: string, method: string, body?: unknown) {
  const res = await authedFetch(path, { method, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? `Request failed (${res.status})`);
  }
}

export default function CategoriesPanel() {
  const [items, setItems] = useState<Category[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [label, setLabel] = useState("");
  const [short, setShort] = useState("");
  const [editing, setEditing] = useState<{ id: string; label: string; short: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    const [cats, projects] = await Promise.all([adminApi.list<Category>("categories"), adminApi.list<Project>("projects")]);
    setItems(cats);
    const c: Record<string, number> = {};
    projects.forEach((p) => p.category && (c[p.category] = (c[p.category] ?? 0) + 1));
    setCounts(c);
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    run(async () => {
      await send("/admin/categories", "POST", { label, short });
      setLabel("");
      setShort("");
    });
  };

  const moveTo = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    setItems(next);
    run(() => send("/admin/categories/reorder", "PUT", next.map((c, i) => ({ id: c._id, order: i }))));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1 border-b border-white/10 pb-5">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white"><FiTag className="text-purple-300" /> Categories</h1>
        <p className="text-xs text-slate-400">
          These are the filter tabs in &ldquo;Portfolio &amp; Case Studies&rdquo;. A tab only shows on the site once a visible project uses it.
        </p>
      </div>

      <form onSubmit={add} className="glass-card grid gap-4 rounded-3xl p-6 md:grid-cols-[2fr_1.4fr_auto] md:items-end">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-300">Name (shown in the dashboard and as tooltip)</span>
          <input className={input} value={label} onChange={(e) => setLabel(e.target.value)} placeholder="AI-powered apps" />
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-300">Tab text (short, optional)</span>
          <input className={input} value={short} onChange={(e) => setShort(e.target.value)} placeholder="AI Apps" />
        </label>
        <button type="submit" disabled={busy || !label.trim()} className="glass-button-primary flex h-[46px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white disabled:opacity-50">
          {busy ? <FiLoader className="animate-spin" /> : <FiPlus />} Add
        </button>
      </form>

      {error && <p className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-200">{error}</p>}

      <div className="glass-card rounded-2xl p-4">
        {loading ? (
          <p className="p-6 text-center text-sm text-slate-400">Loading…</p>
        ) : (
          <ul className="space-y-2">
            {items.map((c, i) => (
              <li key={c._id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/50 p-3">
                <span className="w-5 text-center font-mono text-xs text-slate-400">{i + 1}</span>
                {editing?.id === c._id ? (
                  <div className="grid flex-1 gap-2 sm:grid-cols-2">
                    <input className={input} value={editing.label} onChange={(e) => setEditing({ ...editing, label: e.target.value })} />
                    <input className={input} value={editing.short} onChange={(e) => setEditing({ ...editing, short: e.target.value })} placeholder="Tab text" />
                  </div>
                ) : (
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{c.label}</p>
                    <p className="text-[0.7rem] text-slate-400">
                      Tab: <span className="text-slate-200">{c.short || c.label}</span> · {counts[c.value] ?? 0} project(s)
                    </p>
                  </div>
                )}
                <div className="flex shrink-0 items-center gap-1">
                  {editing?.id === c._id ? (
                    <>
                      <button onClick={() => run(async () => { await send(`/admin/categories/${c._id}`, "PUT", editing); setEditing(null); })} className="rounded-lg p-2 text-emerald-300 hover:bg-emerald-500/20" aria-label="Save"><FiCheck /></button>
                      <button onClick={() => setEditing(null)} className="rounded-lg p-2 text-slate-300 hover:bg-white/10" aria-label="Cancel"><FiX /></button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => moveTo(i, i - 1)} disabled={busy || i === 0} className="rounded-lg p-2 text-slate-200 hover:bg-white/10 disabled:opacity-25" aria-label="Move up"><FiChevronUp /></button>
                      <button onClick={() => moveTo(i, i + 1)} disabled={busy || i === items.length - 1} className="rounded-lg p-2 text-slate-200 hover:bg-white/10 disabled:opacity-25" aria-label="Move down"><FiChevronDown /></button>
                      <button onClick={() => setEditing({ id: c._id, label: c.label, short: c.short })} className="rounded-lg p-2 text-purple-200 hover:bg-purple-500/20" aria-label="Rename"><FiEdit2 /></button>
                      <button
                        onClick={() => confirm(`Delete "${c.label}"?`) && run(() => send(`/admin/categories/${c._id}`, "DELETE"))}
                        disabled={busy || (counts[c.value] ?? 0) > 0}
                        title={(counts[c.value] ?? 0) > 0 ? "Move its projects to another category first" : "Delete"}
                        className="rounded-lg p-2 text-rose-300 hover:bg-rose-500/20 disabled:opacity-25"
                        aria-label="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
