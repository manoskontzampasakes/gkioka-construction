/**
 * The interactive room on the homepage. `order` is the usual sequence of the works inside a space;
 * outside works have none because they can run at the same time.
 */
export type RoomWork = {
  slug: string;
  label: string;
  order: number | null;
  text: string;
  before: string;
  href: string;
  photo: string;
};

export const roomWorks: RoomWork[] = [
  {
    slug: "gypsosanides",
    label: "Οροφή",
    order: 2,
    text: "Ψευδοροφή από γυψοσανίδα με κρυφό ή γραμμικό φωτισμό. Κρύβει καλώδια και αεραγωγούς και αλλάζει την αίσθηση του ύψους.",
    before: "Πριν κλείσει η οροφή, πρέπει να έχουν περάσει όλα τα δίκτυα.",
    href: "/ypiresies/gypsosanides",
    photo: "ceiling-lacquer-cove",
  },
  {
    slug: "chromatismoi",
    label: "Τοίχοι",
    order: 5,
    text: "Στοκάρισμα, τρίψιμο και βαφή ή διακοσμητικό επίχρισμα. Είναι η τελευταία μεγάλη εργασία και αυτή που βλέπετε κάθε μέρα.",
    before: "Βάφουμε αφού τελειώσουν οι εργασίες που βγάζουν σκόνη.",
    href: "/ypiresies/chromatismoi",
    photo: "venetian-plaster-dining",
  },
  {
    slug: "dapeda-ependiseis",
    label: "Δάπεδο",
    order: 4,
    text: "Νέο δάπεδο και επενδύσεις τοίχων, πάνω σε υπόστρωμα με σωστή στάθμη. Το ίδιο υλικό σε γειτονικά δωμάτια τα δείχνει μεγαλύτερα.",
    before: "Πρώτα ελέγχονται οι στάθμες και κλείνουν οι σωληνώσεις.",
    href: "/ypiresies/dapeda-ependiseis",
    photo: "marble-cladding",
  },
  {
    slug: "ydravlikes-egkatastaseis",
    label: "Υδραυλικά",
    order: 1,
    text: "Νέες σωληνώσεις ύδρευσης και αποχέτευσης για μπάνιο και κουζίνα. Δεν φαίνονται στο τέλος, αλλά καθορίζουν όλα τα επόμενα.",
    before: "Ξεκινούν πρώτα, όσο οι τοίχοι και το δάπεδο είναι ανοιχτά.",
    href: "/ypiresies/ydravlikes-egkatastaseis",
    photo: "shower-curved-wall",
  },
  {
    slug: "eidikes-kataskeves",
    label: "Χτιστά έπιπλα",
    order: 3,
    text: "Χτιστοί καναπέδες, πάγκοι και νιπτήρες, στις ακριβείς διαστάσεις του χώρου.",
    before: "Χτίζονται πριν από το τελικό δάπεδο και τη βαφή.",
    href: "/ypiresies#eidikes-kataskeves",
    photo: "terrace-built-in-bench",
  },
  {
    slug: "thermomonoseis",
    label: "Εξωτερική μόνωση",
    order: null,
    text: "Θερμομόνωση στην εξωτερική πλευρά των τοίχων, για πιο σταθερή θερμοκρασία μέσα στο σπίτι και ανανεωμένη όψη.",
    before: "Γίνεται απ' έξω, συχνά παράλληλα με τις εσωτερικές εργασίες.",
    href: "/ypiresies/thermomonoseis",
    photo: "house-sea-exterior",
  },
];
