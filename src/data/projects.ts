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
  /** Year(s) the photos were taken. */
  year: string;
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
  year: string;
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
    year: p.year,
    category: p.category,
    categoryLabel: p.categoryLabel,
    segment: p.segment,
    scope: p.scope,
    summary: `${cover.title}. Φωτογραφίες από το έργο, ${p.year}.`,
    description: `Φωτογραφίες από δικό μας έργο (${p.year}). Τα στοιχεία του πελάτη και η τοποθεσία δεν δημοσιεύονται.`,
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
    year: "2025",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["stair-elevator-lobby", "glass-partition-corridor", "meeting-room"],
    scope: ["Ψευδοροφές με γραμμικό φωτισμό", "Γυάλινα χωρίσματα σε μεταλλικό πλαίσιο", "Τελειώματα κοινόχρηστων χώρων"],
  }),
  build({
    slug: "ektheseakos-xoros-grafeia",
    title: "Εκθεσιακός χώρος και υποδοχή γραφείων",
    year: "2025",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "epaggelmatikoi",
    photos: ["showroom-mezzanine", "office-reception"],
    scope: ["Πατάρι με γυάλινο κιγκλίδωμα", "Δάπεδα και επενδύσεις", "Χώρος υποδοχής"],
  }),
  build({
    slug: "katastima-grammikos-fotismos",
    title: "Κατάστημα με γραμμικό φωτισμό",
    year: "2025",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-linear-lighting", "steel-glass-partition"],
    scope: ["Λευκή ψευδοροφή με γραμμικά φωτιστικά", "Μεταλλικά κουφώματα με γυαλί", "Επένδυση τεχνητού βράχου"],
  }),
  build({
    slug: "xira-domisi-se-exelixi",
    title: "Ξηρά δόμηση σε εξέλιξη",
    year: "2025",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "eidikes",
    photos: ["team-drywall-site", "drywall-framing-worker", "ceiling-ducts-framing", "black-ceiling-linear-led"],
    scope: ["Μεταλλικοί σκελετοί τοίχων και οροφών", "Συντονισμός με αεραγωγούς", "Ψευδοροφή με ενσωματωμένο φωτισμό"],
  }),
  build({
    slug: "opsi-polykatoikias",
    title: "Εργασίες όψης πολυκατοικίας",
    year: "2025",
    category: "ikriomata",
    categoryLabel: "Ικριώματα",
    segment: "katoikies",
    photos: ["facade-scaffolding"],
    scope: ["Σκαλωσιά σε όλη την πρόσοψη", "Προστατευτικό δίχτυ"],
  }),
  build({
    slug: "nees-katoikies",
    title: "Νέες κατοικίες",
    year: "2025",
    category: "eidikes-ypiresies",
    categoryLabel: "Κατασκευές",
    segment: "katoikies",
    photos: ["house-sea-exterior", "house-hillside"],
    scope: ["Λευκές όψεις", "Πέτρινοι μαντρότοιχοι και αντιστηρίξεις"],
  }),
  build({
    slug: "paradosiaki-katoikia",
    title: "Κατοικία με μικροτσιμέντο και πέτρα",
    year: "2025",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["traditional-living-microcement", "stone-wall-living"],
    scope: ["Δάπεδα και τοίχοι από μικροτσιμέντο", "Χτιστός καναπές", "Επένδυση πέτρας"],
  }),
  build({
    slug: "mpania-mikrotsimento",
    title: "Μπάνια από μικροτσιμέντο",
    year: "2020 – 2025",
    category: "ydravlikes-egkatastaseis",
    categoryLabel: "Υδραυλικά & μπάνια",
    segment: "katoikies",
    photos: ["bathroom-tub-microcement", "shower-microcement-curve", "bathroom-microcement-basin", "bathroom-led-mirror"],
    scope: ["Χτιστές μπανιέρες, ντουζιέρες και πάγκοι", "Μικροτσιμέντο σε τοίχους και δάπεδα", "Ενσωματωμένος φωτισμός"],
  }),
  build({
    slug: "marmaro-kai-orofes",
    title: "Μάρμαρο και γυαλιστερές οροφές",
    year: "2020",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["marble-cladding", "ceiling-lacquer-cove", "ceiling-lacquer-detail"],
    scope: ["Επένδυση μαρμάρου τοίχων και δαπέδου", "Ψευδοροφή με γυαλιστερό τελείωμα", "Κρυφός φωτισμός"],
  }),
  build({
    slug: "salonia-epixrismata",
    title: "Σαλόνια με επιχρίσματα και ψευδοροφές",
    year: "2019 – 2020",
    category: "chromatismoi",
    categoryLabel: "Χρωματισμοί",
    segment: "katoikies",
    photos: ["living-room-ceiling-cove", "venetian-plaster-dining", "living-fireplace-marble", "lounge-gypsum-ceiling"],
    scope: ["Διακοσμητικά επιχρίσματα", "Ψευδοροφές με κρυφό φωτισμό", "Τζάκι με επένδυση"],
  }),
  build({
    slug: "kouzina-kai-saloni",
    title: "Κουζίνα και σαλόνι",
    year: "2020",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "katoikies",
    photos: ["kitchen-stone-wall", "kitchen-install-progress", "living-room-progress"],
    scope: ["Ανάδειξη πέτρινου τοίχου", "Καμπύλες και κυκλικές ψευδοροφές", "Τοποθέτηση κουζίνας"],
  }),
  build({
    slug: "eisodos-marmaro",
    title: "Είσοδος με μαρμάρινες επενδύσεις",
    year: "2021",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "epaggelmatikoi",
    photos: ["lobby-marble-lounge", "drywall-partitions"],
    scope: ["Μαρμάρινες επενδύσεις τοίχων", "Κρυφός φωτισμός οροφής", "Χωρίσματα από γυψοσανίδα"],
  }),
  build({
    slug: "aithousa-se-ergasies",
    title: "Επαγγελματική αίθουσα σε εργασίες",
    year: "2020",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-hall-progress"],
    scope: ["Σκελετός ψευδοροφής", "Προστασία υποστυλωμάτων"],
  }),
  build({
    slug: "taratsa-xtistos-kanapes",
    title: "Ταράτσα με χτιστό καναπέ",
    year: "2020",
    category: "eidikes-kataskeves",
    categoryLabel: "Ειδικές κατασκευές",
    segment: "katoikies",
    photos: ["terrace-built-in-bench"],
    scope: ["Χτιστός καναπές σε σχήμα Γ", "Τσιμεντοκονία"],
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
