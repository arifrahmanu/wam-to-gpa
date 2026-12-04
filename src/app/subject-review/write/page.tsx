import Link from "next/link";
import { loadOptions } from "../../../lib/subjectReview";
import ReviewForm from "../ReviewForm";

export const dynamic = "force-dynamic";

export default async function WritePage() {
  const faculties = await loadOptions();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  return (
    <main className="mx-auto max-w-2xl space-y-6 px-4 py-10">
    <Link
        href="/subject-review"
        className="inline-block rounded-md border-2 border-[#0e0e33] px-5 py-2 font-semibold text-[#0e0e33] transition hover:bg-[#0e0e33] hover:text-white"
      >
        Subject review
      </Link>
      <header>
        <h1 className="text-3xl font-bold text-[#0e0e33]">Write Review</h1>
        <p className="mt-2 text-gray-600">
          Share your experience of subjects to help awardees plan their study.
        </p>
      </header>
      <section className="rounded-xl bg-white p-6 shadow">
        <ReviewForm faculties={faculties} siteKey={siteKey} />
      </section>
    </main>
  );
}
