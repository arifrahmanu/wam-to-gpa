import Link from "next/link";
import { loadReviews, type ReviewRow } from "../../lib/subjectReview";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "LUnA Subject Review",
};

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return isNaN(d.getTime())
    ? ""
    : new Intl.DateTimeFormat("id-ID", {
        timeZone: "Australia/Sydney", day: "numeric", month: "short", year: "numeric",
      }).format(d);
};

const stars = (n: number) => "★".repeat(n) + "☆".repeat(Math.max(0, 5 - n));

export default async function Page() {
  const reviews = await loadReviews();

  const grouped: Record<string, Record<string, ReviewRow[]>> = {};
  for (const r of reviews) {
    const subj = r.subject || "Subject belum dipilih";
    grouped[r.faculty] ??= {};
    (grouped[r.faculty][subj] ??= []).push(r);
  }

  const facultyNames = Object.keys(grouped).sort();

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#0e0e33] p-8 text-white">
        <div>
          <h1 className="text-3xl font-bold">Subject Review</h1>
          <p className="mt-2 max-w-xl text-white/80">
            Reviews from awardees experiences about subjects, to help you build better study plan.
          </p>
        </div>
        <Link
          href="https://review.lpdpuom.com/write"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-[#ff9900] px-6 py-3 font-bold text-[#0e0e33] transition hover:brightness-110"
        >
          Write Review
        </Link>
      </header>

      {facultyNames.length === 0 && (
        <p className="text-[#0e0e33]/60">Belum ada review.</p>
      )}

      {facultyNames.map(f => {
        const subjects = Object.keys(grouped[f]).sort();
        return (
          <section key={f} className="space-y-5">
            <div>
              <h2 className="inline-block border-b-4 border-[#ff9900] pb-1 text-2xl font-bold text-[#0e0e33]">
                {f}
              </h2>
              <p className="mt-2 text-sm text-[#0e0e33]/60">
                {subjects.length} subject dengan review
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map(s => {
                const list = [...grouped[f][s]].sort((a, b) => b.ts.localeCompare(a.ts));
                const rated = list.filter(r => r.rating);
                const avg = rated.length ? rated.reduce((t, r) => t + r.rating, 0) / rated.length : 0;

                return (
                  <details
                    key={s}
                    className="group overflow-hidden rounded-xl border-t-4 border-[#0e0e33] bg-white shadow-md ring-1 ring-[#0e0e33]/10 transition hover:-translate-y-1 hover:shadow-xl open:col-span-full"
                  >
                    <summary className="cursor-pointer list-none p-5 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-bold leading-snug text-[#0e0e33]">{s}</h3>
                      <div className="mt-3 flex items-center gap-2 text-sm">
                        <span className="text-lg text-[#ff9900]">{stars(Math.round(avg))}</span>
                        <span className="font-semibold text-[#0e0e33]">
                          {avg ? avg.toFixed(1) : "-"}
                        </span>
                        <span className="text-[#0e0e33]/60">· {list.length} review</span>
                      </div>
                      <span className="mt-3 block text-sm font-semibold text-[#ff9900] group-open:hidden">
                        Lihat review →
                      </span>
                      <span className="mt-3 hidden text-sm font-semibold text-[#ff9900] group-open:block">
                        Tutup ↑
                      </span>
                    </summary>

                    <div className="grid gap-4 border-t border-[#0e0e33]/10 bg-white p-5 md:grid-cols-2">
                      {list.map((r, i) => (
                        <article
                          key={i}
                          className="rounded-lg border border-[#0e0e33]/10 bg-white p-4 shadow-sm"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0e0e33] font-bold text-white">
                              {(r.nama || "A").charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-semibold text-[#0e0e33]">
                                {r.nama || "Anonim"}
                              </p>
                              <p className="text-xs text-[#0e0e33]/60">{fmtDate(r.ts)}</p>
                            </div>
                            <span className="text-[#ff9900]">{stars(r.rating)}</span>
                          </div>
                          {r.major && (
                            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#ff9900]">
                              {r.major}
                            </p>
                          )}
                          {r.review && (
                            <p className="mt-2 whitespace-pre-line text-sm text-[#0e0e33]">
                              {r.review}
                            </p>
                          )}
                        </article>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        );
      })}
    </main>
  );
}
