import { restaurantConfig } from "@/config/restaurant.config";
import type { ReservationFormValues } from "@/lib/validation";

export function formatReservationDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function buildReservationWhatsAppMessage(
  data: ReservationFormValues
): string {
  const lines = [
    `Hello ${restaurantConfig.name},`,
    "",
    "I would like to request a table reservation with the following details:",
    `• Name: ${data.name}`,
    `• Phone: ${data.phone}`,
    ...(data.email ? [`• Email: ${data.email}`] : []),
    `• Date: ${formatReservationDate(data.date)}`,
    `• Preferred Time: ${data.time}`,
    `• Guests: ${data.guests} ${data.guests === 1 ? "Guest" : "Guests"}`,
    ...(data.specialRequests
      ? [`• Special Requests: ${data.specialRequests}`]
      : []),
    "",
    "Kindly confirm availability. Thank you!",
  ];

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const phone = restaurantConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${restaurantConfig.name}, I would like to enquire about your menu and dining availability.`
  );
}
