import { company } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { homeFaqs } from "@/components/home/HomeFAQ";

/** Plain-text summary of the site for AI assistants (llmstxt.org convention). */
export const dynamic = "force-static";

export function GET() {
  const u = company.siteUrl;
  const pageOf = (href: string) => `${u}${href}`;
  const body = [
    `# ${company.name}`,
    "",
    `> ${company.aboutShort}`,
    "",
    `Έδρα: ${company.address}. Τηλέφωνο: ${company.phone}. Email: ${company.email}.`,
    `Ωράριο: ${company.hours.map((h) => `${h.days} ${h.time}`).join(", ")}.`,
    `Αίτημα προσφοράς: ${u}/epikoinonia`,
    "",
    "## Υπηρεσίες",
    "",
    ...services.map((s) => `- [${s.title}](${pageOf(s.href)}): ${s.overview ?? s.summary}`),
    "",
    "## Έργα",
    "",
    ...projects.map((p) => `- [${p.title}](${u}/erga/${p.slug}): ${p.categoryLabel}, ${p.year}`),
    "",
    "## Συχνές ερωτήσεις",
    "",
    ...homeFaqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Σελίδες",
    "",
    `- [Η Εταιρεία](${u}/etaireia)`,
    `- [Υπηρεσίες](${u}/ypiresies)`,
    `- [Έργα](${u}/erga)`,
    `- [Επικοινωνία](${u}/epikoinonia)`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
