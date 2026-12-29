import type { Course, FaqItem, GalleryItem, SiteSettings, Testimonial } from "@/types/database";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "default",
  institute_name: "Purple Eduhive International Institute",
  tagline: "Practice | Progress | Power",
  supporting_tagline:
    "Empowering Educators. Understanding Children. Transforming Learning.",
  hero_headline: "Empowering Educators. Nurturing Young Minds.",
  hero_subtext:
    "Discover professional Montessori teacher training, child psychology, child development and specialised learning programmes designed to empower educators, parents and caregivers.",
  about_headline: "Education That Inspires. Training That Empowers.",
  about_body:
    "Purple Eduhive International Institute is an educational training institution in Tiruchirappalli dedicated to empowering educators, parents and caregivers through thoughtful, practical learning. Our work spans Montessori education, early childhood development, teacher training, child psychology education, and respectful Autism and ADHD awareness and coaching.",
  final_cta_headline: "Your Journey Towards Meaningful Education Starts Here.",
  final_cta_subtext:
    "Take the next step towards becoming a confident educator and supporting the development of young minds.",
  address:
    "Capgemini, 1st Floor, Sundaram Arcade, Opp. Williams Road, Near Central Bus Stand, Cantonment, Tiruchirappalli, Tamil Nadu 620001, India",
  phone: "+91 93633 46212",
  whatsapp_number: "919363346212",
  whatsapp_prefill:
    "Hello Purple Eduhive Team, I am interested in learning more about your courses and admission details. Please share the information.",
  email: "",
  social_instagram: "",
  social_facebook: "",
  social_youtube: "",
  social_linkedin: "",
  google_maps_embed_url: "",
  partner_logo_url: "",
  partner_name: "Mind Harbour Mental Health Studio",
  partner_lead: "Fazila Fathima",
  montessori_mentor: "Shahanaz Aslam",
  office_hours: "",
};

