/** Site-wide settings. Booking defaults to Luka's Calendly; NEXT_PUBLIC_BOOKING_URL overrides it. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/luka-bartulovic-ap13/30min";
export const BOOKING_EXTERNAL = BOOKING_URL.startsWith("http");
export const EMAIL = "projects@ap13.dev";
/** e.g. "Taking 2 projects · Q1 2027". Leave empty to hide the nav chip. */
export const AVAILABILITY = process.env.NEXT_PUBLIC_AVAILABILITY || "";
/** e.g. "€4,900". Null shows "fixed price, quoted on the call". */
export const PILOT_PRICE: string | null = process.env.NEXT_PUBLIC_PILOT_PRICE || null;
