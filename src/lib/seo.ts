/** Live Vercel host — keep canonical/OG on the same domain crawlers actually hit. */
export const DEFAULT_SITE_URL = "https://keyboard-adventure-zeta.vercel.app";

function firstHttpUrl(candidates: Array<string | undefined>): string | null {
  for (const candidate of candidates) {
    const raw = candidate?.trim();
    if (!raw) continue;
    // Reject ftp:/javascript:/etc before we prepend https://
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw)) continue;
    const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const url = new URL(withProtocol.replace(/\/$/, ""));
      if (url.protocol !== "https:" && url.protocol !== "http:") continue;
      if (url.username || url.password) continue;
      const path = url.pathname === "/" ? "" : url.pathname.replace(/\/$/, "");
      return `${url.origin}${path}`;
    } catch {
      continue;
    }
  }
  return null;
}

export function siteUrl(): string {
  return (
    firstHttpUrl([
      process.env.NEXT_PUBLIC_SITE_URL,
      process.env.VERCEL_PROJECT_PRODUCTION_URL,
      process.env.VERCEL_URL,
      DEFAULT_SITE_URL,
    ]) ?? DEFAULT_SITE_URL
  );
}

export const SITE_NAME = "Keyboard Adventure";

/** Commercial primary title — parent search intent first */
export const SITE_TITLE =
  "Typing Games for Kids Ages 4–8 | Free Keyboard Practice";

export const SITE_DESCRIPTION =
  "Free typing games for kids ages 4–8. Learn ABC keys, finger placement, and beginner keyboard skills one letter at a time. No accounts, no ads.";

/** Broad + long-tail phrases for partial / small-match queries */
export const SITE_KEYWORDS = [
  "typing games for kids",
  "typing for kids",
  "free typing practice for children",
  "learn to type ages 4-8",
  "keyboard practice for children",
  "kids typing lessons",
  "beginner typing practice",
  "touch typing for children",
  "preschool keyboard practice",
  "kindergarten typing games",
  "ABC typing for kids",
  "learn keyboard letters",
  "finger placement for kids",
  "home row keys for kids",
  "typing practice preschool",
  "online typing for kids free",
  "children learn to type",
  "kids typing game no download",
  "letter recognition keyboard",
  "space bar practice for kids",
  "F and J keys for beginners",
  "Keyboard Adventure",
] as const;

export const HOME_FAQS = [
  {
    q: "What age is Keyboard Adventure for?",
    a: "Children about ages 4–8 who are learning letters and first keyboard skills — one giant letter and one key at a time.",
  },
  {
    q: "Is it a free typing game for kids?",
    a: "Yes. It is free to play in the browser. There are no accounts, subscriptions, or ads in the product.",
  },
  {
    q: "Do wrong keys skip ahead?",
    a: "No. The child must press the correct key before moving on, so practice stays accurate.",
  },
  {
    q: "Does it teach finger placement?",
    a: "Yes. Desktop shows a toy keyboard with F/J bumps and a finger hint under the target key so kids learn where letters live.",
  },
  {
    q: "Is there a download or app store install?",
    a: "No download is required. Open the site on a computer with a keyboard (phones use a compact HUD).",
  },
  {
    q: "Are there accounts or ads?",
    a: "No. Progress stays in the browser. There are no accounts and no ads.",
  },
  {
    q: "Is the child’s name used in SEO or URLs?",
    a: "No. The first name stays in local browser storage and is never put in the URL or SEO text.",
  },
  {
    q: "Which keyboard layouts are supported?",
    a: "Parents can use Auto, English, German, or French for the toy keyboard and finger hints. Correct typing still matches the letter on screen.",
  },
] as const;

export type SeoPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: { heading: string; body: string }[];
  keywords: string[];
  faqs: { q: string; a: string }[];
};

/**
 * Long-tail landings so partial queries (preschool, ABC, finger, free, kindergarten)
 * still have a crawlable page that can rank.
 */