export const DEFAULT_COURSES: Course[] = [
  {
    id: "seed-course-1",
    slug: "certificate-in-child-psychology",
    code: "COURSE 01",
    title: "Certificate Course in Child Psychology",
    category: "child-psychology",
    short_description:
      "A focused foundational programme introducing core principles of child behaviour, emotional expression, and supportive adult responses.",
    full_description:
      "Offered in collaboration with Mind Harbour Mental Health Studio, this foundational 1-month course equips educators, parents and caregivers with practical insight into how children think, feel and respond across early developmental stages. Learners explore positive behaviour support, classroom applications and when appropriate professional referrals should be considered.",
    duration: "1 Month",
    classes_count: 8,
    fee_inr: 5999,
    installments_available: false,
    fee_note:
      "Fee editable in the admin dashboard. Please confirm the latest approved fee with admissions before enrolling.",
    image_url: "/images/course-child-psych.jpg",
    learning_objectives: [
      "Understand foundational stages of child emotional and social development",
      "Recognise everyday behavioural patterns with empathy and objectivity",
      "Apply positive communication strategies in classrooms and at home",
      "Identify concerns early and understand appropriate professional referral pathways",
    ],
    who_can_join: [
      "Aspiring and practising preschool or primary teachers",
      "Parents and caregivers seeking practical child development insight",
      "Montessori educators strengthening classroom observation skills",
      "Beginners interested in child psychology foundations",
    ],
    curriculum: [
      {
        module: "Module 1",
        title: "Understanding Child Growth & Behaviour",
        topics: [
          "Overview of early childhood stages",
          "Individual temperament and pace",
          "Observation without judgement",
        ],
      },
      {
        module: "Module 2",
        title: "Emotional & Social Development",
        topics: [
          "Emotional regulation in young learners",
          "Building secure adult-child trust",
          "Peer interaction and empathy",
        ],
      },
      {
        module: "Module 3",
        title: "Positive Behaviour Support & Communication",
        topics: [
          "Calm redirection techniques",
          "Parent-teacher partnership",
          "Classroom routines that support safety",
        ],
      },
      {
        module: "Module 4",
        title: "Developmental Differences & Referrals",
        topics: [
          "Noticing persistent learning or behavioural concerns",
          "Ethical boundaries of educators",
          "Making respectful professional referrals",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need prior psychology qualifications to enrol?",
        answer:
          "Please contact our admissions team to discuss your background and suitability for this foundational programme.",
      },
      {
        question: "How are the 8 classes scheduled?",
        answer:
          "Batch dates and online/offline delivery timings are shared directly by our admissions team upon enquiry.",
      },
    ],
    is_featured: true,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "seed-course-2",
    slug: "advanced-certificate-in-child-psychology",
    code: "COURSE 02",
    title: "Advanced Certificate Course in Child Psychology",
    category: "child-psychology",
    short_description:
      "An in-depth 3-month collaborative programme exploring developmental differences, positive guidance, and Montessori classroom integration.",
    full_description:
      "Building upon core child psychology principles, this 3-month advanced certificate deepens your understanding of emotional, social and cognitive development across early and middle childhood. Delivered collaboratively with Mind Harbour Mental Health Studio, it bridges reflective psychology concepts with day-to-day Montessori and early years educational practice.",
    duration: "3 Months",
    classes_count: 24,
    fee_inr: 14999,
    installments_available: true,
    fee_note:
      "Installments available. Please confirm current installment terms and final approved fee with admissions.",
    image_url: "/images/course-advanced-psych.jpg",
    learning_objectives: [
      "Deepen understanding of cognitive, emotional and social milestones",
      "Observe and document child behaviour meaningfully across learning settings",
      "Design supportive, predictable classroom environments",
      "Recognise neurodevelopmental differences and communicate respectfully with families",
      "Apply Montessori-aligned guidance principles to everyday challenges",
    ],
    who_can_join: [
      "Educators who completed foundational child psychology learning",
      "Montessori teachers and early childhood coordinators",
      "Parents wanting structured, deeper guidance",
      "Education professionals preparing for specialised support roles",
    ],
    curriculum: [
      {
        module: "Module 1",
        title: "Developmental Foundations in Depth",
        topics: [
          "Attachment and emotional security",
          "Early cognitive and language growth",
          "Sensory and motor influences on learning",
        ],
      },
      {
        module: "Module 2",
        title: "Understanding Behaviour & Emotional Needs",
        topics: [
          "Behaviour as communication",
          "Supporting big feelings and transitions",
          "Co-regulation strategies for educators",
        ],
      },
      {
        module: "Module 3",
        title: "Developmental Differences & Inclusion",
        topics: [
          "Awareness of Autism and ADHD profiles",
          "Individualised classroom accommodations",
          "Respectful, non-stigmatising language",
        ],
      },
      {
        module: "Module 4",
        title: "Montessori & Family Collaboration",
        topics: [
          "Observation-led lesson adaptation",
          "Constructive parent-teacher conferences",
          "Scope of educational support vs clinical referrals",
        ],
      },
    ],
    faqs: [
      {
        question: "Are installment options available for this course?",
        answer:
          "Yes, installments are available. Contact our admissions team for the current payment schedule.",
      },
      {
        question: "Does this course include clinical diagnosis training?",
        answer:
          "No. This is an educational training programme focused on understanding children, positive classroom support and awareness of appropriate clinical referrals.",
      },
    ],
    is_featured: true,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "seed-course-3",
    slug: "diploma-in-child-psychology-and-development",
    code: "COURSE 03",
    title: "Diploma in Child Psychology & Development",
    category: "child-psychology",
    short_description:
      "Our comprehensive 6-month programme integrating child psychology, developmental theory, inclusive educational practice and family guidance.",
    full_description:
      "Designed for committed educators and learners seeking thorough, practice-oriented grounding across 48 guided sessions, the Diploma in Child Psychology & Development integrates reflective study with real-world educational application. Developed in collaboration with Mind Harbour Mental Health Studio, the programme covers emotional and social development, behaviour support, developmental differences, parent-teacher partnerships and ethical referral practice.",
    duration: "6 Months",
    classes_count: 48,
    fee_inr: 34999,
    installments_available: true,
    fee_note:
      "Installments available. Please confirm current installment terms and final approved fee with admissions.",
    image_url: "/images/course-diploma-psych.jpg",
    learning_objectives: [
      "Develop comprehensive knowledge of child psychology and developmental progression",
      "Conduct thoughtful educational observations to inform responsive teaching",
      "Create inclusive, calm and supportive environments for diverse learners",
      "Facilitate constructive parent-educator communication and family guidance",
      "Integrate psychological awareness seamlessly with Montessori principles",
      "Maintain clear ethical boundaries and coordinate appropriate professional referrals",
    ],
    who_can_join: [
      "Dedicated teachers and early childhood educators advancing their practice",
      "Aspiring Montessori mentors and learning support coordinators",
      "Parents and caregivers seeking comprehensive developmental education",
      "Graduates interested in child-centred educational training",
    ],
    curriculum: [
      {
        module: "Phase 1",
        title: "Core Child Development & Observation",
        topics: [
          "Holistic developmental frameworks",
          "Structured classroom observation",
          "Emotional security and attachment",
        ],
      },
      {
        module: "Phase 2",
        title: "Social, Emotional & Behavioural Guidance",
        topics: [
          "Positive behaviour support systems",
          "Social skill nurturing in peer groups",
          "Supporting emotional resilience",
        ],
      },
      {
        module: "Phase 3",
        title: "Understanding Developmental Differences",
        topics: [
          "Autism awareness and sensory-considerate spaces",
          "ADHD awareness and executive function support",
          "Inclusive classroom adaptations",
        ],
      },
      {
        module: "Phase 4",
        title: "Montessori Application & Family Partnerships",
        topics: [
          "Aligning psychology with Montessori environments",
          "Communicating observations with sensitivity",
          "Collaborative home-school planning",
        ],
      },
      {
        module: "Phase 5",
        title: "Reflective Practice & Referral Ethics",
        topics: [
          "Case discussion and reflective journaling",
          "Distinguishing educational coaching from clinical care",
          "Appropriate referral pathways",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I pay the diploma fee in installments?",
        answer:
          "Yes, installment options are available. Speak with our admissions desk for exact payment milestones.",
      },
      {
        question: "How can I check upcoming batch start dates?",
        answer:
          "Enquire through our form or WhatsApp button and our team will share the latest schedule and cohort details.",
      },
    ],
    is_featured: true,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "seed-course-4",
    slug: "montessori-teacher-training",
    code: "PROGRAMME",
    title: "Montessori Teacher Training",
    category: "montessori",
    short_description:
      "Build your career in Montessori education with practical teaching skills, child-centred methods and learning material preparation.",
    full_description:
      "Develop the knowledge, confidence and practical skills needed to create meaningful learning experiences for young children. Guided with an emphasis on hands-on Montessori principles, classroom preparation and respectful observation, this training prepares educators to foster independence and curiosity in early childhood environments. Programme duration, batch fees and completion details are managed in the admin dashboard and confirmed directly upon enquiry.",
    duration: null,
    classes_count: null,
    fee_inr: null,
    installments_available: false,
    fee_note:
      "Duration, batch schedule and fees are editable via the admin dashboard. Enquire for current cohort details.",
    image_url: "/images/montessori-training.jpg",
    learning_objectives: [
      "Understand core Montessori teaching principles and philosophy",
      "Design calm, prepared child-centred learning environments",
      "Apply practical teaching methods across early childhood areas",
      "Guide classroom routines with patience and effective management",
      "Prepare and present hands-on Montessori learning materials",
      "Support individual early childhood development with respectful observation",
    ],
    who_can_join: [
      "Aspiring Montessori and early childhood educators",
      "School teachers wishing to adopt child-centred methods",
      "Parents interested in Montessori principles at home",
      "Career-changers passionate about early years education",
    ],
    curriculum: [
      {
        module: "Pillar 1",
        title: "Montessori Teaching Principles",
        topics: [
          "Philosophy of child-led discovery",
          "The role of the observant educator",
          "Respecting each child's natural pace",
        ],
      },
      {
        module: "Pillar 2",
        title: "Early Childhood Development",
        topics: [
          "Sensitive periods and developmental readiness",
          "Nurturing independence and confidence",
          "Holistic growth in the early years",
        ],
      },
      {
        module: "Pillar 3",
        title: "Classroom Management & Prepared Environment",
        topics: [
          "Order, accessibility and calm transitions",
          "Grace, courtesy and community care",
          "Creating inviting learning corners",
        ],
      },
      {
        module: "Pillar 4",
        title: "Practical Teaching & Material Preparation",
        topics: [
          "Practical life and sensorial foundations",
          "Preparing and maintaining hands-on materials",
          "Presenting lessons clearly and calmly",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the duration and fee for Montessori Teacher Training?",
        answer:
          "Current batch duration, schedule and fee structure are updated by our team and shared directly upon enquiry.",
      },
      {
        question: "Can beginners enrol in Montessori Teacher Training?",
        answer:
          "Contact our admissions team to discuss your background and goals for the upcoming cohort.",
      },
    ],
    is_featured: false,
    is_published: true,
    sort_order: 4,
  },
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "seed-gallery-1",
    title: "Sunlit Montessori Classroom",
    category: "Classroom Environment",
    caption:
      "Illustrative learning environment featuring natural wood shelving, classic Montessori materials and warm daylight.",
    image_url: "/images/hero-montessori.jpg",
    is_published: true,
    sort_order: 1,
  },
  {
    id: "seed-gallery-2",
    title: "Handcrafted Learning Materials",
    category: "Learning Materials",
    caption:
      "Tactile wooden grading towers, bamboo tongs and natural woven baskets prepared for hands-on exploration.",
    image_url: "/images/gallery-materials.jpg",
    is_published: true,
    sort_order: 2,
  },
  {
    id: "seed-gallery-3",
    title: "Educator Seminar & Workshop Space",
    category: "Teacher Training",
    caption:
      "Calm, prepared workshop setting arranged for reflective teacher training sessions.",
    image_url: "/images/gallery-workshop.jpg",
    is_published: true,
    sort_order: 3,
  },
  {
    id: "seed-gallery-4",
    title: "Montessori Preparation Shelf",
    category: "Learning Materials",
    caption:
      "Cylinder blocks, golden bead materials and quiet order reflecting Montessori classroom philosophy.",
    image_url: "/images/montessori-training.jpg",
    is_published: true,
    sort_order: 4,
  },
  {
    id: "seed-gallery-5",
    title: "Inclusive Sensory-Friendly Corner",
    category: "Inclusive Support",
    caption:
      "A gentle, sensory-considerate learning nook supporting individual comfort and focus.",
    image_url: "/images/inclusive-coaching.jpg",
    is_published: true,
    sort_order: 5,
  },
  {
    id: "seed-gallery-6",
    title: "Collaborative Guidance Lounge",
    category: "Programmes & Guidance",
    caption:
      "A welcoming space designed for parent-educator conversations and programme consultations.",
    image_url: "/images/gallery-collaboration.jpg",
    is_published: true,
    sort_order: 6,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "review-nuha-shanawaz",
    author_name: "Nuha Shanawaz",
    author_role: "Verified Google Review",
    programme: "Montessori Training",
    quote:
      "A great place to learn and explore new skills! This centre offers a variety of courses, including Montessori training. I had a wonderful learning experience here. The classes are interesting, well-organized and easy to understand. The trainers are friendly, supportive and guide us throughout the course. Truly happy to have been a part of this learning journey!",
    is_verified: true,
    is_sample: false,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "review-finola-joylyne-angel",
    author_name: "Finola Joylyne Angel J",
    author_role: "Verified Google Review",
    programme: "Montessori Training",
    quote:
      "I learned a montessori course in this institution. It was a great learning experience. I gained more knowledge, confidence and practical skills through this institute. Thank you mam for your support and guidance.",
    is_verified: true,
    is_sample: false,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "review-baby-salini",
    author_name: "Baby Salini",
    author_role: "Verified Google Review",
    programme: "Montessori Training",
    quote:
      "I had wonderful experience learning in Montessori training.. The trainer is dedicated, responsible and caring. She puts in good effort to teach the method of Montessori. Keep up the good work!",
    is_verified: true,
    is_sample: false,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "review-gracy-jemimal",
    author_name: "Gracy Jemimal",
    author_role: "Verified Google Review",
    programme: "Montessori Training",
    quote:
      "I got a very good Montessori mentor with great teaching abilities. The materials include theory plus add-on courses. It's a great opportunity for anyone who wants to become a successful entrepreneur.",
    is_verified: true,
    is_sample: false,
    is_published: true,
    sort_order: 4,
  },
  {
    id: "review-rithika-murugesan",
    author_name: "Rithika Murugesan",
    author_role: "Verified Google Review",
    programme: "Diploma in Montessori",
    quote:
      "Completing my Diploma in Montessori at this institute laid a great foundation for my teaching career. The concepts are taught clearly, simply and Mam patiently explains every topic until we understand it completely. The end-of-session activities made every class enjoyable and practical. A truly useful training experience.",
    is_verified: true,
    is_sample: false,
    is_published: true,
    sort_order: 5,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "seed-faq-1",
    question: "What courses does Purple Eduhive offer?",
    answer:
      "Purple Eduhive International Institute offers Montessori Teacher Training, collaborative Child Psychology & Development courses (Certificate, Advanced Certificate, and Diploma), and Autism & ADHD awareness and educational coaching support.",
    category: "Programmes",
    is_published: true,
    sort_order: 1,
  },
  {
    id: "seed-faq-2",
    question: "Who can join the courses?",
    answer:
      "Our programmes are thoughtfully designed for aspiring and practising educators, Montessori teachers, early childhood professionals, parents and caregivers interested in supporting young learners.",
    category: "Admissions",
    is_published: true,
    sort_order: 2,
  },
  {
    id: "seed-faq-3",
    question: "Can beginners enrol?",
    answer:
      "Foundational learning pathways are available for learners new to child psychology and Montessori education. Contact our admissions team to confirm which course best suits your current experience.",
    category: "Admissions",
    is_published: true,
    sort_order: 3,
  },
  {
    id: "seed-faq-4",
    question: "Are online or offline classes available?",
    answer:
      "Class delivery modes (online or offline in Tiruchirappalli) and schedules vary by batch. Please enquire directly through our form or WhatsApp so our team can share current options.",
    category: "Classes",
    is_published: true,
    sort_order: 4,
  },
  {
    id: "seed-faq-5",
    question: "What is the duration of each course?",
    answer:
      "Child Psychology courses run for 1 Month (8 classes), 3 Months (24 classes), and 6 Months (48 classes). Montessori Teacher Training duration is confirmed per upcoming batch upon enquiry.",
    category: "Programmes",
    is_published: true,
    sort_order: 5,
  },
  {
    id: "seed-faq-6",
    question: "Are instalment options available?",
    answer:
      "Installments are available for the Advanced Certificate Course in Child Psychology (3 Months) and the Diploma in Child Psychology & Development (6 Months). Please confirm payment terms with our admissions team.",
    category: "Fees",
    is_published: true,
    sort_order: 6,
  },
  {
    id: "seed-faq-7",
    question: "How can I enquire about admissions?",
    answer:
      "You can fill out the admission enquiry form on this website, call us on +91 93633 46212, or message us directly on WhatsApp using any Enquire button.",
    category: "Admissions",
    is_published: true,
    sort_order: 7,
  },
  {
    id: "seed-faq-8",
    question: "Where is the institute located?",
    answer:
      "Purple Eduhive International Institute is located at Capgemini, 1st Floor, Sundaram Arcade, Opp. Williams Road, Near Central Bus Stand, Cantonment, Tiruchirappalli, Tamil Nadu 620001, India.",
    category: "Location",
    is_published: true,
    sort_order: 8,
  },
];
