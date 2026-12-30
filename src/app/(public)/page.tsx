// Imports Next.js's <Link> component so clicking internal links (like /about or /events)
// switches pages instantly without reloading the entire website from scratch.
import Link from "next/link";

// Imports the helper function getLatestPosts from src/content/index.ts.
// "@/" is a shortcut for the "src/" folder.
// getLatestPosts reads src/content/posts.json, validates it with Zod, and sorts newest first.
import { getLatestPosts } from "@/content";

// UI team: replace markup/styling. Data comes from src/content (getLatestPosts).
// "export default" tells Next.js: "This function is the main page to show when someone visits '/'."
export default function HomePage() {
  // Calls getLatestPosts(6) and stores the returned array (list) of up to 6 newest posts in "posts".
  const posts = getLatestPosts(6);

  // "return (...)" hands back the JSX (HTML-like code inside TypeScript) that React draws on screen.
  return (
    /*
     * OUTER PAGE WRAPPER <div>
     * - mx-auto             : margin-left: auto; margin-right: auto; -> centers this whole box horizontally.
     * - w-[min(86%,1320px)] : width is 86% of the screen, EXCEPT never wider than 1320px on giant monitors.
     *                         Square brackets [...] in Tailwind mean "custom/exact CSS value".
     * - py-10               : padding top & bottom = 40px (in Tailwind, 1 unit = 4px, so 10 x 4 = 40px).
     * - max-md:w-[90%]      : "max-md:" modifier = ONLY on screens SMALLER than 768px (phones).
     *                         Overrides width to 90% so phones get slightly tighter side margins.
     * - md:py-16            : "md:" modifier = on screens 768px AND WIDER (tablets/laptops/desktops).
     *                         Overrides vertical padding to 16 x 4 = 64px top & bottom.
     */
    <div className="mx-auto w-[min(86%,1320px)] py-10 max-md:w-[90%] md:py-16">
      {/*
        HERO <section> (the big top opening area)
        - flex         : turns on Flexbox so we can easily align children inside this box.
        - min-h-[72vh] : minimum height is 72% of the browser window height (vh = viewport height).
                         Keeps the hero tall and spacious, even if there's little text.
        - items-center : vertically centers the child box inside that 72vh tall area.
      */}
      <section className="flex min-h-[72vh] items-center justify-center">
        {/*
          HERO TEXT COLUMN <div> (left half on desktop, full width on phones)
          - w-full       : 100% wide on mobile phones (unprefixed classes apply to mobile first).
          - text-center  : centers all text inside on mobile phones.
          - md:w-[48%]   : on screens >= 768px, shrink width to 48% so the right 52% stays open negative space.
          - md:text-left : on screens >= 768px, switch text alignment back to left-aligned.
        */}
        <div className="w-full text-center md:w-[48%] md:text-left">
          {/*
            EYEBROW <p> (the small lead-in line right above "Aquila")
            - text-[clamp(30px,2.12vw,33px)] : fluid font size using CSS clamp(MIN, PREFERRED, MAX).
                                               Tries to be 2.12% of screen width (vw),
                                               but never smaller than 30px and never bigger than 33px.
            - font-extrabold                 : font-weight: 800 (very thick/bold).
            - tracking-[-0.025em]            : letter-spacing pulled slightly tighter (-0.025em) for a punchier look.
                                               The "-" makes it negative (closer together).
            - text-white                     : font color = pure white (#ffffff).
          */}
          <p className="text-[clamp(30px,2.12vw,33px)] font-extrabold tracking-[-0.025em] text-white">
            AWS Student Builder Group
          </p>

          {/*
            MAIN HERO TITLE <h1> ("Aquila" - there should only be one <h1> per page for SEO/accessibility)
            - font-display                           : uses --font-display from globals.css, which is mapped to Baloo 2.
            - mt-[-0.02em]                           : tiny negative margin-top to pull "Aquila" slightly closer to the eyebrow.
            - text-[clamp(84px,12.1vw,189px)]        : huge fluid size — at least 84px on phones, grows as 12.1% of
                                                       screen width, and stops growing at 189px on big monitors.
            - leading-[0.96]                         : line-height: 0.96 (tighter than 1.0) so tall display letters
                                                       don't create giant empty space above/below the word.
            - font-extrabold                         : font-weight: 800.
            - tracking-[-0.045em]                    : squeezes letters slightly closer together for that chunky logo feel.
            - text-white                             : white text color.
            - [text-shadow:0_6px_0_rgba(5,85,184,0.29)] : arbitrary CSS property [property:value].
                                                       Underscores "_" turn into spaces in Tailwind!
                                                       Meaning: text-shadow: 0px (X) 6px (Y down) 0px (blur) blue at 29% opacity.
                                                       Creates a solid cartoony shadow right underneath the letters.
            - md:-ml-[0.035em]                       : on screens >= 768px, nudge left by 0.035em (negative margin-left)
                                                       so the slanted left foot of the capital "A" visually lines up
                                                       with the straight text underneath it (optical alignment).
          */}
          <h1 className="font-display mt-[-0.02em] text-[clamp(84px,12.1vw,189px)] leading-[0.96] font-extrabold tracking-[-0.045em] text-white [text-shadow:0_6px_0_rgba(5,85,184,0.29)] md:-ml-[0.035em]">
            Aquila
          </h1>

          {/*
            GOLD ACCENT BAR <div /> (self-closing because it holds no text inside)
            - aria-hidden="true" : tells screen readers to skip this — it's purely decorative.
            - mx-auto            : centers the bar horizontally on mobile (matching text-center).
            - mt-3               : margin-top = 12px (3 x 4px) — space below "Aquila".
            - mb-5               : margin-bottom = 20px (5 x 4px) — space above the location line.
            - h-1.5              : height = 6px (1.5 x 4px) — thickness of the bar.
            - w-52               : width = 208px (52 x 4px).
            - max-w-[65%]        : never wider than 65% of its parent box (safety cap for tiny phones).
            - rounded-full       : huge border-radius so both ends become smooth semicircles (pill shape).
            - bg-[var(--gold)]   : background color using the CSS variable --gold (#ffd143) defined in globals.css.
            - md:mx-0            : on screens >= 768px, removes auto-centering (margin-left/right = 0)
                                   so it hugs the left edge with the rest of the text.
          */}
          <div
            aria-hidden="true"
            className="mx-auto mt-3 mb-5 h-1.5 w-52 max-w-[65%] rounded-full bg-[var(--gold)] md:mx-0"
          />

          {/*
            LOCATION LINE <p> (map pin icon + "USeP Obrero, Davao City")
            - flex                        : puts the <svg> icon and the text side-by-side in a row.
            - items-center                : aligns the icon and text to the same vertical centerline.
            - justify-center              : centers the whole row horizontally on mobile.
            - gap-2                       : puts 8px (2 x 4px) of space between the pin icon and the text.
            - text-[clamp(17px,1.5vw,24px)] : fluid font size between 17px (phone) and 24px (desktop).
            - font-extrabold              : font-weight: 800.
            - text-white                  : white text color.
            - md:justify-start            : on screens >= 768px, moves the row to the left ("start") edge.
          */}
          <p className="flex items-center justify-center gap-2 text-[clamp(17px,1.5vw,24px)] font-extrabold text-white md:justify-start">
            {/*
              MAP PIN ICON <svg> (inline vector icon — no icon package needed!)
              - aria-hidden="true"       : purely decorative because the text already names the location.
              - viewBox="0 0 24 24"      : internal drawing grid is 24x24 units.
              - fill="none"              : hollow icon (outline only, no solid fill).
              - stroke="currentColor"    : outline color automatically copies this element's CSS text color (text-[var(--gold)]).
              - strokeWidth="2.5"        : thickness of the outline lines.
              - strokeLinecap="round"    : makes the ends of lines rounded instead of flat/square.
              - strokeLinejoin="round"   : makes corners where two lines meet smoothly rounded.
              - h-5 w-5                  : displayed size = 20px x 20px (5 x 4px).
              - shrink-0                 : stops Flexbox from squishing this icon narrower if the text wraps on a tiny phone.
              - text-[var(--gold)]       : sets text color to --gold (#ffd143), which stroke="currentColor" picks up.
            */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0 text-[var(--gold)]"
            >
              {/* Draws the teardrop outline of the map pin. */}
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              {/* Draws the small circle hole centered at (12, 10) with radius 3. */}
              <circle cx="12" cy="10" r="3" />
            </svg>
            {/* The plain text shown right next to the pin icon */}
            USeP Obrero, Davao City
          </p>

          {/*
            PITCH PARAGRAPH <p> (short description of the group)
            - mx-auto                        : centers the paragraph block horizontally on mobile (needed because of max-w).
            - mt-4                           : margin-top = 16px (4 x 4px).
            - mb-8                           : margin-bottom = 32px (8 x 4px) — space above the buttons.
            - max-w-[26em]                   : stops lines from getting wider than 26 "M"-widths so it's easy to read.
            - text-[clamp(16px,1.36vw,22px)] : fluid font size between 16px and 22px.
            - leading-[1.55]                 : line-height is 1.55x the font size (comfortable spacing between wrapped lines).
            - font-semibold                  : font-weight: 600 (medium-bold).
            - text-white/95                  : white text at 95% opacity ("/95" is Tailwind's opacity modifier, 0-100).
            - md:mx-0                        : on screens >= 768px, turns off auto-centering so it aligns left.
          */}
          <p className="mx-auto mt-4 mb-8 max-w-[26em] text-[clamp(16px,1.36vw,22px)] leading-[1.55] font-semibold text-white/95 md:mx-0">
            Learn cloud computing, build projects, and meet fellow student
            builders at the University of Southeastern Philippines.
          </p>

          {/*
            ACTION BUTTONS ROW <div> (holds "About us" and "View events")
            - flex             : places both buttons side-by-side in a row.
            - flex-wrap        : if a phone screen is too narrow for both buttons, the second button drops neatly
                                 to the next line instead of spilling off-screen.
            - items-center     : vertically aligns both buttons with each other.
            - justify-center   : centers the buttons horizontally on mobile.
            - gap-4            : puts 16px (4 x 4px) space between the two buttons (also vertically if they wrap).
            - md:justify-start : on screens >= 768px, pushes the buttons to the left edge.
          */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            {/*
              PRIMARY BUTTON <Link href="/about"> ("About us" — solid gold pill)
              - href="/about"                             : clicking goes to src/app/(public)/about/page.tsx.
              - inline-flex                               : makes the link act like a Flexbox row that ONLY stretches
                                                            as wide as its text + icon (unlike block flex which fills the whole row).
              - items-center                              : vertically centers the text and arrow icon inside the pill.
              - gap-2                                     : 8px gap between "About us" and the arrow icon.
              - rounded-full                              : full pill-shaped rounded ends.
              - bg-[var(--gold)]                          : solid gold background (#ffd143 from globals.css).
              - px-7                                      : left & right inside padding = 28px (7 x 4px).
              - py-3.5                                    : top & bottom inside padding = 14px (3.5 x 4px).
              - text-[17px]                               : exact font size 17px.
              - font-black                                : font-weight: 900 (extra chunky/bold).
              - text-[var(--ink)]                         : dark navy text (#0a3265 from globals.css) for high contrast on gold.
              - shadow-[0_5px_0_rgba(15,93,178,0.28)]     : solid 5px downward shadow giving a slightly 3D button feel.
              - transition                                : smoothly animates changes (transform & background color).
              - duration-200                              : animation takes 200 milliseconds (0.2 seconds).
              - hover:-translate-y-0.5                    : "hover:" modifier = ONLY when mouse is over the button.
                                                            Moves button UP by 2px (-0.5 x 4px = -2px).
              - hover:bg-white                            : turns the button background white when hovered.
            */}
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-[17px] font-black text-[var(--ink)] shadow-[0_5px_0_rgba(15,93,178,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              About us
              {/*
                RIGHT ARROW ICON <svg>
                - Same stroke/currentColor setup as the pin icon above, so it inherits --ink navy color automatically.
                - h-5 w-5 : 20px x 20px.
              */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                {/* Horizontal shaft of the arrow (from x=5 to x=19 at y=12) */}
                <path d="M5 12h14" />
                {/* Pointed arrowhead on the right side */}
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            {/*
              SECONDARY BUTTON <Link href="/events"> ("View events" — outlined blue-tint pill)
              - href="/events"                        : clicking goes to src/app/(public)/events/page.tsx.
              - inline-flex, items-center, gap-2      : same pill icon+text row alignment as the button above.
              - rounded-full                          : full pill ends.
              - border-2                              : adds a 2px thick border on all 4 sides.
              - border-white                          : colors that border solid white.
              - bg-[#086bce]/30                       : background = hex color #086bce at 30% opacity ("/30").
                                                        Gives a subtle see-through dark-blue tint over the sky.
              - px-6 py-3                             : padding 24px left/right, 12px top/bottom — 2px SMALLER vertically
                                                        than the primary button's py-3.5 (14px), because border-2 adds 2px
                                                        to the top and 2px to the bottom, keeping both buttons equal height!
              - text-[17px] font-black text-white     : 17px, weight 900, white text.
              - shadow-[0_5px_0_rgba(15,93,178,0.28)] : matching 5px downward shadow.
              - transition duration-200               : smooth 200ms hover animation.
              - hover:-translate-y-0.5                : lifts up 2px on hover.
              - hover:bg-white                        : fills solid white on hover.
              - hover:text-[var(--ink)]               : flips text (and currentColor icon) to dark navy on hover
                                                        so it stays readable against the new white background!
            */}
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#086bce]/30 px-6 py-3 text-[17px] font-black text-white shadow-[0_5px_0_rgba(15,93,178,0.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[var(--ink)]"
            >
              {/*
                CALENDAR ICON <svg>
                - strokeWidth="2.2" : slightly thinner outline than the bold arrow so the small calendar details stay crisp.
                - h-5 w-5           : 20px x 20px.
              */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                {/* Left ring/binding peg at top of calendar */}
                <path d="M8 2v4" />
                {/* Right ring/binding peg at top of calendar */}
                <path d="M16 2v4" />
                {/* Rounded rectangle body of the calendar */}
                <rect width="18" height="18" x="3" y="4" rx="2" />
                {/* Horizontal line separating calendar header from days */}
                <path d="M3 10h18" />
              </svg>
              View events
            </Link>
          </div>
        </div>
      </section>

      {/*
        HIGHLIGHTS & ANNOUNCEMENTS <section> (below the hero)
        - mt-16                    : margin-top = 64px (16 x 4px) — pushes this whole section down below the hero.
        - pb-8                     : padding-bottom = 32px (8 x 4px) — breathing room above the footer.
        - aria-labelledby="updates": accessibility link tying this <section> to the <h2> with id="updates" below,
                                     so screen readers announce it as the "Highlights & announcements" region.
      */}
      <section className="mt-16 pb-8" aria-labelledby="updates">
        {/*
          SECTION HEADING <h2>
          - id="updates"                              : matches aria-labelledby="updates" on the parent <section>.
          - font-display                              : Baloo 2 font (--font-display from globals.css).
          - text-3xl                                  : font-size = 30px (1.875rem).
          - font-extrabold                            : font-weight: 800.
          - tracking-tight                            : slightly tighter letter-spacing (-0.025em).
          - text-white                                : white text.
          - [text-shadow:0_3px_0_rgba(5,85,184,0.29)] : smaller 3px blue drop shadow matching the hero title.
          - &amp;                                     : HTML escape code for the "&" symbol (good practice in JSX/HTML).
        */}
        <h2
          id="updates"
          className="text-[#ffd143] font-display text-5xl font-extrabold tracking-tight [text-shadow:0_5px_0_rgba(5,85,184,0.29)]"
        >
          Highlights &amp; announcements
        </h2>

        {/*
          POSTS CARD LIST <ul> (unordered list turned into a responsive card grid)
          - mt-6           : margin-top = 24px (6 x 4px) — gap between heading and cards.
          - grid           : turns on CSS Grid layout (defaults to 1 column wide on small phones).
          - gap-5          : puts 20px (5 x 4px) gap between cards (both rows and columns).
          - sm:grid-cols-2 : "sm:" modifier = on screens >= 640px, show 2 cards per row.
          - lg:grid-cols-3 : "lg:" modifier = on screens >= 1024px, show 3 cards per row.
        */}
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/*
            JAVASCRIPT LOOP INSIDE JSX: {posts.map((p) => (...))}
            - Curly braces {...} let you write JavaScript inside JSX.
            - .map() goes through every post object in the "posts" array (from posts.json).
            - "p" is the current post being turned into one <li> card.
          */}
          {posts.map((p) => (
            /*
              SINGLE POST CARD <li>
              - key={p.slug}                          : React REQUIRES a unique "key" on each repeated item
                                                        so it can track updates accurately.
              - rounded-[26px]                        : big soft 26px rounded corners (matching Aquila-UI's cards).
              - bg-white                              : solid white card background.
              - p-7                                   : padding = 28px (7 x 4px) on ALL four sides inside the card.
              - text-[var(--ink)]                     : dark navy text (#0a3265 from globals.css).
              - shadow-[0_7px_0_rgba(14,97,189,0.25)] : solid 7px blue shadow underneath for a playful stacked look.
            */
            <li
              key={p.slug}
              className="rounded-[26px] bg-white p-7 text-[var(--ink)] shadow-[0_7px_0_rgba(14,97,189,0.25)]"
            >
              {/*
                CONDITIONAL IMAGE RENDERING: {p.cover && (...)}
                - Because "cover" is optional in posts.json, "&&" means:
                  "ONLY render this <img> if p.cover actually has a value."
                  If a post has no cover, nothing is drawn (no broken image icon!).
              */}
              {p.cover && (
                /*
                  COVER IMAGE <img>
                  - src={p.cover}  : image URL/path from posts.json (e.g. "/images/posts/launch.webp").
                  - alt={p.title}  : fallback text for screen readers or if the image fails to load.
                  - mb-4           : margin-bottom = 16px (4 x 4px) — space between image and title.
                  - h-40           : fixed height = 160px (40 x 4px).
                  - w-full         : stretches across 100% of the card's inner width.
                  - rounded-2xl    : rounded corners = 16px.
                  - object-cover   : scales & crops the image to fill the 160px box cleanly without stretching/squishing.
                */
                <img
                  src={p.cover}
                  alt={p.title}
                  className="mb-4 h-40 w-full rounded-2xl object-cover"
                />
              )}

              {/*
                CARD TITLE <h3>
                - font-display  : Baloo 2 font.
                - text-2xl      : font-size = 24px (1.5rem).
                - leading-tight : tighter line-height (1.25) so multi-line titles stay compact.
                - font-extrabold: font-weight: 800.
                - {p.title}     : inserts the post's "title" text from src/content/posts.json.
              */}
              <h3 className="font-display text-2xl leading-tight font-extrabold">
                {p.title}
              </h3>

              {/*
                CARD SUMMARY <p>
                - mt-2            : margin-top = 8px (2 x 4px) — space below the card title.
                - text-sm         : font-size = 14px (0.875rem).
                - leading-relaxed : relaxed line-height (1.625) for easy reading.
                - text-[#395778]  : softer slate-blue color so the summary looks secondary to the dark navy title.
                - {p.excerpt}     : inserts the post's "excerpt" text from src/content/posts.json.
              */}
              <p className="mt-2 text-sm leading-relaxed text-[#395778]">
                {p.excerpt}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
