// Public contact details are independent from admin authentication.
export const CONTACT_EMAIL = "kpsen2004@gmail.com";
export function contactEmail(value) {
  const email = String(value || "").trim();
  return !email || email.toLowerCase() === "integrativetechsolutions0725@gmail.com" ? CONTACT_EMAIL : email;
}
