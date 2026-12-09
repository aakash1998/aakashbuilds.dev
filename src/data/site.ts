export const LINKS = {
  linkedin: "https://www.linkedin.com/in/aakashpatel05",
  github: "https://github.com/aakash1998",
  email: "aakash98.pt@gmail.com",
  // Career chat booking. The short /20-min-quick-chat slug 404s;
  // this is the working event URL. Keep the CTA neutral — no
  // "free" label and no pricing on the site; the booking model
  // is under review, so the link should stay easy to swap.
  calendly: "https://calendly.com/aakash98-pt/career-clarity-20-min-quick-chat",
};

// Attribution for outbound clicks (Calendly, LinkedIn). No analytics
// service is configured on the site; UTM keeps clicks attributable
// in Calendly / LinkedIn without adding any script.
const UTM = "utm_source=aakashbuilds.dev";
export function outbound(url: string): string {
  return url + (url.includes("?") ? "&" : "?") + UTM;
}
