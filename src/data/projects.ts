import type { ServiceSlug } from "./services";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  scope: string[];
  category: ServiceSlug;
  categoryLabel: string;
  /** Demo content only — not presented as completed company projects */
  isDemo: true;
  location?: string;
  coverImage: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  beforeAfter?: {
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  };
};

export const projects: Project[] = [
  {
    slug: "demo-thermomonosi-katoikia",
    title: "Ενδεικτική θερμομόνωση κατοικίας",
    summary:
      "Παράδειγμα παρουσίασης εργασιών εξωτερικής θερμομόνωσης σε σύγχρονη κατοικία.",
    description:
      "Το παρόν έργο αποτελεί ενδεικτικό demo περιεχόμενο για την παρουσίαση της υπηρεσίας εξωτερικής θερμομόνωσης. Δεν αντιπροσωπεύει ολοκληρωμένο έργο της εταιρείας.",
    scope: [
      "Προετοιμασία εξωτερικών επιφανειών",
      "Τοποθέτηση θερμομονωτικού συστήματος",
      "Τελική επένδυση όψης",
    ],
    category: "thermomonoseis",
    categoryLabel: "Θερμομονώσεις",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Σύγχρονη κατοικία — ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
        alt: "Εξωτερική όψη κατοικίας",
      },
      {
        src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        alt: "Αρχιτεκτονική λεπτομέρεια όψης",
      },
      {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
        alt: "Σύγχρονη πρόσοψη",
      },
    ],
  },
  {
    slug: "demo-psevdorofi-salon",
    title: "Ενδεικτική ψευδοροφή εσωτερικού χώρου",
    summary:
      "Παράδειγμα διαμόρφωσης εσωτερικού χώρου με ψευδοροφή και φωτισμό.",
    description:
      "Demo παρουσίαση εσωτερικής διαμόρφωσης με γυψοσανίδα και ψευδοροφή. Το περιεχόμενο είναι ενδεικτικό.",
    scope: [
      "Σχεδιασμός ψευδοροφής",
      "Τοποθέτηση σκελετού και πλακών",
      "Ενσωμάτωση φωτισμού",
    ],
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Εσωτερικός χώρος με ψευδοροφή — ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
        alt: "Ψευδοροφή σε σαλόνι",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        alt: "Σύγχρονος εσωτερικός χώρος",
      },
    ],
  },
  {
    slug: "demo-mpanio-ependyseis",
    title: "Ενδεικτική ανανέωση χώρου υγιεινής",
    summary:
      "Παράδειγμα επενδύσεων σε χώρο υγιεινής με σύγχρονα υλικά.",
    description:
      "Demo περιεχόμενο που παρουσιάζει αισθητική κατεύθυνση για επενδύσεις δαπέδων και τοίχων. Δεν πρόκειται για πραγματικό ολοκληρωμένο έργο της εταιρείας.",
    scope: [
      "Επένδυση δαπέδου",
      "Επένδυση τοίχων",
      "Φινίρισμα επιφανειών",
    ],
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & Επενδύσεις",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Σύγχρονος χώρος υγιεινής — ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80",
        alt: "Επενδύσεις μπάνιου",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
        alt: "Υλικά δαπέδου",
      },
    ],
    beforeAfter: {
      before: {
        src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
        alt: "Ενδεικτική εικόνα πριν — demo",
      },
      after: {
        src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1000&q=80",
        alt: "Ενδεικτική εικόνα μετά — demo",
      },
    },
  },
  {
    slug: "demo-ikriomata-opsi",
    title: "Ενδεικτικές εργασίες ικριωμάτων",
    summary:
      "Παράδειγμα οργάνωσης ικριωμάτων για εργασίες όψης.",
    description:
      "Demo παρουσίαση εργασιών ικριωμάτων. Οι φωτογραφίες είναι ενδεικτικές και δεν αντιστοιχούν σε συγκεκριμένο έργο της εταιρείας.",
    scope: [
      "Τοποθέτηση ικριωμάτων",
      "Υποστήριξη εργασιών όψης",
      "Οργάνωση πρόσβασης σε ύψος",
    ],
    category: "ikriomata",
    categoryLabel: "Ικριώματα",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Ικριώματα σε κτίριο — ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
        alt: "Ικριώματα σε πρόσοψη",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
        alt: "Κατασκευαστικό εργοτάξιο",
      },
    ],
  },
  {
    slug: "demo-chromatismos-esoterikou",
    title: "Ενδεικτικός εσωτερικός χρωματισμός",
    summary:
      "Παράδειγμα ανανέωσης εσωτερικών χώρων με ελαιοχρωματισμό.",
    description:
      "Ενδεικτικό demo για την υπηρεσία χρωματισμών. Το υλικό είναι διακοσμητικό και δεν παρουσιάζεται ως ολοκληρωμένο έργο της εταιρείας.",
    scope: [
      "Προετοιμασία επιφανειών",
      "Εσωτερικός χρωματισμός",
      "Τελικό φινίρισμα",
    ],
    category: "chromatismoi",
    categoryLabel: "Χρωματισμοί",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Εργασίες χρωματισμού — ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1400&q=80",
        alt: "Χρωματισμός τοίχου",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        alt: "Ανανεωμένος εσωτερικός χώρος",
      },
    ],
  },
  {
    slug: "demo-ydravliki-anakenisi",
    title: "Ενδεικτικές υδραυλικές εργασίες",
    summary:
      "Παράδειγμα παρουσίασης υδραυλικών εγκαταστάσεων σε ανακαίνιση.",
    description:
      "Demo περιεχόμενο για υδραυλικές εγκαταστάσεις ύδρευσης και αποχέτευσης. Δεν πρόκειται για τεκμηριωμένο έργο της εταιρείας.",
    scope: [
      "Εγκαταστάσεις ύδρευσης",
      "Αποχετευτικά δίκτυα",
      "Εργασίες σε πλαίσιο ανακαίνισης",
    ],
    category: "ydravlikes-egkatastaseis",
    categoryLabel: "Υδραυλικά",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Υδραυλικές εγκαταστάσεις — ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
        alt: "Υδραυλικές σωληνώσεις",
      },
      {
        src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80",
        alt: "Χώρος υγιεινής",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string) {
  if (!category || category === "all") return projects;
  return projects.filter((p) => p.category === category);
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
  { value: "thermomonoseis", label: "Θερμομονώσεις" },
  { value: "gypsosanides", label: "Γυψοσανίδες" },
  { value: "dapeda-ependiseis", label: "Δάπεδα & Επενδύσεις" },
  { value: "chromatismoi", label: "Χρωματισμοί" },
  { value: "ikriomata", label: "Ικριώματα" },
  { value: "ydravlikes-egkatastaseis", label: "Υδραυλικά" },
] as const;
