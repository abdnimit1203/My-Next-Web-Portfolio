"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiPlus, FiEdit2, FiTrash2, FiUploadCloud, FiCheck, FiX, FiChevronLeft, FiChevronRight,
  FiChevronUp, FiChevronDown, FiMove, FiLink, FiStar, FiEyeOff, FiSave, FiLoader, FiFolder,
} from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import { uploadImage } from "@/lib/uploadImage";
import type { Project, Category } from "@/lib/types";
import { COMMON_TECH_ICONS } from "./ResourceEditor";

type Draft = Omit<Project, "_id"> & { _id?: string };

const EMPTY: Draft = {
  title: "", description: "", category: "", videoUrl: "", images: [], techIcons: [],
  githubUrl: "", liveUrl: "", demoEmail: "", demoPassword: "", featured: false, active: true, order: 0,
};


function youtubeId(url = "") {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m?.[1] ?? null;
}

function move<T>(list: T[], from: number, to: number) {
  if (to < 0 || to >= list.length || from === to) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

const input =
  "w-full rounded-xl border border-white/15 bg-slate-900/70 p-3 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition";
const label = "text-xs font-semibold text-slate-300";

export function ProjectsEditor() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Draft>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState<{ name: string; error?: string }[]>([]);
  const [urlToAdd, setUrlToAdd] = useState("");
  const [customTech, setCustomTech] = useState("");
  const [dragImg, setDragImg] = useState<number | null>(null);
  const [dropActive, setDropActive] = useState(false);
  const [orderDirty, setOrderDirty] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);
  const [view, setView] = useState<string>("all");
  const dragRow = useRef<{ view: string; index: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    const [data, cats] = await Promise.all([adminApi.list<Project>("projects"), adminApi.list<Category>("categories")]);
    setCategories(cats);
    setProjects([...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
    setOrderDirty(false);
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setForm((f) => ({ ...f, [key]: value }));

  // ---------- images ----------
  const addFiles = async (files: FileList | File[]) => {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    for (const file of list) {
      setUploads((u) => [...u, { name: file.name }]);
      try {
        const url = await uploadImage(file, "/projects");
        setForm((f) => ({ ...f, images: [...f.images, url] }));
        setUploads((u) => u.filter((x) => x.name !== file.name));
      } catch (err) {
        const message = err instanceof Error ? err.message : "Upload failed";
        setUploads((u) => u.map((x) => (x.name === file.name ? { ...x, error: message } : x)));
      }
    }
  };

  const addImageUrl = () => {
    const urls = urlToAdd.split(",").map((s) => s.trim()).filter(Boolean);
    if (urls.length) setForm((f) => ({ ...f, images: [...f.images, ...urls] }));
    setUrlToAdd("");
  };

  // ---------- tech ----------
  const toggleTech = (url: string) =>
    setForm((f) => ({ ...f, techIcons: f.techIcons.includes(url) ? f.techIcons.filter((u) => u !== url) : [...f.techIcons, url] }));

  // ---------- save project ----------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return alert("Title and description are required.");
    setSaving(true);
    try {
      const payload = { ...form };
      if (form._id) {
        await adminApi.update("projects", form._id, payload);
      } else {
        // New projects go to the end; arrange them in the list below.
        payload.order = Math.max(-1, ...projects.map((p) => p.order ?? 0)) + 1;
        await adminApi.create("projects", payload);
      }
      setForm(EMPTY);
      setUploads([]);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const edit = (p: Project) => {
    setForm({ ...EMPTY, ...p, category: p.category ?? "", images: p.images ?? [], techIcons: p.techIcons ?? [] });
    setUploads([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.querySelector("main")?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (p: Project) => {
    if (!confirm(`Delete "${p.title}"?`)) return;
    await adminApi.remove("projects", p._id);
    await load();
  };

  // ---------- ordering ----------
  const grouped = useMemo(() => {
    const known = new Set(categories.map((c) => c.value));
    const groups = [...categories.map((c) => ({ value: c.value, label: c.label })), { value: "", label: "No category" }];
    // A project whose category was renamed away or is blank falls into "No category".
    const groupOf = (p: Project) => (p.category && known.has(p.category) ? p.category : "");
    return groups.map((g) => ({ ...g, items: projects.filter((p) => groupOf(p) === g.value) })).filter((g) => g.items.length);
  }, [projects, categories]);

  // One global order drives everything: "All Work" shows it whole, each
  // category tab shows its slice. Moving inside a slice swaps positions in
  // the global list, so the site's All Work and category tabs always agree.
  const visible = view === "all" ? projects : grouped.find((g) => g.value === view)?.items ?? [];

  const moveInView = (from: number, to: number) => {
    if (to < 0 || to >= visible.length || from === to) return;
    setProjects((list) => move(list, list.indexOf(visible[from]), list.indexOf(visible[to])));
    setOrderDirty(true);
  };

  const saveOrder = async () => {
    setSavingOrder(true);
    try {
      await adminApi.reorderProjects(projects.map((p, i) => ({ id: p._id, order: i })));
      await load();
    } finally {
      setSavingOrder(false);
    }
  };

  const ytId = youtubeId(form.videoUrl);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-1 border-b border-white/10 pb-5">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white"><FiFolder className="text-purple-300" /> Projects</h1>
        <p className="text-xs text-slate-400">Add a project, upload screenshots, and arrange the order per category.</p>
      </div>

      {/* ================= FORM ================= */}
      <form onSubmit={handleSubmit} className="glass-card space-y-6 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-200">
            {form._id ? <><FiEdit2 /> Edit project</> : <><FiPlus /> New project</>}
          </h2>
          {form._id && (
            <button type="button" onClick={() => setForm(EMPTY)} className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10">
              <FiX /> Cancel edit
            </button>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-1.5"><span className={label}>Title</span>
            <input className={input} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Project name" />
          </label>
          <label className="space-y-1.5"><span className={label}>Category <a href="/admin/dashboard/categories" className="font-normal text-purple-300 hover:underline">· manage</a></span>
            <span className="relative block">
            <select className={`${input} cursor-pointer appearance-none pr-10`} value={form.category ?? ""} onChange={(e) => set("category", e.target.value as Draft["category"])}>
              <option value="">No category</option>
              {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <FiChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-violet-200" />
            </span>
          </label>
          <label className="space-y-1.5 md:col-span-2"><span className={label}>Description</span>
            <textarea className={input} rows={4} value={form.description} onChange={(e) => set("description", e.target.value)} />
          </label>
        </div>

        {/* ----- Images ----- */}
        <section className="space-y-3">
          <div className="flex items-end justify-between">
            <span className={label}>Images <span className="font-normal text-slate-400">· first image is the cover · drag or use arrows to reorder</span></span>
            <span className="text-[0.7rem] text-slate-400">{form.images.length} added</span>
          </div>

          <div
            onDragOver={(e) => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setDropActive(true); } }}
            onDragLeave={() => setDropActive(false)}
            onDrop={(e) => { if (e.dataTransfer.files.length) { e.preventDefault(); setDropActive(false); addFiles(e.dataTransfer.files); } }}
            onClick={() => fileRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition ${
              dropActive ? "border-purple-300 bg-purple-500/15" : "border-white/20 bg-slate-900/40 hover:border-purple-300/60"
            }`}
          >
            <FiUploadCloud className="text-3xl text-purple-200" />
            <p className="text-sm font-semibold text-white">Drop screenshots here or click to choose</p>
            <p className="text-[0.7rem] text-slate-400">JPG, PNG, WebP · compressed in the browser, then uploaded to ImageKit</p>
            <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
          </div>

          {uploads.length > 0 && (
            <ul className="space-y-1">
              {uploads.map((u) => (
                <li key={u.name} className={`flex items-center gap-2 text-xs ${u.error ? "text-rose-300" : "text-slate-300"}`}>
                  {u.error ? <FiX /> : <FiLoader className="animate-spin" />} {u.name} {u.error ? `· ${u.error}` : "· uploading…"}
                  {u.error && <button type="button" className="underline" onClick={() => setUploads((x) => x.filter((y) => y.name !== u.name))}>dismiss</button>}
                </li>
              ))}
            </ul>
          )}

          {form.images.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {form.images.map((src, i) => (
                <div
                  key={src + i}
                  draggable
                  onDragStart={() => setDragImg(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); if (dragImg !== null) set("images", move(form.images, dragImg, i)); setDragImg(null); }}
                  className={`group relative overflow-hidden rounded-xl border bg-slate-900/60 ${i === 0 ? "border-purple-300/70" : "border-white/15"} ${dragImg === i ? "opacity-40" : ""}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="aspect-video w-full cursor-grab object-cover object-top" referrerPolicy="no-referrer" />
                  <span className="absolute left-2 top-2 rounded-md bg-slate-950/80 px-1.5 py-0.5 font-mono text-[0.65rem] font-bold text-white">
                    {i === 0 ? "COVER" : i + 1}
                  </span>
                  <button type="button" onClick={() => set("images", form.images.filter((_, j) => j !== i))}
                    className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-rose-600/90 text-white opacity-80 hover:opacity-100" aria-label="Remove image">
                    <FiX className="text-xs" />
                  </button>
                  <div className="flex items-center justify-between bg-slate-950/70 px-2 py-1">
                    <button type="button" disabled={i === 0} onClick={() => set("images", move(form.images, i, i - 1))} className="rounded p-1 text-slate-200 hover:bg-white/15 disabled:opacity-30" aria-label="Move left"><FiChevronLeft /></button>
                    <FiMove className="text-slate-400" />
                    <button type="button" disabled={i === form.images.length - 1} onClick={() => set("images", move(form.images, i, i + 1))} className="rounded p-1 text-slate-200 hover:bg-white/15 disabled:opacity-30" aria-label="Move right"><FiChevronRight /></button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <div className="relative flex-1">
              <FiLink className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className={`${input} pl-9`} value={urlToAdd} onChange={(e) => setUrlToAdd(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addImageUrl(); } }}
                placeholder="…or paste image URLs (comma-separated)" />
            </div>
            <button type="button" onClick={addImageUrl} className="rounded-xl border border-white/15 px-4 text-xs font-semibold text-slate-200 hover:bg-white/10">Add</button>
          </div>
        </section>

        {/* ----- Video ----- */}
        <section className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5"><span className={label}>Demo video URL (YouTube)</span>
            <input className={input} value={form.videoUrl ?? ""} onChange={(e) => set("videoUrl", e.target.value)} placeholder="https://youtu.be/…" />
            {form.videoUrl && !ytId && <span className="text-[0.7rem] text-amber-300">Not a YouTube link I can preview, it will still be saved.</span>}
          </label>
          <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-900/60">
            {ytId ? (
              <iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${ytId}`} title="Video preview" allowFullScreen />
            ) : (
              <div className="flex aspect-video items-center justify-center text-xs text-slate-400">Video preview appears here</div>
            )}
          </div>
        </section>

        {/* ----- Tech ----- */}
        <section className="space-y-2">
          <span className={label}>Tech stack</span>
          <div className="flex flex-wrap gap-2">
            {COMMON_TECH_ICONS.map((t) => {
              const on = form.techIcons.includes(t.url);
              return (
                <button type="button" key={t.url} onClick={() => toggleTech(t.url)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${on ? "border-purple-300 bg-purple-500/30 text-white" : "border-white/15 text-slate-300 hover:border-white/30"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.url} alt="" className="h-4 w-4" /> {t.name} {on && <FiCheck />}
                </button>
              );
            })}
          </div>
          {form.techIcons.filter((u) => !COMMON_TECH_ICONS.some((t) => t.url === u)).length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {form.techIcons.filter((u) => !COMMON_TECH_ICONS.some((t) => t.url === u)).map((u) => (
                <span key={u} className="flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/60 px-2.5 py-1 text-[0.7rem] text-slate-300">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={u} alt="" className="h-4 w-4" onError={(e) => (e.currentTarget.style.display = "none")} /> {u.split("/").pop()}
                  <button type="button" onClick={() => toggleTech(u)} aria-label="Remove"><FiX /></button>
                </span>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input className={input} value={customTech} onChange={(e) => setCustomTech(e.target.value)} placeholder="Custom icon URL or /icons/… path" />
            <button type="button" onClick={() => { if (customTech.trim()) toggleTech(customTech.trim()); setCustomTech(""); }}
              className="rounded-xl border border-white/15 px-4 text-xs font-semibold text-slate-200 hover:bg-white/10">Add</button>
          </div>
        </section>

        {/* ----- Links ----- */}
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-1.5"><span className={label}>GitHub URL</span><input className={input} value={form.githubUrl} onChange={(e) => set("githubUrl", e.target.value)} /></label>
          <label className="space-y-1.5"><span className={label}>Live URL</span><input className={input} value={form.liveUrl} onChange={(e) => set("liveUrl", e.target.value)} /></label>
          <label className="space-y-1.5"><span className={label}>Demo email (optional)</span><input className={input} value={form.demoEmail ?? ""} onChange={(e) => set("demoEmail", e.target.value)} /></label>
          <label className="space-y-1.5"><span className={label}>Demo password (optional)</span><input className={input} value={form.demoPassword ?? ""} onChange={(e) => set("demoPassword", e.target.value)} /></label>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-purple-500" checked={Boolean(form.featured)} onChange={(e) => set("featured", e.target.checked)} /> Featured</label>
          <label className="flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-purple-500" checked={form.active !== false} onChange={(e) => set("active", e.target.checked)} /> Show on website</label>
        </div>

        <div className="flex items-center gap-3 border-t border-white/10 pt-5">
          <button type="submit" disabled={saving || uploads.some((u) => !u.error)}
            className="glass-button-primary flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-white disabled:opacity-50">
            {saving ? <><FiLoader className="animate-spin" /> Saving…</> : form._id ? <><FiCheck /> Save changes</> : <><FiPlus /> Add project</>}
          </button>
          {uploads.some((u) => !u.error) && <span className="text-xs text-slate-400">Waiting for uploads to finish…</span>}
        </div>
      </form>

      {/* ================= LIST ================= */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Display order</h3>
            <p className="text-[0.7rem] text-slate-400">Top of &ldquo;All Work&rdquo; shows first on the site. Drag or use the arrows, then save.</p>
          </div>
          <button onClick={saveOrder} disabled={!orderDirty || savingOrder}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${orderDirty ? "glass-button-primary text-white" : "border border-white/10 text-slate-400"} disabled:cursor-not-allowed`}>
            {savingOrder ? <FiLoader className="animate-spin" /> : <FiSave />} {orderDirty ? "Save order" : "Order saved"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[{ value: "all", label: "All Work", count: projects.length }, ...grouped.map((g) => ({ value: g.value, label: g.label, count: g.items.length }))].map((t) => (
            <button key={t.value || "none"} onClick={() => setView(t.value)}
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${view === t.value ? "border-violet-300/60 bg-violet-600/80 text-white" : "border-violet-300/25 bg-slate-900/60 text-slate-200 hover:border-violet-300/50"}`}>
              {t.label}
              <span className="rounded-md bg-white/15 px-1.5 py-0.5 font-mono text-[0.65rem]">{t.count}</span>
            </button>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-4">
          {loading ? (
            <p className="p-8 text-center text-sm text-slate-400">Loading projects…</p>
          ) : visible.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-400">No projects here yet.</p>
          ) : (
            <ul className="space-y-2">
              {visible.map((p, i) => (
                <li key={p._id} draggable
                  onDragStart={() => (dragRow.current = { view, index: i })}
                  onDragOver={(e) => { if (dragRow.current?.view === view) e.preventDefault(); }}
                  onDrop={(e) => { e.preventDefault(); if (dragRow.current?.view === view) moveInView(dragRow.current.index, i); dragRow.current = null; }}
                  className={`flex items-center gap-3 rounded-xl border bg-slate-900/50 p-2.5 transition hover:border-violet-300/45 ${form._id === p._id ? "border-violet-300/70" : "border-white/[0.12]"}`}>
                  <FiMove className="shrink-0 cursor-grab text-slate-400" title="Drag to reorder" />
                  <span className="w-5 text-center font-mono text-xs text-slate-400">{i + 1}</span>
                  {p.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0]} alt="" className="h-11 w-16 shrink-0 rounded-md object-cover object-top" referrerPolicy="no-referrer" />
                  ) : <div className="h-11 w-16 shrink-0 rounded-md bg-slate-800" />}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{p.title}</p>
                    <p className="flex flex-wrap items-center gap-x-2 text-[0.7rem] text-slate-400">
                      {view === "all" && <span className="text-violet-200">{categories.find((c) => c.value === p.category)?.short || "No category"}</span>}
                      {p.featured && <span className="flex items-center gap-1 text-amber-300"><FiStar /> Featured</span>}
                      {p.active === false && <span className="flex items-center gap-1 text-rose-300"><FiEyeOff /> Hidden</span>}
                      <span>{p.images?.length ?? 0} images{p.videoUrl ? " · video" : ""}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-0.5">
                    <button onClick={() => moveInView(i, 0)} disabled={i === 0} className="rounded-lg px-1.5 py-2 text-[0.65rem] font-bold text-slate-200 hover:bg-white/10 disabled:opacity-25" title="Move to top" aria-label="Move to top">TOP</button>
                    <button onClick={() => moveInView(i, i - 1)} disabled={i === 0} className="rounded-lg p-2 text-slate-200 hover:bg-white/10 disabled:opacity-25" aria-label="Move up"><FiChevronUp /></button>
                    <button onClick={() => moveInView(i, i + 1)} disabled={i === visible.length - 1} className="rounded-lg p-2 text-slate-200 hover:bg-white/10 disabled:opacity-25" aria-label="Move down"><FiChevronDown /></button>
                    <button onClick={() => edit(p)} className="rounded-lg p-2 text-purple-200 hover:bg-purple-500/20" aria-label="Edit"><FiEdit2 /></button>
                    <button onClick={() => remove(p)} className="rounded-lg p-2 text-rose-300 hover:bg-rose-500/20" aria-label="Delete"><FiTrash2 /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
