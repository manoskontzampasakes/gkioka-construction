import { landings } from "./landing";
import { projects } from "./projects";
import { services } from "./services";

/**
 * Every public page of the site, once. The XML sitemap, the visitor sitemap and llms.txt all read from here,
 * so a new service, project or landing page appears in all three by itself.
 */
export const siteIndex = [
  {
    title: "Κύριες σελίδες",
    pages: [
      { path: "/", label: "Αρχική" },
      { path: "/ypiresies", label: "Υπηρεσίες" },
      { path: "/erga", label: "Έργα" },
      { path: "/etaireia", label: "Η Εταιρεία" },
      { path: "/epikoinonia", label: "Επικοινωνία και αίτημα προσφοράς" },
      { path: "/politiki-aporritou", label: "Πολιτική Απορρήτου" },
    ],
  },
  { title: "Ανακαινίσεις", pages: landings.map((l) => ({ path: `/${l.slug}`, label: l.label })) },
  {
    title: "Υπηρεσίες",
    pages: services
      .filter((s) => !s.href.startsWith("/ypiresies#"))
      .map((s) => ({ path: s.href.split("#")[0]!, label: s.title }))
      .filter((p, i, all) => all.findIndex((x) => x.path === p.path) === i),
  },
  { title: "Έργα", pages: projects.map((p) => ({ path: `/erga/${p.slug}`, label: p.title })) },
];
