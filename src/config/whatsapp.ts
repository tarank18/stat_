export const WHATSAPP_CONFIG = {
  phoneNumber: '919876543210',
  brandName: 'PAPERBLOOM',
  instagramHandle: '@paperbloom.studio',
  instagramUrl: 'https://instagram.com/paperbloom.studio',
  email: 'hello@paperbloom.studio',
  studioHours: 'Mon – Sat · 10:00 AM to 7:00 PM IST',
  dispatchNote: 'Hand-packed in pastel tissue & shipped across India',
} as const;

export interface WhatsAppOrderParams {
  productName: string;
  variant: string;
  quantity: number;
  price: string;
}

export function buildProductOrderUrl({
  productName,
  variant,
  quantity,
  price,
}: WhatsAppOrderParams): string {
  const message = `Hello PAPERBLOOM!

I would love to order:

Product: ${productName}
Variant: ${variant}
Quantity: ${quantity}
Price: ${price}

Please share the ordering and delivery details.`;

  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralInquiryUrl(customMessage?: string): string {
  const message =
    customMessage ??
    `Hello PAPERBLOOM!

I visited your stationery showcase and would love to know more about ordering from your collection.`;

  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodeURIComponent(message)}`;
}
