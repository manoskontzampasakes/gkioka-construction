import type { ServiceSlug } from "./services";
import { photo } from "./photos";

export type ProjectSegment = "katoikies" | "epaggelmatikoi" | "eidikes" | "alla";

export type Project = {
  slug: string;
  title: string;
  /** Search result title and description; both say only what the photos show. */
  seoTitle: string;
  seoDescription: string;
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
  seoTitle: string;
  seoDescription: string;
  description: string;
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
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    description: p.description,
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
    seoTitle: "Γραφεία με Γυάλινα Χωρίσματα",
    seoDescription:
      "Φωτογραφίες από χώρους γραφείων με γυάλινα χωρίσματα σε μαύρο πλαίσιο, γραμμικά φωτιστικά και αίθουσα συσκέψεων. Έργο της Gjoka Construction.",
    description:
      "Χώροι γραφείων με γυάλινα χωρίσματα σε μαύρο πλαίσιο. Το ριγέ σχέδιο στο τζάμι κόβει την απευθείας θέα προς τα μέσα και αφήνει το φως να περνά. Στον χώρο με τον ανελκυστήρα και στην αίθουσα συσκέψεων ο φωτισμός γίνεται με γραμμικά φωτιστικά.",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["stair-elevator-lobby", "glass-partition-corridor", "meeting-room"],
    scope: ["Γραμμικός φωτισμός οροφής", "Γυάλινα χωρίσματα σε μαύρο πλαίσιο", "Αίθουσα συσκέψεων"],
  }),
  build({
    slug: "ektheseakos-xoros-grafeia",
    title: "Επαγγελματικός χώρος και γραφεία",
    seoTitle: "Επαγγελματικός Χώρος & Γραφεία",
    seoDescription:
      "Επαγγελματικός χώρος με γυάλινο κιγκλίδωμα και γυαλιστερό ανοιχτόχρωμο δάπεδο, και χώρος γραφείων με σκούρα οροφή και φωτισμό ράγας.",
    description:
      "Δύο χώροι με διαφορετικό χαρακτήρα. Ο πρώτος έχει γυαλιστερό ανοιχτόχρωμο δάπεδο και γυάλινο κιγκλίδωμα στο πάνω επίπεδο. Ο δεύτερος είναι χώρος γραφείων με σκούρα οροφή, φωτισμό ράγας και μεγάλο σκούρο πάγκο.",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "epaggelmatikoi",
    photos: ["showroom-mezzanine", "office-reception"],
    scope: ["Γυάλινο κιγκλίδωμα", "Γυαλιστερό ανοιχτόχρωμο δάπεδο", "Χώρος γραφείων με σκούρα οροφή"],
  }),
  build({
    slug: "katastima-grammikos-fotismos",
    title: "Χώροι με γραμμικό φωτισμό και μαύρα κουφώματα",
    seoTitle: "Γραμμικός Φωτισμός & Μαύρα Κουφώματα",
    seoDescription:
      "Λευκή οροφή με μαύρες ράγες φωτισμού, μαύρα κουφώματα με γυαλί και τοίχος με όψη βράχου. Φωτογραφίες κατά τη διάρκεια των εργασιών.",
    description:
      "Οι φωτογραφίες είναι από τη διάρκεια των εργασιών. Οι μαύρες ράγες φωτισμού ξεχωρίζουν πάνω στη λευκή οροφή και το ίδιο μαύρο επαναλαμβάνεται στα κουφώματα. Στον δεύτερο χώρο υπάρχει τοίχος με όψη βράχου και δάπεδο με όψη ξύλου.",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-linear-lighting", "steel-glass-partition"],
    scope: ["Λευκή οροφή με ράγες φωτισμού", "Μαύρα κουφώματα με γυαλί", "Τοίχος με όψη βράχου"],
  }),
  build({
    slug: "xira-domisi-se-exelixi",
    title: "Ξηρά δόμηση σε εξέλιξη",
    seoTitle: "Ξηρά Δόμηση & Γυψοσανίδες σε Εξέλιξη",
    seoDescription:
      "Τα στάδια της ξηράς δόμησης σε φωτογραφίες: μεταλλικός σκελετός, αεραγωγοί, γυψοσανίδες πριν το στοκάρισμα και μαύρη οροφή με λευκές γραμμές.",
    description:
      "Τα στάδια της ξηράς δόμησης, όπως φαίνονται στο εργοτάξιο: ο μεταλλικός σκελετός σε τοίχους και οροφή, οι αεραγωγοί πάνω από την ψευδοροφή, οι γυψοσανίδες πριν το στοκάρισμα και μια μαύρη οροφή με ενσωματωμένες λευκές γραμμές.",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "eidikes",
    photos: ["team-drywall-site", "drywall-framing-worker", "ceiling-ducts-framing", "drywall-partitions", "black-ceiling-linear-led"],
    scope: ["Μεταλλικοί σκελετοί τοίχων και οροφών", "Τοίχοι και οροφές από γυψοσανίδα", "Μαύρη οροφή με λευκές γραμμές"],
  }),
  build({
    slug: "opsi-polykatoikias",
    title: "Εργασίες όψης πολυκατοικίας",
    seoTitle: "Σκαλωσιές σε Πολυκατοικία",
    seoDescription:
      "Πολυώροφη πολυκατοικία με σκαλωσιές σε δύο πλευρές και μπλε προστατευτικό δίχτυ, για εργασίες στην όψη του κτιρίου.",
    description:
      "Πολυώροφη πολυκατοικία με σκαλωσιές σε δύο πλευρές, για εργασίες στην όψη. Στη μία πλευρά φαίνεται και το μπλε προστατευτικό δίχτυ, που συγκρατεί σκόνη και μικρά υλικά προς τον δρόμο.",
    category: "ikriomata",
    categoryLabel: "Ικριώματα",
    segment: "katoikies",
    photos: ["facade-scaffolding"],
    scope: ["Σκαλωσιές σε δύο πλευρές", "Προστατευτικό δίχτυ"],
  }),
  build({
    slug: "nees-katoikies",
    title: "Κατοικίες με λευκές όψεις",
    seoTitle: "Κατοικίες με Λευκές Όψεις",
    seoDescription:
      "Δύο κατοικίες με λευκές όψεις: μία διώροφη κοντά στη θάλασσα με πέτρινο μαντρότοιχο και μία με μπαλκόνια σε πλαγιά.",
    description:
      "Δύο κατοικίες με λευκές όψεις. Η πρώτη είναι διώροφη, με πέτρινο μαντρότοιχο και τη θάλασσα στο βάθος. Η δεύτερη έχει μπαλκόνια και βρίσκεται σε πλαγιά, δίπλα σε χαμηλό πέτρινο τοίχο.",
    category: "eidikes-ypiresies",
    categoryLabel: "Κατασκευές",
    segment: "katoikies",
    photos: ["house-sea-exterior", "house-hillside"],
    scope: ["Λευκές όψεις", "Πέτρινοι μαντρότοιχοι"],
  }),
  build({
    slug: "paradosiaki-katoikia",
    title: "Καθιστικό με τζάκι και τοίχο σε όψη πέτρας",
    seoTitle: "Καθιστικό με Τζάκι & Όψη Πέτρας",
    seoDescription:
      "Καθιστικό με γκρι τζάκι, σκούρο τοίχο με όψη πέτρας, ξύλινο ράφι και γκρι δάπεδο. Δείτε φωτογραφίες από το έργο.",
    description:
      "Χώροι καθιστικού σε γκρι και γήινους τόνους. Ο σκούρος τοίχος με όψη πέτρας γίνεται το κέντρο του χώρου, μαζί με το γκρι τζάκι και το ξύλινο ράφι. Το γκρι δάπεδο συνεχίζει στον ίδιο τόνο.",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["traditional-living", "stone-wall-living"],
    scope: ["Σκούρος τοίχος με όψη πέτρας", "Τζάκι σε γκρι τόνο", "Γκρι δάπεδο σε ενιαίο τόνο"],
  }),
  build({
    slug: "mpania-xtistes-kataskeves",
    title: "Μπάνια με χτιστές κατασκευές",
    seoTitle: "Μπάνια με Χτιστή Ντουζιέρα & Πάγκους",
    seoDescription:
      "Φωτογραφίες από μπάνια με χτιστή βάση μπανιέρας, ντουζιέρα με καμπύλο τοίχο, χτιστούς πάγκους νιπτήρα και φωτιζόμενο καθρέφτη.",
    description:
      "Μπάνια με χτιστές κατασκευές: βάση μπανιέρας, ντουζιέρα με καμπύλο τοίχο και πάγκοι νιπτήρα. Οι επιφάνειες είναι σε γκρι και ανοιχτούς τόνους, με επικαθήμενους ή ενιαίους νιπτήρες και φωτιζόμενο καθρέφτη.",
    category: "ydravlikes-egkatastaseis",
    categoryLabel: "Υδραυλικά & μπάνια",
    segment: "katoikies",
    photos: ["bathroom-built-tub", "shower-curved-wall", "bathroom-built-basin", "bathroom-led-mirror"],
    scope: ["Χτιστή βάση μπανιέρας, ντουζιέρα και πάγκοι", "Τοίχοι και δάπεδα σε γκρι τόνους", "Φωτιζόμενος καθρέφτης"],
  }),
  build({
    slug: "marmaro-kai-orofes",
    title: "Επενδύσεις με νερά μαρμάρου και γυαλιστερές οροφές",
    seoTitle: "Επένδυση με Όψη Μαρμάρου & Οροφές",
    seoDescription:
      "Τοίχοι και δάπεδο με νερά μαρμάρου σε λευκό, γκρι και μαύρο, και οροφή με γυαλιστερό τελείωμα και θερμό κρυφό φωτισμό.",
    description:
      "Τοίχοι με γυαλιστερή λευκή επένδυση και γκρι νερά, μαζί με δάπεδο σε ασπρόμαυρα νερά μαρμάρου. Στις οροφές, το κεντρικό τμήμα έχει γυαλιστερό τελείωμα που αντανακλά το φως, με θερμό κρυφό φωτισμό γύρω του.",
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & επενδύσεις",
    segment: "katoikies",
    photos: ["marble-cladding", "ceiling-lacquer-cove", "ceiling-lacquer-detail"],
    scope: ["Τοίχοι και δάπεδο με νερά μαρμάρου", "Οροφή με γυαλιστερό τελείωμα", "Κρυφός φωτισμός"],
  }),
  build({
    slug: "salonia-epixrismata",
    title: "Χώροι με διακοσμητικούς τοίχους και ψευδοροφές",
    seoTitle: "Διακοσμητικοί Τοίχοι & Ψευδοροφές",
    seoDescription:
      "Εσωτερικοί χώροι με διακοσμητικό τελείωμα στους τοίχους, ψευδοροφές με κρυφό φωτισμό και τζάκι σε γκριζογάλανο τόνο.",
    description:
      "Εσωτερικοί χώροι όπου δουλεύουν μαζί ο τοίχος και η οροφή: διακοσμητικά τελειώματα σε σκούρους τόνους, ψευδοροφές με σποτ και κρυφό φωτισμό, και ένα τζάκι σε γκριζογάλανο διακοσμητικό τελείωμα.",
    category: "chromatismoi",
    categoryLabel: "Χρωματισμοί",
    segment: "katoikies",
    photos: ["living-room-ceiling-cove", "venetian-plaster-dining", "living-fireplace-marble", "lounge-gypsum-ceiling"],
    scope: ["Διακοσμητικά τελειώματα τοίχων", "Ψευδοροφές με κρυφό φωτισμό", "Τζάκι με διακοσμητικό τελείωμα"],
  }),
  build({
    slug: "kouzina-kai-saloni",
    title: "Κουζίνες και χώρος με τζάκι",
    seoTitle: "Κουζίνες με Κρυφό Φωτισμό & Τζάκι",
    seoDescription:
      "Κουζίνα με νησίδα και πέτρινο τοίχο, κουζίνα με μπλε ντουλάπια κατά την τοποθέτηση και χώρος με τζάκι και κυκλικό στοιχείο οροφής.",
    description:
      "Μια κουζίνα με νησίδα δίπλα σε πέτρινο τοίχο, μια δεύτερη με μπλε ντουλάπια κατά την τοποθέτηση και ένας χώρος με τζάκι. Οι οροφές έχουν καμπύλες, σποτ και κρυφό φωτισμό. Οι φωτογραφίες είναι από τις τελευταίες φάσεις των εργασιών.",
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "katoikies",
    photos: ["kitchen-stone-wall", "kitchen-install-progress", "living-room-progress"],
    scope: ["Πέτρινος τοίχος", "Καμπύλες και κυκλικές οροφές", "Τοποθέτηση κουζίνας"],
  }),
  build({
    slug: "eisodos-marmaro",
    title: "Χώρος με επένδυση σε όψη μαρμάρου",
    seoTitle: "Τοίχος με Όψη Μαρμάρου & Καθρέφτες",
    seoDescription:
      "Χώρος με τοίχο σε όψη μαρμάρου, τοίχο με καθρέφτες, σκούρο γυαλιστερό δάπεδο και κρυφό φωτισμό στην οροφή.",
    description:
      "Χώρος με τοίχο σε όψη μαρμάρου απέναντι από τοίχο με καθρέφτες, που τον κάνει να δείχνει μεγαλύτερος. Το σκούρο γυαλιστερό δάπεδο και ο κρυφός φωτισμός στην οροφή συμπληρώνουν το σύνολο.",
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
    seoTitle: "Ψευδοροφή σε Μεγάλη Αίθουσα",
    seoDescription:
      "Μεγάλη αίθουσα κατά τις εργασίες: σκελετός ψευδοροφής, αεραγωγοί και κολόνες τυλιγμένες για προστασία.",
    description:
      "Μεγάλη αίθουσα κατά τη διάρκεια των εργασιών. Φαίνονται ο σκελετός της ψευδοροφής και οι αεραγωγοί πριν κλείσει η οροφή, καθώς και οι κολόνες, τυλιγμένες για να μη χτυπηθούν.",
    category: "gypsosanides",
    categoryLabel: "Ψευδοροφές & χωρίσματα",
    segment: "epaggelmatikoi",
    photos: ["commercial-hall-progress"],
    scope: ["Σκελετός ψευδοροφής", "Προστασία στις κολόνες"],
  }),
  build({
    slug: "taratsa-xtistos-kanapes",
    title: "Εξωτερικός χώρος με χτιστό καναπέ",
    seoTitle: "Χτιστός Καναπές Εξωτερικού Χώρου",
    seoDescription:
      "Χτιστός γωνιακός καναπές σε εξωτερικό χώρο, με σκούρο τελείωμα. Φωτογραφία κατά τη διάρκεια των εργασιών.",
    description:
      "Χτιστός γωνιακός καναπές σε εξωτερικό χώρο, με σκούρο τελείωμα. Ακολουθεί το όριο του χώρου και αφήνει ελεύθερο το κέντρο. Η φωτογραφία είναι από τη διάρκεια των εργασιών.",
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
