export const company = {
  name: "ΓΚΙΟΚΑ Ε. Construction",
  legalName: "Γκιοκά Ε. Construction",
  tagline: "Ανακαινίσεις & κατασκευαστικές εργασίες",
  logoSrc: "/images/logo.png",
  logoLightSrc: "/images/logo-light.png",

  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? "210 123 4567",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "info@gkiokaconstruction.gr",
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "Αθήνα, Ελλάδα",
  hours: [
    { days: "Δευτέρα-Παρασκευή", time: "09:00-18:00" },
    { days: "Σάββατο", time: "Κατόπιν ραντεβού" },
    { days: "Κυριακή", time: "Κλειστά" },
  ],
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=23.70%2C37.96%2C23.76%2C38.00&layer=mapnik",
  mapLink: "https://www.openstreetmap.org/#map=14/37.9838/23.7275",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://gkiokaconstructiongr.vercel.app",
  social: {},
  aboutShort:
    "Η ΓΚΙΟΚΑ Ε. Construction ασχολείται κυρίως με ανακαινίσεις κατοικιών και επαγγελματικών χώρων, καλύπτοντας ένα ευρύ φάσμα συναφών κατασκευαστικών εργασιών, από εσωτερικές διαμορφώσεις έως εργασίες όψης και εγκαταστάσεις.",
  philosophy:
    "Προσεγγίζουμε κάθε ανακαίνιση με μέτρο, σαφή επικοινωνία και προσοχή στη λεπτομέρεια, ώστε ο χώρος να παραδίδεται λειτουργικός και φροντισμένος.",
} as const;

export const navLinks = [
  { href: "/", label: "Αρχική" },
  { href: "/ypiresies", label: "Υπηρεσίες", hasDropdown: true },
  { href: "/erga", label: "Έργα" },
  { href: "/etaireia", label: "Η Εταιρεία" },
  { href: "/epikoinonia", label: "Επικοινωνία" },
] as const;

export const trustHighlights = [
  {
    title: "Ποιότητα Εργασίας",
    description: "Προσεγμένη εκτέλεση σε κάθε στάδιο της ανακαίνισης.",
    icon: "shield" as const,
  },
  {
    title: "Οργανωμένο Συνεργείο",
    description: "Συντονισμένες εργασίες ανάλογα με τις ανάγκες του χώρου.",
    icon: "hardhat" as const,
  },
  {
    title: "Συνέπεια & Ενημέρωση",
    description: "Καθαρή επικοινωνία από την αρχή έως την παράδοση.",
    icon: "calendar" as const,
  },
  {
    title: "Ολοκληρωμένες Παρεμβάσεις",
    description: "Από εσωτερικές εργασίες έως όψεις και εγκαταστάσεις.",
    icon: "leaf" as const,
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Επικοινωνία",
    description:
      "Συζητάμε τι θέλετε να αλλάξει στον χώρο σας και καταγράφουμε τις βασικές ανάγκες.",
  },
  {
    step: "02",
    title: "Αξιολόγηση & Πρόταση",
    description:
      "Βλέπουμε τις εργασίες επί τόπου ή με βάση τα στοιχεία που μας δίνετε και προτείνουμε σαφή προσέγγιση.",
  },
  {
    step: "03",
    title: "Υλοποίηση",
    description:
      "Προχωράμε στις εργασίες ανακαίνισης με οργανωμένο τρόπο και τακτική ενημέρωση.",
  },
  {
    step: "04",
    title: "Επιτυχής Παράδοση",
    description:
      "Ολοκληρώνουμε τις εργασίες και παραδίδουμε τον χώρο έτοιμο προς χρήση.",
  },
] as const;
