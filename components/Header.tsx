import Image from "next/image";
import Link from "next/link";
import { company, nav } from "@/lib/site";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-5xl items-center justify-between rounded-full border border-white/15 bg-ink/70 px-6 py-3 text-ivory backdrop-blur-xl">
        <Link href="/" aria-label={`${company.name} home`} className="flex items-center">
          <Image
            src="/brand/arvion-plc-lockup-compact-on-dark.svg"
            alt={company.name}
            width={158}
            height={28}
            priority
            className="h-7 w-auto"
          />
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-ivory/75 transition hover:text-lime"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact/"
          className="rounded-full bg-lime px-5 py-2 text-sm font-medium text-ink transition hover:brightness-95"
        >
          Get in touch
        </Link>
      </div>
    </header>
  );
}
