import Link from "next/link";
import { brand } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050812]/88 backdrop-blur-xl">
      <div className="mx-auto max-w-[1680px] px-4 py-6 sm:px-7 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="pixel-title text-sm font-bold text-yellow">
                {brand.id}
              </span>
              <span className="font-mono text-xs text-cyan">
                {`// ${brand.name.toUpperCase()}`}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-muted">
              {`${brand.contact.location} · ${brand.roleLine}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
            <a
              href={`mailto:${brand.contact.email}`}
              className="transition hover:text-cyan"
            >
              {brand.contact.email}
            </a>
            <a
              href={brand.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan"
            >
              LinkedIn ↗
            </a>
            <a
              href={brand.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-cyan"
            >
              GitHub ↗
            </a>
            <Link
              href="/resume"
              className="transition hover:text-yellow"
            >
              View Resume
            </Link>
            <a
              href={brand.contact.resumePdf}
              download="Saransh_Jajoo_Resume.pdf"
              className="text-yellow transition hover:text-cyan"
            >
              Resume PDF ↓
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
