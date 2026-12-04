// Public contact details are independent from admin authentication.
export const CONTACT_EMAIL = "kpsen2004@gmail.com";
export function contactEmail(value) {
  // A saved value (including an intentionally empty one) always wins.
  return value == null ? CONTACT_EMAIL : String(value).trim();
}
