import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex size-13 animate-rise items-center justify-center rounded-full border border-gold/60 bg-obsidian/85 text-champagne shadow-[0_0_30px_-6px_rgb(212_175_55/0.6)] backdrop-blur-md transition duration-300 [animation-delay:1.2s] hover:bg-gold hover:text-obsidian"
    >
      <MessageCircle className="size-6" strokeWidth={1.5} />
    </a>
  );
}
