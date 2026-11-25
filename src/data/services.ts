export type ServiceSlug =
  | "thermomonoseis"
  | "gypsosanides"
  | "dapeda-ependiseis"
  | "chromatismoi"
  | "eidikes-kataskeves"
  | "ikriomata"
  | "skyrodemata"
  | "ydravlikes-egkatastaseis"
  | "eidikes-ypiresies";

export type Service = {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  description: string;
  applications: string[];
  process?: string[];
  benefits?: string[];
  materials?: string[];
  faqs?: { question: string; answer: string }[];
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string }[];
  seoTitle: string;
  seoDescription: string;
  showOnHome: boolean;
  categoryGroup?: "concrete-scaffolding" | "specialized";
};

const img = {
  insulation:
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
  drywall:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  flooring:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  painting:
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1600&q=80",
  specialized:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80",
  scaffolding:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
  concrete:
    "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1600&q=80",
  plumbing:
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
  interior:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  facade:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
  ceiling:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  bathroom:
    "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
};

export const services: Service[] = [
  {
    slug: "thermomonoseis",
    title: "Εξωτερική θερμομόνωση",
    shortTitle: "Θερμομονώσεις",
    href: "/ypiresies/thermomonoseis",
    summary:
      "Εφαρμογή συστημάτων εξωτερικής θερμομόνωσης για αναβάθμιση του κελύφους του κτιρίου.",
    description:
      "Αναλαμβάνουμε εργασίες εξωτερικής θερμομόνωσης τοίχων με οργανωμένη προετοιμασία επιφανειών, τοποθέτηση μονωτικών πλακών και τελική επένδυση. Κάθε έργο σχεδιάζεται με βάση τις ιδιαιτερότητες του κτιρίου και τις τεχνικές απαιτήσεις του χώρου.",
    applications: [
      "Κατοικίες και πολυκατοικίες",
      "Επαγγελματικοί χώροι",
      "Ανακαινίσεις όψεων",
      "Ενεργειακή αναβάθμιση κελύφους",
    ],
    process: [
      "Επιτόπια αξιολόγηση και προετοιμασία επιφανειών",
      "Τοποθέτηση μονωτικού συστήματος",
      "Οπλισμός και στρώσεις σοβά",
      "Τελική επένδυση και φινίρισμα",
    ],
    benefits: [
      "Βελτίωση θερμομονωτικής συμπεριφοράς του κελύφους",
      "Ανανέωση της όψης του κτιρίου",
      "Οργανωμένη εφαρμογή με προσοχή στις λεπτομέρειες",
      "Συμβατότητα με διαφορετικούς τύπους επιφανειών",
    ],
    materials: [
      "Μονωτικές πλάκες κατάλληλες για εξωτερικές εφαρμογές",
      "Κόλλες και πλέγματα οπλισμού",
      "Αστάρια και τελικές επιστρώσεις",
    ],
    faqs: [
      {
        question: "Ποιες επιφάνειες μπορούν να θερμομονωθούν;",
        answer:
          "Εξετάζουμε εξωτερικούς τοίχους κατοικιών και επαγγελματικών χώρων. Η καταλληλότητα αξιολογείται επιτόπου ανάλογα με την κατάσταση των επιφανειών.",
      },
      {
        question: "Χρειάζεται άδεια ή τεχνική μελέτη;",
        answer:
          "Ανάλογα με το έργο ενδέχεται να απαιτούνται σχετικές διαδικασίες. Συζητάμε τις απαιτήσεις κατά την αρχική επικοινωνία.",
      },
      {
        question: "Πόσο διαρκεί μια εφαρμογή;",
        answer:
          "Η διάρκεια εξαρτάται από την έκταση, τις καιρικές συνθήκες και την πολυπλοκότητα της όψης. Παρέχουμε εκτίμηση μετά την αξιολόγηση.",
      },
    ],
    image: img.insulation,
    imageAlt: "Εξωτερική θερμομόνωση σε σύγχρονη κατοικία",
    gallery: [
      { src: img.insulation, alt: "Εργασίες εξωτερικής θερμομόνωσης" },
      { src: img.facade, alt: "Σύγχρονη όψη κτιρίου" },
      { src: img.specialized, alt: "Κατασκευαστικές εργασίες σε πρόσοψη" },
    ],
    seoTitle: "Θερμομονώσεις Εξωτερικών Τοίχων | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Εξωτερική θερμομόνωση τοίχων με οργανωμένη εφαρμογή και προσεκτικό φινίρισμα. Ζητήστε προσφορά από τη ΓΚΙΟΚΑ Ε. Construction.",
    showOnHome: true,
  },
  {
    slug: "gypsosanides",
    title: "Γυψοσανίδες, χωρίσματα & ψευδοροφές",
    shortTitle: "Γυψοσανίδες",
    href: "/ypiresies/gypsosanides",
    summary:
      "Κινητά χωρίσματα, συστήματα γυψοσανίδας και ψευδοροφές για σύγχρονους εσωτερικούς χώρους.",
    description:
      "Σχεδιάζουμε και κατασκευάζουμε εσωτερικές διαμορφώσεις με γυψοσανίδα: χωρίσματα, επενδύσεις τοίχων και ψευδοροφές με δυνατότητα ενσωμάτωσης φωτισμού. Στοχεύουμε σε καθαρές γραμμές και λειτουργική οργάνωση του χώρου.",
    applications: [
      "Κινητά και σταθερά χωρίσματα",
      "Ψευδοροφές και κρυφοί φωτισμοί",
      "Επενδύσεις τοίχων",
      "Εσωτερικές αναδιατάξεις χώρων",
    ],
    process: [
      "Αποτύπωση αναγκών και σχεδιασμός διαμόρφωσης",
      "Μεταλλικός σκελετός και τοποθέτηση πλακών",
      "Στοκάρισμα και προετοιμασία επιφανειών",
      "Φινίρισμα και ενσωμάτωση φωτισμού όπου προβλέπεται",
    ],
    image: img.drywall,
    imageAlt: "Εσωτερικός χώρος με γυψοσανίδα και ψευδοροφή",
    gallery: [
      { src: img.drywall, alt: "Εργασίες γυψοσανίδας" },
      { src: img.ceiling, alt: "Σύγχρονη ψευδοροφή" },
      { src: img.interior, alt: "Εσωτερική διαμόρφωση χώρου" },
    ],
    seoTitle: "Γυψοσανίδες & Ψευδοροφές | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Χωρίσματα, γυψοσανίδες και ψευδοροφές για κατοικίες και επαγγελματικούς χώρους. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "dapeda-ependiseis",
    title: "Επενδύσεις δαπέδων & τοίχων",
    shortTitle: "Δάπεδα & Επενδύσεις",
    href: "/ypiresies/dapeda-ependiseis",
    summary:
      "Τοποθέτηση δαπέδων και επενδύσεων τοίχων με προσοχή στο φινίρισμα και την αισθητική συνέχεια.",
    description:
      "Αναλαμβάνουμε επενδύσεις δαπέδων και τοίχων με έμφαση στην προετοιμασία επιφανειών, την ακρίβεια τοποθέτησης και την τελική εμφάνιση. Προτείνουμε λύσεις που ταιριάζουν στη χρήση και τον χαρακτήρα κάθε χώρου.",
    applications: [
      "Δάπεδα κατοικιών και επαγγελματικών χώρων",
      "Επενδύσεις τοίχων",
      "Ανακαινίσεις επιφανειών",
      "Φινιρίσματα υψηλής αισθητικής",
    ],
    materials: [
      "Κεραμικά και πλακίδια",
      "Ξύλινα και σύνθετα δάπεδα",
      "Επενδυτικά υλικά τοίχου",
    ],
    image: img.flooring,
    imageAlt: "Σύγχρονο δάπεδο και επενδύσεις εσωτερικού χώρου",
    gallery: [
      { src: img.flooring, alt: "Επένδυση δαπέδου" },
      { src: img.interior, alt: "Εσωτερικές επιφάνειες" },
      { src: img.bathroom, alt: "Επενδύσεις σε χώρο υγιεινής" },
    ],
    seoTitle: "Επενδύσεις Δαπέδων & Τοίχων | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Επενδύσεις δαπέδων και τοίχων με προσεγμένο φινίρισμα. Ζητήστε προσφορά από τη ΓΚΙΟΚΑ Ε. Construction.",
    showOnHome: true,
  },
  {
    slug: "chromatismoi",
    title: "Ελαιοχρωματισμοί",
    shortTitle: "Χρωματισμοί",
    href: "/ypiresies/chromatismoi",
    summary:
      "Εσωτερικοί και εξωτερικοί χρωματισμοί με σωστή προετοιμασία επιφανειών και καθαρό φινίρισμα.",
    description:
      "Εκτελούμε εργασίες ελαιοχρωματισμού σε εσωτερικούς και εξωτερικούς χώρους. Δίνουμε ιδιαίτερη βαρύτητα στην προετοιμασία, την επιλογή κατάλληλων υλικών και το ομοιόμορφο αποτέλεσμα.",
    applications: [
      "Εσωτερικοί χρωματισμοί",
      "Εξωτερικοί χρωματισμοί",
      "Προετοιμασία και επισκευή επιφανειών",
      "Ανανέωση χώρων και όψεων",
    ],
    process: [
      "Προετοιμασία και προστασία χώρου",
      "Στόκος και αστάρωμα όπου απαιτείται",
      "Εφαρμογή χρωμάτων",
      "Τελικός έλεγχος φινιρίσματος",
    ],
    image: img.painting,
    imageAlt: "Επαγγελματικές εργασίες χρωματισμού",
    gallery: [
      { src: img.painting, alt: "Χρωματισμός εσωτερικού χώρου" },
      { src: img.interior, alt: "Ανανεωμένος εσωτερικός χώρος" },
      { src: img.facade, alt: "Εξωτερική όψη κτιρίου" },
    ],
    seoTitle: "Ελαιοχρωματισμοί Εσωτερικών & Εξωτερικών | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Εσωτερικοί και εξωτερικοί ελαιοχρωματισμοί με προσεγμένο φινίρισμα. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "eidikes-kataskeves",
    title: "Εξειδικευμένες κατασκευαστικές εργασίες",
    shortTitle: "Ειδικές Κατασκευές",
    href: "/ypiresies#eidikes-kataskeves",
    summary:
      "Εξειδικευμένες κατασκευές με ίδια υλικά, προσαρμοσμένες στις απαιτήσεις κάθε έργου.",
    description:
      "Πέρα από τις βασικές κατηγορίες υπηρεσιών, αναλαμβάνουμε εξειδικευμένες κατασκευαστικές εργασίες με χρήση ιδίων υλικών, όπου απαιτείται προσαρμοσμένη τεχνική λύση.",
    applications: [
      "Ειδικές κατασκευές εσωτερικών και εξωτερικών χώρων",
      "Συμπληρωματικές εργασίες ανακαίνισης",
      "Προσαρμοσμένες τεχνικές λύσεις",
    ],
    image: img.specialized,
    imageAlt: "Εξειδικευμένες κατασκευαστικές εργασίες",
    seoTitle: "Εξειδικευμένες Κατασκευές | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Εξειδικευμένες κατασκευαστικές εργασίες με ίδια υλικά. Επικοινωνήστε για προσφορά.",
    showOnHome: true,
    categoryGroup: "specialized",
  },
  {
    slug: "ikriomata",
    title: "Ικριώματα",
    shortTitle: "Ικριώματα",
    href: "/ypiresies/skyrodema-ikriomata#ikriomata",
    summary:
      "Τοποθέτηση και οργάνωση ικριωμάτων για ασφαλή πρόσβαση σε εργασίες ύψους.",
    description:
      "Αναλαμβάνουμε εργασίες ικριωμάτων με έμφαση στην οργανωμένη τοποθέτηση και τη σωστή υποστήριξη των κατασκευαστικών εργασιών σε ύψος.",
    applications: [
      "Υποστήριξη εργασιών όψεων",
      "Θερμομονώσεις και χρωματισμοί",
      "Κατασκευαστικές εργασίες σε ύψος",
    ],
    image: img.scaffolding,
    imageAlt: "Ικριώματα σε κατασκευαστικό έργο",
    seoTitle: "Ικριώματα | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Εργασίες ικριωμάτων για κατασκευές και ανακαινίσεις. Ζητήστε προσφορά από τη ΓΚΙΟΚΑ Ε. Construction.",
    showOnHome: true,
    categoryGroup: "concrete-scaffolding",
  },
  {
    slug: "skyrodemata",
    title: "Σκυροδέματα",
    shortTitle: "Σκυροδέματα",
    href: "/ypiresies/skyrodema-ikriomata#skyrodemata",
    summary:
      "Εργασίες σκυροδέματος με οργανωμένη προετοιμασία και τεχνική εκτέλεση.",
    description:
      "Εκτελούμε εργασίες σκυροδέματος ως μέρος ολοκληρωμένων κατασκευαστικών παρεμβάσεων, με προσοχή στην οργάνωση του εργοταξίου και την τεχνική διαδικασία.",
    applications: [
      "Κατασκευαστικές εργασίες σκυροδέματος",
      "Συμπληρωματικές εργασίες έργων",
      "Οργανωμένες παρεμβάσεις σε υφιστάμενα κτίρια",
    ],
    image: img.concrete,
    imageAlt: "Εργασίες σκυροδέματος σε εργοτάξιο",
    seoTitle: "Σκυροδέματα | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Εργασίες σκυροδέματος με οργανωμένη τεχνική εκτέλεση. Ζητήστε προσφορά.",
    showOnHome: true,
    categoryGroup: "concrete-scaffolding",
  },
  {
    slug: "ydravlikes-egkatastaseis",
    title: "Υδραυλικές εγκαταστάσεις",
    shortTitle: "Υδραυλικά",
    href: "/ypiresies/ydravlikes-egkatastaseis",
    summary:
      "Εγκαταστάσεις ύδρευσης και αποχέτευσης για νέες κατασκευές και ανακαινίσεις.",
    description:
      "Αναλαμβάνουμε υδραυλικές εγκαταστάσεις ύδρευσης και αποχέτευσης σε κατοικίες και επαγγελματικούς χώρους, τόσο σε νέες εργασίες όσο και σε πλαίσια ανακαίνισης.",
    applications: [
      "Εγκαταστάσεις ύδρευσης",
      "Αποχετεύσεις",
      "Ανακαινίσεις υδραυλικών δικτύων",
      "Συμπληρωματικές εργασίες σε κατασκευαστικά έργα",
    ],
    image: img.plumbing,
    imageAlt: "Υδραυλικές εγκαταστάσεις",
    gallery: [
      { src: img.plumbing, alt: "Υδραυλικές σωληνώσεις" },
      { src: img.bathroom, alt: "Χώρος υγιεινής μετά από εργασίες" },
      { src: img.specialized, alt: "Τεχνικές εργασίες εγκατάστασης" },
    ],
    seoTitle: "Υδραυλικές Εγκαταστάσεις | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Υδραυλικές εγκαταστάσεις ύδρευσης και αποχέτευσης. Ζητήστε προσφορά από τη ΓΚΙΟΚΑ Ε. Construction.",
    showOnHome: true,
  },
  {
    slug: "eidikes-ypiresies",
    title: "Άλλες εξειδικευμένες κατασκευαστικές υπηρεσίες",
    shortTitle: "Ειδικές Υπηρεσίες",
    href: "/ypiresies#eidikes-ypiresies",
    summary:
      "Συμπληρωματικές εξειδικευμένες κατασκευαστικές υπηρεσίες ανάλογα με τις ανάγκες του έργου.",
    description:
      "Παρέχουμε επιπλέον εξειδικευμένες κατασκευαστικές υπηρεσίες όπου το έργο το απαιτεί, σε συνεργασία με τις υπόλοιπες δραστηριότητες της εταιρείας.",
    applications: [
      "Συμπληρωματικές τεχνικές εργασίες",
      "Συνδυασμένες κατασκευαστικές παρεμβάσεις",
      "Προσαρμοσμένες λύσεις έργου",
    ],
    image: img.facade,
    imageAlt: "Εξειδικευμένες κατασκευαστικές υπηρεσίες",
    seoTitle: "Εξειδικευμένες Κατασκευαστικές Υπηρεσίες | ΓΚΙΟΚΑ Ε. Construction",
    seoDescription:
      "Εξειδικευμένες κατασκευαστικές υπηρεσίες προσαρμοσμένες στις ανάγκες του έργου σας.",
    showOnHome: false,
    categoryGroup: "specialized",
  },
];

export const homeServices = services.filter((s) => s.showOnHome);

export const serviceSelectOptions = services.map((s) => ({
  value: s.slug,
  label: s.title,
}));

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceByHref(href: string) {
  return services.find((s) => s.href === href || s.href.startsWith(href));
}
