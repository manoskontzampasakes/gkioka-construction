import { Resend } from "resend";
import { company } from "@/data/company";
import { services } from "@/data/services";
import type { AttachmentMeta } from "./validations/quote";

export type QuoteEmailPayload = {
  /** Kept for the database record only; not shown in the emails. */
  reference: string;
  customerName: string;
  email: string;
  phone: string;
  serviceCategory: string;
  projectLocation: string;
  description: string;
  budget?: string | null;
  attachments: AttachmentMeta[];
  /** Uploaded files, sent along with the notification to the company. */
  files?: { filename: string; content: Buffer }[];
  createdAt: string;
};

export type EmailSendResult =
  | { status: "SENT" }
  | { status: "NOT_CONFIGURED" }
  | { status: "FAILED"; error: string };

const BRAND = "#C92332";
const BRAND_SOFT = "#FBEFF0";
const INK = "#171B21";
const TEXT = "#3A3F47";
const MUTED = "#7A7F87";
const LINE = "#ECEAE6";
const BG = "#EFEEEB";
const PANEL = "#F7F6F3";
const FONT = "'Segoe UI',-apple-system,Roboto,Helvetica,Arial,sans-serif";

function siteUrl() {
  return company.siteUrl;
}

function serviceOf(slug: string) {
  return services.find((s) => s.slug === slug);
}

