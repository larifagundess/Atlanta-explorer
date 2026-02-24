import type { GuideItem } from "@/lib/types";

export default function PickCard({ item }: { item: GuideItem }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
      <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
          <span className="shrink-0 rounded-full bg-black/5 px-3 py-1 text-xs font-medium">
            {item.area}
          </span>
        </div>

        <p className="mt-1 text-sm text-gray-600">
          {item.when === "tonight" ? "Tonight" : item.when === "weekend" ? "This weekend" : "Anytime"}
        </p>

        <p className="mt-3 text-sm text-gray-700">{item.desc}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <span key={t} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <a
            href={item.links.maps}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white"
          >
            Open in Maps
          </a>
          {item.links.details ? (
            <a
              href={item.links.details}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-gray-100 px-4 py-2 text-sm font-semibold"
            >
              Details
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
