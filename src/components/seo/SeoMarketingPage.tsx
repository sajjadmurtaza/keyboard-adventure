import Link from "next/link";
import {
  SEO_PAGES,
  SITE_NAME,
  seoPageJsonLd,
  type SeoPage,
} from "@/lib/seo";

export function SeoMarketingPage({ page }: { page: SeoPage }) {
  const others = SEO_PAGES.filter((item) => item.slug !== page.slug);

  return (
    <div className="min-h-full bg-[#F4FBFF] text-[#34364A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seoPageJsonLd(page)) }}
      />
      <header className="border-b border-[#d7e7f5] bg-white/80 px-4 py-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            title={`${SITE_NAME} home — free typing games for kids`}
            className="font-[family-name:var(--font-fredoka)] text-xl font-bold text-[#7657E8]"
          >
            {SITE_NAME}
          </Link>
          <Link
            href="/#play"
            title="Play free Keyboard Adventure typing game"
            className="rounded-full bg-[#7657E8] px-4 py-2 text-sm font-bold text-white"
          >
            Play free typing game
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#7657E8]">
          {page.eyebrow}
        </p>
        <h1 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold text-[#7657E8] sm:text-5xl">
          {page.h1}
        </h1>
        <p className="text-lg leading-relaxed">{page.intro}</p>
        <p>
          <Link
            href="/#play"
            title="Start Keyboard Adventure free typing practice"
            className="inline-flex min-h-12 items-center rounded-full bg-[#7657E8] px-6 font-bold text-white shadow-md"
          >
            Start Keyboard Adventure
          </Link>
        </p>

        {page.sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold">{section.heading}</h2>
            <p className="leading-relaxed">{section.body}</p>
          </section>
        ))}

        <section className="flex flex-col gap-4" aria-labelledby="landing-faq">
          <h2 id="landing-faq" className="text-2xl font-bold">
            FAQ
          </h2>
          <div className="flex flex-col gap-4">
            {page.faqs.map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-bold">{item.q}</h3>
                <p className="mt-1 leading-relaxed text-[#4a4d63]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3 border-t border-[#d7e7f5] pt-8">
          <h2 className="text-xl font-bold">More kids typing guides</h2>
          <ul className="flex flex-col gap-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/${item.slug}`}
                  title={item.title}
                  className="font-semibold text-[#7657E8] underline underline-offset-2"
                >
                  {item.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/"
                title="Back to Keyboard Adventure free typing game"
                className="font-semibold text-[#7657E8] underline underline-offset-2"
              >
                Back to the free typing game
              </Link>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
