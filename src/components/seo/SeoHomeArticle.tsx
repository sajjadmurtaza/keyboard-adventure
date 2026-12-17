import Link from "next/link";
import { HOME_FAQS, SEO_PAGES, SITE_NAME, SITE_TAGLINE } from "@/lib/seo";

const TOPIC_LINKS = SEO_PAGES.filter(
  (page) => !["parents", "privacy", "about", "teachers"].includes(page.slug),
);

/**
 * Crawlable parent-facing copy on `/`. Lives below the play canvas so kids
 * still get a full-viewport game, while Google/Seobility see real H1 + 250+ words.
 */
export function SeoHomeArticle() {
  return (
    <article
      id="for-parents"
      className="border-t border-[#d7e7f5] bg-[#eef7ff] px-4 py-12 text-[#34364A] sm:px-8"
      aria-labelledby="seo-home-h1"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-bold uppercase tracking-wide text-[#7657E8]">
            For parents · Ages 4–8
          </p>
          <h1
            id="seo-home-h1"
            className="font-[family-name:var(--font-fredoka)] text-3xl font-bold text-[#7657E8] sm:text-4xl"
          >
            Free typing games for little learners
          </h1>
          <p className="text-xl font-semibold text-[#34364A]">{SITE_TAGLINE}</p>
          <p className="text-lg leading-relaxed">
            Help your child discover the keyboard, one letter and one happy
            moment at a time. <strong>{SITE_NAME}</strong> is free beginner
            keyboard practice in the browser: one giant letter, a matching
            picture, and the correct key. Wrong keys never skip ahead. No
            accounts, no ads, and the child&apos;s name stays on this device.
          </p>
          <p className="leading-relaxed">
            Parents searching for typing games for kids, preschool keyboard
            practice, or free typing practice for children often land on timed
            drills meant for older students. This app keeps the screen calm for
            ages four to eight: letter recognition first, then accurate key
            presses, then short celebrations that keep motivation high without
            rushing mistakes.
          </p>
          <p className="flex flex-wrap gap-4">
            <a
              href="#play"
              title="Start free Keyboard Adventure typing practice"
              className="font-bold text-[#7657E8] underline decoration-2 underline-offset-4"
            >
              Start Playing Free
            </a>
            <Link
              href="/parents"
              title="Parents' guide to settings and privacy"
              className="font-bold text-[#7657E8] underline decoration-2 underline-offset-4"
            >
              A Guide for Parents
            </Link>
          </p>
        </header>

        <section className="flex flex-col gap-3" aria-labelledby="seo-why-pick-h2">
          <h2 id="seo-why-pick-h2" className="text-2xl font-bold">
            Built for first-time little fingers
          </h2>
          <p className="leading-relaxed">
            Keyboard Adventure is a specialized typing game for young beginners,
            not a miniature version of adult speed tests. Picture cues support
            letter recognition, voice can name the object when enabled, and the
            lesson waits for the right key so early muscle memory stays accurate.
            English, German, and French layouts are available for the toy
            keyboard hints while the on-screen letter remains the correct answer.
          </p>
          <p className="leading-relaxed">
            Families who want typing games without ads or signup can open the
            site on any computer with a keyboard and start immediately. Teachers
            can use the same calm turns on shared lab machines without creating
            student accounts — see the teachers guide for classroom tips.
          </p>
        </section>

        <section className="flex flex-col gap-3" aria-labelledby="seo-how-h2">
          <h2 id="seo-how-h2" className="text-2xl font-bold">
            How kids learn keyboard letters here
          </h2>
          <p className="leading-relaxed">
            Each turn is a tiny lesson. The child sees one letter and an object
            that starts with that letter (Fish for F), hears a friendly cue when
            voice is on, and presses only that key on a real keyboard. Desktop
            shows a toy QWERTY with F and J bumps plus a finger hint under the
            target key so early typists learn finger placement and home-row
            geography instead of hunting randomly.
          </p>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed">
            <li>
              Preschool and kindergarten learners get <strong>ABC typing</strong>{" "}
              with pictures before they press a key.
            </li>
            <li>
              Lessons unlock in order: F and J, then the space bar, then more
              keys with short “old friends” review visits.
            </li>
            <li>
              English, German, or French layouts can lock the toy board; the
              correct answer still matches the letter on screen.
            </li>
            <li>
              Optional Magic Dress-Up uses on-device face tracking only after a
              parent allows the camera — typing stays the core product.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3" aria-labelledby="seo-why-h2">
          <h2 id="seo-why-h2" className="text-2xl font-bold">
            Why accuracy beats speed for beginners
          </h2>
          <p className="leading-relaxed">
            Many kids typing games award points for any key or race a clock.
            Keyboard Adventure refuses to skip ahead on a wrong press, so muscle
            memory builds on the right letter. Celebrations last a couple of
            seconds for new keys and a shorter beat for remembered ones, then
            the next picture is already ready. That rhythm works for short
            attention spans at home or in a classroom without student accounts
            to manage.
          </p>
          <p className="leading-relaxed">
            Progress, stars, and the child’s first name stay in the browser on
            this device. Parent settings can reset lessons, change voice mood,
            require local-only speech so names never go to cloud text-to-speech,
            and keep the Magic Mirror camera off by default.
          </p>
        </section>

        <section className="flex flex-col gap-3" aria-labelledby="seo-topics-h2">
          <h2 id="seo-topics-h2" className="text-2xl font-bold">
            Explore typing topics
          </h2>
          <p className="leading-relaxed">
            These guides expand on common parent searches. Each page has its own
            job — accuracy-first games, lesson path, preschool, finger hints,
            home row, privacy-minded free practice, or ABC letter recognition —
            and links back to play.
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {TOPIC_LINKS.map((page) => (
              <li key={page.slug}>
                <Link
                  href={`/${page.slug}`}
                  title={page.title}
                  className="font-semibold text-[#7657E8] underline underline-offset-2"
                >
                  {page.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/parents"
                title="Parents' Guide to Keyboard Adventure"
                className="font-semibold text-[#7657E8] underline underline-offset-2"
              >
                Parents guide (settings)
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                title="Privacy | Keyboard Adventure for Kids"
                className="font-semibold text-[#7657E8] underline underline-offset-2"
              >
                Privacy for little learners
              </Link>
            </li>
            <li>
              <Link
                href="/teachers"
                title="Teachers' Guide | Keyboard Adventure Classroom Use"
                className="font-semibold text-[#7657E8] underline underline-offset-2"
              >
                Teachers&apos; classroom guide
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                title="About Keyboard Adventure | Typing for Little Learners"
                className="font-semibold text-[#7657E8] underline underline-offset-2"
              >
                About Keyboard Adventure
              </Link>
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-4" aria-labelledby="seo-faq-h2">
          <h2 id="seo-faq-h2" className="text-2xl font-bold">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-4">
            {HOME_FAQS.map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-bold">{item.q}</h3>
                <p className="mt-1 leading-relaxed text-[#4a4d63]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
