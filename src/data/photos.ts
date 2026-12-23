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
  { id: "house-sea-exterior", ...L, category: "residential", stage: "done", title: "Λευκή κατοικία κοντά στη θάλασσα", alt: "Λευκή διώροφη κατοικία με πέτρινο μαντρότοιχο, με τη θάλασσα στο βάθος" },
  { id: "house-hillside", ...L, category: "residential", stage: "done", title: "Λευκή κατοικία σε πλαγιά", alt: "Λευκή κατοικία με μπαλκόνια σε πλαγιά, δίπλα σε χαμηλό πέτρινο τοίχο" },
  { id: "facade-scaffolding", ...P, category: "residential", stage: "build", title: "Σκαλωσιές σε πολυκατοικία", alt: "Πολυώροφη πολυκατοικία με σκαλωσιές σε δύο πλευρές και μπλε προστατευτικό δίχτυ στη μία" },
  { id: "terrace-built-in-bench", ...L, category: "residential", stage: "build", title: "Χτιστός καναπές εξωτερικού χώρου", alt: "Εξωτερικός χώρος με χτιστό γωνιακό καναπέ σε σκούρο τόνο, κατά τις εργασίες" },

  { id: "office-reception", ...P, category: "commercial", stage: "done", title: "Χώρος γραφείων", alt: "Χώρος γραφείων με μεγάλο σκούρο πάγκο, σκούρα οροφή με φωτισμό ράγας και μεγάλα παράθυρα" },
  { id: "showroom-mezzanine", ...P, category: "commercial", stage: "done", title: "Επαγγελματικός χώρος δύο επιπέδων", alt: "Πάνω επίπεδο επαγγελματικού χώρου, με γυάλινο κιγκλίδωμα, γυαλιστερό ανοιχτόχρωμο δάπεδο και γραμμικά φωτιστικά" },
  { id: "lobby-marble-lounge", ...L, category: "commercial", stage: "done", title: "Χώρος με επένδυση σε όψη μαρμάρου", alt: "Χώρος με καμπύλο μουσταρδί καναπέ, τοίχο με νερά μαρμάρου, τοίχο με καθρέφτες, σκούρο γυαλιστερό δάπεδο και κρυφό φωτισμό" },
  { id: "glass-partition-corridor", ...P, category: "commercial", stage: "done", title: "Διάδρομος με γυάλινα χωρίσματα", alt: "Διάδρομος με γυάλινα χωρίσματα με ριγέ σχέδιο, σε μαύρο πλαίσιο" },
  { id: "stair-elevator-lobby", ...P, category: "commercial", stage: "done", title: "Χώρος με ανελκυστήρα και σκάλα", alt: "Χώρος ορόφου με ανελκυστήρα, μαύρο κιγκλίδωμα σκάλας και γραμμικά φωτιστικά" },
  { id: "meeting-room", ...P, category: "commercial", stage: "done", title: "Αίθουσα συσκέψεων", alt: "Αίθουσα συσκέψεων με γραμμικά φωτιστικά και οθόνη στον τοίχο, με το τραπέζι και τις καρέκλες σκεπασμένα με προστατευτικό νάιλον" },
  { id: "commercial-linear-lighting", ...P, category: "commercial", stage: "build", title: "Χώρος με γραμμικό φωτισμό", alt: "Χώρος σε εργασίες, με λευκή οροφή, μαύρες ράγες φωτισμού και ξύλινο πάγκο κατά μήκος του τοίχου" },
  { id: "steel-glass-partition", ...L, category: "commercial", stage: "build", title: "Μαύρα κουφώματα και τοίχος με όψη βράχου", alt: "Μαύρα κουφώματα με γυαλί, δάπεδο με όψη ξύλου και τοίχος με όψη βράχου, κατά τις εργασίες" },
  { id: "commercial-hall-progress", ...L, category: "commercial", stage: "build", title: "Μεγάλη αίθουσα σε εργασίες", alt: "Μεγάλη αίθουσα σε εργασίες, με σκελετό ψευδοροφής, αεραγωγούς και τυλιγμένες κολόνες" },

  { id: "kitchen-stone-wall", ...P, category: "renovation", stage: "build", title: "Κουζίνα με πέτρινο τοίχο", alt: "Κουζίνα σε τελικές εργασίες, με νησίδα, πέτρινο τοίχο, σποτ και κρυφό φωτισμό στην οροφή" },
  { id: "living-fireplace-marble", ...L, category: "renovation", stage: "done", title: "Χώρος με τζάκι", alt: "Χώρος με τζάκι σε γκριζογάλανο διακοσμητικό τελείωμα και γυαλιστερό δάπεδο με νερά μαρμάρου" },
  { id: "living-room-ceiling-cove", ...L, category: "renovation", stage: "done", title: "Σαλόνι με ψευδοροφή", alt: "Σαλόνι με ψευδοροφή, κρυφό φωτισμό και σκούρο διακοσμητικό τοίχο" },
  { id: "traditional-living", ...P, category: "renovation", stage: "done", title: "Καθιστικό με γωνιακό καναπέ", alt: "Καθιστικό με γωνιακό καναπέ, γκρι δάπεδο, ξύλινο δοκάρι και σκούρο χαμηλό τραπέζι" },
  { id: "stone-wall-living", ...P, category: "renovation", stage: "done", title: "Τοίχος με όψη πέτρας και τζάκι", alt: "Σκούρος τοίχος με όψη πέτρας, ξύλινο ράφι, γκρι τζάκι και γκρι δάπεδο" },
  { id: "lounge-gypsum-ceiling", ...P, category: "renovation", stage: "done", title: "Χώρος με κρυφό φωτισμό", alt: "Χώρος με δύο καναπέδες, ψευδοροφή με σποτ και κρυφό φωτισμό περιμετρικά" },
  { id: "kitchen-install-progress", ...L, category: "renovation", stage: "build", title: "Τοποθέτηση κουζίνας", alt: "Κουζίνα με μπλε ντουλάπια κατά την τοποθέτηση, με καμπύλη στην οροφή" },
  { id: "living-room-progress", ...L, category: "renovation", stage: "build", title: "Χώρος με τζάκι σε εργασίες", alt: "Χώρος σε τελικές εργασίες, με κυκλικό στοιχείο οροφής με κρυφό φωτισμό, τζάκι και τοίχο σε βαθύ κόκκινο" },
  { id: "bathroom-built-tub", ...L, category: "renovation", stage: "build", title: "Μπανιέρα σε χτιστή βάση", alt: "Λευκή μπανιέρα σε χτιστή βάση, με δύο στρογγυλά επιτοίχια φωτιστικά, κατά τις τελικές εργασίες" },
  { id: "bathroom-built-basin", ...P, category: "renovation", stage: "done", title: "Μπάνιο με χτιστό πάγκο", alt: "Μπάνιο με χτιστό γκρι πάγκο, επικαθήμενο νιπτήρα και ξύλινο κορμό δίπλα του" },
  { id: "shower-curved-wall", ...P, category: "renovation", stage: "done", title: "Ντουζιέρα με καμπύλο τοίχο", alt: "Ντουζιέρα με καμπύλο τοίχο και σκούρος γκρι πάγκος με νιπτήρα σε όψη πέτρας" },
  { id: "bathroom-led-mirror", ...P, category: "renovation", stage: "done", title: "Μπάνιο με φωτιζόμενο καθρέφτη", alt: "Μπάνιο σε ανοιχτούς γκρι τόνους, με χτιστό πάγκο με ενιαίο νιπτήρα και φωτιζόμενο καθρέφτη" },

  { id: "team-drywall-site", ...L, category: "drywall", stage: "build", title: "Χώρος με γυψοσανίδες σε εργασίες", alt: "Άνθρωποι στο εργοτάξιο, σε χώρο με νέους τοίχους και οροφή από γυψοσανίδα" },
  { id: "drywall-framing-worker", ...P, category: "drywall", stage: "build", title: "Σκελετός ξηράς δόμησης", alt: "Μεταλλικός σκελετός για τοίχους και οροφή ξηράς δόμησης, με έναν άνθρωπο στο εργοτάξιο" },
  { id: "ceiling-ducts-framing", w: 2400, h: 2368, category: "drywall", stage: "build", title: "Σκελετός ψευδοροφής και αεραγωγοί", alt: "Μεταλλικός σκελετός ψευδοροφής με αεραγωγούς από πάνω" },
  { id: "drywall-partitions", ...L, category: "drywall", stage: "build", title: "Επένδυση τοίχου με γυψοσανίδα", alt: "Τοίχος επενδυμένος με γυψοσανίδες πριν το στοκάρισμα, με προστατευμένο δάπεδο" },
  { id: "black-ceiling-linear-led", ...L, category: "drywall", stage: "build", title: "Μαύρη οροφή με λευκές γραμμές", alt: "Χώρος σε τελικές εργασίες, με μαύρη οροφή και ενσωματωμένες λευκές γραμμές" },

  { id: "marble-cladding", ...P, category: "finishes", stage: "done", title: "Επένδυση με νερά μαρμάρου", alt: "Τοίχοι με γυαλιστερή λευκή επένδυση με γκρι νερά και δάπεδο με ασπρόμαυρα νερά μαρμάρου" },
  { id: "venetian-plaster-dining", ...P, category: "finishes", stage: "done", title: "Διακοσμητικό τελείωμα τοίχου", alt: "Τοίχος με σκούρο γκρι διακοσμητικό τελείωμα, δίπλα σε τραπεζαρία" },
  { id: "ceiling-lacquer-cove", ...L, category: "finishes", stage: "build", title: "Γυαλιστερή οροφή με κρυφό φωτισμό", alt: "Οροφή με γυαλιστερό κεντρικό τμήμα και θερμό κρυφό φωτισμό περιμετρικά, κατά τις εργασίες" },
  { id: "ceiling-lacquer-detail", ...L, category: "finishes", stage: "build", title: "Λεπτομέρεια γυαλιστερής οροφής", alt: "Κοντινή λήψη της γυαλιστερής οροφής, με αντανακλάσεις από τα παράθυρα και θερμό κρυφό φωτισμό" },
];

export const PHOTOS: Photo[] = raw.map((p) => ({ ...p, src: `/photos/${p.id}.jpg` }));

const byId = new Map(PHOTOS.map((p) => [p.id, p]));
export function photo(id: string): Photo {
  const p = byId.get(id);
  if (!p) throw new Error(`Unknown photo: ${id}`);
  return p;
}
