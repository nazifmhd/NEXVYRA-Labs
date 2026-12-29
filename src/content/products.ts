/**
 * NEXVYRA's own products (as opposed to client work in projects.ts).
 *
 * Every statement here must be true of the product as built — source of truth
 * is the product's own repository and decision records. Status is "early
 * access" until the product is live for customers; prices are not published
 * until they are set with the billing provider. Screenshots are taken from the
 * real app using invented example data (no real people or companies).
 */

export type ProductStatus = "early-access" | "available";

export type ProductScreen = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
};

export type ProductModule = { title: string; body: string };

export type ProductPlan = {
  key: string;
  name: string;
  kind: "Included" | "Plan" | "Add-on";
  summary: string;
  modules: string[];
};

export type Product = {
  slug: string;
  code: string;
  name: string;
  /** Short line for cards. */
  kicker: string;
  status: ProductStatus;
  headline: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  audiences: { title: string; body: string }[];
  flow: { step: string; title: string; body: string }[];
  screens: ProductScreen[];
  phone: ProductScreen;
  highlights: ProductModule[];
  plans: ProductPlan[];
  pricing: string[];
  rules: { title: string; body: string }[];
  worksWith: string[];
  faqs: { q: string; a: string }[];
};

const W = 1920;
const H = 1200;

