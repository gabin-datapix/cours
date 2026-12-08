export const PHONE_DISPLAY = "06 18 53 00 70";
export const TEL = "tel:+33618530070";

export function whatsapp(text: string) {
  return `https://wa.me/33618530070?text=${encodeURIComponent(text)}`;
}
