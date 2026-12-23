/**
 * Catalogue of the company's own site photographs (public/photos).
 * Exported from the originals at 2400px max, EXIF (incl. GPS) stripped.
 *
 * `stage` describes what the photo shows, not a claim about the project:
 * "build" = taken during works, "done" = finished space.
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
  { id: "house-sea-exterior", ...L, category: "residential", stage: "done", title: "Μονοκατοικία με θέα στη θάλασσα", alt: "Λευκή διώροφη μονοκατοικία με πέτρινο μαντρότοιχο και θέα στη θάλασσα" },
  { id: "house-hillside", ...L, category: "residential", stage: "done", title: "Κατοικία σε επικλινές οικόπεδο", alt: "Λευκή κατοικία τριών επιπέδων με μπαλκόνια σε πλαγιά, δίπλα σε χαμηλό πέτρινο τοίχο" },
  { id: "facade-scaffolding", ...P, category: "residential", stage: "build", title: "Εργασίες όψεων πολυκατοικίας", alt: "Πολυώροφη πολυκατοικία με σκαλωσιές σε δύο πλευρές και μπλε προστατευτικό δίχτυ στη μία" },
  { id: "terrace-built-in-bench", ...L, category: "residential", stage: "build", title: "Χτιστός καναπές εξωτερικού χώρου", alt: "Εξωτερικός χώρος με χτιστό γωνιακό καναπέ σε σκούρο γκρι, κατά τις εργασίες" },

  { id: "office-reception", ...P, category: "commercial", stage: "done", title: "Χώρος γραφείων", alt: "Χώρος γραφείων με μεγάλο πάγκο σε όψη σκούρου ξύλου, σκούρα οροφή με φωτισμό ράγας και μεγάλα παράθυρα" },
  { id: "showroom-mezzanine", ...P, category: "commercial", stage: "done", title: "Επαγγελματικός χώρος με πατάρι", alt: "Πατάρι επαγγελματικού χώρου με γυάλινο κιγκλίδωμα, γυαλιστερό ανοιχτόχρωμο δάπεδο και γραμμικά φωτιστικά" },
  { id: "lobby-marble-lounge", ...L, category: "commercial", stage: "done", title: "Χώρος με επένδυση σε όψη μαρμάρου", alt: "Χώρος με καμπύλο μουσταρδί καναπέ, τοίχο με νερά μαρμάρου, τοίχο με καθρέφτες, σκούρο γυαλιστερό δάπεδο και κρυφό φωτισμό" },
  { id: "glass-partition-corridor", ...P, category: "commercial", stage: "done", title: "Διάδρομος με γυάλινα χωρίσματα", alt: "Διάδρομος γραφείων με γυάλινα χωρίσματα με ριγέ αμμοβολή, σε μαύρο πλαίσιο" },
  { id: "stair-elevator-lobby", ...P, category: "commercial", stage: "done", title: "Κεφαλόσκαλο και ανελκυστήρας", alt: "Χώρος ορόφου με ανελκυστήρα, μεταλλικό κιγκλίδωμα κλιμακοστασίου και γραμμικά φωτιστικά" },
  { id: "meeting-room", ...P, category: "commercial", stage: "done", title: "Αίθουσα συσκέψεων", alt: "Αίθουσα συσκέψεων με γραμμικά φωτιστικά και οθόνη στον τοίχο, με το τραπέζι και τις καρέκλες σκεπασμένα με προστατευτικό νάιλον" },
  { id: "commercial-linear-lighting", ...P, category: "commercial", stage: "build", title: "Χώρος με γραμμικό φωτισμό", alt: "Χώρος σε τελικές εργασίες, με λευκή ψευδοροφή, μαύρες ράγες φωτισμού και ξύλινο πάγκο κατά μήκος του τοίχου" },
  { id: "steel-glass-partition", ...L, category: "commercial", stage: "build", title: "Μεταλλικά κουφώματα και τοίχος με όψη βράχου", alt: "Μαύρα μεταλλικά κουφώματα με γυαλί, δάπεδο με όψη ξύλου και τοίχος με όψη βράχου" },
  { id: "commercial-hall-progress", ...L, category: "commercial", stage: "build", title: "Αίθουσα σε φάση εργασιών", alt: "Μεγάλη επαγγελματική αίθουσα σε φάση εργασιών, με σκελετό ψευδοροφής και τυλιγμένες κολόνες" },

  { id: "kitchen-stone-wall", ...P, category: "renovation", stage: "build", title: "Κουζίνα με πέτρινο τοίχο", alt: "Κουζίνα στις τελικές εργασίες, με νησίδα, πέτρινο τοίχο, σποτ και κρυφό φωτισμό στην ψευδοροφή" },
  { id: "living-fireplace-marble", ...L, category: "renovation", stage: "done", title: "Σαλόνι με τζάκι", alt: "Σαλόνι με γυαλιστερό δάπεδο με νερά μαρμάρου και τζάκι με γκριζογάλανο διακοσμητικό επίχρισμα" },
  { id: "living-room-ceiling-cove", ...L, category: "renovation", stage: "done", title: "Σαλόνι με ψευδοροφή", alt: "Σαλόνι με ψευδοροφή από γυψοσανίδα, κρυφό φωτισμό και τοίχους με διακοσμητικό επίχρισμα" },
  { id: "traditional-living", ...P, category: "renovation", stage: "done", title: "Καθιστικό με γωνιακό καναπέ", alt: "Καθιστικό με γωνιακό καναπέ σε ξύλινη βάση, γκρι δάπεδο, ξύλινο δοκάρι και σκούρο τραπέζι από κορμό" },
  { id: "stone-wall-living", ...P, category: "renovation", stage: "done", title: "Πέτρινος τοίχος και τζάκι", alt: "Τοίχος με σκούρα πέτρα, ξύλινο ράφι, γκρι τζάκι και γκρι δάπεδο" },
  { id: "lounge-gypsum-ceiling", ...P, category: "renovation", stage: "done", title: "Καθιστικό με κρυφό φωτισμό", alt: "Μικρό καθιστικό με ψευδοροφή από γυψοσανίδα και κρυφό φωτισμό περιμετρικά" },
  { id: "kitchen-install-progress", ...L, category: "renovation", stage: "build", title: "Τοποθέτηση κουζίνας", alt: "Κουζίνα σε φάση τοποθέτησης, με καμπύλη ψευδοροφή και μπλε ντουλάπια" },
  { id: "living-room-progress", ...L, category: "renovation", stage: "build", title: "Σαλόνι πριν την παράδοση", alt: "Σαλόνι σε τελικές εργασίες, με κυκλική ψευδοροφή, τζάκι και τοίχο σε βαθύ κόκκινο" },
  { id: "bathroom-built-tub", ...L, category: "renovation", stage: "build", title: "Μπανιέρα σε χτιστή βάση", alt: "Λευκή οβάλ μπανιέρα σε χτιστή βάση, με δύο στρογγυλά επιτοίχια φωτιστικά και ξύλινες πήχεις, κατά τις τελικές εργασίες" },
  { id: "bathroom-built-basin", ...P, category: "renovation", stage: "done", title: "Μπάνιο με χτιστό πάγκο", alt: "Μπάνιο με χτιστό γκρι πάγκο, επικαθήμενο νιπτήρα με κόκκινο χείλος και κορμό δέντρου δίπλα του" },
  { id: "shower-curved-wall", ...P, category: "renovation", stage: "done", title: "Ντουζιέρα με καμπύλο τοίχο", alt: "Ντουζιέρα με καμπύλο χτιστό τοίχο και σκούρος γκρι πάγκος με πέτρινο νιπτήρα" },
  { id: "bathroom-led-mirror", ...P, category: "renovation", stage: "done", title: "Μπάνιο με φωτιζόμενο καθρέφτη", alt: "Μπάνιο σε ανοιχτούς γκρι τόνους, με χτιστό πάγκο με ενιαίο νιπτήρα και φωτιζόμενο καθρέφτη" },

  { id: "team-drywall-site", ...L, category: "drywall", stage: "build", title: "Συνεργείο στο εργοτάξιο", alt: "Συνεργείο σε χώρο με νέους τοίχους και οροφή από γυψοσανίδα, κατά τις εργασίες" },
  { id: "drywall-framing-worker", ...P, category: "drywall", stage: "build", title: "Σκελετός ξηράς δόμησης", alt: "Τεχνίτης στο εργοτάξιο, μπροστά σε μεταλλικό σκελετό για τοίχους και οροφή ξηράς δόμησης" },
  { id: "ceiling-ducts-framing", w: 2400, h: 2368, category: "drywall", stage: "build", title: "Σκελετός ψευδοροφής και αεραγωγοί", alt: "Μεταλλικός σκελετός ψευδοροφής με αεραγωγούς κλιματισμού από πάνω" },
  { id: "drywall-partitions", ...L, category: "drywall", stage: "build", title: "Επένδυση τοίχου με γυψοσανίδα", alt: "Τοίχος επενδυμένος με γυψοσανίδες πριν το στοκάρισμα, με προστατευμένο δάπεδο" },
  { id: "black-ceiling-linear-led", ...L, category: "drywall", stage: "build", title: "Μαύρη οροφή με φωτεινές γραμμές", alt: "Χώρος σε τελικές εργασίες, με μαύρη ψευδοροφή και ενσωματωμένες λευκές γραμμές φωτισμού" },

  { id: "marble-cladding", ...P, category: "finishes", stage: "done", title: "Επένδυση με νερά μαρμάρου", alt: "Τοίχοι με γυαλιστερή λευκή επένδυση με γκρι νερά και δάπεδο με ασπρόμαυρα νερά μαρμάρου" },
  { id: "venetian-plaster-dining", ...P, category: "finishes", stage: "done", title: "Διακοσμητικό επίχρισμα", alt: "Τοίχος τραπεζαρίας με γκρι διακοσμητικό επίχρισμα τύπου βενετσιάνικου σοβά" },
  { id: "ceiling-lacquer-cove", ...L, category: "finishes", stage: "build", title: "Γυαλιστερή οροφή με κρυφό φωτισμό", alt: "Ψευδοροφή με γυαλιστερό κεντρικό τμήμα και θερμό κρυφό φωτισμό περιμετρικά, πριν μπουν τα φωτιστικά" },
  { id: "ceiling-lacquer-detail", ...L, category: "finishes", stage: "build", title: "Λεπτομέρεια γυαλιστερής οροφής", alt: "Κοντινή λήψη της γυαλιστερής οροφής, με αντανακλάσεις από τα παράθυρα και θερμό κρυφό φωτισμό" },
];

export const PHOTOS: Photo[] = raw.map((p) => ({ ...p, src: `/photos/${p.id}.jpg` }));

const byId = new Map(PHOTOS.map((p) => [p.id, p]));
export function photo(id: string): Photo {
  const p = byId.get(id);
  if (!p) throw new Error(`Unknown photo: ${id}`);
  return p;
}
