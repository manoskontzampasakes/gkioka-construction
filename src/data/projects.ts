import type { ServiceSlug } from "./services";
import { photo } from "./photos";

export type ProjectSegment = "katoikies" | "epaggelmatikoi" | "eidikes" | "alla";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  scope: string[];
  category: ServiceSlug;
  categoryLabel: string;
  segment: ProjectSegment;
  isDemo?: false;
  location?: string;
  coverImage: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  /** Ids into the photo catalogue (src/data/photos.ts), in display order. */
  photoIds: string[];
  beforeAfter?: {
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  };
};

/**
 * Real work, grouped by the day the photos were taken.
 * Titles describe what the photos show. Client names and locations are not published.
 * TODO (owner): add location / description where the client agrees.
 */
function build(p: {
  slug: string;
  title: string;
  category: ServiceSlug;
  categoryLabel: string;
  segment: ProjectSegment;
  photos: string[];
  scope: string[];
}): Project {
  const [cover, ...rest] = p.photos.map(photo);
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    categoryLabel: p.categoryLabel,
    segment: p.segment,
    scope: p.scope,
    summary: `${p.title}: ${p.scope.join(", ")}.`,
    description: "Φωτογραφίες από δικό μας έργο. Τα στοιχεία του πελάτη και η τοποθεσία δεν δημοσιεύονται.",
    coverImage: cover.src,
    coverAlt: cover.alt,
    gallery: [cover, ...rest].map((x) => ({ src: x.src, alt: x.alt })),
    photoIds: p.photos,
  };
}

