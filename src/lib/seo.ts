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

/** Positioning line from the SEO audit — first-time little learners. */
export const SITE_TAGLINE = "Little fingers. Big adventures.";

/** Commercial title includes brand (audit §5). */
export const SITE_TITLE =
  "Free Typing Games for Kids Ages 4–8 | Keyboard Adventure";

export const SITE_DESCRIPTION =
  "Help little fingers learn the keyboard with fun letters, pictures and voice-guided practice. Free for ages 4–8, with no ads or signup.";

/** Broad + long-tail phrases for partial / small-match queries */
export const SITE_KEYWORDS = [
  "typing games for kids",
  "free typing games for kids",
  "typing practice for kids",
  "typing games without ads",
  "typing games without signup",
  "keyboard practice for preschoolers",
  "kindergarten typing games",
  "typing games for 4-year-olds",
  "typing games for 5-year-olds",
  "ABC keyboard games",
  "letter recognition typing game",
  "learn keyboard letters",
  "home row typing for kids",
  "finger placement for typing",
  "keyboard games for beginners",
  "typing for kids",
  "free typing practice for children",
  "learn to type ages 4-8",
  "preschool keyboard practice",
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
 * One primary intent per page (audit §7). Homepage owns general “typing games
 * for kids”; topic pages must not repeat the same free-game pitch.
 */
export const SEO_PAGES: SeoPage[] = [
  {
    slug: "typing-games-for-kids",
    title: "Beginner Keyboard Games for Kids | Keyboard Adventure",
    description:
      "Accuracy-first beginner keyboard games for little learners. Wrong keys never skip ahead — unlike speed races and random key games.",
    h1: "Beginner keyboard games that wait for the right key",
    eyebrow: "Accuracy before speed",
    intro:
      "Most kids typing games reward any key or race a timer. Keyboard Adventure is a beginner keyboard game built for first-time little fingers: one giant letter, one picture, and the correct key before anything moves on.",
    sections: [
      {
        heading: "How this differs from speed typing sites",
        body: "TypingClub, Typing.com, and similar platforms teach broader typing curricula. Here the job is gentler: introduce the keyboard to ages 4–8 without competitive WPM drills or crowded screens.",
      },
      {
        heading: "What makes a turn",
        body: "A matching picture appears, voice can name it when enabled, and the toy keyboard shows a finger hint. Celebrations reward correct keys; mistakes stay on the same letter.",
      },
      {
        heading: "When to use this guide",
        body: "Use this page when you want the accuracy-first beginner-game angle. For the main free play experience, start on the homepage. For privacy and no-signup details, see the free practice guide.",
      },
    ],
    keywords: [
      "beginner keyboard games for kids",
      "accuracy typing games kids",
      "keyboard games without speed test",
      "first keyboard game for children",
    ],
    faqs: [
      {
        q: "Is this a speed typing game?",
        a: "No. There is no WPM race. The lesson waits for the correct key.",
      },
      {
        q: "Who is it for?",
        a: "Children about ages 4–8 who are new to a physical keyboard.",
      },
    ],
  },
  {
    slug: "learn-to-type-for-kids",
    title: "Learn to Type for Kids Ages 4–8 | Keyboard Adventure",
    description:
      "A calm path to learn to type for kids ages 4–8: F and J first, then space, then new keys with short review visits.",
    h1: "Learn to type for kids ages 4–8",
    eyebrow: "Lesson path · Ages 4–8",
    intro:
      "Learning to type at four to eight should feel like guided play. Keyboard Adventure unlocks keys in order so early learners map letters to keys without adult drill sheets.",
    sections: [
      {
        heading: "Typing games for 4- and 5-year-olds",
        body: "If a child recognizes a few letters, they can start with one giant target and picture support. Sessions stay short; wrong keys never skip ahead.",
      },
      {
        heading: "Ages 6–8: accuracy and independence",
        body: "Older beginners still see one letter at a time, but finished keys visit as “old friends” for review while new keys unlock after earlier lessons are done.",
      },
      {
        heading: "Voice and pictures",
        body: "Optional local device voices name pictures and ask for keys. Parents can require local-only speech so names never go to cloud text-to-speech.",
      },
    ],
    keywords: [
      "learn to type for kids",
      "typing games for 4-year-olds",
      "typing games for 5-year-olds",
      "beginner typing for children",
    ],
    faqs: [
      {
        q: "Can a 4-year-old learn to type here?",
        a: "Yes, if they can recognize a few letters. The app shows one giant letter at a time with picture support.",
      },
      {
        q: "Is this full touch typing?",
        a: "It is early keyboard practice and letter-to-key mapping — the foundation before later speed drills.",
      },
    ],
  },
  {
    slug: "preschool-keyboard-practice",
    title: "Preschool & Kindergarten Keyboard Practice | Keyboard Adventure",
    description:
      "Preschool and kindergarten keyboard practice with ABC pictures, calm turns, and accurate key presses — not timed WPM tests.",
    h1: "Preschool and kindergarten keyboard practice",
    eyebrow: "Preschool · Kindergarten",
    intro:
      "Kindergarten typing games should feel like play. Keyboard Adventure ties letter recognition to real keys with short turns parents and teachers can fit into a busy day.",
    sections: [
      {
        heading: "Keyboarding activities for kindergarten",
        body: "Each turn pairs a letter with a familiar object. Children press that key while a toy board and finger hint show where it lives — useful for classroom rotation stations without student accounts.",
      },
      {
        heading: "Calm for short attention spans",
        body: "Clear success moments and optional reduced motion keep sessions friendly. Parents control voice speed and keep the optional camera feature off by default.",
      },
      {
        heading: "Home or classroom",
        body: "No roster to manage. Open the site on a shared computer, optionally set a local first name, and start. Progress stays in that browser only.",
      },
    ],
    keywords: [
      "preschool keyboard practice",
      "kindergarten typing games",
      "keyboarding activities for kindergarten",
      "keyboard practice for preschoolers",
    ],
    faqs: [
      {
        q: "Is this suitable for kindergarten?",
        a: "Yes. Kindergarten typing here means letter keys and space, not timed WPM tests.",
      },
      {
        q: "Do classrooms need accounts?",
        a: "No. Progress is device-local in the browser.",
      },
    ],
  },
  {
    slug: "finger-placement-for-kids",
    title: "Typing Finger Placement for Kids: Beginner Guide | Keyboard Adventure",
    description:
      "Beginner typing finger placement for kids: on-screen finger hints, F/J bumps, and one-key practice without rushing.",
    h1: "Typing finger placement for kids",
    eyebrow: "Finger hints · Beginner guide",
    intro:
      "Finger placement for typing starts with seeing which finger belongs on which key. Keyboard Adventure highlights the target and shows a finger hint underneath so little learners learn home-row geography.",
    sections: [
      {
        heading: "See the hint under the key",
        body: "On desktop, a finger guide sits under the target key on the toy QWERTY. That visual beats guessing across a full keyboard.",
      },
      {
        heading: "Layouts parents can lock",
        body: "English, German, or French layouts change the toy board and hints. Correct answers still match the letter shown on screen.",
      },
      {
        heading: "Accuracy first",
        body: "No penalty timer forces wrong guesses. Speed can grow later once placement feels familiar.",
      },
    ],
    keywords: [
      "finger placement for typing",
      "finger placement for kids",
      "typing finger chart kids",
      "home row finger hints",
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
    title: "Home Row Typing Practice for Kids: F and J | Keyboard Adventure",
    description:
      "Home row typing for kids starts with F and J — tactile bumps, finger hints, and accurate one-key practice.",
    h1: "Home row typing practice for kids (F and J)",
    eyebrow: "Home row · F · J",
    intro:
      "Home row typing for kids begins with F and J, the anchors with bumps on a real keyboard. Keyboard Adventure opens there so children can plant their hands before more letters arrive.",
    sections: [
      {
        heading: "Why F and J come first",
        body: "Lesson 1 focuses on those home-row keys so early typists feel the bumps and see a finger hint under each target.",
      },
      {
        heading: "Then space, then new keys",
        body: "A later lesson adds the space bar. New keys unlock in order while finished letters visit as short review — still one giant letter at a time.",
      },
      {
        heading: "Not an adult home-row drill",
        body: "Wrong keys never skip ahead. The path matches preschool and early elementary attention spans.",
      },
    ],
    keywords: [
      "home row typing for kids",
      "home row keys for kids",
      "F and J keys for beginners",
      "learn home row kids",
    ],
    faqs: [
      {
        q: "Does Keyboard Adventure start on the home row?",
        a: "Yes. The first lesson practices F and J, the home-row keys with tactile bumps.",
      },
      {
        q: "Is this full touch typing?",
        a: "It builds home-row awareness and letter-to-key mapping first.",
      },
    ],
  },
  {
    slug: "free-typing-practice-for-children",
    title: "Free Typing Practice Without Ads or Signup | Keyboard Adventure",
    description:
      "Free typing practice for children with no signup wall and no ads. Progress stays on this device; camera stays off unless a parent allows it.",
    h1: "Free typing practice without ads or signup",
    eyebrow: "Privacy · No signup · No ads",
    intro:
      "This guide is about trust: what “free” means in Keyboard Adventure, what never leaves the device, and how parent settings protect little learners. For the main play experience, use the homepage.",
    sections: [
      {
        heading: "No account wall",
        body: "Open the site and play. There is no subscription gate for core lessons and no advertising inside the product.",
      },
      {
        heading: "Device-local progress",
        body: "Name and progress stay in the browser on this device. Parents can reset lessons anytime. Nothing requires creating a cloud profile.",
      },
      {
        heading: "Camera and voice defaults",
        body: "Magic Dress-Up camera stays off until a parent allows it and the child starts the mirror; tracking runs on-device. Local-only voice mode refuses cloud TTS rather than sending a child’s name away.",
      },
    ],
    keywords: [
      "typing games without ads",
      "typing games without signup",
      "free typing practice for children",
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
    title: "ABC Typing Games for Kids: Learn Keyboard Letters | Keyboard Adventure",
    description:
      "ABC typing games for kids: letter recognition meets the keyboard with pictures (Fish for F), giant targets, and accurate practice.",
    h1: "ABC typing games: learn keyboard letters",
    eyebrow: "ABC · Letter recognition",
    intro:
      "ABC keyboard games bridge letter recognition and real keys. Each turn shows a letter and an object that starts with that letter before asking the child to find the matching key.",
    sections: [
      {
        heading: "Picture → letter → key",
        body: "The first time a letter appears, related pictures can rotate (Fish, Frog, Flower for F). Later visits keep a clear picture while the child types that letter once per turn.",
      },
      {
        heading: "Speech that supports reading",
        body: "Voice can name the picture and ask for the key. Parents pick Friendly or Calm voices and can require local-only voices.",
      },
      {
        heading: "From ABC to more keys",
        body: "As lessons finish, new letters join the map. Review visits keep earlier letters warm without stuffing the screen with many targets.",
      },
    ],
    keywords: [
      "ABC typing for kids",
      "ABC keyboard games",
      "letter recognition typing game",
      "learn keyboard letters",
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
    title: "Parents' Guide to Keyboard Adventure",
    description:
      "Parents' guide: ages 4–8, device-local progress, English/German/French layouts, voice settings, and Magic Mirror camera rules.",
    h1: "Parents' guide to Keyboard Adventure",
    eyebrow: "Settings · Privacy · Lessons",
    intro:
      "Hand the keyboard over with confidence. This guide covers ages, layouts, voice, camera defaults, and how lessons unlock — without putting a child’s name in URLs or SEO text.",
    sections: [
      {
        heading: "Recommended setup",
        body: "Use a laptop or desktop with a real keyboard. Set an optional local first name, choose Auto or a locked layout (English, German, French), prefer local voices, and leave Magic Mirror camera off unless you want dress-up play.",
      },
      {
        heading: "How lessons unlock",
        body: "Lesson 2 unlocks after lesson 1 is finished, and so on. Review keys may visit as “old friends.” Play again keeps the same opening letter while rotating review keys.",
      },
      {
        heading: "Privacy contract",
        body: "No accounts or ads. Name and progress stay in the browser. Camera frames are never uploaded. See the full privacy page for a plain-language summary.",
      },
    ],
    keywords: [
      "keyboard adventure parents",
      "kids typing privacy",
      "parent settings typing kids",
    ],
    faqs: [...HOME_FAQS],
  },
  {
    slug: "privacy",
    title: "Privacy | Keyboard Adventure for Kids",
    description:
      "How Keyboard Adventure handles children’s privacy: device-local progress, optional local nickname, camera off by default, no ads.",
    h1: "Privacy for little learners",
    eyebrow: "Child privacy · Trust",
    intro:
      "Keyboard Adventure is built for children ages 4–8. Progress and an optional first name stay on this device. There are no accounts and no ads in the product.",
    sections: [
      {
        heading: "What stays on the device",
        body: "Lesson progress, stars, and an optional first name are stored in the browser on this computer or tablet. They are not uploaded to a Keyboard Adventure account — there is no account system.",
      },
      {
        heading: "Camera and Magic Dress-Up",
        body: "Camera access is off by default. A parent must allow Magic Mirror camera in settings, and the child must start the mirror. Face tracking runs on-device; frames are not recorded or uploaded by the app.",
      },
      {
        heading: "Voice",
        body: "Parents can require local-only system voices. When that setting is on, the app stays silent rather than sending speech — including a child’s name — to cloud text-to-speech.",
      },
      {
        heading: "Analytics",
        body: "Optional Vercel Web Analytics may record anonymous page views. It does not include the child’s name. Do not add advertising pixels to this product.",
      },
    ],
    keywords: [
      "keyboard adventure privacy",
      "kids typing game privacy",
      "COPPA mindful typing game",
    ],
    faqs: [
      {
        q: "Is a real name required?",
        a: "No. A first name is optional local text for spoken encouragement. You can use a nickname.",
      },
      {
        q: "Are there ads or trackers for advertising?",
        a: "No advertising is shown in the product, and we do not add ad pixels for marketing measurement.",
      },
    ],
  },
  {
    slug: "about",
    title: "About Keyboard Adventure | Typing for Little Learners",
    description:
      "Why Keyboard Adventure exists: a joyful first step into typing for ages 4–8 — accuracy before speed, pictures, and privacy-conscious design.",
    h1: "About Keyboard Adventure",
    eyebrow: "Little fingers. Big adventures.",
    intro:
      "Little fingers. Big adventures. Keyboard Adventure is a free browser game that introduces the keyboard one letter at a time for children about ages 4–8.",
    sections: [
      {
        heading: "Designed for little learners",
        body: "Giant letters, picture cues, and optional voice keep the screen calm. Wrong keys never skip ahead, so muscle memory builds on the right key.",
      },
      {
        heading: "Accuracy before speed",
        body: "We do not compete with adult WPM trainers. The product is a gentle introduction for first-time keyboard users at home or in early classrooms.",
      },
      {
        heading: "Privacy-conscious by default",
        body: "No accounts, no ads, device-local progress, camera off until a parent allows it. See Privacy for details.",
      },
    ],
    keywords: [
      "about keyboard adventure",
      "kids typing game story",
      "first keyboard learning",
    ],
    faqs: [
      {
        q: "Is Keyboard Adventure free?",
        a: "Yes. Core lessons are free in the browser with no signup wall.",
      },
      {
        q: "Which layouts are supported?",
        a: "Parents can use Auto, English, German, or French for the toy keyboard and finger hints.",
      },
    ],
  },
  {
    slug: "teachers",
    title: "Teachers' Guide | Keyboard Adventure Classroom Use",
    description:
      "Use Keyboard Adventure in kindergarten and early elementary: no student accounts, calm turns, accuracy-first keyboard practice.",
    h1: "Teachers' guide for classroom keyboard practice",
    eyebrow: "Classroom · Kindergarten · Homeschool",
    intro:
      "Keyboard Adventure works on shared computers without a student roster. Short accuracy-first turns fit rotation stations and homeschool keyboarding activities.",
    sections: [
      {
        heading: "No accounts to manage",
        body: "Open the site, optionally set a local display name, and start. Progress stays in that browser — useful for lab machines you wipe between classes.",
      },
      {
        heading: "What children practice",
        body: "Letter-to-key mapping with pictures, home-row F and J, space bar, and finger hints on desktop. Not a timed typing test.",
      },
      {
        heading: "Suggested use",
        body: "Five to ten minutes per child, physical keyboards preferred, Magic Dress-Up camera left off unless you explicitly want it for a supervised activity.",
      },
    ],
    keywords: [
      "keyboarding activities for kindergarten",
      "typing practice for homeschool",
      "classroom typing games kids",
      "teachers keyboard adventure",
    ],
    faqs: [
      {
        q: "Can a whole class share one computer?",
        a: "Yes. Progress is local to the browser; reset from parent settings between students if needed.",
      },
      {
        q: "Do you sell school licenses?",
        a: "Core play is free in the browser. There is no separate school signup product today.",
      },
    ],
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
