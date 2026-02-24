"use client";

import { useMemo, useState } from "react";
import type { Category, GuideItem, WhenTag } from "@/lib/types";
import Filters from "./Filters";
import Section from "./Section";

function matchesQuery(item: GuideItem, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return (
    item.title.toLowerCase().includes(s) ||
    item.desc.toLowerCase().includes(s) ||
    item.tags.some((t) => t.toLowerCase().includes(s)) ||
    item.area.toLowerCase().includes(s)
  );
}

export default function ClientList({ areas, items }: { areas: string[]; items: GuideItem[] }) {
  const [filters, setFilters] = useState<{
    q: string;
    category: Category | "all";
    area: string | "all";
    when: WhenTag | "all";
  }>({ q: "", category: "all", area: "all", when: "all" });

  const filtered = useMemo(() => {
    return items.filter((i) => {
      if (!matchesQuery(i, filters.q)) return false;
      if (filters.category !== "all" && i.category !== filters.category) return false;
      if (filters.area !== "all" && i.area !== filters.area) return false;
      if (filters.when !== "all" && i.when !== filters.when) return false;
      return true;
    });
  }, [items, filters]);

  const sections: { id: string; title: string; key: Category }[] = [
    { id: "top", title: "Top Picks", key: "top" },
    { id: "events", title: "Events", key: "events" },
    { id: "food", title: "Food", key: "food" },
    { id: "outdoor", title: "Outdoor", key: "outdoor" },
    { id: "nightlife", title: "Nightlife", key: "nightlife" },
    { id: "neighborhoods", title: "Neighborhoods", key: "neighborhoods" },
  ];

  return (
    <>
      <Filters areas={areas} value={filters} onChange={setFilters} />

      {sections.map((s) => (
        <Section key={s.key} id={s.id} title={s.title} items={filtered.filter((i) => i.category === s.key)} />
      ))}
    </>
  );
}
