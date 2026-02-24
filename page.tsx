import ClientList from "@/components/ClientList";
import { loadLatestWeek } from "@/lib/loadWeek";

export default function Page() {
  const week = loadLatestWeek();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="font-extrabold tracking-tight">{week.city} Guide</div>
          <nav className="hidden items-center gap-3 text-sm font-semibold text-gray-700 sm:flex">
            <a className="hover:text-black" href="#top">Top</a>
            <a className="hover:text-black" href="#events">Events</a>
            <a className="hover:text-black" href="#food">Food</a>
            <a className="hover:text-black" href="#outdoor">Outdoor</a>
            <a className="hover:text-black" href="#nightlife">Nightlife</a>
            <a className="hover:text-black" href="#neighborhoods">Neighborhoods</a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-6">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={week.heroImage} alt={week.heroTitle} className="h-[240px] w-full object-cover sm:h-[340px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-5 sm:p-8">
              <p className="text-xs font-semibold text-white/90">
                {week.weekRange} • Updated {week.lastUpdated}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {week.heroTitle}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-white/90 sm:text-base">
                {week.heroSubtitle}
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8">
            <ClientList areas={week.areas} items={week.items} />

            <footer className="mt-12 border-t pt-6 text-sm text-gray-500">
              Update weekly content in{" "}
              <code className="rounded bg-gray-100 px-1">data/weeks/</code> (one JSON file per week).
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}
