export const company = {
  name: "ΓΚΙΟΚΑ Ε. Construction",
  legalName: "Γκιοκά Ε. Construction",
  tagline: "Ολοκληρωμένες κατασκευαστικές λύσεις",
  logoSrc: "/images/logo.png",
  logoLightSrc: "/images/logo-light.png",

  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? "210 123 4567",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "info@gkiokaconstruction.gr",
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "Αθήνα, Ελλάδα",
  hours: [
    { days: "Δευτέρα – Παρασκευή", time: "09:00 – 18:00" },
    { days: "Σάββατο", time: "Κατόπιν ραντεβού" },
    { days: "Κυριακή", time: "Κλειστά" },
  ],
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=23.70%2C37.96%2C23.76%2C38.00&layer=mapnik",
  mapLink: "https://www.openstreetmap.org/#map=14/37.9838/23.7275",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://gkiokaconstructiongr.vercel.app",
  social: {
    // Configurable placeholders — leave empty until real profiles exist
  },
  aboutShort:
    "Η ΓΚΙΟΚΑ Ε. Construction αναλαμβάνει θερμομονώσεις, ανακαινίσεις, επενδύσεις, χρωματισμούς, σκυροδέματα, ικριώματα και υδραυλικές εγκαταστάσεις με έμφαση στην ποιότητα, τη συνέπεια και την τεχνική ακρίβεια.",
  philosophy:
    "Κάθε έργο προσεγγίζεται με προσοχή στη λεπτομέρεια, σαφή επικοινωνία και οργανωμένη εκτέλεση — από την πρώτη συνάντηση έως την παράδοση.",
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
    title: "Ποιότητα Κατασκευής",
    description: "Προσεκτική εκτέλεση με έμφαση στην ακρίβεια και τα υλικά.",
    icon: "shield" as const,
  },
  {
    title: "Έμπειρο Συνεργείο",
    description: "Οργανωμένες ομάδες για κάθε κατηγορία εργασιών.",
    icon: "hardhat" as const,
  },
  {
    title: "Συνέπεια & Αξιοπιστία",
    description: "Σαφή χρονοδιαγράμματα και διαφανής ενημέρωση.",
    icon: "calendar" as const,
  },
  {
    title: "Ενεργειακή Αναβάθμιση",
    description: "Θερμομονωτικές λύσεις για σύγχρονες κατοικίες.",
    icon: "leaf" as const,
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Επικοινωνία",
    description:
      "Μιλάμε για τις ανάγκες του έργου σας και συλλέγουμε τα βασικά στοιχεία.",
  },
  {
    step: "02",
    title: "Μελέτη & Πρόταση",
    description:
      "Αξιολογούμε τις εργασίες και σας παρουσιάζουμε σαφή πρόταση εργασίας.",
  },
  {
    step: "03",
    title: "Υλοποίηση",
    description:
      "Οργανώνουμε το συνεργείο και εκτελούμε τις εργασίες με συνέπεια.",
  },
  {
    step: "04",
    title: "Παράδοση",
    description:
      "Ολοκληρώνουμε το έργο και παραδίδουμε τον χώρο έτοιμο προς χρήση.",
  },
] as const;
