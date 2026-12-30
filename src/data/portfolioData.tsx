

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  image: string;
  liveUrl?: string;
  clientRepoUrl?: string;
  serverRepoUrl?: string;
  challenges: string[];
  improvements: string[];
  featured: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period?: string;
  description: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
}


export const PROFILE = {
  name: "Soha Tabassom Supre",
  shortName: "Soha",
  designation: "CSE Undergraduate | Aspiring Software Developer",

  university: "Jashore University of Science and Technology",

  introduction:
    "I'm a Computer Science and Engineering undergraduate interested in building practical software solutions. I enjoy working with modern web technologies, solving programming problems, and continuously improving my development skills.",

  about: [
    "My journey in Computer Science has helped me develop an interest in software development and problem-solving. I enjoy turning ideas into functional applications and learning how different parts of a software system work together.",

    "Alongside development, I actively practice competitive programming and help fellow students strengthen their programming fundamentals. I'm also interested in exploring Artificial Intelligence and Machine Learning as I continue growing as a developer.",
  ],

  interests: [
    "Full-Stack Development",
    "Problem Solving",
    "Artificial Intelligence",
    "Competitive Programming",
  ],

  resumeUrl: "",

  email: "sohatabassom2@gmail.com",

  location: "Bangladesh",

  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/Soha-Tabassom-Supre",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/soha-tabassom-supre/",
    },
    {
      label: "Codeforces",
      href: "https://codeforces.com/profile/soha_stack",
    },
    {
      label: "CodeChef",
      href: "https://www.codechef.com/users/soha_stack",
    },
  ] satisfies SocialLink[],
};



export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["C", "C++", "Java", "JavaScript", "TypeScript", "Python"],
  },
  {
    category: "Frontend Development",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "DaisyUI"],
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "REST APIs", "Better Auth", "JWT"],
  },
  {
    category: "Databases",
    skills: ["SQL", "MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Supabase"],
  },
  {
    category: "Computer Science",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Problem Solving", "Competitive Programming"],
  },
];


