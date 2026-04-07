import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

// Notices page for SPS — City School
// Variant: Read-only notices list for public site
// - No admin controls (no add / delete) — dashboard/admin will handle that separately.
// - Features: search, filter by category, sort by date, view notice detail modal

const SAMPLE_NOTICES = [
  { id: 1, title: "Annual Sports Day", date: "2026-01-10", category: "Events", body: "Sports Day will be held on Jan 10, 2026. All students should report by 8:00 AM.", pinned: true },
  { id: 2, title: "Admissions Open for Nursery 2026-27", date: "2025-12-01", category: "Admissions", body: "Admissions for Nursery are open. Apply early to reserve a seat.", pinned: true },
  { id: 3, title: "Holiday: Republic Day", date: "2026-01-26", category: "Holiday", body: "School will be closed on Jan 26 for Republic Day.", pinned: false },
  { id: 4, title: "Parent-Teacher Meeting", date: "2025-11-20", category: "Meetings", body: "PTM for grades 6-10 will be held at 3:30 PM.", pinned: false },
  { id: 5, title: "Science Fair Registration", date: "2025-12-15", category: "Events", body: "Students interested in science fair should register by Dec 15.", pinned: false },
];

export default function Notices() {
  // public/read-only notices
  const [notices] = useState(SAMPLE_NOTICES);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [selected, setSelected] = useState(null);

  const categories = useMemo(() => ["All", ...Array.from(new Set(notices.map((n) => n.category)))], [notices]);

  const filtered = useMemo(() => {
    let arr = notices.filter((n) => {
      if (category !== "All" && n.category !== category) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
    });
    arr = arr.sort((a, b) => (sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
    // pinned first
    arr = arr.sort((a, b) => Number(b.pinned) - Number(a.pinned));
    return arr;
  }, [notices, query, category, sort]);

  return (
    <div className="pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold">Notices & Announcements</h1>
            <p className="mt-2 text-sm text-gray-600">Latest updates for parents, students and staff.</p>
          </div>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="px-3 py-2 border rounded">Contact</Link>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center gap-3">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notices" className="px-3 py-2 border rounded w-full md:w-1/3" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2 border rounded">
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 border rounded">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
          <button onClick={() => { setQuery(''); setCategory('All'); setSort('newest'); }} className="px-3 py-2 border rounded">Reset</button>
        </div>

        {/* List */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((n) => (
            <article key={n.id} className={`bg-white p-4 rounded shadow-sm ${n.pinned ? 'border-l-4 border-sky-600' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{n.title}</div>
                  <div className="text-xs text-gray-500">{n.date} • {n.category}</div>
                  <p className="mt-2 text-sm text-gray-700 line-clamp-3">{n.body}</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button onClick={() => setSelected(n)} className="px-2 py-1 text-sm border rounded">View</button>
                </div>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-500">No notices found.</div>
          )}
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{selected.title}</h2>
                <div className="text-xs text-gray-500">{selected.date} • {selected.category}</div>
              </div>
              <div>
                <button onClick={() => setSelected(null)} className="px-3 py-1 border rounded">Close</button>
              </div>
            </div>

            <div className="mt-4 text-gray-700">{selected.body}</div>
          </div>
        </div>
      )}
    </div>
  );
}
