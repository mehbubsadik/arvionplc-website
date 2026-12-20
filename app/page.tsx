import Link from "next/link";
import Reveal from "@/components/Reveal";
import { company, concerns, leadership, sectors } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-ink text-ivory">
        <div className="pointer-events-none absolute -right-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-indigo opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-lime/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-40">
          <h1 className="font-display max-w-4xl text-6xl leading-[0.95] md:text-8xl">
            {company.name},
            <br />
            built to <span className="text-lime">last</span>.
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-ivory/70">
            {company.name} is the holding company behind a growing group of businesses
            across marketing, retail, and printing &amp; packaging.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/concerns/"
              className="rounded-full bg-lime px-7 py-3.5 text-sm font-medium text-ink transition hover:brightness-95"
            >
              Our concerns
            </Link>
            <Link
              href="/contact/"
              className="rounded-full border border-white/25 px-7 py-3.5 text-sm text-ivory transition hover:border-lime hover:text-lime"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-indigo">About</p>
          <h2 className="font-display mt-6 max-w-3xl text-5xl leading-tight md:text-6xl">
            One standard of work, carried across every <span className="marker">venture</span>.
          </h2>
        </Reveal>
        <Reveal delay={120} className="mt-10 grid gap-10 md:grid-cols-2">
          <p className="leading-relaxed text-ink/70">
            {company.name} brings its concerns together under one roof. Each business
            keeps its own identity and its own team. What they share is the discipline
            behind the work, a single quality bar and a long-term view.
          </p>
          <p className="leading-relaxed text-ink/70">
            New ventures join the group when they are ready, not before. The aim does
            not change: build businesses that earn trust and keep it.
          </p>
        </Reveal>
      </section>

      {/* CONCERNS */}
      <section className="bg-ink py-32 text-ivory">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-lime">Our Concerns</p>
            <h2 className="font-display mt-6 text-5xl md:text-6xl">The group</h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {concerns.map((c, i) => (
              <Reveal key={c.slug} delay={i * 100}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur transition hover:border-lime/60 hover:bg-white/[0.07]"
                >
                  {c.preview && (
                    <div className="aspect-[12/5] w-full overflow-hidden border-b border-white/10 bg-ink">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.preview}
                        alt={`${c.name} website preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-8">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-lime">{c.sector}</p>
                      <h3 className="font-display mt-6 text-4xl">{c.name}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-ivory/65">{c.blurb}</p>
                    </div>
                    <p className="mt-10 text-sm text-ivory/80 transition group-hover:text-lime">
                      {c.status === "soon" ? "Coming soon" : "Visit website"} →
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="mx-auto max-w-6xl px-6 py-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-indigo">Sectors</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {sectors.map((s) => (
              <span
                key={s}
                className="rounded-full border border-ink/15 px-6 py-3 text-sm text-ink/80"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className="bg-indigo py-32 text-ivory">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-lime">Leadership</p>
            <h2 className="font-display mt-6 text-5xl md:text-6xl">Leading the group</h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {leadership.map((p) => (
              <Reveal key={p.name}>
                <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-ink/40">
                  {p.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.photo} alt={p.name} className="h-full w-full object-cover" />
                  )}
                </div>
                <p className="font-display mt-6 text-3xl">{p.name}</p>
                <p className="mt-1 text-sm text-lime">{p.role}</p>
                {p.bio && <p className="mt-4 text-sm leading-relaxed text-ivory/70">{p.bio}</p>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
