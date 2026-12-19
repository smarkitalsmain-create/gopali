import type { CapabilityGroup } from "@/lib/types";

/** The three skills highlighted on LinkedIn. */
export const topSkills = [
  {
    name: "Data Analysis",
    line: "Reading spreadsheets for exceptions, patterns and the questions they raise.",
  },
  {
    name: "Auditing",
    line: "Testing controls, walking through processes and documenting what I find.",
  },
  {
    name: "Goods and Services Tax",
    line: "GST concepts, reconciliations and the documentation compliance depends on.",
  },
];

/**
 * Capability groups for the expertise page.
 * `developing: true` marks areas of interest rather than confirmed experience.
 */
export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "audit",
    number: "01",
    title: "Internal Audit and Risk",
    summary: "Understanding whether a process does what it is supposed to do, and where it could fail.",
    exposure:
      "Applied across internal audit engagements at Felix Advisory in real estate, hospitality and corporate operations.",
    items: [
      { name: "Internal audit", description: "Planning and performing reviews of processes, policies and records against defined criteria." },
      { name: "Internal financial controls", description: "Testing whether the controls a business relies on are designed well and working in practice." },
      { name: "Control testing", description: "Selecting samples, checking evidence and recording whether each control operated as intended." },
      { name: "Process walkthroughs", description: "Following a transaction from start to finish to see how work actually moves through a team." },
      { name: "Operational audits", description: "Reviewing how departments run day to day, beyond the financial records alone." },
      { name: "Compliance reviews", description: "Checking adherence to internal policies and applicable regulatory requirements." },
      { name: "Process gap identification", description: "Spotting the steps, approvals or records that are missing or inconsistent." },
      { name: "Risk identification", description: "Thinking through what could go wrong in a process and how likely it is to matter." },
      { name: "Financial controls", description: "Approvals, segregation of duties and reconciliations that protect financial accuracy." },
      { name: "Audit documentation", description: "Clear working papers that another reviewer can follow and rely on." },
      { name: "Corrective action recommendations", description: "Practical suggestions that address the root cause of an observation." },
      { name: "Investigative techniques", description: "Asking follow-up questions and tracing evidence until the picture is clear." },
    ],
  },
  {
    id: "finance",
    number: "02",
    title: "Finance and Accounting",
    summary: "The foundation of my Chartered Accountancy training, and the language every business speaks.",
    exposure:
      "Built through the CA Foundation and Intermediate curriculum, a Bachelor of Commerce and financial reporting reviews during articleship.",
    items: [
      { name: "Financial accounting", description: "Recording, classifying and summarising transactions in line with accounting principles." },
      { name: "Management accounting", description: "Using financial information to support internal planning and decisions." },
      { name: "Financial management", description: "Capital, working capital and funding decisions. Cleared with an exemption at CA Intermediate." },
      { name: "Cost accounting", description: "Understanding cost behaviour and allocation. Cleared with an exemption at CA Intermediate." },
      { name: "Financial reporting", description: "Preparing and reviewing financial information for accuracy and completeness." },
      { name: "Financial statement interpretation", description: "Reading statements for what they say about performance, position and risk." },
      { name: "Accounting standards", description: "Working knowledge of the standards that govern recognition and disclosure." },
      { name: "Financial reconciliation", description: "Matching records across sources and investigating differences." },
      { name: "Expense monitoring", description: "Reviewing spending against approvals, budgets and policy." },
      { name: "Business finance fundamentals", description: "How cash, margins and costs connect to everyday business choices." },
    ],
  },
  {
    id: "tax",
    number: "03",
    title: "Taxation and Compliance",
    summary: "Getting the detail right, because compliance is built from documentation.",
    exposure:
      "Developed through CA studies and broader professional exposure to taxation, GST and financial documentation.",
    items: [
      { name: "Income tax fundamentals", description: "Heads of income, deductions and the structure of the Income Tax Act." },
      { name: "Income tax documentation", description: "Organising the records and supporting papers a return depends on." },
      { name: "Tax computation support", description: "Assisting with computations under review." },
      { name: "Goods and Services Tax", description: "Concepts of supply, input tax credit and return filing under GST." },
      { name: "GST reconciliation", description: "Matching books of account with GST returns and resolving differences." },
      { name: "GSTR-2A and GSTR-2B reconciliation", description: "Comparing supplier-reported data with purchase records for input tax credit." },
      { name: "Tax compliance documentation", description: "Maintaining orderly, verifiable compliance records." },
      { name: "Companies Act fundamentals", description: "Core provisions that shape how companies are governed and report." },
      { name: "CARO 2020", description: "Familiarity with the reporting requirements under the Companies (Auditor's Report) Order." },
      { name: "Regulatory compliance", description: "Understanding how regulatory obligations translate into everyday processes." },
    ],
  },
  {
    id: "process",
    number: "04",
    title: "Business Process Improvement",
    summary: "Every business has a story hidden in its processes. I like reading it.",
    exposure:
      "Practised through Procure-to-Pay and Order-to-Cash reviews and SOP drafting during articleship at Felix Advisory.",
    items: [
      { name: "Procure-to-Pay", description: "From purchase requisition to vendor payment, and the controls in between." },
      { name: "Order-to-Cash", description: "From customer order to collection, and where revenue processes can leak." },
      { name: "Accounts payable process reviews", description: "Invoice processing, approvals and payment timing." },
      { name: "Business process documentation", description: "Mapping who does what, when and with which records." },
      { name: "SOP development", description: "Turning how work is done into clear, repeatable procedures." },
      { name: "SOP review", description: "Checking existing procedures against how the work is actually performed." },
      { name: "Policy compliance", description: "Assessing whether teams follow the policies they are expected to follow." },
      { name: "Operational assessments", description: "Looking at departments as systems of people, steps and controls." },
      { name: "Process improvement recommendations", description: "Suggestions that are specific, practical and proportionate." },
    ],
  },
  {
    id: "operations",
    number: "05",
    title: "Management and Operations",
    developing: true,
    summary: "Where my curiosity is taking me next: how organisations plan, coordinate and follow through.",
    exposure:
      "These are developing capabilities and areas of active interest. Coordination experience so far comes from working across multiple audit engagements.",
    items: [
      { name: "Project coordination", description: "Keeping tasks, owners and timelines visible and moving." },
      { name: "Business operations", description: "How the daily work of an organisation is organised and improved." },
      { name: "Management reporting", description: "Summarising what leaders need to know, clearly and on time." },
      { name: "Strategic decision support", description: "Preparing the facts and options that make decisions easier." },
      { name: "Stakeholder coordination", description: "Keeping different teams aligned on the same priorities." },
      { name: "Organisational planning", description: "Thinking about structure, roles and sequencing." },
      { name: "Priority management", description: "Separating what is urgent from what is important." },
      { name: "Resource coordination", description: "Matching people and time to the work that matters most." },
      { name: "Performance monitoring", description: "Tracking progress against milestones and flagging slippage early." },
      { name: "Cross-functional communication", description: "Translating between finance, operations and leadership." },
    ],
  },
  {
    id: "data",
    number: "06",
    title: "Data and Technology",
    summary: "Spreadsheets are where most audit questions begin.",
    exposure:
      "Used daily in audit work for sampling, reconciliation and exception review. Power BI at a basic level.",
    items: [
      { name: "Data analysis", description: "Sorting, filtering and summarising data to find what needs a closer look." },
      { name: "Microsoft Excel", description: "Lookups, pivots and reconciliations for audit and finance work." },
      { name: "Microsoft Word", description: "Structured reports, SOPs and documentation." },
      { name: "Microsoft PowerPoint", description: "Presenting findings simply and clearly." },
      { name: "Power BI (basic)", description: "Foundational knowledge of building simple dashboards and visuals." },
      { name: "Financial data interpretation", description: "Turning figures into observations someone can act on." },
      { name: "Spreadsheet analysis", description: "Checking formulas, logic and completeness in working files." },
      { name: "Exception identification", description: "Flagging the entries that do not fit the expected pattern." },
      { name: "Data reconciliation", description: "Matching datasets from different systems and explaining gaps." },
    ],
  },
  {
    id: "people",
    number: "07",
    title: "Interpersonal Capabilities",
    summary: "How I work with clients, teams and information.",
    exposure:
      "Developed across audit engagements, client interactions and engagement teams during articleship.",
    items: [
      { name: "Communication", description: "Saying things clearly, and listening carefully." },
      { name: "Analytical thinking", description: "Breaking a problem into parts that can be examined." },
      { name: "Interpretation", description: "Understanding what information means in its context." },
      { name: "Presentation", description: "Explaining observations clearly and in plain language." },
      { name: "Ownership", description: "Taking responsibility for my part of the work and seeing it through." },
      { name: "Teamwork", description: "Working within engagement teams, where good work is shared work." },
      { name: "Adaptability", description: "Moving between engagements, industries and teams." },
      { name: "Attention to detail", description: "The habit audit work depends on." },
      { name: "Initiative", description: "Raising questions before being asked to." },
      { name: "Problem-solving", description: "Looking for causes, not only symptoms." },
      { name: "Continuous learning", description: "Learning is a habit I intend to keep." },
      { name: "Professional coordination", description: "Keeping people and tasks connected." },
    ],
  },
];
