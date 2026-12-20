import type { SocialId } from "@/data/site";

// Single-colour brand marks on a 24 × 24 grid, drawn in currentColor so they take the footer's text colour
// (the same glyphs as the enquiry-email icons in public/email/social).
const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

const GLYPHS: Record<SocialId, React.ReactNode> = {
  linkedin: (
    <>
      <circle cx="5.2" cy="5.2" r="2.3" />
      <rect x="3.1" y="8.6" width="4.2" height="12.4" />
      <path d="M9.6 8.6h4v1.8c.6-1.1 2.1-2.1 4.2-2.1 4.3 0 5 2.7 5 6.3V21h-4.2v-5.7c0-1.4-.1-3.1-2-3.1-2 0-2.4 1.5-2.4 3.1V21H9.6Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" {...line} strokeWidth="2.1" />
      <circle cx="12" cy="12" r="4.4" {...line} strokeWidth="2.1" />
      <circle cx="17.5" cy="6.5" r="1.35" />
    </>
  ),
  pinterest: (
    <>
      <path d="M9.6 21.4 12.2 10.2" {...line} strokeWidth="2.4" />
      <path d="M11.3 14.4c1 1.4 2.9 1.6 4.4.9 2.4-1.1 3.6-4.2 2.7-6.6-.9-2.5-3.7-3.9-6.6-3.5-3.5.5-5.6 3.3-5.1 6.4.2 1.1.7 1.9 1.4 2.4" {...line} strokeWidth="2.4" />
    </>
  ),
  x: (
    <path
      transform="translate(2.4 2.4) scale(.8)"
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    />
  ),
  threads: (
    <>
      <path d="M15.2 9.6v4.6c0 1.6 1 2.6 2.3 2.6 2 0 3.2-2 3.2-4.9 0-4.7-3.7-8.2-8.6-8.2-5 0-8.8 3.7-8.8 8.4s3.8 8.4 8.8 8.4c1.9 0 3.6-.5 5-1.4" {...line} strokeWidth="2.1" />
      <circle cx="11.7" cy="12.1" r="3.4" {...line} strokeWidth="2.1" />
    </>
  ),
  facebook: <path d="M13.6 21.5v-7.6h2.6l.4-3.1h-3V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H8v3.1h2.6v7.6Z" />,
  youtube: (
    <path
      fillRule="evenodd"
      d="M5.6 5.2h12.8a4 4 0 0 1 4 4v5.6a4 4 0 0 1-4 4H5.6a4 4 0 0 1-4-4V9.2a4 4 0 0 1 4-4ZM9.9 8.8v6.4l5.5-3.2Z"
    />
  ),
};

export default function SocialIcon({ id, className = "size-[18px]" }: { id: SocialId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" className={className}>
      {GLYPHS[id]}
    </svg>
  );
}
