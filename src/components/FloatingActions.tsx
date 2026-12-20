// Floating WhatsApp button, shown on every page (rendered once in the root layout).
// Opens a chat with +91 63595 62121 — the WhatsApp app on phones, WhatsApp Web / desktop elsewhere.
import { CONTACT } from "@/data/site";

const WHATSAPP_NUMBER = CONTACT.whatsapp; // +91 63595 62121
const WHATSAPP_MESSAGE = "Hello KEDONIX, I would like to enquire about your porcelain tiles and sanitaryware collections.";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/** The WhatsApp glyph (speech bubble with handset), drawn in white */
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[26px]" fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export default function FloatingActions() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KEDONIX on WhatsApp"
      title="Chat with KEDONIX on WhatsApp"
      className="fixed right-4 bottom-4 z-[60] grid size-[50px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_-4px_rgb(0_0_0/0.28)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:scale-[1.06] hover:bg-[#1DA851] hover:shadow-[0_10px_24px_-6px_rgb(0_0_0/0.32)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1DA851] motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon />
    </a>
  );
}