export const SEO_PAGES: SeoPage[] = [
  {
    slug: "typing-games-for-kids",
    title: "Typing Games for Kids | Free Online Keyboard Practice",
    description:
      "Play free typing games for kids online. One letter, one picture, one key — wrong keys never skip. Built for ages 4–8, no download.",
    h1: "Typing games for kids (free online)",
    eyebrow: "Free · Browser · Ages 4–8",
    intro:
      "Looking for typing games for kids that actually teach the keyboard? Keyboard Adventure shows one giant letter, a matching picture, and waits for the correct key. It is a free online typing game — no accounts, no ads, no app install.",
    sections: [
      {
        heading: "Why parents pick this over random typing sites",
        body: "Many kids typing games race the clock or skip ahead on any key. Here the lesson stays locked until the right letter is pressed, so preschool and early elementary practice builds real keyboard memory.",
      },
      {
        heading: "What the child practices",
        body: "Letter recognition, home-row starters F and J, space bar, finger placement hints on a toy QWERTY, and short celebrations after each correct key. Lessons unlock in order so new keys build on finished ones.",
      },
      {
        heading: "Play on a real keyboard",
        body: "A computer with a physical keyboard works best for finger practice. The on-screen toy keyboard mirrors English, German, or French layouts while matching still follows the letter on screen.",
      },
    ],
    keywords: [
      "typing games for kids",
      "kids typing game free",
      "online typing games for children",
      "typing game for kids no download",
    ],
    faqs: [
      {
        q: "Are these typing games free?",
        a: "Yes. Keyboard Adventure is free in the browser with no signup wall.",
      },
      {
        q: "What ages are these kids typing games for?",
        a: "About ages 4–8, starting with single letters rather than full touch-typing drills.",
      },
    ],
  },
  {
    slug: "learn-to-type-for-kids",
    title: "Learn to Type for Kids Ages 4–8 | Beginner Keyboard Lessons",
    description:
      "Help kids learn to type ages 4–8 with beginner keyboard lessons: giant letters, pictures, finger hints, and accurate key matching.",
    h1: "Learn to type for kids ages 4–8",
    eyebrow: "Beginner keyboard lessons",
    intro:
      "Kids learn to type best when the screen is calm and clear. Keyboard Adventure teaches beginner typing with one target letter, spoken cues, and a finger hint under the key — not crowded drills meant for older students.",
    sections: [
      {
        heading: "A gentle path into typing",
        body: "Lesson 1 focuses on F and J. Lesson 2 adds the space bar. Later lessons introduce new keys while a few finished keys visit for review. Wrong presses never jump the child ahead.",
      },
      {
        heading: "Visual + voice support",
        body: "Pictures that start with the letter (Fish for F) appear before typing. Friendly local device voices can name the picture and ask for the key without sending the child’s name to cloud TTS when local-only mode is on.",
      },
      {
        heading: "Progress that stays private",
        body: "Stars and completed lessons stay in the browser on this device. Parents can reset progress anytime. Nothing requires an account.",
      },
    ],
    keywords: [
      "learn to type for kids",
      "learn to type ages 4-8",
      "beginner typing for children",
      "kids keyboard lessons",
    ],
    faqs: [
      {
        q: "Can a 4-year-old learn to type here?",
        a: "Yes, if they can recognize a few letters. The app shows one giant letter at a time with picture support.",
      },
      {
        q: "Is this full touch typing?",
        a: "It is early keyboard practice and letter-to-key mapping, the foundation before later speed drills.",
      },
    ],
  },
  {
    slug: "preschool-keyboard-practice",
    title: "Preschool Keyboard Practice | Kindergarten Typing for Kids",
    description:
      "Preschool and kindergarten keyboard practice with giant letters, ABC pictures, and accurate key presses. Free, calm, and ad-free.",
    h1: "Preschool keyboard practice",
    eyebrow: "Preschool · Kindergarten · ABC",
    intro:
      "Preschool keyboard practice should feel like play, not a spreadsheet. Keyboard Adventure is built for kindergarten and early learners who need ABC letter recognition tied to real keys.",
    sections: [
      {
        heading: "ABC meets the keyboard",
        body: "Each turn pairs a letter with a familiar object. Children press that key on a physical keyboard while a toy board and finger hint show where it lives.",
      },
      {
        heading: "Calm for short attention spans",
        body: "Short turns, clear success moments, and optional reduced motion keep sessions friendly for preschoolers. Parents control voice speed and camera features separately.",
      },
      {
        heading: "Classroom or home",
        body: "No student accounts to manage. Open the site, set a first name locally if you like, and start. Progress is stored only on that browser.",
      },
    ],
    keywords: [
      "preschool keyboard practice",
      "kindergarten typing games",
      "ABC typing for preschool",
      "early childhood keyboard skills",
    ],
    faqs: [
      {
        q: "Is this suitable for kindergarten?",
        a: "Yes. Kindergarten typing here means letter keys and space, not timed WPM tests.",
      },
      {
        q: "Do you need a mouse?",
        a: "A keyboard is the main tool. Clicks start lessons; typing is the skill being practiced.",
      },
    ],
  },
  {
    slug: "finger-placement-for-kids",
    title: "Finger Placement for Kids | Home Row Typing Hints",
    description:
      "Teach kids finger placement and home-row basics with on-screen finger hints, F/J bumps, and one-key-at-a-time practice.",
    h1: "Finger placement for kids",
    eyebrow: "Home row · Finger hints",
    intro:
      "Finger placement for kids starts with seeing which finger belongs on which key. Keyboard Adventure highlights the target key and shows a finger hint underneath so early typists learn home-row geography.",
    sections: [
      {
        heading: "F and J bumps matter",
        body: "Early lessons emphasize F and J — the home-row anchors with tactile bumps on real keyboards — so children can find their place without looking at every key.",
      },
      {
        heading: "Toy keyboard that matches real layouts",
        body: "Parents can lock English, German, or French layouts for the on-screen board. Hints follow that layout while correct answers still match the letter shown.",
      },
      {
        heading: "Practice without rushing",
        body: "There is no penalty timer that forces wrong guesses. Accuracy comes first; speed can grow later.",
      },
    ],
    keywords: [
      "finger placement for kids",
      "home row keys for kids",
      "finger typing for children",
      "learn home row typing kids",
    ],
    faqs: [
      {
        q: "Does it show which finger to use?",
        a: "Yes. A finger hint sits under the target key on the desktop toy keyboard.",
      },
      {
        q: "What about phones?",
        a: "Phones use a compact HUD; a physical keyboard on a computer is best for finger placement.",
      },
    ],
  },
  {
    slug: "home-row-keys-for-kids",
    title: "Home Row Keys for Kids | F and J Keyboard Practice",
    description:
      "Learn home row keys for kids with F and J first, tactile bumps, finger hints, and accurate one-key practice. Free in the browser.",
    h1: "Home row keys for kids",
    eyebrow: "F · J · Home row anchors",
    intro:
      "Home row keys for kids start with F and J — the anchors with bumps on a real keyboard. Keyboard Adventure opens there so children can plant their hands before more letters arrive.",
    sections: [
      {
        heading: "Why F and J come first",
        body: "Lesson 1 focuses on F and J so early typists feel the home-row bumps and see a finger hint under each target. That geography matters more than racing the alphabet in random order.",
      },
      {
        heading: "Then space, then new keys",
        body: "After F and J, a later lesson adds the space bar. New keys unlock in order while finished letters can visit as short review — still one giant letter on screen at a time.",
      },
      {
        heading: "Home row without adult drills",
        body: "This is not a timed WPM test. Wrong keys never skip ahead. Parents get a calm path into home-row basics that matches preschool and early elementary attention spans.",
      },
    ],
    keywords: [
      "home row keys for kids",
      "F and J keys for beginners",
      "home row typing for children",
      "learn home row kids",
    ],
    faqs: [
      {
        q: "Does Keyboard Adventure start on the home row?",
        a: "Yes. The first lesson practices F and J, the home-row keys with tactile bumps.",
      },
      {
        q: "Is this the same as full touch typing?",
        a: "It builds home-row awareness and letter-to-key mapping first. Full speed drills can come later.",
      },
    ],
  },
  {
    slug: "free-typing-practice-for-children",
    title: "Free Typing Practice for Children | No Signup, No Ads",
    description:
      "Free typing practice for children in the browser. No signup, no ads, no downloads — private progress on this device only.",
    h1: "Free typing practice for children",
    eyebrow: "No signup · No ads · No download",
    intro:
      "Parents searching for free typing practice for children often hit paywalls or ad-heavy clones. Keyboard Adventure is free to use, stores progress locally, and never puts the child’s name in URLs or SEO text.",
    sections: [
      {
        heading: "What “free” means here",
        body: "Open the site and play. There is no account wall, no in-app purchase for core lessons, and no advertising inside the product.",
      },
      {
        heading: "Privacy-minded by design",
        body: "Name and progress stay in the browser on this device only. Optional Magic Dress-Up camera stays off until a parent allows it and the child starts the mirror; tracking runs on-device.",
      },
      {
        heading: "Start in under a minute",
        body: "Enter a first name (letters and simple punctuation), tap Let’s Play, and begin with F and J. Parent settings can change layout, voice, and reset progress.",
      },
    ],
    keywords: [
      "free typing practice for children",
      "free kids typing online",
      "typing practice no signup",
      "ad free typing for kids",
    ],
    faqs: [
      {
        q: "Do I need to create an account?",
        a: "No. Everything runs in the browser without an account.",
      },
      {
        q: "Will ads interrupt my child?",
        a: "No. The product does not show ads.",
      },
    ],
  },
  {
    slug: "abc-typing-for-kids",
    title: "ABC Typing for Kids | Letter Recognition on the Keyboard",
    description:
      "ABC typing for kids: match letters to keys with pictures (Fish for F), giant targets, and accurate practice for early readers.",
    h1: "ABC typing for kids",
    eyebrow: "Letters · Sounds · Keys",
    intro:
      "ABC typing for kids bridges letter recognition and the keyboard. Each turn shows a letter and an object that starts with that letter before asking the child to find the matching key.",
    sections: [
      {
        heading: "Picture → letter → key",
        body: "The first time a letter appears, related pictures rotate (for example Fish, Frog, Flower for F). Later visits keep a clear picture while the child types that letter once per turn.",
      },
      {
        heading: "Speech that supports reading",
        body: "Voice can name the picture and ask for the key. Parents pick Friendly or Calm voices and can require local-only voices so the child’s name never goes to cloud speech services.",
      },
      {
        heading: "From ABC to more keys",
        body: "As lessons finish, new letters join the map. Review visits of “old friends” keep earlier letters warm without stuffing the screen with many targets at once.",
      },
    ],
    keywords: [
      "ABC typing for kids",
      "letter typing games",
      "alphabet keyboard practice",
      "letter recognition typing",
    ],
    faqs: [
      {
        q: "Does it teach the whole alphabet at once?",
        a: "No. It introduces keys in planned lessons so the screen stays one letter at a time.",
      },
      {
        q: "Is space included?",
        a: "Yes. A later lesson practices the space bar with F and J.",
      },
    ],
  },
  {
    slug: "parents",
    title: "Parents Guide | Keyboard Adventure Typing for Kids",
    description:
      "Parent guide for Keyboard Adventure: ages, privacy, keyboard layouts, voice settings, Magic Mirror camera rules, and how lessons unlock.",
    h1: "Parents guide to Keyboard Adventure",
    eyebrow: "Settings · Privacy · Lessons",
    intro:
      "This parents guide explains how Keyboard Adventure teaches typing for kids, what stays on the device, and which settings matter before you hand over the keyboard.",
    sections: [
      {
        heading: "Recommended setup",
        body: "Use a laptop or desktop with a real keyboard. Set the child’s first name, choose Auto or a locked layout (English, German, French), pick a local voice, and leave Magic Mirror camera off unless you want dress-up play.",
      },
      {
        heading: "How lessons unlock",
        body: "Lesson 2 unlocks after lesson 1 is finished, and so on. The map may note that old friends visit when review keys appear. Play again keeps the same opening letter while rotating review keys.",
      },
      {
        heading: "Privacy contract",
        body: "No accounts or ads. Name and progress stay in the browser. Camera frames are never uploaded. Local-only voice mode refuses cloud TTS rather than sending the child’s name away.",
      },
    ],
    keywords: [
      "keyboard adventure parents",
      "kids typing privacy",
      "parent settings typing kids",
    ],
    faqs: [...HOME_FAQS],
  },
];

