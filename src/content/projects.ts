import "server-only";
import type { CaseStudy } from "@/lib/types";

/**
 * Selected work. All case studies are anonymous.
 *
 * Never add client names, logos, results, savings or findings here unless
 * the client has given written permission. This file is server-only so
 * unpublished case studies never reach the browser.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "cs-procurement",
    slug: "reviewing-procurement-controls",
    number: "01",
    title: "Reviewing procurement controls",
    category: "Internal Financial Controls",
    industry: "Real Estate / Corporate Operations",
    areaOfWork: "Procure-to-Pay",
    standfirst:
      "How a business buys things says a great deal about how it manages risk. This engagement was my introduction to reading a purchasing process closely.",
    context:
      "Procurement is where a business commits its money to outside parties. Policies usually define who can raise a requisition, how vendors are selected, who approves a purchase order and when an invoice can be paid. The purpose of the review was to understand whether these steps, as written in policy, were being followed in practice and whether the controls around them were working.",
    scope: [
      "Procure-to-Pay cycle",
      "Procurement policy compliance",
      "Internal control testing",
      "Process documentation",
    ],
    contribution: [
      "Walked through the procurement cycle with the engagement team to understand each stage.",
      "Tested selected controls against the procurement policy using samples of transactions.",
      "Checked supporting documents for approvals, vendor details and purchase order matching.",
      "Recorded observations in working papers for review by the engagement team.",
    ],
    approach:
      "We started with the written policy, then traced real transactions through each stage to compare what the policy expected with what the records showed. Where something did not match, the question was always why: a gap in the process, a missing approval or simply an undocumented practice.",
    process: [
      { label: "Requisition", description: "A need is raised and approved internally." },
      { label: "Vendor selection", description: "Quotations are compared and a vendor is chosen." },
      { label: "Purchase order", description: "The commitment is formalised and authorised." },
      { label: "Goods receipt", description: "Delivery is checked against the order." },
      { label: "Invoice and payment", description: "The invoice is matched and payment is released." },
    ],
    skills: ["Control testing", "Policy compliance", "Sampling", "Audit documentation", "Procure-to-Pay"],
    learning:
      "A policy is only as strong as the habit of following it. I learned to read documents for what they leave out, and to ask how a process works on a busy day rather than on paper.",
    published: true,
    verificationStatus: "verified",
    featured: true,
    sortOrder: 1,
  },
  {
    id: "cs-o2c",
    slug: "understanding-the-order-to-cash-cycle",
    number: "02",
    title: "Understanding the Order-to-Cash cycle",
    category: "Business Process Audit",
    industry: "Corporate Operations",
    areaOfWork: "Order-to-Cash",
    standfirst:
      "Revenue does not arrive on its own. Following an order all the way to cash showed me how many hands it passes through.",
    context:
      "The Order-to-Cash cycle covers everything from receiving a customer order to collecting payment for it. Because it touches sales, operations, billing and finance, small breakdowns between teams can affect revenue recognition, collections and customer experience. The review looked at whether the process was effective and where procedural gaps existed.",
    scope: [
      "Revenue-related processes",
      "Process effectiveness",
      "Identification of procedural gaps",
      "Improvement recommendations",
    ],
    contribution: [
      "Mapped the stages of the cycle and the teams responsible for each one.",
      "Reviewed process documents and transaction records for consistency between stages.",
      "Helped identify procedural gaps and draft improvement recommendations for the engagement team.",
    ],
    approach:
      "The cycle was broken into its stages and each hand-off was examined. Hand-offs are where information is most likely to be lost, delayed or changed, so that is where most of our attention went.",
    process: [
      { label: "Order", description: "A customer order is received and recorded." },
      { label: "Fulfilment", description: "The order is processed and delivered." },
      { label: "Invoicing", description: "A bill is raised against what was delivered." },
      { label: "Collection", description: "Payment is followed up and received." },
      { label: "Reconciliation", description: "Receipts are matched and recorded in the books." },
    ],
    skills: ["Process mapping", "Revenue processes", "Gap analysis", "Recommendations", "Cross-team understanding"],
    learning:
      "Processes rarely fail inside a single team. They fail in between. Since then I look first at the hand-offs.",
    published: true,
    verificationStatus: "verified",
    sortOrder: 2,
  },
  {
    id: "cs-hospitality",
    slug: "inside-hospitality-operations",
    number: "03",
    title: "Inside hospitality operations",
    category: "Operational Audit",
    industry: "Hospitality",
    areaOfWork: "Departmental operations",
    standfirst:
      "A hotel is a set of departments that all have to work at once. Reviewing them across three cities was an education in everyday operations.",
    context:
      "Operational audits in hospitality look beyond the financial statements to how each department runs: how guests are checked in, how rooms are maintained, how stores are controlled and how staff are trained. The purpose was to review departmental practices against expected standards and internal requirements.",
    scope: [
      "Departmental operational review",
      "Compliance with internal standards",
      "Process observation and documentation",
    ],
    extra: [
      { label: "Geographical exposure", items: ["Delhi", "Ghaziabad", "Mumbai"] },
      {
        label: "Departments reviewed",
        items: [
          "Front Office",
          "Security",
          "Maintenance",
          "Housekeeping",
          "Human Resources",
          "Stores",
          "Training",
          "Information Technology",
        ],
      },
    ],
    contribution: [
      "Took part in operational audits covering locations in Delhi, Ghaziabad and Mumbai.",
      "Reviewed records and observed processes across eight departments.",
      "Documented observations for the engagement team's review.",
    ],
    approach:
      "Each department was reviewed on its own terms. Front Office is about accuracy and guest records, Stores about inventory control, Security about logs and access, Training about records and coverage. Understanding how work actually happens mattered as much as reading the documents.",
    skills: ["Operational audit", "Site visits", "Observation", "Departmental compliance", "Documentation"],
    learning:
      "Operations are made of people doing many small things well. Good controls support them without getting in their way.",
    published: true,
    verificationStatus: "verified",
    featured: true,
    sortOrder: 3,
  },
  {
    id: "cs-listed",
    slug: "financial-controls-within-a-listed-business",
    number: "04",
    title: "Financial controls within a listed business",
    category: "Finance and Accounts Audit",
    industry: "Real Estate",
    areaOfWork: "Finance and accounts",
    standfirst:
      "Listed businesses are held to a higher standard of reporting. Working within one showed me why financial controls matter so much.",
    context:
      "A listed company reports to shareholders, regulators and the market, so the accuracy of its financial information and the strength of its internal controls carry real weight. The review covered financial reporting, internal controls, regulatory compliance and the processes behind the finance function.",
    scope: [
      "Financial reporting",
      "Internal controls",
      "Regulatory compliance",
      "Financial process reviews",
    ],
    contribution: [
      "Assisted with reviewing the accuracy of selected financial reporting areas.",
      "Tested internal controls over finance and accounts processes.",
      "Reviewed compliance documentation relevant to the engagement scope.",
    ],
    approach:
      "The work combined reading financial records with understanding the controls that produce them. When a number is right, it is usually because a process made it right. That process is what we reviewed.",
    skills: ["Financial reporting", "Internal financial controls", "Regulatory compliance", "Reconciliation", "Attention to detail"],
    learning:
      "Accuracy in reporting is the result of discipline across many small processes, not a single review at year end.",
    published: true,
    verificationStatus: "verified",
    sortOrder: 4,
  },
  {
    id: "cs-sop",
    slug: "turning-processes-into-procedures",
    number: "05",
    title: "Turning processes into procedures",
    category: "Standard Operating Procedures",
    industry: "Business Operations",
    areaOfWork: "SOP drafting and review",
    standfirst:
      "Writing down how work is done sounds simple. Writing it so that someone else can follow it is a different skill altogether.",
    context:
      "Standard operating procedures make work consistent, trainable and auditable. This engagement involved documenting and reviewing procedures in areas including food and beverages, operations and other payables.",
    scope: ["Food and beverages", "Operations", "Other payables", "Process documentation", "SOP review"],
    contribution: [
      "Drafted standard operating procedures based on process discussions and walkthroughs.",
      "Reviewed existing SOPs against how the work was actually performed.",
      "Structured procedures so responsibilities, steps and controls were easy to follow.",
    ],
    approach:
      "Good procedures start with listening. We understood how the work was really done, then wrote it down clearly, then checked the draft against reality again.",
    process: [
      { label: "Understand", description: "Discuss the process with the people who do it." },
      { label: "Map", description: "Lay out steps, owners and records." },
      { label: "Draft", description: "Write the procedure in plain, ordered language." },
      { label: "Review", description: "Check the draft against actual practice." },
      { label: "Refine", description: "Incorporate feedback and finalise." },
    ],
    skills: ["SOP development", "Process documentation", "Business writing", "Interviewing", "Structured thinking"],
    learning:
      "Clarity is a form of respect for the person who will use the document. I try to write every procedure as if I were new to the job.",
    published: true,
    verificationStatus: "verified",
    sortOrder: 5,
  },
  {
    id: "cs-legal",
    slug: "exploring-legal-and-contracting-processes",
    number: "06",
    title: "Exploring legal and contracting processes",
    category: "Compliance and Risk",
    industry: "Real Estate",
    areaOfWork: "Legal and contracting",
    standfirst:
      "Contracts are where commitments become obligations. Assisting with this review showed me how much risk sits in paperwork.",
    context:
      "In real estate, contracts govern relationships with vendors, contractors and other parties. A legal and contracting audit looks at how agreements are drafted, approved, stored and monitored, and whether the process protects the business.",
    scope: ["Contract management process", "Approval and documentation controls", "Compliance and risk review"],
    contribution: [
      "Assisted the engagement team with the review of legal and contracting processes.",
      "Checked contract documentation and approval records for selected samples.",
      "Supported the documentation of observations for the team.",
    ],
    approach:
      "My role was to assist the review. The focus was on the process around contracts: who approves them, how they are tracked and how obligations are monitored, rather than on legal interpretation.",
    skills: ["Compliance review", "Documentation review", "Risk awareness", "Teamwork"],
    learning:
      "Risk is often hidden in routine documents. Paying careful attention to ordinary paperwork is part of good governance.",
    published: true,
    verificationStatus: "verified",
    sortOrder: 6,
  },
];
