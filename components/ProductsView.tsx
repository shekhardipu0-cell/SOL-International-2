"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categoryMeta, products, type CategoryKey } from "@/lib/products";

const TABS = Object.keys(categoryMeta) as CategoryKey[];

export default function ProductsView() {
  const params = useSearchParams();
  const initialTab = (params.get("tab") as CategoryKey) || "apis";
  const [tab, setTab] = useState<CategoryKey>(TABS.includes(initialTab) ? initialTab : "apis");
  const [query, setQuery] = useState("");

  const list = products[tab];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.cas.toLowerCase().includes(q) ||
        p.note.toLowerCase().includes(q)
    );
  }, [list, query]);

  return (
    <>
      <div className="tabs">
        {TABS.map((key) => (
          <button
            key={key}
            className={`tab-btn ${tab === key ? "active" : ""}`}
            onClick={() => {
              setTab(key);
              setQuery("");
            }}
          >
            {categoryMeta[key].label}
            <span className="count">{products[key].length}</span>
          </button>
        ))}
      </div>

      <p className="section-desc" style={{ marginBottom: 24 }}>{categoryMeta[tab].blurb}</p>

      <div className="product-toolbar">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.4" />
            <line x1="11" y1="11" x2="15" y2="15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search by product name or CAS number..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <span className="result-count">{filtered.length} of {list.length} items</span>
      </div>

      <div className="product-table-wrap">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <b>No matching products</b>
            Try a different product name or CAS number, or contact us for a custom sourcing request.
          </div>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th style={{ width: "38%" }}>Product Name</th>
                <th style={{ width: "20%" }}>CAS Number</th>
                <th style={{ width: "14%" }}>HS Code</th>
                <th>Category / Notes</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={`${tab}-${i}`}>
                  <td className="p-name">{p.name}</td>
                  <td className="p-cas">{p.cas || "—"}</td>
                  <td className="p-hs">{p.hs || "—"}</td>
                  <td className="p-note">{p.note || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
