// Shared by the client form and the API route, so rules cannot drift apart.
export type LeadErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|rediffmail|proton|icloud)\./i;
const PHONE = /^[+\d][\d\s\-()]{7,17}$/;

export function validateLead(v: Record<string, string | undefined>): LeadErrors {
  const e: LeadErrors = {};
  const s = (k: string) => (v[k] ?? "").trim();
  if (s("name").length < 2) e.name = "Enter your full name.";
  if (!EMAIL.test(s("email"))) e.email = "Enter a valid email address.";
  else if (FREE_MAIL.test(s("email"))) e.email = "Please use your business email address.";
  if (!s("company")) e.company = "Enter your company name.";
  if (!s("designation")) e.designation = "Enter your designation.";
  if (!s("industry")) e.industry = "Select your industry.";
  if (!s("size")) e.size = "Select your company size.";
  if (!s("status")) e.status = "Select your current status.";
  const digits = s("phone").replace(/\D/g, "");
  if (!PHONE.test(s("phone")) || digits.length < 8 || digits.length > 15) e.phone = "Enter a valid contact number.";
  if (s("message").length > 1500) e.message = "Please keep this under 1,500 characters.";
  if (s("consent") !== "yes") e.consent = "Please confirm consent so we can respond to your request.";
  return e;
}
