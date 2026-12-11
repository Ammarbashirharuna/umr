import { whatsappLink } from "@/lib/contact";

/** Floating WhatsApp button. Hidden until a number is set in src/lib/site.ts. */
export default function WhatsAppButton({ label, message }: { label: string; message: string }) {
  const href = whatsappLink(message);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-brand-black shadow-[0_10px_40px_-8px_rgba(34,181,58,0.7)] transition hover:scale-105 active:scale-95 sm:bottom-[calc(2rem+env(safe-area-inset-bottom))] sm:end-8"
    >
      <span className="pulse-ring absolute inset-0 rounded-full border-2 border-brand-green" aria-hidden="true" />
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-3-.2-.31a8.2 8.2 0 1 1 6.83 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42l-.75-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.77 4.77 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.69c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
      </svg>
    </a>
  );
}
