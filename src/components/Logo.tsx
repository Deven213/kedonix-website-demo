import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Kedonix home"
      // very narrow phones (<360px) get a slightly smaller mark so the quote button and menu still fit
      className={`t-logo shrink-0 transition-opacity hover:opacity-80 max-[359px]:text-[1.375rem] max-[359px]:tracking-[2.5px] ${light ? "text-on-dark" : "text-ink"}`}
    >
      KEDONIX
      <small className={`t-label mt-1.5 block text-xs font-semibold tracking-[0.3em] max-[359px]:text-[0.625rem] ${light ? "text-brass" : "text-accent"}`}>
        EXPORT · IMPORT
      </small>
    </Link>
  );
}
