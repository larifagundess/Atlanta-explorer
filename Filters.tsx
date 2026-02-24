"use client";

import type { Category, WhenTag } from "@/lib/types";

const categories: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "top", label: "Top Picks" },
  { key: "events", label: "Events" },
  { key: "food", label: "Food" },
  { key: "outdoor", label: "Outdoor" },
  { key: "nightlife", label: "Nightlife" },
  { key: "neighborhoods", label: "Neighborhoods" },
];

const whens: { key: WhenTag | "all"; label: string }[] = [
  { key: "all", label: "Any time" },
  { key: "tonight", label: "Tonight" },
  { key: "weekend", label: "Weekend" },
  { key: "anytime", label: "Anytime" },
];

export default function Filters({
  areas,
  value,
  onChange,
}: {
  areas: string[];
  value: { q: string; category: Category | "all"; area: string | "all"; when: WhenTag | "all" };
  onChange: (next: { q: string; category: Category | "all"; area: string | "all"; when: WhenTag | "all" }) => void;
}) {
  return (
    <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <div className="grid gap-3 md:grid-cols-3">
        <input
          value={value.q}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
          placeholder="Search: tacos, jazz, free…"
          className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2"
        />

        <select
          value={value.area}
          onChange={(e) => onChange({ ...value, area: e.target.value as any })}
          className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm"
        >
          <option value="all">All areas</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        <select
          value={value.when}
          onChange={(e) => onChange({ ...value, when: e.target.value as any })}
          className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm"
        >
          {whens.map((w) => (
            <option key={w.key} value={w.key}>
              {w.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => onChange({ ...value, category: c.key as any })}
            className={[
              "rounded-full px-3 py-1 text-xs font-semibold",
              value.category === c.key ? "bg-black text-white" : "bg-gray-100 text-gray-800",
            ].join(" ")}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
