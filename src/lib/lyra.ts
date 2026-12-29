import { getPublishedCourses, getPublishedFaqs, getSiteSettings } from "./data";
import { buildWhatsAppUrl, formatInr } from "./validation";

export interface LyraAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface LyraReply {
  message: string;
  actions: LyraAction[];
  mode: "ai" | "knowledge";
}

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

/**
 * Generates a grounded, accurate reply for Lyra.
 * - Uses Gemini REST API if GEMINI_API_KEY is configured server-side.
 * - Falls back cleanly to a live-DB-grounded rule & intent engine so Lyra
 *   works accurately right out of the box with zero API key required.
 */
export async function generateLyraReply(
  userMessage: string,
  history: ChatMessageInput[] = []
): Promise<LyraReply> {
  const [settings, courses, faqs] = await Promise.all([
    getSiteSettings(),
    getPublishedCourses(),
    getPublishedFaqs(),
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    settings.whatsapp_prefill
  );

  // Build strict factual grounding context from live database / defaults
  const courseSummary = courses
    .map(
      (c) =>
        `- ${c.title} (Category: ${c.category}, Duration: ${c.duration || "Confirmed on enquiry"}, Classes: ${c.classes_count || "Confirmed on enquiry"}, Fee: ${formatInr(c.fee_inr)}, Installments: ${c.installments_available ? "Available" : "Confirm with admissions"}, URL: /courses/${c.slug})`
    )
    .join("\n");

  const faqSummary = faqs
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n");

  const systemPrompt = [
    `You are Lyra, the friendly, concise, trustworthy AI admissions assistant for ${settings.institute_name} in Tiruchirappalli (Trichy), Tamil Nadu, India.`,
    `Tagline: "${settings.tagline}".`,
    `Address: ${settings.address}.`,
    `Phone / WhatsApp: ${settings.phone}.`,
    `Partner: ${settings.partner_name} (Lead: ${settings.partner_lead}). Montessori Mentor: ${settings.montessori_mentor}.`,
    settings.email ? `Official Email: ${settings.email}.` : "No email address is published yet — direct visitors to the enquiry form, phone, or WhatsApp.",
    `\nVerified Courses:\n${courseSummary}`,
    `\nVerified FAQs:\n${faqSummary}`,
    `\nStrict Rules:`,
    `1. Answer ONLY using verified facts above. Keep replies warm, clear, and concise (2-5 short sentences or brief bullets).`,
    `2. NEVER invent awards, university affiliations, government recognition, accreditation, email addresses, social media links, or unconfirmed Montessori fees/duration.`,
    `3. For Autism or ADHD questions: use respectful, non-stigmatising language. Clearly state that Purple Eduhive offers EDUCATIONAL awareness and coaching only — it does NOT diagnose, cure, or medically treat Autism, ADHD, or clinical mental health conditions, and encourages qualified clinical referrals when needed.`,
    `4. Mention that course fees should be confirmed with admissions before paying.`,
    `5. Encourage users to fill the enquiry form (/contact#enquiry-form) or message WhatsApp for batch dates and registration.`,
  ].join("\n");

  // Optional Gemini API mode (server-side only; zero keys sent to browser)
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const model = process.env.LYRA_GEMINI_MODEL?.trim() || "gemini-2.0-flash";
      const contents = [
        ...history.slice(-6).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content.slice(0, 600) }],
        })),
        { role: "user", parts: [{ text: userMessage.slice(0, 600) }] },
      ];

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 320,
            },
          }),
          signal: AbortSignal.timeout(12000),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const text: string | undefined =
          json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text && text.trim().length > 0) {
          return {
            message: text.trim(),
            actions: inferActions(userMessage, whatsappUrl),
            mode: "ai",
          };
        }
      }
    } catch {
      // Fall through cleanly to deterministic knowledge reply
    }
  }

  // Deterministic live-DB-grounded reply (always works with zero API key!)
  return buildKnowledgeReply(userMessage, {
    courses,
    settings,
    whatsappUrl,
  });
}

