import { DepthArt } from "@/components/shared/DepthArt";
import Link from "next/link";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { company } from "@/data/company";
import { JsonLd, faqSchema } from "@/lib/schema";

export const homeFaqs = [
  {
    question: `Τι εργασίες αναλαμβάνει η ${company.name};`,
    answer:
      "Ανακαινίσεις κατοικιών και επαγγελματικών χώρων και τις κατασκευαστικές εργασίες που τις συνοδεύουν: εξωτερική θερμομόνωση, γυψοσανίδες και ψευδοροφές, δάπεδα και επενδύσεις με μάρμαρο και πέτρα, ελαιοχρωματισμούς, υδραυλικά, σκυροδέματα, ικριώματα και ειδικές κατασκευές όπως χτιστούς καναπέδες και πάγκους.",
  },
  {
    question: "Αναλαμβάνετε ολοκληρωμένη ανακαίνιση;",
    answer:
      "Ναι. Οργανώνουμε όλες τις εργασίες στη σωστή σειρά, από την υποδομή και τις εγκαταστάσεις έως τα τελειώματα, ώστε να έχετε έναν συντονισμό αντί για πολλά διαφορετικά συνεργεία.",
  },
  {
    question: "Σε ποια περιοχή δραστηριοποιείστε;",
    answer:
      "Η έδρα μας είναι στη Νίκαια Αττικής και αναλαμβάνουμε έργα στην Αθήνα. Για έργα στην υπόλοιπη Αττική και σε άλλες περιοχές της Ελλάδας, στείλτε μας την τοποθεσία και μια περιγραφή και σας απαντάμε αν μπορούμε να τα αναλάβουμε.",
  },
  {
    question: "Πόσο κοστίζει μια ανακαίνιση στην Αθήνα;",
    answer:
      "Εξαρτάται κυρίως από το αν αλλάζουν τα δίκτυα, από τα μπάνια και την κουζίνα, από τα υλικά και από την πρόσβαση στον χώρο. Γι' αυτό δεν δίνουμε γενική τιμή ανά τετραγωνικό. Μετά την αυτοψία παίρνετε πρόταση για τις συγκεκριμένες εργασίες.",
  },
  {
    question: "Αναλαμβάνετε και επαγγελματικούς χώρους;",
    answer:
      "Ναι. Έχουμε εκτελέσει εργασίες σε γραφεία, καταστήματα, εκθεσιακούς χώρους και εισόδους πολυκατοικιών, εκτός από κατοικίες. Δείτε παραδείγματα στη σελίδα Έργα.",
  },
  {
    question: "Πώς ζητάω προσφορά;",
    answer:
      "Συμπληρώνετε τη φόρμα αιτήματος ή μας καλείτε. Στη συνέχεια βλέπουμε τον χώρο, επί τόπου ή από φωτογραφίες, και σας παρουσιάζουμε αναλυτική πρόταση εργασιών. Το κόστος εξαρτάται από την κατάσταση του χώρου και το εύρος της παρέμβασης.",
  },
];

export function HomeFAQ() {
  return (
    <section className="depth bg-[#f4f3f0]/[0.95] py-16 sm:py-24" aria-labelledby="home-faq-title">
      <DepthArt kind="b" strong />
      <JsonLd data={faqSchema(homeFaqs)} />
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div data-g="heading" className="lg:col-span-4 xl:col-span-4">
          <p className="kicker flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            Συχνές ερωτήσεις
          </p>
          <h2
            id="home-faq-title"
            className="mt-4 text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.025em] text-charcoal sm:text-[clamp(1.85rem,2.8vw,2.6rem)]"
          >
            Ό,τι χρειάζεται να ξέρετε πριν ξεκινήσουμε.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Για ερωτήσεις ανά εργασία, δείτε τη σελίδα κάθε{" "}
            <Link href="/ypiresies" className="font-semibold text-brand hover:underline">
              υπηρεσίας
            </Link>
            .
          </p>
        </div>
        <div className="lg:col-span-5">
          <FAQAccordion items={homeFaqs} />
        </div>
      </div>
    </section>
  );
}