export const PROJECTS: ProjectItem[] = [
  {
    id: "pixelmart",
    name: "PixelMart",
    tagline: "A marketplace for digital creators and digital products.",

    description:
      "A full-stack multi-vendor digital products marketplace where buyers can discover, purchase, review, and download digital products, while sellers can manage products and track earnings. The platform includes role-based dashboards, product moderation, secure digital file storage, shopping cart, order management, and SSLCommerz payment integration.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Supabase",
      "SSLCommerz",
    ],

    image: "/projects/pixelmart-homepage.webp",

    challenges: [
      "Implementing role-based authentication and authorization for buyers, sellers, and administrators.",
      "Managing secure digital product uploads and download permissions using Supabase Storage.",
      "Integrating SSLCommerz payment processing and synchronizing payment status with orders.",
      "Building product moderation, seller management, and separate dashboards backed by database data.",
    ],

    improvements: [
      "Complete frontend integration and refine responsive user experiences.",
      "Expand end-to-end testing for payment and download workflows.",
      "Implement the planned AI-powered product recommendation feature.",
    ],

    liveUrl: "https://pixelmart-client-delta.vercel.app/",
    clientRepoUrl: "https://github.com/Soha-Tabassom-Supre/pixelmart-client",
    serverRepoUrl: "https://github.com/Soha-Tabassom-Supre/pixelmart-server",
    featured: true,
  },

  
  {
    id: "equipment-rental",
    name: "Equipment Rental Marketplace",
    tagline: "Browse, list, and rent equipment through one platform.",

    description:
      "A full-stack marketplace where customers can discover and book equipment, owners can create and manage listings, and administrators can review equipment and manage platform activity. Includes role-based access control and Stripe-powered rental payments.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],

    image: "/projects/equipment-rental.webp",

    challenges: [
      "Coordinating authentication and role-based permissions across customer, equipment owner, and administrator workflows.",
      "Handling Stripe Checkout completion through webhooks and synchronizing payment status with rental bookings.",
    ],

    improvements: [
      "Expand automated testing for booking, authorization, and payment workflows.",
      "Continue improving application performance and the rental experience.",
    ],

    liveUrl: "https://equipment-client-umber.vercel.app/",
    clientRepoUrl: "https://github.com/Soha-Tabassom-Supre/equipment_client",
    serverRepoUrl: "https://github.com/Soha-Tabassom-Supre/equipment_backend",
    featured: true,
  },


  {
    id: "uddog",
    name: "Uddog",
    tagline: "Small actions. Shared impact.",

    description:
      "A community-driven social development and event management platform that encourages people to participate in meaningful activities and create positive changes in their communities.",

    stack: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Better Auth"],

    image: "/projects/Uddog.png",

    challenges: [
      "Integrating authentication between the Next.js frontend and separate Express backend.",
      "Managing protected backend routes and user authentication.",
    ],

    improvements: [
      "Expand event participation and community engagement features.",
      "Improve testing and application performance.",
    ],
    liveUrl: "https://uddog-client-wheat.vercel.app/",
    clientRepoUrl: "https://github.com/Soha-Tabassom-Supre/uddog-client",
    serverRepoUrl: "https://github.com/Soha-Tabassom-Supre/uddog-server",
    featured: true,
  },

  {
    id: "bazar-dor",
    name: "Bazar-Dor",
    tagline: "A web application developed as a full-stack project.",

    description:
      "A full-stack web development project involving frontend development, backend API integration, authentication, and database connectivity.",

    stack: ["Next.js", "Better Auth", "Neon PostgreSQL"],

    image: "/projects/Bazar-dor.png",

    challenges: [
      "Integrating authentication with the application.",
      "Handling database connectivity and deployment-related issues.",
    ],

    improvements: [
      "Improve application reliability and error handling.",
      "Expand functionality and refine the user experience.",
    ],
    liveUrl: "https://bazar-dor-pi-ten.vercel.app",
    clientRepoUrl: "https://github.com/Soha-Tabassom-Supre/Bazar-Dor",

    featured: true,
  },

  {
    id: "fitlog",
    name: "FitLog",
    tagline: "A fitness-related web application.",

    description:
      "A frontend development project built with React, Tailwind CSS, and DaisyUI, involving API integration and application interface development.",

    stack: ["React", "Tailwind CSS", "DaisyUI", "REST API"],

    image: "/projects/fitlog.png",

    challenges: [
      "Implementing API-based application functionality.",
      "Building a responsive and consistent user interface.",
    ],

    improvements: [
      "Further improve usability and interface consistency.",
      "Expand application functionality.",
    ],

    liveUrl: "https://fitlog-peach.vercel.app/",
    clientRepoUrl: "https://github.com/Soha-Tabassom-Supre/fitlog",
    featured: true,
  },
];



export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "ACM Lab Instructor",
    organization: "Jashore University of Science and Technology",

    description:
      "Supporting junior students in developing programming fundamentals and problem-solving skills.",

    responsibilities: [
      "Helping students understand C++ programming fundamentals.",
      "Guiding juniors through competitive programming problems.",
      "Supporting students in improving their logical thinking and problem-solving approaches.",
    ],
  },
];



export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "Jashore University of Science and Technology",
    period: "2024 – 2028",

    description: "Undergraduate studies in Computer Science and Engineering.",
  },
];


export const CODING_PROFILES = {
  codeforces: {
    handle: "soha_stack",
    maxRating: 1054,
    problemsSolved: 258,
    contests: 27,
  },

  codechef: {
    handle: "soha_stack",
    rating: 1548,
    problemsSolved: 94,
    contests: 15,
  },

  icpc: {
    participationCount: 2,
  },
};



export const ACTIVITIES = [
  "ICPC participation",
  "Hackathon participation",
  "Business case competition",
];