function inferActions(query: string, whatsappUrl: string): LyraAction[] {
  const q = query.toLowerCase();
  if (q.includes("autism") || q.includes("adhd") || q.includes("special")) {
    return [
      { label: "Autism & ADHD Coaching", href: "/autism-adhd-coaching" },
      { label: "Enquire Now", href: "/contact#enquiry-form" },
    ];
  }
  if (q.includes("montessori")) {
    return [
      { label: "Montessori Training", href: "/montessori-training" },
      { label: "Enquire Now", href: "/contact#enquiry-form" },
    ];
  }
  if (q.includes("diploma")) {
    return [
      {
        label: "View Diploma Details",
        href: "/courses/diploma-in-child-psychology-and-development",
      },
      { label: "Enquire Now", href: "/contact#enquiry-form" },
    ];
  }
  if (q.includes("fee") || q.includes("price") || q.includes("cost") || q.includes("course")) {
    return [
      { label: "Browse All Courses", href: "/courses" },
      { label: "WhatsApp Admissions", href: whatsappUrl, external: true },
    ];
  }
  if (q.includes("location") || q.includes("address") || q.includes("contact") || q.includes("phone") || q.includes("where")) {
    return [
      { label: "Contact & Map", href: "/contact" },
      { label: "Chat on WhatsApp", href: whatsappUrl, external: true },
    ];
  }
  return [
    { label: "Explore Courses", href: "/courses" },
    { label: "Enquire Now", href: "/contact#enquiry-form" },
  ];
}

