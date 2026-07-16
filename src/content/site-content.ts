import { siteConfig } from "@/config/site";

export type ServiceGroup = {
  title: string;
  services: readonly string[];
  summary: string;
  decisionValue: string;
  cta: string;
};

export const serviceGroups: readonly ServiceGroup[] = [
  {
    title: "Vessel Condition & Transaction Surveys",
    services: [
      "Pre-Purchase Inspection of Vessels",
      "Full Condition Inspection",
      "Pre-Delivery Survey",
      "P&I Pre-Entry, Routine Condition and Valuation Surveys",
    ],
    summary:
      "Independent inspection support for buyers, owners, managers, and insurers who need a clearer view of visible vessel condition before a commercial, operational, or insurance decision.",
    decisionValue:
      "The agreed scope, observed condition, available documentation, and relevant limitations are organized so stakeholders can evaluate risk, priorities, and next steps.",
    cta: siteConfig.ctas.requestAvailability,
  },
  {
    title: "On/Off-Hire & Bunker Surveys",
    services: [
      "On-Hire Condition and Bunker Survey",
      "Off-Hire Condition and Bunker Survey",
      "Bunker Quantity and Quality Survey",
      "Bunker ROB / Bunker Detective Survey",
    ],
    summary:
      "Survey attendance for hire transitions and bunker-related checks where condition, quantities, records, and supporting observations need to be documented clearly.",
    decisionValue:
      "Structured findings can support charter-party review, handover records, bunker reconciliation, and operational follow-up without overstating conclusions beyond the evidence.",
    cta: siteConfig.ctas.discussSurvey,
  },
  {
    title: "Damage & Casualty Surveys",
    services: [
      "Hull and Machinery Survey",
      "Marine Casualty Survey",
      "Engine Damage Survey",
      "Damage Documentation and Repair Attendance",
    ],
    summary:
      "Focused attendance for observed damage, machinery incidents, casualty-related condition notes, repair progress, and supporting photographic documentation.",
    decisionValue:
      "The report can help technical, claims, insurance, and repair stakeholders understand what was observed, what remains to be clarified, and what requires attention.",
    cta: siteConfig.ctas.discussSurvey,
  },
  {
    title: "Vetting & Compliance Support",
    services: [
      "Pre-SIRE Vetting",
      "Pre-TMSA Audit",
      "PSC Pre-Inspection",
      "Flag State Pre-Inspection",
    ],
    summary:
      "Preparation-focused support for owners and managers who want an independent review before vetting, audit, port state, or flag state inspection activity.",
    decisionValue:
      "Findings are framed as practical observations and preparation priorities. ESMARINE does not issue statutory, class, flag, or certification approvals.",
    cta: siteConfig.ctas.requestAvailability,
  },
  {
    title: "Technical Inspection & Consulting",
    services: [
      "Engineering Consulting",
      "Technical Inspection",
      "Hatch Cover Weathertightness Testing",
      "Condition and Technical Reporting",
    ],
    summary:
      "Practical technical inspection and consulting support for vessel condition, repair scope, maintenance priorities, hatch-cover condition, and defined project questions.",
    decisionValue:
      "The work is shaped around the question being asked so the output is concise, factual, and useful for technical or operational decision-making.",
    cta: siteConfig.ctas.discussSurvey,
  },
];

