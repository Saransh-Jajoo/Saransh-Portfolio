import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[1400px] flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="glass-panel w-full rounded-2xl p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
          404 / ROUTE NOT FOUND
        </p>
        <h1 className="pixel-title mt-3 text-2xl font-bold text-ink sm:text-3xl">
          SIGNAL LOST IN THE GRID.
        </h1>
        <p className="mt-3 text-sm text-muted">
          The requested path does not match an active SARANSH.EXE route.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-yellow px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#05060B] transition hover:bg-cyan"
        >
          Return to Home →
        </Link>
      </div>
    </main>
  );
}