function buildKnowledgeReply(
  query: string,
  ctx: {
    courses: Awaited<ReturnType<typeof getPublishedCourses>>;
    settings: Awaited<ReturnType<typeof getSiteSettings>>;
    whatsappUrl: string;
  }
): LyraReply {
  const q = query.toLowerCase();
  const { courses, settings, whatsappUrl } = ctx;

  // Greetings
  if (/^(hi|hello|hey|vanakkam|namaste|good\s*(morning|afternoon|evening))\b/.test(q.trim())) {
    return {
      message: `Hello! I'm Lyra, your admissions assistant at ${settings.institute_name}. I can help with course fees, Montessori Teacher Training, Child Psychology programmes, Autism & ADHD coaching scope, or our Tiruchirappalli location. What would you like to know?`,
      actions: [
        { label: "Explore Courses", href: "/courses" },
        { label: "Enquire Now", href: "/contact#enquiry-form" },
      ],
      mode: "knowledge",
    };
  }

  // Autism / ADHD (Strict respectful & non-clinical boundary)
  if (q.includes("autism") || q.includes("adhd") || q.includes("diagnos") || q.includes("cure") || q.includes("treat") || q.includes("therapy")) {
    return {
      message:
        "Our Autism & ADHD Awareness and Coaching offerings support educators, parents, and caregivers with respectful, practical educational strategies and inclusive learning environments.\n\nPlease note: Purple Eduhive provides educational awareness and coaching only — we do not diagnose, cure, or medically treat Autism or ADHD, and we encourage referrals to qualified clinical professionals when needed.",
      actions: [
        { label: "Autism & ADHD Coaching", href: "/autism-adhd-coaching" },
        { label: "Ethical Practice", href: "/ethical-practice" },
      ],
      mode: "knowledge",
    };
  }

  // Montessori Teacher Training
  if (q.includes("montessori") || q.includes("shahanaz")) {
    const mont = courses.find((c) => c.category === "montessori");
    const feeLine = mont?.fee_inr
      ? `Current listed fee: ${formatInr(mont.fee_inr)}.`
      : "Batch duration, schedule, and fees are shared directly by our admissions desk so you receive up-to-date cohort details.";
    return {
      message: `Our Montessori Teacher Training focuses on Montessori teaching principles, child-centred learning, classroom management, practical teaching methods, early childhood development, and learning material preparation (Mentor: ${settings.montessori_mentor}).\n\n${feeLine}`,
      actions: [
        { label: "Montessori Training", href: "/montessori-training" },
        { label: "Enquire for Batch Details", href: "/contact?course=Montessori%20Teacher%20Training#enquiry-form" },
      ],
      mode: "knowledge",
    };
  }

  // Fees / Installments / Cost / Courses list
  if (q.includes("fee") || q.includes("price") || q.includes("cost") || q.includes("installment") || q.includes("instalment") || q.includes("emi") || q.includes("duration")) {
    const psychLines = courses
      .filter((c) => c.category === "child-psychology")
      .map(
        (c) =>
          `• ${c.title}: ${c.duration || "TBA"}${c.classes_count ? ` (${c.classes_count} classes)` : ""} — ${formatInr(c.fee_inr)}${c.installments_available ? " (Installments available)" : ""}`
      )
      .join("\n");

    return {
      message: `Here are our current Child Psychology & Development programmes:\n${psychLines}\n\nMontessori Teacher Training duration and fee details are confirmed on enquiry. Please verify final approved fees with our admissions team before enrolling.`,
      actions: [
        { label: "View All Courses", href: "/courses" },
        { label: "WhatsApp Admissions", href: whatsappUrl, external: true },
      ],
      mode: "knowledge",
    };
  }

  // Child Psychology / Mind Harbour / Fazila
  if (q.includes("psycholog") || q.includes("mind harbour") || q.includes("fazila") || q.includes("diploma") || q.includes("certificate")) {
    return {
      message: `Our Child Psychology & Development programmes are delivered in collaboration with ${settings.partner_name} (Programme Lead: ${settings.partner_lead}). We offer 1-month (8 classes, ₹5,999), 3-month (24 classes, ₹14,999), and 6-month Diploma (48 classes, ₹34,999) pathways covering emotional/social development, positive behaviour support, Montessori applications, and referral awareness.`,
      actions: [
        { label: "Child Psychology Overview", href: "/child-psychology" },
        { label: "Enquire Now", href: "/contact#enquiry-form" },
      ],
      mode: "knowledge",
    };
  }

  // Online / Offline / Timing / Beginner / Who can join
  if (q.includes("online") || q.includes("offline") || q.includes("mode") || q.includes("timing") || q.includes("batch") || q.includes("beginner") || q.includes("who can") || q.includes("join") || q.includes("eligib")) {
    return {
      message:
        "Educators, aspiring Montessori teachers, parents, and caregivers can enquire about joining — foundational options are suitable for beginners. Online and offline (Tiruchirappalli) batch options and timings vary by cohort, so please share your preferred mode in the enquiry form or on WhatsApp.",
      actions: [
        { label: "Send Admission Enquiry", href: "/contact#enquiry-form" },
        { label: "WhatsApp Admissions", href: whatsappUrl, external: true },
      ],
      mode: "knowledge",
    };
  }

  // Location / Address / Phone / Contact / WhatsApp
  if (q.includes("where") || q.includes("locat") || q.includes("address") || q.includes("trichy") || q.includes("tiruchirappalli") || q.includes("phone") || q.includes("call") || q.includes("whatsapp") || q.includes("contact") || q.includes("email")) {
    const emailNote = settings.email
      ? `\nEmail: ${settings.email}`
      : "\nNo public email is listed yet — please use our enquiry form, phone, or WhatsApp.";
    return {
      message: `You can reach ${settings.institute_name} at:\n${settings.address}\n\nPhone / WhatsApp: ${settings.phone}${emailNote}`,
      actions: [
        { label: "Open Contact & Map", href: "/contact" },
        { label: "Chat on WhatsApp", href: whatsappUrl, external: true },
      ],
      mode: "knowledge",
    };
  }

  // Accreditation / Certificate / Award safety guard
  if (q.includes("accredit") || q.includes("government") || q.includes("ugc") || q.includes("university") || q.includes("award") || q.includes("recogniz") || q.includes("recognis")) {
    return {
      message:
        "For accurate, up-to-date details regarding course completion documentation and programme scope, please check directly with our admissions desk via phone or WhatsApp. We only share confirmed programme facts and do not make unverified accreditation claims.",
      actions: [
        { label: "Contact Admissions", href: "/contact#enquiry-form" },
        { label: "Ethical Practice", href: "/ethical-practice" },
      ],
      mode: "knowledge",
    };
  }

  // Helpful general fallback listing courses & direct contact
  const list = courses.map((c) => `• ${c.title}`).join("\n");
  return {
    message: `I'm happy to help! Here are the main areas I can share information on:\n${list}\n• Autism & ADHD Awareness and Coaching\n\nAsk me about fees, installments, Montessori training, Child Psychology, online/offline batches, or our Trichy campus address!`,
    actions: [
      { label: "Browse Courses", href: "/courses" },
      { label: "Chat on WhatsApp", href: whatsappUrl, external: true },
    ],
    mode: "knowledge",
  };
}
