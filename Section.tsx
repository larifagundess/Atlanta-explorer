import type { GuideItem } from "@/lib/types";
import PickCard from "./PickCard";

export default function Section({ id, title, items }: { id: string; title: string; items: GuideItem[] }) {
  if (!items.length) return null;

  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-xl font-bold">{title}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <PickCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
