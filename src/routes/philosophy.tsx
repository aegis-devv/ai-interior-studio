import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, HeartHandshake, Layers, Sun, X } from "lucide-react";
import { PageIntro } from "@/components/site-shell";
import ownerPhoto from "@/assets/hero6.png";

export const Route = createFileRoute("/philosophy")({
  head: () => ({
    meta: [
      { title: "Philosophy — Inch By Inch" },
      {
        name: "description",
        content: "Meet the founder of Inch By Inch. Warm light, honest materials and homes that are easy to live in.",
      },
      { property: "og:title", content: "Philosophy — Inch By Inch" },
      {
        property: "og:description",
        content: "Our founder's promise, three design rules and a simple 3-step process.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PhilosophyPage,
});

const principles = [
  {
    n: "01",
    icon: Sun,
    title: "Light comes first",
    simple: "Warm light is what makes a house feel like home.",
    body: "Every room we build glows softly — the warm strip behind a marble TV wall, the cove light washing a living-room ceiling. We study daylight from your windows, then layer warm evening light over it, so the room feels calm from morning to night.",
  },
  {
    n: "02",
    icon: Layers,
    title: "Honest materials",
    simple: "What looks like wood should feel like wood.",
    body: "Marble with natural veins, timber you can feel under your fingers, textured walls inside gold frames. We never hide weak work under heavy polish. Real materials age gracefully — and they look richer in person than in any photograph.",
  },
  {
    n: "03",
    icon: HeartHandshake,
    title: "Beauty that works",
    simple: "Every pretty wall hides smart storage.",
    body: "Open shelves give your idols, trophies, books and plants the place of honour. Closed shutters swallow wires, remotes and daily clutter. Nothing is placed too high to reach or too delicate to touch — because a home must be lived in, not just looked at.",
  },
];

const alwaysNever = {
  always: [
    "Warm white light throughout — never harsh tube-light glare",
    "A balanced mix of stone, timber and soft texture",
    "A rightful place for pooja, family photos and plants",
    "Tough, wipeable finishes that survive kids and guests",
    "Wires concealed, switches exactly where your hand expects them",
  ],
  never: [
    "Too many colours fighting in one room",
    "Fake shine that starts peeling within a year",
    "Shelves placed where no one can reach to clean them",
    "Design so precious you are afraid to use it",
  ],
};

const steps = [
  {
    n: "Step 1",
    t: "Listen + Measure",
    d: "We visit your home over chai and learn how you live — where you sit, where the pooja sits, where the sun enters. Then we measure every inch and photograph everything.",
  },
  {
    n: "Step 2",
    t: "One Clear Design",
    d: "You receive one confident idea, not ten confusing options: plan, 3D views and real samples of timber and stone to touch. We revise until you say — yes, this is us.",
  },
  {
    n: "Step 3",
    t: "Build + Stay",
    d: "Our team builds inch by inch with sharp finishing — aligned edges, clean joints, perfect light lines. After handover, one call is enough if anything ever needs attention.",
  },
];

function PhilosophyPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our philosophy"
        title={
          <>
            Simple rooms.
            <br />
            <span className="italic text-primary">Warm homes.</span>
          </>
        }
      >
        A beautiful room should be easy to live in. We design homes that feel calm, work hard
        every day, and tell your family&apos;s story — inch by inch.
      </PageIntro>

      {/* ---- Founder FIRST ---- */}
      <section className="px-5 pb-16 sm:px-10 lg:px-12 lg:pb-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-muted/60 lg:grid-cols-12">
          {/* Portrait */}
          <div className="relative p-4 sm:p-6 lg:col-span-5 lg:p-8">
            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img
                src={ownerPhoto}
                alt="Founder of Inch By Inch"
                width={816}
                height={1020}
                fetchPriority="high"
                className="aspect-[3/4] w-full object-cover object-top sm:aspect-[16/10] sm:object-center lg:aspect-[4/5] lg:h-full lg:min-h-[600px] lg:object-top"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-background/90 py-2 pl-2 pr-4 backdrop-blur">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary font-display text-sm italic text-white">
                  i
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                  Founder · Inch By Inch
                </span>
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="flex flex-col justify-center p-6 pt-2 sm:p-10 lg:col-span-7 lg:p-14">
            <p className="text-label text-primary">Meet the founder</p>
            <h2 className="mt-4 font-display text-[2.1rem] font-light leading-[1.08] sm:text-5xl sm:leading-[1.05] lg:text-6xl">
              “I design homes my own mother{" "}
              <span className="italic text-primary">can use with ease.”</span>
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-muted-foreground">
              Good design should never get in your way. For over a decade I have shaped homes
              across Bengal — from serene TV walls in veined marble and warm timber, to golden
              living rooms where a family&apos;s gods, books and trophies take pride of place
              on glowing shelves.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-8 text-muted-foreground">
              Some clients ask for quiet minimalism. Others want walls that tell a story — an
              Egyptian art wall full of history, a gallery of gold-framed textures. My promise
              stays the same either way: warm light, honest materials, and storage that hides
              the clutter, so your home looks beautiful long after the photographs are taken.
            </p>
            <p className="mt-6 border-l-2 border-primary pl-4 text-sm font-bold uppercase tracking-[0.16em]">
              — Founder, Inch By Inch
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/work"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-background transition-colors hover:bg-primary hover:text-white"
              >
                See the work
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary"
              >
                Talk to me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 3 principles ---- */}
      <section className="px-5 pb-16 sm:px-10 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl font-light leading-none sm:text-6xl">
              Three rules <span className="italic text-primary">we never break.</span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Everything above — every glowing wall and golden shelf — follows these three rules.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <article
                key={p.n}
                className="flex flex-col rounded-3xl border border-border bg-background p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-foreground text-background">
                    <p.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="font-display text-lg italic text-primary">{p.n}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-light leading-tight sm:text-[1.75rem]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm font-bold text-primary">{p.simple}</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Always / Never ---- */}
      <section className="px-5 pb-16 sm:px-10 lg:px-12 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-foreground p-6 text-background sm:p-10">
            <p className="text-label text-primary">What we always do</p>
            <h3 className="mt-3 font-display text-3xl font-light sm:text-4xl">Simple things, done properly.</h3>
            <ul className="mt-7 space-y-4">
              {alwaysNever.always.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 rounded-2xl bg-background/5 p-4 text-[14px] leading-relaxed"
                >
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-10">
            <p className="text-label text-primary">What we never do</p>
            <h3 className="mt-3 font-display text-3xl font-light sm:text-4xl">
              No show-off design.
            </h3>
            <ul className="mt-7 space-y-4">
              {alwaysNever.never.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 rounded-2xl bg-background p-4 text-[14px] leading-relaxed text-muted-foreground"
                >
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl bg-primary/10 p-4 text-sm leading-relaxed">
              One easy test: if your children, parents and guests cannot use it comfortably — we
              will not build it.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Process + stats (dark) ---- */}
      <section className="bg-foreground px-5 py-16 text-background sm:px-10 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-label text-primary">How we work · 3 easy steps</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.02] sm:text-6xl">
            From first chai <span className="italic text-primary">to final key.</span>
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div
                key={s.t}
                className="relative rounded-3xl border border-background/10 bg-background/[0.04] p-6 sm:p-8"
              >
                <p className="text-label text-primary">{s.n}</p>
                <p className="mt-3 font-display text-3xl font-light">
                  <span className="mr-2 text-background/30">{i + 1}.</span>
                  {s.t}
                </p>
                <p className="mt-4 text-sm leading-7 text-background/65">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-background/15 pt-10 sm:grid-cols-4">
            {[
              ["10+", "years of practice"],
              ["50+", "happy households"],
              ["31", "signature walls built"],
              ["100%", "after-handover support"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-4xl text-primary sm:text-5xl">{v}</p>
                <p className="mt-2 text-label text-background/55">{l}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 rounded-3xl bg-primary p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="font-display text-2xl font-light leading-snug sm:text-3xl">
              Like calm, warm and practical? Let&apos;s see your room.
            </p>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition-transform hover:scale-[1.02]"
            >
              Book a free visit <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
