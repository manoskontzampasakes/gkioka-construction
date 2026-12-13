/**
 * Catalogue of the company's own site photographs (public/photos).
 * Exported from the originals at 2400px max, EXIF (incl. GPS) stripped.
 *
 * `stage` describes what the photo shows, not a claim about the project:
 * "build" = taken during works, "done" = finished space.
 * `year` is the year the photo was taken (from the camera file name).
 */
export type Category = "residential" | "commercial" | "renovation" | "drywall" | "finishes";
export type Stage = "build" | "done";

export type Photo = {
  id: string;
  src: string;
  w: number;
  h: number;
  alt: string;
  title: string;
  category: Category;
  stage: Stage;
  year: string;
};

export const CATEGORY_LABEL: Record<Category, string> = {
  residential: "Κατοικίες",
  commercial: "Επαγγελματικοί χώροι",
  renovation: "Ανακαινίσεις",
  drywall: "Ξηρά δόμηση",
  finishes: "Επενδύσεις & φινιρίσματα",
};

export const STAGE_LABEL: Record<Stage, string> = {
  build: "Κατά την κατασκευή",
  done: "Ολοκληρωμένος χώρος",
};

const L = { w: 2400, h: 1800 };
const P = { w: 1800, h: 2400 };

const raw: Array<Omit<Photo, "src"> > = [
  { id: "house-sea-exterior", ...L, year: "2025", category: "residential", stage: "done", title: "Μονοκατοικία με θέα στη θάλασσα", alt: "Λευκή διώροφη μονοκατοικία με πέτρινο μαντρότοιχο και θέα στη θάλασσα" },
  { id: "house-hillside", ...L, year: "2025", category: "residential", stage: "done", title: "Κατοικία σε επικλινές οικόπεδο", alt: "Νεόδμητη λευκή κατοικία με βεράντες σε πλαγιά, με πέτρινη αντιστήριξη" },
  { id: "facade-scaffolding", ...P, year: "2025", category: "residential", stage: "build", title: "Εργασίες όψεων πολυκατοικίας", alt: "Πολυώροφη πολυκατοικία με σκαλωσιά και προστατευτικό δίχτυ σε όλη την πρόσοψη" },
  { id: "terrace-built-in-bench", ...L, year: "2020", category: "residential", stage: "build", title: "Χτιστός καναπές ταράτσας", alt: "Ταράτσα με χτιστό καναπέ σε σχήμα Γ από τσιμεντοκονία, κατά τις εργασίες" },

  { id: "office-reception", ...P, year: "2025", category: "commercial", stage: "done", title: "Υποδοχή γραφείων", alt: "Χώρος υποδοχής γραφείων με πάγκο από σκούρο ξύλο, φωτισμό ράγας και μεγάλα παράθυρα" },
  { id: "showroom-mezzanine", ...P, year: "2025", category: "commercial", stage: "done", title: "Εκθεσιακός χώρος με πατάρι", alt: "Πατάρι εκθεσιακού χώρου με γυάλινο κιγκλίδωμα, γυαλιστερό δάπεδο και γραμμικό φωτισμό" },
  { id: "lobby-marble-lounge", ...L, year: "2021", category: "commercial", stage: "done", title: "Είσοδος με μαρμάρινες επενδύσεις", alt: "Είσοδος με μαρμάρινες επενδύσεις τοίχων, σκούρο δάπεδο και κρυφό φωτισμό οροφής" },
  { id: "glass-partition-corridor", ...P, year: "2025", category: "commercial", stage: "done", title: "Διάδρομος με γυάλινα χωρίσματα", alt: "Διάδρομος γραφείων με γυάλινα χωρίσματα σε μαύρο μεταλλικό πλαίσιο" },
  { id: "stair-elevator-lobby", ...P, year: "2025", category: "commercial", stage: "done", title: "Κεφαλόσκαλο και ανελκυστήρας", alt: "Χώρος ορόφου με ανελκυστήρα, μεταλλικό κιγκλίδωμα κλιμακοστασίου και γραμμικά φωτιστικά" },
  { id: "meeting-room", ...P, year: "2025", category: "commercial", stage: "done", title: "Αίθουσα συσκέψεων", alt: "Αίθουσα συσκέψεων λίγο πριν την παράδοση, με τα έπιπλα ακόμη στο προστατευτικό νάιλον" },
  { id: "commercial-linear-lighting", ...P, year: "2025", category: "commercial", stage: "build", title: "Κατάστημα με γραμμικό φωτισμό", alt: "Επαγγελματικός χώρος με λευκή ψευδοροφή, γραμμικά φωτιστικά και κρεμαστά φωτιστικά" },
  { id: "steel-glass-partition", ...L, year: "2025", category: "commercial", stage: "build", title: "Μεταλλικά κουφώματα και τεχνητός βράχος", alt: "Μαύρα μεταλλικά κουφώματα με γυαλί, ξύλινο δάπεδο και τοίχος με επένδυση τεχνητού βράχου" },
  { id: "commercial-hall-progress", ...L, year: "2020", category: "commercial", stage: "build", title: "Αίθουσα σε φάση εργασιών", alt: "Μεγάλη επαγγελματική αίθουσα σε φάση εργασιών, με σκελετό ψευδοροφής και τυλιγμένες κολόνες" },

  { id: "kitchen-stone-wall", ...P, year: "2020", category: "renovation", stage: "done", title: "Κουζίνα με πέτρινο τοίχο", alt: "Ανακαινισμένη κουζίνα με νησίδα, πέτρινο τοίχο και κρυφό φωτισμό στην ψευδοροφή" },
  { id: "living-fireplace-marble", ...L, year: "2019", category: "renovation", stage: "done", title: "Σαλόνι με τζάκι", alt: "Σαλόνι με μαρμάρινο δάπεδο και τζάκι με επένδυση διακοσμητικού επιχρίσματος" },
  { id: "living-room-ceiling-cove", ...L, year: "2020", category: "renovation", stage: "done", title: "Σαλόνι με ψευδοροφή", alt: "Σαλόνι με ψευδοροφή από γυψοσανίδα, κρυφό φωτισμό και τοίχους με διακοσμητικό επίχρισμα" },
  { id: "traditional-living-microcement", ...P, year: "2025", category: "renovation", stage: "done", title: "Παραδοσιακό καθιστικό", alt: "Καθιστικό με χτιστό καναπέ, τοίχους και δάπεδο από μικροτσιμέντο και ξύλινα δοκάρια" },
  { id: "stone-wall-living", ...P, year: "2025", category: "renovation", stage: "done", title: "Τοίχος με πέτρα", alt: "Τοίχος με επένδυση σκούρας πέτρας, ξύλινο ράφι και δάπεδο από μικροτσιμέντο" },
  { id: "lounge-gypsum-ceiling", ...P, year: "2020", category: "renovation", stage: "done", title: "Καθιστικό με κρυφό φωτισμό", alt: "Μικρό καθιστικό με ψευδοροφή από γυψοσανίδα και κρυφό φωτισμό περιμετρικά" },
  { id: "kitchen-install-progress", ...L, year: "2020", category: "renovation", stage: "build", title: "Τοποθέτηση κουζίνας", alt: "Κουζίνα σε φάση τοποθέτησης, με καμπύλη ψευδοροφή και μπλε ντουλάπια" },
  { id: "living-room-progress", ...L, year: "2020", category: "renovation", stage: "build", title: "Σαλόνι πριν την παράδοση", alt: "Σαλόνι σε τελικές εργασίες, με κυκλική ψευδοροφή, τζάκι και βαμμένο τοίχο" },
  { id: "bathroom-tub-microcement", ...L, year: "2020", category: "renovation", stage: "done", title: "Μπάνιο με χτιστή μπανιέρα", alt: "Μπάνιο με χτιστή μπανιέρα και τοίχους από μικροτσιμέντο με επίτοιχα φωτιστικά" },
  { id: "bathroom-microcement-basin", ...P, year: "2020", category: "renovation", stage: "done", title: "Μπάνιο με χτιστό πάγκο", alt: "Μπάνιο με χτιστό πάγκο νιπτήρα από μικροτσιμέντο και κορμό ελιάς" },
  { id: "shower-microcement-curve", ...P, year: "2020", category: "renovation", stage: "done", title: "Ντουζιέρα με καμπύλο τοίχο", alt: "Ντουζιέρα με καμπύλο χτιστό τοίχο και πάγκο από μικροτσιμέντο με πέτρινο νιπτήρα" },
  { id: "bathroom-led-mirror", ...P, year: "2025", category: "renovation", stage: "done", title: "Μπάνιο με φωτιζόμενο καθρέφτη", alt: "Μπάνιο από μικροτσιμέντο με χτιστό νιπτήρα και φωτιζόμενο καθρέφτη" },

  { id: "team-drywall-site", ...L, year: "2025", category: "drywall", stage: "build", title: "Συνεργείο στο εργοτάξιο", alt: "Συνεργείο σε χώρο με νέους τοίχους και οροφή από γυψοσανίδα, κατά τις εργασίες" },
  { id: "drywall-framing-worker", ...P, year: "2025", category: "drywall", stage: "build", title: "Σκελετός ξηράς δόμησης", alt: "Τεχνίτης δίπλα σε μεταλλικό σκελετό τοίχου και οροφής από γυψοσανίδα" },
  { id: "ceiling-ducts-framing", w: 2400, h: 2368, year: "2025", category: "drywall", stage: "build", title: "Σκελετός ψευδοροφής και αεραγωγοί", alt: "Μεταλλικός σκελετός ψευδοροφής με αεραγωγούς κλιματισμού από πάνω" },
  { id: "drywall-partitions", ...L, year: "2021", category: "drywall", stage: "build", title: "Χωρίσματα από γυψοσανίδα", alt: "Νέα χωρίσματα από γυψοσανίδα σε ανοιχτό χώρο, πριν το στοκάρισμα" },
  { id: "black-ceiling-linear-led", ...L, year: "2025", category: "drywall", stage: "build", title: "Μαύρη οροφή με γραμμικό φωτισμό", alt: "Χώρος με μαύρη ψευδοροφή και ενσωματωμένες γραμμές φωτισμού LED" },

  { id: "marble-cladding", ...P, year: "2020", category: "finishes", stage: "done", title: "Επένδυση μαρμάρου", alt: "Τοίχοι με λευκό μάρμαρο με νερά και δάπεδο από μαύρο μάρμαρο" },
  { id: "venetian-plaster-dining", ...P, year: "2020", category: "finishes", stage: "done", title: "Διακοσμητικό επίχρισμα", alt: "Τοίχος τραπεζαρίας με γκρι διακοσμητικό επίχρισμα τύπου βενετσιάνικου σοβά" },
  { id: "ceiling-lacquer-cove", ...L, year: "2020", category: "finishes", stage: "done", title: "Γυαλιστερή οροφή με κρυφό φωτισμό", alt: "Ψευδοροφή με γυαλιστερό τελείωμα και θερμό κρυφό φωτισμό περιμετρικά" },
  { id: "ceiling-lacquer-detail", ...L, year: "2020", category: "finishes", stage: "done", title: "Λεπτομέρεια γυαλιστερής οροφής", alt: "Κοντινή λήψη γυαλιστερής οροφής με αντανακλάσεις και κρυφό φωτισμό" },
];

export const PHOTOS: Photo[] = raw.map((p) => ({ ...p, src: `/photos/${p.id}.jpg` }));

const byId = new Map(PHOTOS.map((p) => [p.id, p]));
export function photo(id: string): Photo {
  const p = byId.get(id);
  if (!p) throw new Error(`Unknown photo: ${id}`);
  return p;
}