export const products: Product[] = [
  {
    slug: "estateai",
    code: "PRD-01",
    name: "EstateAI",
    kicker: "Real-estate operations, from first enquiry to rent day",
    status: "early-access",
    headline: "Every enquiry answered. Every visit coordinated.",
    intro:
      "EstateAI is our real-estate operations platform for agencies, brokerages, developers and property managers. Enquiries, WhatsApp, SMS, calls, site visits, deals, leases and rent sit in one workspace, with AI that replies only from information you have approved.",
    seoTitle: "EstateAI — Real-Estate CRM & Operations Platform with AI",
    seoDescription:
      "EstateAI by NEXVYRA Labs: one workspace for enquiries, WhatsApp, SMS, calls, site visits, deals, leases, rent and owner statements — with AI that replies from your approved information. Now in early access.",
    audiences: [
      {
        title: "Agencies & brokerages",
        body: "Capture every enquiry, reply on the customer’s channel, book visits without clashes and move deals from offer to closing.",
      },
      {
        title: "Property developers",
        body: "Manage inventory across developments and share the right listings with partner brokers, with referrals and commissions tracked.",
      },
      {
        title: "Letting & property management",
        body: "Leases, rent invoices, repairs, inspections, bank reconciliation and monthly owner statements — with portals for owners and tenants.",
      },
      {
        title: "Individual owners",
        body: "List and let your own properties in one place, with enquiries, visits, leases and rent out of spreadsheets and scattered messages.",
      },
    ],
    flow: [
      { step: "01", title: "Capture", body: "Website forms, property portals, WhatsApp, SMS, calls and walk-ins become leads in one pipeline — duplicates are caught, not created." },
      { step: "02", title: "Reply", body: "The team replies from one inbox, or the AI assistant answers from your approved knowledge and listings and hands over to a person when needed." },
      { step: "03", title: "Visit", body: "Book from free slots in visiting hours. Double bookings are blocked by the database, and reminders go out on the customer’s channel." },
      { step: "04", title: "Close", body: "Offers and counteroffers with approval, reservations with deposits, a closing checklist and documents ready for e-signature." },
      { step: "05", title: "Manage", body: "For rentals: the lease, rent invoices and payments, repairs and inspections, and the owner’s monthly statement." },
    ],
    screens: [
      { src: "/products/estateai/overview.webp", width: W, height: H, title: "Overview", alt: "EstateAI overview screen showing open leads, today’s visits, available properties, the pipeline by stage and overdue tasks.", caption: "The day at a glance: open leads, today’s visits, the pipeline by stage and the tasks that need someone." },
      { src: "/products/estateai/leads.webp", width: W, height: H, title: "Leads", alt: "EstateAI leads board with columns for New, Contacted, Qualified and Viewing, each card showing the buyer, the requirement, the source and the assigned agent.", caption: "A pipeline board with your own stages. Each lead shows what the buyer wants, where it came from and who owns it." },
      { src: "/products/estateai/inbox.webp", width: W, height: H, title: "Inbox", alt: "EstateAI unified inbox listing WhatsApp and SMS conversations, with one conversation open beside its lead and the assigned agent.", caption: "WhatsApp, SMS, email and web chat in one inbox, with the contact and lead beside every conversation." },
      { src: "/products/estateai/visits.webp", width: W, height: H, title: "Site visits", alt: "EstateAI site visits week calendar with scheduled viewings and a valuation.", caption: "Visits and valuations in a shared calendar that syncs with Google, Outlook and Apple calendars." },
      { src: "/products/estateai/properties.webp", width: W, height: H, title: "Properties", alt: "EstateAI property inventory in card view, showing price, status, type, bedrooms and floor area.", caption: "Inventory for sale and rent, with photos, floor plans, documents and a map view." },
      { src: "/products/estateai/deals.webp", width: W, height: H, title: "Deals", alt: "EstateAI deals board with pipeline value, a weighted forecast and deals in the Qualified, Offer and Negotiation stages.", caption: "Sales and rental deals with pipeline value and a weighted forecast, from offer to closing." },
    ],
    phone: {
      src: "/products/estateai/phone.webp",
      width: 780,
      height: 1688,
      title: "Agent app",
      alt: "EstateAI phone screen for agents showing today’s visit with directions, call and check-in buttons, and follow-ups due.",
      caption: "Agents install it on their phone’s home screen: today’s visits with directions and check-in, follow-ups, and notes saved offline.",
    },
    highlights: [
      { title: "AI enquiry assistant", body: "Replies to WhatsApp and SMS from your approved knowledge and available listings only, checks every answer, learns what the buyer needs and hands over with a task." },
      { title: "One inbox, every channel", body: "WhatsApp Business, SMS, email, web chat and calls — on your own numbers or a NEXVYRA number — with templates, notes and assignment." },
      { title: "Site visits without clashes", body: "Visiting hours, free slots, holds and reschedules; caretakers and site staff get visit notices with access instructions." },
      { title: "Broker network", body: "Broker profiles, weekly listing campaigns that send each broker what fits, a partner portal, referrals and commission lines." },
      { title: "Mandates & valuations", body: "Owner agreements with reminders and expiry, and valuations with comparables from your own sales and lettings." },
      { title: "Portal publishing", body: "Send live listings to property portals in each portal’s own feed format, with a checklist of the details each one requires." },
      { title: "Leases, rent & owner statements", body: "Recurring charges, online payment links, arrears, deposits, repairs charged to the right party and monthly landlord statements." },
      { title: "Bank reconciliation", body: "Import bank statements (CAMT.053, MT940, OFX, CSV or Excel), match lines to rent and payouts, and export to Xero or QuickBooks." },
      { title: "Identity & AML checks", body: "Know-your-customer checklists for people and companies, sanctions and PEP screening with human review, and retention dates." },
      { title: "Workflows & follow-ups", body: "Follow-up sequences that stop on a reply or opt-out, and a visual builder for trigger → condition → action with approvals and a dry run." },
      { title: "Agent targets & reports", body: "Monthly goals per agent counted from the records themselves, plus sales and rental reports." },
      { title: "Phone-friendly agent app", body: "Install from the browser: Today screen, quick add, visit check-in, and recent records readable offline." },
    ],
    plans: [
      {
        key: "core",
        name: "Every workspace",
        kind: "Included",
        summary: "The records everything else builds on.",
        modules: ["Leads, contacts and properties", "Activity timeline", "CSV import with preview", "Team, roles and permissions", "Audit log and data export", "Phone-friendly agent app"],
      },
      {
        key: "starter",
        name: "Starter",
        kind: "Plan",
        summary: "The sales CRM with every channel.",
        modules: ["Lead capture from website and portals", "Unified inbox: WhatsApp, SMS, email, web chat", "Calls with call-back tasks", "Follow-up and tasks", "Site visits and calendar sync", "Deals, from offer to closing"],
      },
      {
        key: "growth",
        name: "Growth",
        kind: "Plan",
        summary: "Everything in Starter, plus AI and automation.",
        modules: ["AI enquiry assistant and knowledge base", "Call summaries (where lawful and consented)", "Campaigns and workflow builder", "Documents and e-signature", "Mandates and valuations", "Portal publishing and agent targets"],
      },
      {
        key: "lettings",
        name: "Lettings",
        kind: "Add-on",
        summary: "For letting and property management.",
        modules: ["Leases and tenancies", "Rent invoices and online payments", "Maintenance and inspections", "Owner statements", "Bank reconciliation", "Owner and tenant portals"],
      },
      {
        key: "developers",
        name: "Developers & brokers",
        kind: "Add-on",
        summary: "For developers selling through broker networks.",
        modules: ["Developments and inventory", "Broker CRM", "Broker inventory sharing", "Referrals and commissions", "Partner portal", "Site staff"],
      },
      {
        key: "compliance",
        name: "Compliance",
        kind: "Add-on",
        summary: "For regulated sales and lettings.",
        modules: ["Identity and AML checks", "Sanctions and PEP screening with human review", "Risk rating, owners and controllers", "Optional closing rule on deals"],
      },
    ],
    pricing: [
      "Plans are priced per team member per month. Owners, tenants and partner brokers using their portals are free and never count as team members.",
      "Messages, calls, AI and email are paid from prepaid credits, so you pay for what you use — and nothing runs without credits reserved first.",
      "Every new workspace gets a 14-day trial of Growth and every add-on.",
      "Prices are shared with early-access customers on request.",
    ],
    rules: [
      { title: "Your data stays yours", body: "Each workspace is isolated in the application and again in the database itself, so one company can never see another’s records." },
      { title: "AI with limits", body: "The assistant answers only from approved information, never queries the database directly and hands over to a person when it should." },
      { title: "Consent first", body: "Consent and opt-out are tracked per channel; no marketing goes out without them, and calls are recorded only with confirmed consent." },
      { title: "No surprise charges", body: "Paid actions reserve credits first, and retries never charge twice." },
      { title: "A history you can trust", body: "The audit log and the credits ledger are append-only, and owners can export the whole workspace at any time." },
      { title: "Privacy requests handled", body: "Deadline-tracked requests, a one-file copy of a person’s data, and erasure that keeps only legally required records." },
    ],
    worksWith: ["WhatsApp Business", "SMS & voice numbers", "Google, Outlook & Apple calendars", "Xero & QuickBooks exports", "Property portal feeds", "Single sign-on (OpenID Connect)"],
    faqs: [
      { q: "Is EstateAI available now?", a: "EstateAI is in early access. The platform is built and we are opening it to a small number of early customers first. Request early access and we’ll arrange a walkthrough." },
      { q: "Which countries does it work in?", a: "It is built for any country: any currency, international address and phone formats, and per-country details handled as settings. Some channels, such as SMS, depend on what carriers allow in each country — we confirm this for your market before you start." },
      { q: "Can we use our own WhatsApp and phone numbers?", a: "Yes. Connect your own WhatsApp Business account and numbers, or use a NEXVYRA number paid from credits." },
      { q: "Can we move our existing data in?", a: "Yes. Leads, contacts, properties and brokers can be imported from CSV with a preview first, and known contacts are merged rather than duplicated." },
      { q: "Is the AI assistant required?", a: "No. AI is part of the Growth plan and can be switched on or off per workspace. When it is on, it stops as soon as a team member replies in a conversation." },
      { q: "What languages does it support?", a: "Every screen is built to be translated. English is available first, with further languages being prepared and checked by native speakers before release." },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const productStatusLabel: Record<ProductStatus, string> = {
  "early-access": "Early access",
  available: "Available",
};

/** Contact link that opens the enquiry form ready for a product request. */
export function productContactHref(p: Product) {
  const brief = `I'd like early access to ${p.name}.\n\nOur business (agency, developer, property manager or owner): \nTeam size: \nCountries: `;
  return `/contact?type=product&services=software-engineering&brief=${encodeURIComponent(brief)}`;
}
