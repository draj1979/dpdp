import { Phone } from "lucide-react";

function WhatsAppMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.6 5.96L.12 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.89-11.88a11.8 11.8 0 0 0-3.48-8.44ZM12.1 21.78a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.52-5.26c0-5.46 4.45-9.9 9.91-9.9a9.83 9.83 0 0 1 7.01 2.9 9.83 9.83 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.92 9.9Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.48-1.75-1.65-2.05-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.24-.58-.5-.5-.68-.51l-.58-.01c-.2 0-.52.07-.8.37-.28.3-1.05 1.02-1.05 2.48s1.08 2.87 1.23 3.07c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.49 1.72.63.72.23 1.37.2 1.88.12.58-.09 1.77-.73 2.02-1.44.25-.72.25-1.33.17-1.45-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  );
}

export function FloatingContact() {
  return (
    <nav aria-label="Quick contact" className="floating-contact">
      <a className="floating-contact-link floating-contact-whatsapp" href="https://wa.me/917795691794" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp at 7795691794">
        <span className="floating-contact-icon"><WhatsAppMark /></span>
      </a>
      <a className="floating-contact-link floating-contact-call" href="tel:+918064345206" aria-label="Call us at 080-64345206">
        <span className="floating-contact-icon"><Phone size={19} strokeWidth={2.2} /></span>
      </a>
    </nav>
  );
}
