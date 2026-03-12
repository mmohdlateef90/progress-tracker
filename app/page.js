"use client";

import { useState, useEffect } from "react";

const CATEGORIES = [
  { id: "skills", label: "Skills & Techniques", icon: "◈" },
  { id: "projects", label: "Projects", icon: "◉" },
  { id: "tools", label: "Tools & Software", icon: "◧" },
  { id: "client", label: "Client Work", icon: "◎" },
];

const STATUSES = [
  { id: "in-progress", label: "In Progress", color: "#F5A623" },
  { id: "done", label: "Done", color: "#4ADE80" },
  { id: "on-hold", label: "On Hold", color: "#6B7280" },
];

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Syne:wght@400;500;600;700;800&display=swap');`;

const STATUS_COLORS = Object.fromEntries(STATUSES.map(s => [s.id, s.color]));

function getStatusLabel(id) {
  return STATUSES.find(s => s.id === id)?.label || id;
}

const EMPTY_FORM = { title: "", category: "skills", status: "in-progress", notes: "", outcome: "" };

export default function App() {
  // guard to ensure client-only rendering and avoid hydration mismatches
  const [mounted, setMounted] = useState(false);
  const [entries, setEntries] = useState([]);
  const [filter, setFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    // component has mounted on the client
    setMounted(true);

    try {
      const stored = localStorage.getItem("tracker-entries");
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load entries:", e);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("tracker-entries", JSON.stringify(entries));
    } catch (e) {
      console.error("Failed to save entries:", e);
    }
  }, [entries, loaded]);

  const filtered = entries.filter(e => {
    const catOk = filter === "all" || e.category === filter;
    const statOk = statusFilter === "all" || e.status === statusFilter;
    return catOk && statOk;
  });

  const counts = {
    total: entries.length,
    done: entries.filter(e => e.status === "done").length,
    inProgress: entries.filter(e => e.status === "in-progress").length,
    onHold: entries.filter(e => e.status === "on-hold").length,
  };

  const donePct = counts.total ? Math.round((counts.done / counts.total) * 100) : 0;

  function handleSubmit() {
    if (!form.title.trim()) return;
    if (editId) {
      setEntries(prev => prev.map(e => e.id === editId ? { ...e, ...form } : e));
      setEditId(null);
    } else {
      setEntries(prev => [{ ...form, id: Date.now().toString(), createdAt: new Date().toISOString() }, ...prev]);
    }
    setForm(EMPTY_FORM);
    setShowForm(false);
  }

  function handleEdit(entry) {
    setForm({ title: entry.title, category: entry.category, status: entry.status, notes: entry.notes || "", outcome: entry.outcome || "" });
    setEditId(entry.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    setDeletingId(id);
    setTimeout(() => {
      setEntries(prev => prev.filter(e => e.id !== id));
      setDeletingId(null);
    }, 300);
  }

  function handleCancel() {
    setShowForm(false);
    setForm(EMPTY_FORM);
    setEditId(null);
  }

  if (!mounted) {
    // render a minimal placeholder on the server to keep markup identical
    return <div />;
  }

  return (
    <>
      <style>{`
        ${FONTS}
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080808; }
        :root {
          --bg: #080808;
          --surface: #111111;
          --surface2: #181818;
          --border: #222222;
          --border2: #2a2a2a;
          --text: #E8E8E8;
          --muted: #555555;
          --accent: #E8FF47;
          --accent-dim: rgba(232,255,71,0.1);
          --font-display: 'Syne', sans-serif;
          --font-mono: 'DM Mono', monospace;
        }
        .app {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-mono);
          padding: 0 0 80px 0;
        }
        .header {
          border-bottom: 1px solid var(--border);
          padding: 28px 40px 24px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
        }
        .header-left h1 {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: var(--text);
        }
        .header-left p {
          font-size: 11px;
          color: var(--muted);
          margin-top: 3px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .add-btn {
          background: var(--accent);
          color: #080808;
          border: none;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 13px;
          padding: 10px 20px;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: opacity 0.15s;
          white-space: nowrap;
        }
        .add-btn:hover { opacity: 0.85; }

        /* Stats bar */
        .stats-bar {
          padding: 20px 40px;
          border-bottom: 1px solid var(--border);
          display: flex;
          gap: 0;
        }
        .stat {
          flex: 1;
          padding: 14px 20px;
          border-right: 1px solid var(--border);
        }
        .stat:last-child { border-right: none; }
        .stat-num {
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 800;
          line-height: 1;
          color: var(--text);
        }
        .stat-label {
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-top: 4px;
        }
        .stat.accent .stat-num { color: var(--accent); }
        .progress-bar-wrap {
          flex: 3;
          padding: 14px 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
        }
        .progress-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .progress-track {
          height: 3px;
          background: var(--border2);
          position: relative;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--accent);
          transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Filters */
        .filters {
          padding: 16px 40px;
          border-bottom: 1px solid var(--border);
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          align-items: center;
        }
        .filter-group {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
        }
        .filter-divider {
          width: 1px;
          height: 20px;
          background: var(--border2);
          margin: 0 6px;
          align-self: center;
        }
        .filter-btn {
          background: none;
          border: 1px solid var(--border2);
          color: var(--muted);
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 5px 12px;
          cursor: pointer;
          letter-spacing: 0.05em;
          transition: all 0.15s;
        }
        .filter-btn:hover { border-color: var(--border2); color: var(--text); }
        .filter-btn.active {
          background: var(--accent-dim);
          border-color: var(--accent);
          color: var(--accent);
        }

        /* Entries grid */
        .entries {
          padding: 32px 40px;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 12px;
        }
        .empty {
          grid-column: 1/-1;
          text-align: center;
          padding: 80px 0;
          color: var(--muted);
          font-size: 13px;
          letter-spacing: 0.08em;
        }
        .empty span {
          display: block;
          font-size: 32px;
          margin-bottom: 12px;
          opacity: 0.3;
        }
        .card {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 20px;
          transition: opacity 0.3s, transform 0.3s, border-color 0.15s;
          position: relative;
          overflow: hidden;
        }
        .card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: var(--card-accent, var(--border));
          transition: background 0.2s;
        }
        .card:hover {
          border-color: var(--border2);
        }
        .card.deleting {
          opacity: 0;
          transform: scale(0.97);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 12px;
        }
        .card-category {
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .card-status {
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 8px;
          border: 1px solid;
          font-family: var(--font-mono);
        }
        .card-title {
          font-family: var(--font-display);
          font-size: 16px;
          font-weight: 700;
          color: var(--text);
          line-height: 1.3;
          margin-bottom: 10px;
        }
        .card-notes {
          font-size: 12px;
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 10px;
        }
        .card-outcome {
          font-size: 11px;
          color: var(--text);
          background: var(--surface2);
          border-left: 2px solid var(--accent);
          padding: 8px 10px;
          line-height: 1.5;
          margin-bottom: 10px;
          opacity: 0.8;
        }
        .card-outcome-label {
          font-size: 9px;
          color: var(--accent);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 3px;
        }
        .card-actions {
          display: flex;
          gap: 8px;
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
        }
        .card-date {
          font-size: 10px;
          color: var(--muted);
          flex: 1;
          align-self: center;
        }
        .icon-btn {
          background: none;
          border: 1px solid var(--border2);
          color: var(--muted);
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 5px 10px;
          cursor: pointer;
          transition: all 0.15s;
        }
        .icon-btn:hover { color: var(--text); border-color: var(--muted); }
        .icon-btn.danger:hover { color: #ef4444; border-color: #ef4444; }

        /* Modal / Form */
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(4px);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .form-panel {
          background: var(--surface);
          border: 1px solid var(--border2);
          width: 100%;
          max-width: 520px;
          padding: 32px;
          max-height: 90vh;
          overflow-y: auto;
        }
        .form-title {
          font-family: var(--font-display);
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 24px;
          color: var(--text);
        }
        .form-row { margin-bottom: 18px; }
        .form-label {
          display: block;
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 7px;
        }
        .form-input, .form-select, .form-textarea {
          width: 100%;
          background: var(--surface2);
          border: 1px solid var(--border2);
          color: var(--text);
          font-family: var(--font-mono);
          font-size: 13px;
          padding: 10px 12px;
          outline: none;
          transition: border-color 0.15s;
          resize: vertical;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: var(--accent);
        }
        .form-textarea { min-height: 80px; }
        .form-select option { background: #1a1a1a; }
        .radio-group {
          display: flex;
          gap: 8px;
        }
        .radio-btn {
          flex: 1;
          border: 1px solid var(--border2);
          background: none;
          color: var(--muted);
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 8px 6px;
          cursor: pointer;
          text-align: center;
          transition: all 0.15s;
          letter-spacing: 0.04em;
        }
        .radio-btn:hover { color: var(--text); }
        .radio-btn.selected {
          background: var(--accent-dim);
          border-color: var(--accent);
          color: var(--accent);
        }
        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }
        .btn-primary {
          flex: 1;
          background: var(--accent);
          color: #080808;
          border: none;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 13px;
          padding: 12px;
          cursor: pointer;
          transition: opacity 0.15s;
        }
        .btn-primary:hover { opacity: 0.85; }
        .btn-ghost {
          background: none;
          border: 1px solid var(--border2);
          color: var(--muted);
          font-family: var(--font-mono);
          font-size: 12px;
          padding: 12px 20px;
          cursor: pointer;
          transition: all 0.15s;
        }
        .btn-ghost:hover { color: var(--text); border-color: var(--muted); }

        @media (max-width: 640px) {
          .header, .stats-bar, .filters, .entries { padding-left: 20px; padding-right: 20px; }
          .stats-bar { flex-wrap: wrap; }
          .stat { min-width: 45%; }
          .progress-bar-wrap { flex: 100%; border-right: none; border-top: 1px solid var(--border); }
          .entries { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="app">
        {/* Header */}
        <div className="header">
          <div className="header-left">
            <h1>LATEEF'S GROWTH LOG</h1>
            <p>Learnings · Outcomes · Progress</p>
          </div>
          <button className="add-btn" onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); }}>
            + New Entry
          </button>
        </div>

        {/* Stats */}
        <div className="stats-bar">
          <div className="stat accent">
            <div className="stat-num">{counts.total}</div>
            <div className="stat-label">Total Entries</div>
          </div>
          <div className="stat">
            <div className="stat-num" style={{ color: "#F5A623" }}>{counts.inProgress}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat">
            <div className="stat-num" style={{ color: "#4ADE80" }}>{counts.done}</div>
            <div className="stat-label">Done</div>
          </div>
          <div className="stat">
            <div className="stat-num" style={{ color: "#6B7280" }}>{counts.onHold}</div>
            <div className="stat-label">On Hold</div>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-label-row">
              <span>Overall Completion</span>
              <span style={{ color: "#E8FF47", fontWeight: 500 }}>{donePct}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${donePct}%` }} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filter-group">
            <button className={`filter-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
            {CATEGORIES.map(c => (
              <button key={c.id} className={`filter-btn ${filter === c.id ? "active" : ""}`} onClick={() => setFilter(c.id)}>
                {c.icon} {c.label}
              </button>
            ))}
          </div>
          <div className="filter-divider" />
          <div className="filter-group">
            <button className={`filter-btn ${statusFilter === "all" ? "active" : ""}`} onClick={() => setStatusFilter("all")}>All Status</button>
            {STATUSES.map(s => (
              <button key={s.id} className={`filter-btn ${statusFilter === s.id ? "active" : ""}`} onClick={() => setStatusFilter(s.id)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Entries */}
        <div className="entries">
          {filtered.length === 0 && (
            <div className="empty">
              <span>◈</span>
              {entries.length === 0 ? "No entries yet. Add your first learning." : "No entries match this filter."}
            </div>
          )}
          {filtered.map(entry => {
            const cat = CATEGORIES.find(c => c.id === entry.category);
            const statusColor = STATUS_COLORS[entry.status];
            const date = entry.createdAt ? new Date(entry.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" }) : "";
            return (
              <div
                key={entry.id}
                className={`card${deletingId === entry.id ? " deleting" : ""}`}
                style={{ "--card-accent": statusColor }}
              >
                <div className="card-top">
                  <div className="card-category">{cat?.icon} {cat?.label}</div>
                  <div className="card-status" style={{ color: statusColor, borderColor: statusColor + "44" }}>
                    {getStatusLabel(entry.status)}
                  </div>
                </div>
                <div className="card-title">{entry.title}</div>
                {entry.notes && <div className="card-notes">{entry.notes}</div>}
                {entry.outcome && (
                  <div className="card-outcome">
                    <div className="card-outcome-label">Outcome / Result</div>
                    {entry.outcome}
                  </div>
                )}
                <div className="card-actions">
                  <span className="card-date">{date}</span>
                  <button className="icon-btn" onClick={() => handleEdit(entry)}>Edit</button>
                  <button className="icon-btn danger" onClick={() => handleDelete(entry.id)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && handleCancel()}>
          <div className="form-panel">
            <div className="form-title">{editId ? "Edit Entry" : "New Entry"}</div>

            <div className="form-row">
              <label className="form-label">Title *</label>
              <input className="form-input" placeholder="What did you learn or work on?" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            </div>

            <div className="form-row">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>

            <div className="form-row">
              <label className="form-label">Status</label>
              <div className="radio-group">
                {STATUSES.map(s => (
                  <button key={s.id} className={`radio-btn${form.status === s.id ? " selected" : ""}`} onClick={() => setForm(f => ({ ...f, status: s.id }))}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              <label className="form-label">Notes / What I Learned</label>
              <textarea className="form-textarea" placeholder="Describe what you learned, practiced, or worked on..." value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
            </div>

            <div className="form-row">
              <label className="form-label">Outcome / Result</label>
              <textarea className="form-textarea" placeholder="What was the outcome, result, or takeaway?" value={form.outcome} onChange={e => setForm(f => ({ ...f, outcome: e.target.value }))} style={{ minHeight: 64 }} />
            </div>

            <div className="form-actions">
              <button className="btn-ghost" onClick={handleCancel}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmit}>{editId ? "Save Changes" : "Add Entry"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
