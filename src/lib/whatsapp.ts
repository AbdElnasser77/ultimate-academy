import { site } from "@/config/site";

/** Opens a WhatsApp chat with the academy, with `text` already typed in. */
export function whatsappUrl(text: string) {
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
