/**
 * Personal story and long-form copy. All lines are proposed website copy
 * written for Gopali to approve, not quotations.
 */

export const hero = {
  greeting: "Hello, I'm",
  headline: ["Curious about numbers.", "Even more curious about what they mean."],
  intro:
    "I'm Gopali, a finance and audit professional exploring how businesses work, how people lead and how thoughtful decisions create meaningful change.",
  primaryCta: { label: "Explore My Journey", href: "/about" },
  secondaryCta: { label: "View My Résumé", href: "/resume" },
  annotation: "Always learning.",
  verticalCaption: "Finance / Audit / Operations",
};

export const introduction = {
  eyebrow: "An introduction",
  headline: "Numbers, processes and the people behind them.",
  paragraphs: [
    "My professional journey began with a fascination for understanding how things work. Chartered Accountancy gave me the opportunity to explore businesses from the inside, understand their financial decisions and discover the processes behind their everyday operations.",
    "Along the way, I became equally interested in how organisations are run: how priorities are set, how teams coordinate and how decisions are followed through.",
    "From testing internal financial controls and reviewing Procure-to-Pay and Order-to-Cash cycles to drafting standard operating procedures across real estate and hospitality engagements, each assignment has deepened my understanding of how businesses actually work.",
  ],
  note: "Learning something new every day.",
  link: { label: "Get to know me", href: "/about" },
};

export const summary =
  "CA Finalist and Commerce graduate with articleship experience in internal audit and risk advisory across real estate, hospitality and corporate operations. Experienced in internal financial controls testing, Procure-to-Pay and Order-to-Cash reviews, SOP drafting and compliance reviews, with a steady interest in management consulting and business operations.";

export interface Chapter {
  number: string;
  title: string;
  kicker: string;
  paragraphs: string[];
  aside?: { label: string; items: string[] };
  imageKey?: ImageKeyRef;
}

type ImageKeyRef =
  | "aboutPortrait"
  | "officeCandid"
  | "professionalPortrait";

export const about = {
  title: "Behind the professional.",
  opening:
    "I've always wanted to understand how things work. Finance gave me the language, audit gave me a way in, and every engagement since has shaped the professional I am becoming.",
  chapters: [
    {
      number: "01",
      title: "Growing through curiosity",
      kicker: "Bathinda, Punjab",
      paragraphs: [
        "I am from Bathinda, Punjab. At school I took my studies seriously and was part of the school leadership committee, which gave me an early taste of responsibility.",
        "Academics stayed consistent through those years. I finished Class X with 95.8% and Class XII with 92.5%, with full attendance along the way. I approached learning positively, and discipline has always been part of my journey.",
      ],
      aside: {
        label: "In school",
        items: [
          "Class X: 95.8%, among the top seven",
          "Class XII: 92.5%, among the top twenty",
          "School leadership committee",
          "100% academic attendance (self-reported)",
        ],
      },
    },
    {
      number: "02",
      title: "Choosing Chartered Accountancy",
      kicker: "Commerce, and then the CA path",
      paragraphs: [
        "Commerce interested me because it explained how the businesses around me worked. Chartered Accountancy was the path that promised to explain it most thoroughly.",
        "I cleared CA Foundation in my first attempt in December 2022, then both groups of CA Intermediate, with exemptions in Cost and Management Accounting and in Financial Management and Strategic Management. Alongside, I completed the academic period of my Bachelor of Commerce. I am now a CA Finalist, balancing study with the practical learning of articleship.",
      ],
      aside: {
        label: "Milestones",
        items: [
          "CA Foundation, December 2022, first attempt",
          "CA Intermediate Group I, May 2024",
          "CA Intermediate Group II, January 2025",
          "Bachelor of Commerce, IGNOU",
        ],
      },
      imageKey: "professionalPortrait",
    },
    {
      number: "03",
      title: "Understanding businesses from within",
      kicker: "Internal audit at Felix Advisory",
      paragraphs: [
        "My articleship at Felix Advisory placed me in internal audit and risk advisory, and it changed how I look at businesses. Engagements in real estate, hospitality and corporate operations meant testing financial controls, walking through processes and reviewing how departments actually work.",
        "Every business has a story hidden in its processes. Audit taught me to read it carefully: where approvals sit, where hand-offs happen and where a well-written policy meets a busy day.",
      ],
      aside: {
        label: "Exposure",
        items: ["Real estate", "Hospitality", "Corporate operations", "Financial controls"],
      },
      imageKey: "officeCandid",
    },
    {
      number: "04",
      title: "Exploring leadership",
      kicker: "Where my interest is heading",
      paragraphs: [
        "The more I saw of businesses from the inside, the more interested I became in how they are run: how priorities are set, how teams coordinate and how decisions get made and followed through.",
        "Management consulting and business operations are where I want to keep growing. Decision support, organisational coordination and cross-functional work are capabilities I am actively developing, and I want to earn them carefully rather than claim them early.",
      ],
    },
  ] satisfies Chapter[],
};

export const values = [
  {
    title: "Discipline",
    description:
      "Built through years of consistent academics, a full attendance record and the long CA journey.",
  },
  {
    title: "Curiosity",
    description:
      "The reason I chose commerce, and the reason I ask one more question during a process walkthrough.",
  },
  {
    title: "Compassion",
    description:
      "Expressed through my involvement with Helping Souls and SEWA Group, and in how I try to work with people.",
  },
  {
    title: "Determination",
    description:
      "Clearing CA Foundation in the first attempt and staying with the long CA journey since.",
  },
  {
    title: "Teamwork",
    description:
      "Practised on audit engagements, where good work is always shared work.",
  },
  {
    title: "Consistency",
    description:
      "Showing up, every day, is a quieter kind of achievement. I value it more each year.",
  },
];

/** Optional editorial lines. Proposed copy, not quotations. */
export const editorialLines = {
  learning: "Learning is a habit I intend to keep.",
  processes: "Every business has a story hidden in its processes.",
  discipline: "Discipline has always been part of my journey.",
  perspective: "There's always another perspective worth understanding.",
  questions: "Good work begins with asking better questions.",
  growing: "Growing, learning and figuring things out along the way.",
};
