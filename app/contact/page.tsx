import type { Metadata } from "next";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink px-6 pb-24 pt-44 text-ivory">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-lime">Contact</p>
          <h1 className="font-display mt-6 max-w-3xl text-6xl leading-none md:text-7xl">
            Let us talk
          </h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-indigo">Address</p>
          <p className="mt-4 leading-relaxed text-ink/75">{company.address}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-indigo">Phone</p>
          <a
            href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
            className="mt-4 block text-ink/75 transition hover:text-indigo"
          >
            {company.phone}
          </a>
        </div>
        {company.email && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-indigo">Email</p>
            <a
              href={`mailto:${company.email}`}
              className="mt-4 block text-ink/75 transition hover:text-indigo"
            >
              {company.email}
            </a>
          </div>
        )}
      </section>
    </>
  );
}
