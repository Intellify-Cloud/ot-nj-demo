// Single source of truth for every piece of copy, image path, and content
// list on the site. Components only reference this file (navigation links
// live in navigation.yml). Edit here — never hardcode text in a component.

export const siteText = {
  meta: {
    title: "Neha Jivan | Paediatric Occupational Therapy",
    description:
      "Neha Jivan, an Occupational Therapist supporting children's development through playful, purposeful paediatric OT.",
  },
  brand: {
    name: "Neha Jivan",
    tagline: "Little Hands, Big Futures",
    subtitle: "Occupational Therapy",
  },
  ui: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Back to top",
    newsletterSubmit: "Subscribe",
  },
  hero: {
    image: "/images/hero/hero-neha-jivan.png",
    imageAlt:
      "Neha Jivan, paediatric occupational therapist, working with a child in a warm, play-based therapy space.",
    heading: "Little Hands, Big Futures",
    subheading: "Durban's Trusted Paediatric Occupational Therapy",
    body: "Hi, I'm Neha Jivan — an occupational therapist helping children build fine motor skills, sensory confidence, and everyday independence through playful, purposeful therapy.",
    cta: "Get In Touch",
    ctaHref: "#contact",
    stats: [] as { value: string; label: string }[],
  },
  disciplines: {
    heading: "Where I Help",
    items: [
      {
        size: "large",
        image: "/images/sections/play.jpg",
        imageAlt:
          "A paediatric occupational therapist and parent supporting a young child stacking blocks in a colourful play-therapy room.",
        eyebrow: "Paediatric OT",
        title: "Building Blocks of Play",
        description:
          "Supporting the small skills that grow into big independence, one playful session at a time.",
      },
      {
        size: "small",
        icon: "hand_gesture",
        title: "Fine Motor Skills",
        description:
          "Lorem ipsum — gentle hand and finger activities that help little hands learn to grip, draw, and do.",
        cta: "Learn more",
      },
      {
        size: "small",
        icon: "psychology",
        title: "Sensory Care",
        description:
          "Lorem ipsum — simple strategies to help children feel calm, focused, and ready to take part in the day.",
        cta: "Learn more",
      },
      {
        size: "medium",
        video: "/images/sections/video.mp4",
        image: "/images/sections/play.jpg",
        imageAlt: "A warm, child-friendly therapy space with toys and soft natural light.",
        title: "Everyday Confidence",
        description: "Turning daily routines into small wins that build confidence.",
      },
    ],
  },
  services: {
    eyebrow: "Our Services",
    heading: "Therapy Services for Growing Independence",
    body: "Occupational therapy support tailored for children, families, and everyday routines, from first concerns to practical home and school strategies.",
    cta: "Get In Touch",
    ctaHref: "#contact",
    items: [
      {
        image: "/images/hero/hero-neha-jivan.png",
        imageAlt:
          "A paediatric occupational therapist engaging warmly with a child during a therapy activity.",
        title: "Paediatric OT Assessment",
        description:
          "A gentle, play-based assessment to understand your child's strengths, challenges, routines, and developmental goals.",
        href: "#contact",
      },
      {
        image: "/images/sections/play.jpg",
        imageAlt: "A child stacking blocks with therapeutic support in a warm play space.",
        title: "Fine Motor & Handwriting",
        description:
          "Practical support for grip, hand strength, coordination, pencil control, cutting, drawing, and early school readiness.",
        href: "#contact",
      },
      {
        image: "/images/hero/hero-2.png",
        imageAlt: "A child-focused occupational therapy setting with playful developmental activities.",
        title: "Sensory Processing Support",
        description:
          "Strategies that help children regulate big feelings, manage sensory input, and participate more calmly at home and school.",
        href: "#contact",
      },
      {
        image: "/images/hero/hero.png",
        imageAlt: "A paediatric occupational therapy moment focused on confidence and independence.",
        title: "Daily Living Skills",
        description:
          "Building independence with dressing, feeding, grooming, play routines, classroom tasks, and everyday participation.",
        href: "#contact",
      },
    ],
  },
  visionary: {
    cta: "Read My Story",
    eyebrow: "Meet Neha",
    name: "Neha Jivan, OT (Hons)",
    image: "/images/team/Neha-Jivan.png",
    imageAlt: "A warm professional portrait of Neha Jivan, paediatric occupational therapist.",
    bio: "Neha Jivan is a resourceful Occupational Therapist with a Bachelor of Occupational Therapy Honours degree from UKZN. Her community service year at Cato Manor CHC opened the door to working with children from many different backgrounds, and it is there that her love for paediatric therapy deepened. She thrives on connecting with diverse people, cultures, and personalities, bringing strong communication, collaboration, and thoughtful organisation into every family's journey. Neha's work is grounded in curiosity and care: getting down to a child's level, meeting them through play, mapping out practical solutions when challenges arise, and using gentle trial and error to find what works best. She celebrates the small milestones because those brave little steps grow into confidence, independence, and lasting change. Currently completing the DIR/Floortime introductory course, she remains committed to life-long learning, critical thinking, and holistic care delivered with compassion, warmth, and steady motivation.",
    quote:
      "Great things are done by a series of small things brought together. In therapy, every tiny win matters.",
    stats: [
      { value: "UKZN", label: "OT Honours Graduate" },
      { value: "Many", label: "Communities Served" },
    ],
  },
  testimonials: {
    eyebrow: "Kind Words",
    heading: "What Families Say",
    body: "A few notes from parents and caregivers whose children I've had the joy of supporting.",
    items: [
      {
        quote:
          "Neha has a magical way with our son. He actually looks forward to his sessions and we've seen huge strides in his fine motor skills and confidence.",
        name: "Thandi M.",
        detail: "Parent of a 5-year-old",
      },
      {
        quote:
          "The progress my daughter has made since starting therapy is incredible. Neha meets her exactly where she is and celebrates every little win.",
        name: "Priya R.",
        detail: "Parent of a 7-year-old",
      },
      {
        quote:
          "As a teacher, I can see the difference Neha's work makes. She partners with families so beautifully and keeps things playful and kind.",
        name: "Mr. Pillay",
        detail: "Grade 1 Educator",
      },
      {
        quote:
          "Our twins were struggling with sensory overload. Neha gave us practical tools that changed our daily routine at home for the better.",
        name: "Leah & Sipho K.",
        detail: "Parents of 4-year-old twins",
      },
    ],
  },
  faq: {
    eyebrow: "Common Questions",
    heading: "Questions, Answered",
    body: "A few things parents often ask before starting the journey. If your question isn't here, I'd love to hear from you.",
    cta: "Ask a Question",
    ctaHref: "#contact",
    items: [
      {
        question: "What does a paediatric occupational therapist do?",
        answer:
          "I help children build the skills they need for everyday life — fine motor control, sensory regulation, coordination, play, and independence in daily routines like dressing, eating, and writing.",
      },
      {
        question: "How do I know if my child would benefit from OT?",
        answer:
          "Common signs include difficulty with handwriting or scissors, being easily overwhelmed by noise or textures, trouble with daily routines, or frustration during play. If you're unsure, reach out — a short chat can tell us a lot.",
      },
      {
        question: "What happens in the first session?",
        answer:
          "The first session is relaxed and playful. I spend time getting to know you and your child, listen to your concerns, and complete a gentle assessment so we can shape a plan together.",
      },
      {
        question: "How long before we see progress?",
        answer:
          "Every child's journey is different. We set small, meaningful goals from the start and celebrate every win — many families notice changes within the first few weeks.",
      },
      {
        question: "Do I need a doctor's referral?",
        answer:
          "No referral is needed to book an assessment. Some medical aids do ask for one when claiming, so it's worth checking your plan.",
      },
      {
        question: "Do you work with schools and teachers?",
        answer:
          "Yes — with your permission I partner with teachers and other therapists so the strategies we build in sessions carry into the classroom and home.",
      },
    ],
  },
  steps: {
    eyebrow: "Our Approach",
    heading: "A Calm Pathway to Progress",
    body: "Every child's therapy journey starts with listening, then moves through purposeful play, practical strategies, and steady check-ins that help progress carry into everyday life.",
    label: "Step",
    cta: "Start the Journey",
    ctaHref: "#contact",
    image: "/images/sections/section-neha-jivan.png",
    imageAlt: "A warm paediatric occupational therapy space for playful developmental work.",
    items: [
      {
        number: "01",
        icon: "clinical_notes",
        title: "Listen First",
        description:
          "We begin with a relaxed conversation about your child, your routines, your concerns, and the moments you would love to feel easier.",
      },
      {
        number: "02",
        icon: "architecture",
        title: "Assess Through Play",
        description:
          "A gentle OT assessment helps us understand sensory needs, fine motor skills, coordination, confidence, and everyday independence.",
      },
      {
        number: "03",
        icon: "model_training",
        title: "Build Tiny Wins",
        description:
          "Sessions turn therapy goals into playful activities that build skills step by step, without losing the warmth and fun children need.",
      },
      {
        number: "04",
        icon: "verified",
        title: "Carry It Home",
        description:
          "You leave with practical strategies for home and school, with regular check-ins to celebrate progress and adjust the plan.",
      },
    ],
  },
  experience: {
    eyebrow: "Experience & Education",
    heading: "The Work Behind the Warmth",
    body: "Neha's clinical path brings together paediatric practice, community health experience, public health training, and a steady commitment to thoughtful, family-centred care.",
    currentLabel: "Current Role",
    experienceHeading: "Clinical Experience",
    educationHeading: "Education",
    employerCta: "Visit Practice",
    roles: [
      {
        title: "Paediatric Occupational Therapist",
        organisation: "Tamaryn Hunter Occupational Therapy",
        type: "Full-time",
        period: "Jan 2025 - Present",
        location: "Durban, KwaZulu-Natal, South Africa",
        mode: "On-site",
        url: "https://www.tamot4kids.co.za/",
        summary:
          "Neha currently works within a dedicated paediatric occupational therapy practice, supporting children and families through assessment, treatment planning, parent collaboration, and playful therapeutic intervention.",
        highlights: ["Paediatric OT", "Family-centred care", "Developmental support"],
      },
      {
        title: "Community Service Occupational Therapist",
        organisation: "Cato Manor CHC, Department of Health South Africa",
        type: "Contract",
        period: "Jan 2024 - Dec 2024",
        location: "Durban, KwaZulu-Natal, South Africa",
        mode: "On-site",
        summary:
          "Her community service year offered rich exposure to children and families from diverse backgrounds, strengthening her clinical adaptability, community outreach experience, and commitment to holistic care.",
        highlights: ["Community outreach", "Reintegration", "Public health"],
      },
    ],
    education: [
      {
        institution: "University of KwaZulu-Natal",
        qualification: "Bachelor of Occupational Therapy (Honours), Public Health",
        period: "Jan 2019 - Dec 2023",
        summary:
          "A professional foundation in client-centred care, health promotion, clinical reasoning, and purposeful occupation.",
      },
      {
        institution: "Westville Girls' High School",
        qualification: "NSC Bachelor Pass",
        period: "Jan 2014 - Dec 2018",
        summary:
          "Distinctions in Dramatic Arts and Afrikaans, with involvement in Eco-club, Social Badminton, and the Hindu Student Association.",
      },
    ],
  },
  contact: {
    heading: "Visit the Studio",
    cta: "Get Directions",
    address: "Lorem ipsum street, Durban, KwaZulu-Natal",
    mapImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJw9jC5Ha6cl0wIvIbSCRqhVoPhkPVMNEdTSOY3fV_0od5EXuvfNM1X4m8jVo8IXih7cAl9DuVbvx9mKgk9Souvnq5KsFqbL11twJzdS93G6hYr91zChk3Kv-mAznopvCnKEtWAC7YM3ub7XWnfc011EUqLwP66GSCUFDBJhZ3dToM42BZQJmIwWZf0NW0EFS2MwqUrK7cmzWNt6VIxIkSUJFo7IlZioEoWMpLKVVSRqjPHZQo_jZGKA",
    mapImageAlt:
      "A stylized minimalist map of the therapy district rendered in neutral tones and soft teals.",
  },
  whatsapp: {
    phone: "10000000000",
    message: "Hi Neha Jivan, I'd like to book a consultation.",
    ariaLabel: "Chat with Neha Jivan on WhatsApp",
  },
  footer: {
    description:
      "Lorem ipsum — paediatric occupational therapy that meets children where they are and helps them grow.",
    services: ["Fine Motor", "Sensory Care", "Play Skills", "Daily Living"],
    servicesHeading: "Services",
    companyHeading: "Company",
    newsletterHeading: "Newsletter",
    newsletterBody: "Quiet notes on childhood, play, and growing well.",
    newsletterPlaceholder: "Your email address",
    copyright:
      "© 2024 Neha Jivan. All rights reserved. Building the little blocks of a fulfilling life.",
  },
  pages: {
    portfolio: {
      title: "Research & Outcomes",
      body: "A closer look at the outcomes, case studies, and playful practice behind the Neha Jivan approach.",
    },
    contact: {
      title: "Contact Me",
      body: "Reach out to schedule a consultation or ask a question about paediatric OT programmes.",
      form: {
        namePlaceholder: "Full name",
        emailPlaceholder: "Email address",
        messagePlaceholder: "How can we help?",
        submit: "Send message",
      },
    },
    privacy: {
      title: "Privacy Policy",
      body: "How Neha Jivan collects, uses, and protects your information.",
      note: "This page is a placeholder. Replace it with your practice's full privacy policy, including what information is collected, how it's used, and how patients can request changes or deletion.",
    },
  },
};
