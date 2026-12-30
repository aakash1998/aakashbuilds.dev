export const LINKS = {
  linkedin: "https://www.linkedin.com/in/aakashpatel05",
  github: "https://github.com/aakash1998",
  email: "aakash98.pt@gmail.com",
  // Paid Career Strategy Call on Cal.com (40 min, payment required
  // at booking). Embed code supplied by Aakash 2026-12-29.
  booking: "https://cal.com/aakash-patel-mbdfxm/career-strategy-call",
};

// Attribution for outbound clicks (Cal.com, LinkedIn). No analytics
// service is configured on the site; UTM keeps clicks attributable
// in Cal.com / LinkedIn without adding any script.
const UTM = "utm_source=aakashbuilds.dev";
export function outbound(url: string): string {
  return url + (url.includes("?") ? "&" : "?") + UTM;
}
