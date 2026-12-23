import type { ServiceSlug } from "./services";
import { photo } from "./photos";

export type ProjectSegment = "katoikies" | "epaggelmatikoi" | "eidikes";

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
    title: "Γραφεία σε νέο κτίριο",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["stair-elevator-lobby", "glass-partition-corridor", "meeting-room"],
    scope: ["Ψευδοροφές με γραμμικό φωτισμό", "Γυάλινα χωρίσματα σε μεταλλικό πλαίσιο", "Τελειώματα κοινόχρηστων χώρων"],
  }),
  build({
    slug: "ektheseakos-xoros-grafeia",
    title: "Επαγγελματικός χώρος με πατάρι και γραφεία",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "epaggelmatikoi",
    photos: ["showroom-mezzanine", "office-reception"],
    scope: ["Πατάρι με γυάλινο κιγκλίδωμα", "Δάπεδα και επενδύσεις", "Χώρος γραφείων με σκούρα οροφή"],
  }),
  build({
    slug: "katastima-grammikos-fotismos",
    title: "Χώροι με γραμμικό φωτισμό και μεταλλικά κουφώματα",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-linear-lighting", "steel-glass-partition"],
    scope: ["Λευκή ψευδοροφή με γραμμικό φωτισμό", "Μεταλλικά κουφώματα με γυαλί", "Τοίχος με όψη βράχου"],
  }),
  build({
    slug: "xira-domisi-se-exelixi",
    title: "Ξηρά δόμηση σε εξέλιξη",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "eidikes",
    photos: ["team-drywall-site", "drywall-framing-worker", "ceiling-ducts-framing", "drywall-partitions", "black-ceiling-linear-led"],
    scope: ["Μεταλλικοί σκελετοί τοίχων και οροφών", "Συντονισμός με αεραγωγούς", "Ψευδοροφή με ενσωματωμένο φωτισμό"],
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
    title: "Νέες κατοικίες",
    category: "eidikes-ypiresies",
    categoryLabel: "Κατασκευές",
    segment: "katoikies",
    photos: ["house-sea-exterior", "house-hillside"],
    scope: ["Λευκές όψεις", "Πέτρινοι μαντρότοιχοι"],
  }),
  build({
    slug: "paradosiaki-katoikia",
    title: "Κατοικία με πέτρινο τοίχο και τζάκι",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["traditional-living", "stone-wall-living"],
    scope: ["Τοίχος με σκούρα πέτρα", "Τζάκι σε γκρι τόνο", "Γκρι δάπεδο σε ενιαίο τόνο"],
  }),
  build({
    slug: "mpania-xtistes-kataskeves",
    title: "Μπάνια με χτιστές κατασκευές",
    category: "ydravlikes-egkatastaseis",
    categoryLabel: "Υδραυλικά & μπάνια",
    segment: "katoikies",
    photos: ["bathroom-built-tub", "shower-curved-wall", "bathroom-built-basin", "bathroom-led-mirror"],
    scope: ["Χτιστή βάση μπανιέρας, ντουζιέρα και πάγκοι", "Γκρι τοίχοι και δάπεδα σε ενιαίο τόνο", "Ενσωματωμένος φωτισμός"],
  }),
  build({
    slug: "marmaro-kai-orofes",
    title: "Επενδύσεις με νερά μαρμάρου και γυαλιστερές οροφές",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["marble-cladding", "ceiling-lacquer-cove", "ceiling-lacquer-detail"],
    scope: ["Τοίχοι και δάπεδο με νερά μαρμάρου", "Ψευδοροφή με γυαλιστερό τελείωμα", "Κρυφός φωτισμός"],
  }),
  build({
    slug: "salonia-epixrismata",
    title: "Σαλόνια με επιχρίσματα και ψευδοροφές",
    category: "chromatismoi",
    categoryLabel: "Χρωματισμοί",
    segment: "katoikies",
    photos: ["living-room-ceiling-cove", "venetian-plaster-dining", "living-fireplace-marble", "lounge-gypsum-ceiling"],
    scope: ["Διακοσμητικά επιχρίσματα", "Ψευδοροφές με κρυφό φωτισμό", "Τζάκι με επένδυση"],
  }),
  build({
    slug: "kouzina-kai-saloni",
    title: "Κουζίνα και σαλόνι",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "katoikies",
    photos: ["kitchen-stone-wall", "kitchen-install-progress", "living-room-progress"],
    scope: ["Ανάδειξη πέτρινου τοίχου", "Καμπύλες και κυκλικές ψευδοροφές", "Τοποθέτηση κουζίνας"],
  }),
  build({
    slug: "eisodos-marmaro",
    title: "Χώρος με επένδυση σε όψη μαρμάρου",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "epaggelmatikoi",
    photos: ["lobby-marble-lounge"],
    scope: ["Τοίχος με όψη μαρμάρου", "Τοίχος με καθρέφτες", "Κρυφός φωτισμός οροφής"],
  }),
  build({
    slug: "aithousa-se-ergasies",
    title: "Επαγγελματική αίθουσα σε εργασίες",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-hall-progress"],
    scope: ["Σκελετός ψευδοροφής", "Προστασία υποστυλωμάτων"],
  }),
  build({
    slug: "taratsa-xtistos-kanapes",
    title: "Εξωτερικός χώρος με χτιστό καναπέ",
    category: "eidikes-kataskeves",
    categoryLabel: "Ειδικές κατασκευές",
    segment: "katoikies",
    photos: ["terrace-built-in-bench"],
    scope: ["Χτιστός γωνιακός καναπές", "Σκούρο γκρι τελείωμα"],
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