export const projects: Project[] = [
  build({
    slug: "grafeia-neo-ktirio",
    title: "Χώροι γραφείων με γυάλινα χωρίσματα",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["stair-elevator-lobby", "glass-partition-corridor", "meeting-room"],
    scope: ["Γραμμικός φωτισμός οροφής", "Γυάλινα χωρίσματα σε μαύρο πλαίσιο", "Αίθουσα συσκέψεων"],
  }),
  build({
    slug: "ektheseakos-xoros-grafeia",
    title: "Επαγγελματικός χώρος και γραφεία",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "epaggelmatikoi",
    photos: ["showroom-mezzanine", "office-reception"],
    scope: ["Γυάλινο κιγκλίδωμα", "Γυαλιστερό ανοιχτόχρωμο δάπεδο", "Χώρος γραφείων με σκούρα οροφή"],
  }),
  build({
    slug: "katastima-grammikos-fotismos",
    title: "Χώροι με γραμμικό φωτισμό και μαύρα κουφώματα",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-linear-lighting", "steel-glass-partition"],
    scope: ["Λευκή οροφή με ράγες φωτισμού", "Μαύρα κουφώματα με γυαλί", "Τοίχος με όψη βράχου"],
  }),
  build({
    slug: "xira-domisi-se-exelixi",
    title: "Ξηρά δόμηση σε εξέλιξη",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "eidikes",
    photos: ["team-drywall-site", "drywall-framing-worker", "ceiling-ducts-framing", "drywall-partitions", "black-ceiling-linear-led"],
    scope: ["Μεταλλικοί σκελετοί τοίχων και οροφών", "Τοίχοι και οροφές από γυψοσανίδα", "Μαύρη οροφή με λευκές γραμμές"],
  }),
  build({
    slug: "opsi-polykatoikias",
    title: "Εργασίες όψης πολυκατοικίας",
    category: "ikriomata",
    categoryLabel: "Ικριώματα",
    segment: "katoikies",
    photos: ["facade-scaffolding"],
    scope: ["Σκαλωσιές σε δύο πλευρές", "Προστατευτικό δίχτυ"],
  }),
  build({
    slug: "nees-katoikies",
    title: "Κατοικίες με λευκές όψεις",
    category: "eidikes-ypiresies",
    categoryLabel: "Κατασκευές",
    segment: "katoikies",
    photos: ["house-sea-exterior", "house-hillside"],
    scope: ["Λευκές όψεις", "Πέτρινοι μαντρότοιχοι"],
  }),
  build({
    slug: "paradosiaki-katoikia",
    title: "Καθιστικό με τζάκι και τοίχο σε όψη πέτρας",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["traditional-living", "stone-wall-living"],
    scope: ["Σκούρος τοίχος με όψη πέτρας", "Τζάκι σε γκρι τόνο", "Γκρι δάπεδο σε ενιαίο τόνο"],
  }),
  build({
    slug: "mpania-xtistes-kataskeves",
    title: "Μπάνια με χτιστές κατασκευές",
    category: "ydravlikes-egkatastaseis",
    categoryLabel: "Υδραυλικά & μπάνια",
    segment: "katoikies",
    photos: ["bathroom-built-tub", "shower-curved-wall", "bathroom-built-basin", "bathroom-led-mirror"],
    scope: ["Χτιστή βάση μπανιέρας, ντουζιέρα και πάγκοι", "Τοίχοι και δάπεδα σε γκρι τόνους", "Φωτιζόμενος καθρέφτης"],
  }),
  build({
    slug: "marmaro-kai-orofes",
    title: "Επενδύσεις με νερά μαρμάρου και γυαλιστερές οροφές",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["marble-cladding", "ceiling-lacquer-cove", "ceiling-lacquer-detail"],
    scope: ["Τοίχοι και δάπεδο με νερά μαρμάρου", "Οροφή με γυαλιστερό τελείωμα", "Κρυφός φωτισμός"],
  }),
  build({
    slug: "salonia-epixrismata",
    title: "Χώροι με διακοσμητικούς τοίχους και ψευδοροφές",
    category: "chromatismoi",
    categoryLabel: "Χρωματισμοί",
    segment: "katoikies",
    photos: ["living-room-ceiling-cove", "venetian-plaster-dining", "living-fireplace-marble", "lounge-gypsum-ceiling"],
    scope: ["Διακοσμητικά τελειώματα τοίχων", "Ψευδοροφές με κρυφό φωτισμό", "Τζάκι με διακοσμητικό τελείωμα"],
  }),
  build({
    slug: "kouzina-kai-saloni",
    title: "Κουζίνες και χώρος με τζάκι",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "katoikies",
    photos: ["kitchen-stone-wall", "kitchen-install-progress", "living-room-progress"],
    scope: ["Πέτρινος τοίχος", "Καμπύλες και κυκλικές οροφές", "Τοποθέτηση κουζίνας"],
  }),
  build({
    slug: "eisodos-marmaro",
    title: "Χώρος με επένδυση σε όψη μαρμάρου",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    // The photo does not show what kind of space this is, so it is listed only under "all".
    segment: "alla",
    photos: ["lobby-marble-lounge"],
    scope: ["Τοίχος με όψη μαρμάρου", "Τοίχος με καθρέφτες", "Κρυφός φωτισμός οροφής"],
  }),
  build({
    slug: "aithousa-se-ergasies",
    title: "Μεγάλη αίθουσα σε εργασίες",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-hall-progress"],
    scope: ["Σκελετός ψευδοροφής", "Προστασία στις κολόνες"],
  }),
  build({
    slug: "taratsa-xtistos-kanapes",
    title: "Εξωτερικός χώρος με χτιστό καναπέ",
    category: "eidikes-kataskeves",
    categoryLabel: "Ειδικές κατασκευές",
    segment: "katoikies",
    photos: ["terrace-built-in-bench"],
    scope: ["Χτιστός γωνιακός καναπές", "Σκούρο τελείωμα"],
  }),
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string) {
  if (!category || category === "all") return projects;
  return projects.filter(
    (p) => p.category === category || p.segment === category,
  );
}

export function getRelatedProjects(slug: string, limit = 3) {
  const current = getProjectBySlug(slug);
  if (!current) return projects.slice(0, limit);
  return projects
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aScore = a.category === current.category ? 1 : 0;
      const bScore = b.category === current.category ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, limit);
}

export const projectFilters = [
  { value: "all", label: "Όλα" },
  { value: "katoikies", label: "Κατοικίες" },
  { value: "epaggelmatikoi", label: "Επαγγελματικοί Χώροι" },
  { value: "eidikes", label: "Ειδικές Κατασκευές" },
] as const;
