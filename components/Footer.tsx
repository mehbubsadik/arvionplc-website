import Image from "next/image";
import Link from "next/link";
import { company, concerns, nav } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-3">
        <div>
          <Image
            src="/brand/arvion-plc-lockup-compact-on-dark.svg"
            alt={company.name}
            width={248}
            height={44}
            className="h-11 w-auto"
          />
          {company.tagline && (
            <p className="mt-3 max-w-xs text-sm text-ivory/60">{company.tagline}</p>
          )}
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
            {company.address}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-lime">Our Concerns</p>
          <ul className="mt-5 space-y-3 text-sm">
            {concerns.map((c) => (
              <li key={c.slug}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/75 transition hover:text-lime"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-lime">Company</p>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-ivory/75 transition hover:text-lime">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ivory/60">{company.phone}</p>
          {company.email && <p className="text-sm text-ivory/60">{company.email}</p>}
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-ivory/40">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