export function seoPageBySlug(slug: string): SeoPage | undefined {
  return SEO_PAGES.find((page) => page.slug === slug);
}

export function absoluteUrl(path = "/"): string {
  const base = siteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function jsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: SITE_NAME,
        alternateName: [
          "Keyboard Adventure typing for kids",
          "Kids typing games Keyboard Adventure",
        ],
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${url}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "WebApplication",
        "@id": `${url}/#app`,
        name: SITE_NAME,
        applicationCategory: "EducationalApplication",
        applicationSubCategory: "Typing practice for children",
        operatingSystem: "Web Browser",
        description: SITE_DESCRIPTION,
        url,
        isAccessibleForFree: true,
        educationalUse: "Keyboard literacy",
        learningResourceType: "Game",
        teaches: [
          "Letter recognition",
          "Keyboard keys",
          "Finger placement",
          "Home row basics",
        ],
        typicalAgeRange: "4-8",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
          audienceType: "Children ages 4–8",
        },
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "HowTo",
        name: "How kids practice typing in Keyboard Adventure",
        description:
          "A child sees one letter and picture, presses the matching key, then moves to the next letter.",
        step: [
          {
            "@type": "HowToStep",
            name: "See the letter",
            text: "A giant letter and a matching picture appear on screen.",
          },
          {
            "@type": "HowToStep",
            name: "Find the key",
            text: "The child uses the physical keyboard; a finger hint shows where the key lives.",
          },
          {
            "@type": "HowToStep",
            name: "Press the correct key",
            text: "Wrong keys never skip ahead. A correct key celebrates, then the next letter is prepared.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: HOME_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function seoPageJsonLd(page: SeoPage) {
  const url = absoluteUrl(`/${page.slug}`);
  const home = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${home}/#website` },
        about: { "@id": `${home}/#app` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: home,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.h1,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