function serviceLabel(slug: string) {
  return serviceOf(slug)?.title ?? slug;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("el-GR", {
    timeZone: "Europe/Athens",
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/** Shared frame: dark header with logo, optional photo, white card, footer. */
function layout({
  preheader,
  title,
  banner,
  body,
}: {
  preheader: string;
  title: string;
  banner?: { src: string; alt: string };
  body: string;
}) {
  const url = siteUrl();
  const bannerRow = banner
    ? `<tr><td style="padding:0;line-height:0;font-size:0;"><img src="${escapeHtml(banner.src)}" alt="${escapeHtml(banner.alt)}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;" /></td></tr>`
    : "";
  return `<!DOCTYPE html>
<html lang="el">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light only" />
<meta name="supported-color-schemes" content="light" />
<title>${escapeHtml(title)}</title>
<style>
  @media (max-width:620px){
    .px{padding-left:22px!important;padding-right:22px!important}
    .col{display:block!important;width:100%!important;box-sizing:border-box}
    .col + .col{margin-top:10px}
    .btn{display:block!important;text-align:center!important;margin:0 0 10px!important}
    .h1{font-size:23px!important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${BG};font-family:${FONT};color:${INK};-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG};">
  <tr><td align="center" style="padding:28px 12px 36px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 2px rgba(23,27,33,0.06);">
      <tr>
        <td class="px" style="background:${INK};padding:22px 36px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td><a href="${url}" style="text-decoration:none;"><img src="${url}/images/logo-light.png" alt="${escapeHtml(company.name)}" height="36" style="display:block;height:36px;width:auto;border:0;" /></a></td>
          </tr></table>
        </td>
      </tr>
      <tr><td style="height:3px;background:${BRAND};line-height:3px;font-size:0;">&nbsp;</td></tr>
      ${bannerRow}
      <tr>
        <td class="px" style="padding:36px 36px 34px;">
          ${body}
        </td>
      </tr>
      <tr>
        <td class="px" style="background:${PANEL};border-top:1px solid ${LINE};padding:22px 36px;font-size:12px;line-height:1.8;color:${MUTED};">
          Αυτόματη ειδοποίηση από τη φόρμα αιτήματος προσφοράς του
          <a href="${url}" style="color:${BRAND};text-decoration:none;">${url.replace(/^https?:\/\//, "")}</a>
        </td>
      </tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

function button(href: string, label: string, primary = true) {
  const style = primary
    ? `background:${BRAND};color:#ffffff;border:1px solid ${BRAND};`
    : `background:#ffffff;color:${INK};border:1px solid #D9D6D0;`;
  return `<a class="btn" href="${escapeHtml(href)}" style="${style}display:inline-block;padding:13px 22px;border-radius:10px;font-size:14px;font-weight:600;text-decoration:none;margin:0 8px 0 0;">${escapeHtml(label)}</a>`;
}

function eyebrow(text: string) {
  return `<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:${BRAND};">${escapeHtml(text)}</p>`;
}

/** Two-column grid of small labelled tiles; stacks on phones. */
function tiles(items: { label: string; value: string }[]) {
  const rows: string[] = [];
  for (let i = 0; i < items.length; i += 2) {
    const cell = (it?: { label: string; value: string }) =>
      it
        ? `<td class="col" width="50%" valign="top" style="padding:0 ${i % 2 ? 0 : 5}px 10px 0;">
            <div style="background:${PANEL};border:1px solid ${LINE};border-radius:12px;padding:14px 16px;">
              <div style="font-size:11px;letter-spacing:0.06em;text-transform:uppercase;color:${MUTED};">${escapeHtml(it.label)}</div>
              <div style="margin-top:4px;font-size:15px;font-weight:600;color:${INK};word-break:break-word;">${it.value}</div>
            </div>
          </td>`
        : `<td class="col" width="50%"></td>`;
    rows.push(`<tr>${cell(items[i])}${cell(items[i + 1])}</tr>`);
  }
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.join("")}</table>`;
}

function link(href: string, text: string) {
  return `<a href="${escapeHtml(href)}" style="color:${BRAND};text-decoration:none;">${escapeHtml(text)}</a>`;
}

export function buildBusinessEmailHtml(p: QuoteEmailPayload) {
  const files = p.attachments.length
    ? `<p style="margin:26px 0 10px;font-size:13px;font-weight:700;color:${INK};">Συνημμένα αρχεία</p>
       ${p.attachments
         .map(
           (a) =>
             `<div style="display:inline-block;margin:0 6px 6px 0;padding:8px 12px;border:1px solid ${LINE};border-radius:8px;font-size:13px;color:${TEXT};">📎 ${escapeHtml(a.name)} <span style="color:${MUTED};">${Math.max(1, Math.round(a.size / 1024))} KB</span></div>`,
         )
         .join("")}`
    : "";

  const service = serviceLabel(p.serviceCategory);
  const body = `
    ${eyebrow("Νέο αίτημα προσφοράς από το site")}
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td valign="middle" style="padding-right:14px;">
        <div style="width:48px;height:48px;border-radius:24px;background:${BRAND_SOFT};color:${BRAND};font-size:17px;font-weight:700;line-height:48px;text-align:center;">${escapeHtml(initials(p.customerName))}</div>
      </td>
      <td valign="middle">
        <h1 class="h1" style="margin:0;font-size:25px;line-height:1.2;color:${INK};">${escapeHtml(p.customerName)}</h1>
        <p style="margin:4px 0 0;font-size:13px;color:${MUTED};">Ελήφθη ${escapeHtml(formatDate(p.createdAt))}</p>
      </td>
    </tr></table>

    <p style="margin:22px 0 0;font-size:16px;line-height:1.65;color:${TEXT};">Ζητά προσφορά για <strong style="color:${INK};">${escapeHtml(service)}</strong> στην περιοχή <strong style="color:${INK};">${escapeHtml(p.projectLocation)}</strong>.</p>

    <div style="margin:18px 0 24px;background:${BRAND_SOFT};border-radius:12px;padding:14px 16px;font-size:14px;line-height:1.6;color:${INK};">
      <strong style="color:${BRAND};">Επόμενο βήμα:</strong> καλέστε τον πελάτη για να συζητήσετε το έργο και να κλείσετε αυτοψία.
    </div>

    ${tiles([
      { label: "Τηλέφωνο", value: link(telHref(p.phone), p.phone) },
      { label: "Email", value: link(`mailto:${p.email}`, p.email) },
      { label: "Εργασία", value: escapeHtml(service) },
      { label: "Περιοχή έργου", value: escapeHtml(p.projectLocation) },
      { label: "Προϋπολογισμός", value: escapeHtml(p.budget || "Δεν δηλώθηκε") },
      { label: "Συνημμένα", value: p.attachments.length ? `${p.attachments.length} ${p.attachments.length === 1 ? "αρχείο" : "αρχεία"}` : "Κανένα" },
    ])}

    <p style="margin:18px 0 10px;font-size:13px;font-weight:700;color:${INK};">Περιγραφή του πελάτη</p>
    <div style="border-left:3px solid ${BRAND};padding:2px 0 2px 16px;font-size:15px;line-height:1.75;color:${TEXT};white-space:pre-wrap;">${escapeHtml(p.description)}</div>
    ${files}

    <div style="margin:30px 0 0;">
      ${button(telHref(p.phone), `Κλήση στο ${p.phone}`)}
      ${button(`mailto:${p.email}?subject=${encodeURIComponent(`Το αίτημά σας για ${service}`)}`, "Απάντηση με email", false)}
    </div>
    <p style="margin:22px 0 0;font-size:12px;line-height:1.6;color:${MUTED};">Αν πατήσετε «Απάντηση» σε αυτό το email, η απάντηση πηγαίνει απευθείας στον πελάτη.</p>`;

  return layout({
    preheader: `${p.customerName} ζητά προσφορά για ${service} στην περιοχή ${p.projectLocation}. Τηλέφωνο ${p.phone}.`,
    title: "Νέο αίτημα προσφοράς",
    body,
  });
}

function buildBusinessEmailText(p: QuoteEmailPayload) {
  const service = serviceLabel(p.serviceCategory);
  return [
    `Νέο αίτημα προσφοράς από το site`,
    "",
    `${p.customerName} ζητά προσφορά για ${service} στην περιοχή ${p.projectLocation}.`,
    "Επόμενο βήμα: καλέστε τον πελάτη για να συζητήσετε το έργο και να κλείσετε αυτοψία.",
    "",
    "ΣΤΟΙΧΕΙΑ ΠΕΛΑΤΗ",
    `Ονοματεπώνυμο: ${p.customerName}`,
    `Τηλέφωνο: ${p.phone}`,
    `Email: ${p.email}`,
    "",
    "ΣΤΟΙΧΕΙΑ ΕΡΓΟΥ",
    `Εργασία: ${service}`,
    `Περιοχή έργου: ${p.projectLocation}`,
    `Προϋπολογισμός: ${p.budget || "Δεν δηλώθηκε"}`,
    `Ελήφθη: ${formatDate(p.createdAt)}`,
    "",
    "ΠΕΡΙΓΡΑΦΗ ΤΟΥ ΠΕΛΑΤΗ",
    p.description,
    ...(p.attachments.length ? ["", `ΣΥΝΗΜΜΕΝΑ: ${p.attachments.map((a) => a.name).join(", ")}`] : []),
    "",
    "Αν απαντήσετε σε αυτό το email, η απάντηση πηγαίνει απευθείας στον πελάτη.",
  ].join("\n");
}

export async function sendQuoteNotification(payload: QuoteEmailPayload): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.GKIWKA_EMAIL?.trim();
  const from = process.env.EMAIL_FROM?.trim();

  if (!apiKey || !to || !from) {
    return { status: "NOT_CONFIGURED" };
  }

  try {
    const resend = new Resend(apiKey);
    const recipients = to.split(",").map((s) => s.trim()).filter(Boolean);
    const service = serviceLabel(payload.serviceCategory);

    const send = (toList: string[], sender = from) =>
      resend.emails.send({
        from: sender,
        to: toList,
        replyTo: payload.email,
        subject: `Νέο αίτημα προσφοράς: ${service}, ${payload.projectLocation} (${payload.customerName})`,
        html: buildBusinessEmailHtml(payload),
        text: buildBusinessEmailText(payload),
        attachments: payload.files?.length ? payload.files : undefined,
      });

    let business = await send(recipients);

    // Safety net so a request is never lost: if the main address is refused
    // (for example before the sending domain is verified in Resend), try the backup address.
    const fallback = process.env.EMAIL_FALLBACK_TO?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
    if (business.error && fallback.length) {
      console.warn("quote_email_primary_failed", business.error.message);
      // Resend's own sender works even when the problem is our sending domain.
      business = await send(fallback, `${company.name} <onboarding@resend.dev>`);
    }

    if (business.error) {
      return { status: "FAILED", error: business.error.message };
    }

    return { status: "SENT" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown email error";
    return { status: "FAILED", error: message };
  }
}
