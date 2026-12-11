import { getBookingUrl } from "@/lib/brand/booking";
import { advisorSection, productHero } from "@/lib/product/shared";
import { HELOC_APPLICATION } from "@/lib/heloc/application";
import type { ProductCta, ProductDefinition } from "@/lib/product/types";

const applicationCta: ProductCta = {
  label: HELOC_APPLICATION.label,
  href: HELOC_APPLICATION.href,
  variant: "primary",
  icon: "arrow",
};
const ctas: ProductCta[] = [applicationCta, {
  label: "Talk With Chris First", href: getBookingUrl(), variant: "secondary", icon: "calendar",
}];

export const HELOC_PRODUCT: ProductDefinition = {
  slug: "heloc",
  path: "/heloc",
  group: "equity",
  title: "Digital HELOC | Online Application",
  description: "Explore your home equity with Broadview Lending. Apply online for a HELOC through Deephaven Mortgage with guidance from Chris Butler.",
  breadcrumbs: [{ name: "Home", path: "/" }, { name: "HELOC", path: "/heloc" }],
  page: {
    artDirection: { composition: "advisory", highlightsLayout: "band", advisorVariant: "asymmetric", showQualificationSnapshot: false },
    hero: {
      ...productHero("equity", {
        eyebrow: "Broadview Lending · Digital HELOC",
        headlineBefore: "Your home equity. ",
        headlineAccent: "Your next move.",
        subheadline: "Explore a home equity line of credit with Chris Butler at Broadview Lending. When you’re ready, start your online application with Deephaven Mortgage.",
        chips: ["Digital application", "Personal guidance from Chris"],
      }),
      ctas,
      trustNote: HELOC_APPLICATION.notice,
    },
    highlights: {
      tag: "Digital Convenience. Personal Guidance.",
      title: "Move forward with less back-and-forth.",
      description: "Start online when it suits you. Get help from Chris when you need it.",
      compact: true,
      items: [
        { icon: "fileText", title: "An online start", description: "Use Chris’s link to start your HELOC application on Deephaven Mortgage’s website." },
        { icon: "shield", title: "Understand the credit check", description: "Review the credit authorization in the application. Ask Chris if you have questions before you agree." },
        { icon: "layers", title: "Keep your first mortgage in view", description: "A HELOC generally sits alongside your existing mortgage rather than replacing it. Compare the combined payment and costs." },
        { icon: "handshake", title: "Chris is a call away", description: "You do not have to figure it out alone. Talk through your plans with Chris Butler at Broadview Lending." },
      ],
    },
    process: {
      tag: "Getting Started",
      title: "Start online. Know what happens next.",
      description: "Chris at Broadview is your point of contact. You’ll complete the HELOC application on Deephaven Mortgage’s website.",
      compact: false,
      steps: [
        { icon: "fileSearch", step: "1", title: "Start your digital HELOC", description: "Use the button below to open Chris’s Deephaven Mortgage application. Follow the prompts to provide your information and review the disclosures." },
        { icon: "fileText", step: "2", title: "Review your options", description: "If you receive an offer, review the rate, fees, and repayment terms before deciding whether to continue." },
        { icon: "handshake", step: "3", title: "Complete the review", description: "Closing and funding depend on eligibility, verification, and applicable waiting periods." },
      ],
    },
    advisor: {
      ...advisorSection("equity"),
      video: { id: "heloc-chris-butler", title: "Chris Butler", src: "/brand/chris-butler-headshot-even-tone.webp", alt: "Chris Butler, your Broadview Lending mortgage advisor", type: "image", placement: "advisor-photo", enabled: true },
      badge: { label: "Broadview Lending", text: "Christopher Butler · NMLS #1585236" },
      title: "Chris Butler. Here to help you decide.",
      description: "An online application is convenient. A conversation can help you decide whether borrowing against your home makes sense for your plans.",
      benefits: ["Talk through your goal and budget.", "Compare a HELOC with other financing options.", "Ask questions before making a commitment."],
      primaryCta: applicationCta,
      secondaryLink: { label: "Talk With Chris First", href: getBookingUrl() },
      trustNote: HELOC_APPLICATION.notice,
    },
    faq: {
      title: "Questions before you start",
      items: [
        { question: "Where do I apply, and who can help me?", answer: "The application opens on Deephaven Mortgage's website, where you can review the disclosures and privacy terms. Chris Butler at Broadview Lending can help you with questions." },
        { question: "Will a HELOC replace my current mortgage?", answer: "A HELOC generally adds a separate debt secured by your home without replacing your first mortgage. A cash-out refinance replaces the first mortgage. Compare the total costs and payments before deciding." },
        { question: "What should I compare before accepting an offer?", answer: "Review the interest rate and whether it can change, all fees, required draws, and how payments work during the draw and repayment periods. HELOCs commonly have variable rates, so payments can change. The terms in your actual disclosures govern your offer." },
        { question: "Will applying affect my credit?", answer: "A hard credit inquiry can affect your score. Review Deephaven Mortgage’s credit authorization for details about the inquiry before giving consent." },
        { question: "How fast can I get funds?", answer: "The digital process helps streamline the steps, but there is no guaranteed funding date. Timing depends on your application, required documents, property review, and applicable waiting periods. Ask Chris about timing for your situation." },
        { question: "What should I know before borrowing?", answer: "Your home secures the debt, so failure to repay can lead to foreclosure. Review fees, initial draw requirements, and the full repayment schedule. Consolidating other debt into a HELOC moves that debt onto your home; it does not erase it." },
        { question: "Does starting an application guarantee approval?", answer: "No. Approval, available amounts, and terms depend on credit review, property eligibility, underwriting, and program availability. This is not a commitment to lend." },
      ],
    },
    cta: {
      title: "Your next move starts here.",
      description: "Apply online through Deephaven Mortgage, or talk through your plans with Chris first.",
      ctas,
      trustNote: HELOC_APPLICATION.notice,
    },
  },
};