export const siteContent = {
  home: {
    hero: {
      eyebrow: "Independent Marine Consultants & Surveyors",
      title: "Independent Marine Surveys for Clearer Decisions",
      body: "ESMARINE provides independent vessel inspections, condition surveys, damage assessments, bunker surveys, technical inspections, and practical reporting for vessel owners, managers, charterers, insurers, and buyers.",
      primaryCta: siteConfig.ctas.requestQuote,
      secondaryCta: "Explore Our Services",
      trustLine: "Clear scope. Independent observations. Practical reporting.",
      proofPoints: [
        "Owners, managers, charterers",
        "Insurers, brokers, buyers",
        "Condition, damage, bunker, technical",
      ],
    },
    services: {
      heading: "Marine Survey and Technical Inspection Services",
      introduction:
        "From vessel condition and pre-purchase inspections to bunker, damage, and compliance-related surveys, each assignment is shaped around the vessel, location, access, and decision being supported.",
    },
    whyChoose: {
      heading: "A Clearer View of Vessel Condition",
      body: "Survey support is most useful when the scope is understood, the attendance is disciplined, and the report is written for practical decisions.",
      points: [
        "Scope aligned before attendance",
        "Independent observations",
        "Practical, decision-ready reports",
        "Responsive communication",
        "Confidential handling of enquiry and survey information",
      ],
    },
    process: {
      heading: "From Enquiry to Report",
      steps: [
        {
          title: "Share the vessel details",
          body: "Send the vessel name or IMO number, preferred date, and required survey type.",
        },
        {
          title: "Confirm scope and availability",
          body: "We review the request and confirm the proposed scope and attendance details.",
        },
        {
          title: "Survey attendance",
          body: "The agreed inspection is carried out at the vessel or project location.",
        },
        {
          title: "Receive clear findings",
          body: "Observations and supporting photographs are presented in a structured report.",
        },
      ],
    },
    finalCta: {
      eyebrow: siteConfig.ctas.leaveDetails,
      heading: "Request a Marine Survey",
      body: "Send the vessel details and preferred survey date. We will review your request and contact you directly.",
    },
  },
  about: {
    eyebrow: "About ESMARINE",
    title: "Independent Marine Survey Support",
    intro:
      "ESMARINE supports vessel owners, managers, charterers, insurers, and buyers with independent surveys and technical inspections. Each assignment is planned around defined scope, documented observations, and reporting that helps stakeholders decide what to do next.",
    sections: [
      {
        title: "Our Approach",
        body: "We begin by confirming the purpose and scope of the attendance. The inspection is then carried out methodically, with relevant observations and supporting photographs organized into a clear report.",
        points: [
          "Confirm purpose, scope, and limitations before attendance.",
          "Inspect methodically against the agreed requirement.",
          "Document relevant observations and supporting photographs.",
          "Communicate findings in clear operational language.",
        ],
      },
      {
        title: "Who We Support",
        points: [
          "Vessel owners",
          "Ship managers and operators",
          "Charterers",
          "Insurers and brokers",
          "Prospective buyers and sellers",
          "Technical and claims teams",
        ],
      },
      {
        title: "Reporting Principles",
        points: [
          "Objective observations",
          "Clear scope and limitations",
          "Relevant photographic evidence",
          "Structured findings",
          "Practical communication",
        ],
      },
    ],
    ctaHeading: "Have a defined survey requirement?",
    ctaBody:
      "Share the vessel name or IMO number, preferred date, and survey type so the scope and next steps can be reviewed.",
  },
  services: {
    eyebrow: "Marine Survey Services",
    title: "Marine Survey and Technical Inspection Services",
    intro:
      "Independent marine survey services for vessel condition surveys, pre-purchase vessel inspection, bunker survey, on-hire survey, off-hire survey, damage survey, hull and machinery survey, and marine technical inspection needs.",
    faqHeading: "Common Survey Questions",
    faqs: [
      {
        question: "What information is needed to request a survey?",
        answer:
          "Please provide the vessel name or IMO number, preferred date, survey type, contact email, and any available project notes that help define the scope.",
      },
      {
        question: "How quickly can availability be confirmed?",
        answer:
          "Availability is reviewed after the enquiry is received. Timing depends on the vessel location, requested date, access requirements, and scope.",
      },
      {
        question: "What will the report include?",
        answer:
          "The report is prepared around the agreed scope and may include a summary, observations, photographs, limitations, and prioritized findings.",
      },
      {
        question: "Can the scope be customized?",
        answer:
          "Yes. Survey scope and limitations are agreed before attendance so the inspection and report match the decision being supported.",
      },
      {
        question: "Which vessel documents should be prepared?",
        answer:
          "Prepare documents relevant to the agreed scope, such as vessel particulars, certificates, maintenance information, repair records, drawings, or previous reports when available.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Request a Marine Survey",
    intro:
      "Share the vessel, preferred date, survey requirement, and available contact details. Your enquiry will be reviewed and followed up directly.",
  },
};
