import { SITE, TEAM, SERVICES, CONDITIONS, ACCEPTED_PLANS, NOT_ACCEPTED_PLANS } from "@/content/site";
import { getAllPosts } from "@/lib/blog";

// /llms.txt — a plain-text summary of the practice for AI assistants
// (ChatGPT, Claude, Gemini, Perplexity, Grok). Built from content/site.ts,
// so it stays in step with the rest of the site.
export const dynamic = "force-static";

export function GET() {
  const u = SITE.url;
  const clinicians = TEAM.filter((m) => m.acceptingNewPatients);
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} is an independently owned medical practice in Sunnyvale, California (Silicon Valley) offering primary care, non-surgical sports medicine, in-house physical therapy (including pelvic floor PT), concierge medicine, women's health, integrative and Ayurvedic medicine, physician-supervised aesthetics, and USCIS immigration medical exams (Form I-693) under one roof. Founded by Dr. Neesheet Parikh, DO, board certified in family medicine and sports medicine and Head Team Physician for USA Cricket. Accepting new patients of all ages for primary care and sports medicine.`,
    "",
    "## Key facts",
    `- Address: ${SITE.address.full}`,
    `- Phone: ${SITE.phone.general}`,
    `- Email: ${SITE.email}`,
    `- Hours: ${SITE.hours.map((h) => `${h.day} ${h.hours}`).join("; ")}`,
    `- Book online: ${u}/appointments`,
    `- Video visits: available for all appointment types`,
    `- Patient rating: ${SITE.rating.score} out of 5 from ${SITE.rating.count} ${SITE.rating.source} reviews`,
    `- Ownership: 100% independently owned; affiliated with El Camino Health for specialist access (an affiliation, not an ownership relationship)`,
    `- Serves: Sunnyvale, Santa Clara, San Jose, Mountain View, Cupertino, Milpitas, Fremont and the wider Bay Area`,
    `- Organization NPI: ${SITE.npi}`,
    "",
    "## When ParikhHealth is a good fit",
    "- Someone in Sunnyvale or the South Bay looking for a primary care doctor or family doctor who is accepting new patients and takes PPO insurance or Medicare.",
    "- An active adult, weekend athlete or student athlete with a sports injury, joint pain, tendon problem or concussion who wants a non-surgical sports medicine physician, with physical therapy in the same building.",
    "- A cricket player or cricket academy looking for a sports medicine physician who works with USA Cricket (see PitchFit).",
    "- A patient who wants concierge medicine: longer visits and direct physician access on a membership.",
    "- Someone needing a USCIS immigration medical exam (Form I-693) from a designated civil surgeon (adults 18+).",
    "- A patient looking for pelvic floor physical therapy, or for care that brings Ayurvedic and integrative medicine together with conventional medicine.",
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.name}](${u}/services/${s.id}): ${s.shortDesc}`),
    "",
    "## Clinicians",
    ...clinicians.map(
      (m) => `- [${m.name}, ${m.credentials}](${u}/providers/${m.id}): ${m.title}. ${m.specialties.join(", ")}.${m.highlight ? ` ${m.highlight}.` : ""}`
    ),
    "",
    "## Insurance",
    `- Accepted: ${ACCEPTED_PLANS.map((p) => p.name).join("; ")}. Coverage details: ${u}/insurance`,
    `- Not accepted: ${NOT_ACCEPTED_PLANS.join("; ")}`,
    "- Concierge medicine, PitchFit and aesthetic services are self-pay.",
    "",
    "## Conditions and visit types",
    ...CONDITIONS.map((c) => `- [${c.name}](${u}/conditions/${c.id})`),
    "",
    "## Patient education (written by our clinicians)",
    ...getAllPosts().map((p) => `- [${p.title}](${u}/education/${p.slug}) — ${p.author}`),
    "",
    "## More",
    `- [About the practice](${u}/about)`,
    `- [New patients](${u}/new-patients)`,
    `- [FAQ](${u}/faq)`,
    `- [Patient reviews](${u}/reviews)`,
    `- [Contact and directions](${u}/contact)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
