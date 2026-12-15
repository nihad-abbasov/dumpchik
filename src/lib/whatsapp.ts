const CONFIGURED_WHATSAPP_NUMBER = "994775371165";

function digitsOnly(value: string | undefined) {
  return value?.replace(/\D/g, "") ?? "";
}

export const WHATSAPP_NUMBER =
  digitsOnly(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || CONFIGURED_WHATSAPP_NUMBER;

export function whatsappHref(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
