export const company = {
  name: "Gjoka Construction",
  legalName: "Gjoka Construction",
  tagline: "Ανακαινίσεις & κατασκευαστικές εργασίες",
  logoSrc: "/images/logo.png",
  logoLightSrc: "/images/logo-light.png",

  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? "698 704 2691",
  /** Fixed line, shown under the mobile as the alternative. */
  landline: "211 417 7206",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "gjoka.construction1@gmail.com",
  /** Registered name and address as given by the owner; the privacy policy shows the same. */
  registeredName: "ΓΚΙΟΚΑ Ε. CONSTRUCTION Ε.Ε.",
  address: "Πέτρου Ράλλη 452, Νίκαια 184 51",
  postal: { street: "Πέτρου Ράλλη 452", city: "Νίκαια", zip: "184 51", region: "Αττική" },
  hours: [
    { days: "Δευτέρα-Παρασκευή", time: "09:00-18:00" },
    { days: "Σάββατο", time: "Κατόπιν ραντεβού" },
    { days: "Κυριακή", time: "Κλειστά" },
  ],
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=23.70%2C37.96%2C23.76%2C38.00&layer=mapnik",
  mapLink: "https://www.openstreetmap.org/#map=14/37.9838/23.7275",
  /** The one official address. Canonicals, sitemap, structured data and emails all read it from here. */
  siteUrl: "https://www.gjokaconstruction.gr",
  /** Google Maps listing "Gjoka Construction", Πέτρου Ράλλη 452, from the link the owner sent. */
  google: {
    map: "https://www.google.com/maps?cid=11754857089227101121",
    reviews: "https://www.google.com/maps/place//data=!4m4!3m3!1s0x14a1bb3304024005:0xa321a43e24dd13c1!9m1!1b1",
    writeReview: "https://www.google.com/maps/place//data=!4m3!3m2!1s0x14a1bb3304024005:0xa321a43e24dd13c1!12e1",
    geo: { latitude: 37.9649322, longitude: 23.6347595 },
  },
  social: {},
  aboutShort:
    "Η Gjoka Construction ασχολείται κυρίως με ανακαινίσεις κατοικιών και επαγγελματικών χώρων, καλύπτοντας ένα ευρύ φάσμα συναφών κατασκευαστικών εργασιών, από εσωτερικές διαμορφώσεις έως εργασίες όψης και εγκαταστάσεις.",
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
    title: "Προσεγμένη εκτέλεση",
    description: "Ίδια προσοχή σε κάθε στάδιο, από την υποδομή έως το τελείωμα.",
    icon: "shield" as const,
  },
  {
    title: "Οργανωμένο συνεργείο",
    description: "Συντονισμός όλων των εργασιών με βάση τις ανάγκες του χώρου.",
    icon: "hardhat" as const,
  },
  {
    title: "Τακτική ενημέρωση",
    description: "Σαφής επικοινωνία από την πρώτη συζήτηση έως την παράδοση.",
    icon: "calendar" as const,
  },
  {
    title: "Ολοκληρωμένες παρεμβάσεις",
    description: "Εσωτερικές διαμορφώσεις, όψεις και εγκαταστάσεις στο ίδιο έργο.",
    icon: "leaf" as const,
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Επικοινωνία",
    description:
      "Συζητάμε τις ανάγκες και τις προτεραιότητές σας και καταγράφουμε τις εργασίες που απαιτούνται.",
  },
  {
    step: "02",
    title: "Αυτοψία & πρόταση",
    description:
      "Εξετάζουμε τον χώρο επί τόπου ή με βάση τα στοιχεία σας και σας παρουσιάζουμε σαφή πρόταση εργασιών.",
  },
  {
    step: "03",
    title: "Υλοποίηση",
    description:
      "Οι εργασίες εκτελούνται με οργανωμένο πρόγραμμα και τακτική ενημέρωση σε κάθε στάδιο.",
  },
  {
    step: "04",
    title: "Παράδοση",
    description:
      "Ολοκληρώνουμε τις εργασίες και παραδίδουμε τον χώρο καθαρό και έτοιμο προς χρήση.",
  },
] as const;
