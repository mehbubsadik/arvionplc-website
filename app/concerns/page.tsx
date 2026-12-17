import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { concerns } from "@/lib/site";

export const metadata: Metadata = { title: "Our Concerns" };

export default function ConcernsPage() {
  return (
    <>
      <section className="bg-ink px-6 pb-24 pt-44 text-ivory">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-lime">Our Concerns</p>
          <h1 className="font-display mt-6 max-w-3xl text-6xl leading-none md:text-7xl">
            Every business in the group
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="divide-y divide-ink/10">
          {concerns.map((c, i) => (
            <Reveal key={c.slug} delay={i * 80}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-10 md:grid-cols-[1fr_2fr_auto] md:items-center"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-indigo">{c.sector}</p>
                  <h2 className="font-display mt-2 text-4xl">{c.name}</h2>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-ink/65">{c.blurb}</p>
                <span className="text-sm text-ink/70 transition group-hover:text-indigo">
                  {c.status === "soon" ? "Coming soon" : "Visit website"} →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
