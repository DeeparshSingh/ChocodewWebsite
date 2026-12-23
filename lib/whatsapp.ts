/**
 * The business WhatsApp number, in the digits-only form wa.me expects. Kept in
 * code rather than an env var: when the variable was missing on Vercel, every
 * button silently opened wa.me/undefined.
 */
const WHATSAPP_NUMBER = "919876333111";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Opens a chat with the message typed in. The visitor still presses send. */
export function openWhatsApp(message: string) {
  const url = whatsappUrl(message);
  const tab = window.open(url, "_blank");
  // Popup blocked: use this tab instead, so the enquiry is never lost.
  if (tab) tab.opener = null;
  else window.location.href = url;
}

export interface Enquiry {
  name: string;
  phone: string;
  email: string;
  company?: string;
  message: string;
}

export function enquiryText(enquiry: Enquiry, about?: string) {
  return [
    about ? `Enquiry about ${about}` : "Enquiry from chocodew.com",
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email}`,
    ...(enquiry.company ? [`Company: ${enquiry.company}`] : []),
    "",
    enquiry.message,
  ].join("\n");
}
