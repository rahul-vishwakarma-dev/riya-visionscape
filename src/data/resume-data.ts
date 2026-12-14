export interface Skill {
  name: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  image: string;
  technologies: Skill[];
  link?: string;
  github?: string;
  period: string;
  duration?: string;
  role?: string;
  status?: string;
  category: string[];
  highlights?: string[];
  challenges?: string[];
  outcomes?: string[];
  featured?: boolean;
  metrics?: { value: string; label: string }[];
}

export interface Experience {
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  stack?: string[];
  icon?: string;
  accent?: string;
}

export interface Education {
  title: string;
  institution: string;
  location: string;
  year: string;
  grade: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface Involvement {
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  location: string;
  email: string;
  phone: string;
  degree: string;
  linkedin: string;
  github: string;
}

// Skills Data
export const skillsData: SkillCategory[] = [
  { title: "Programming Languages", icon: "fas fa-code", skills: [{ name: "C#" }, { name: "VB.NET" }, { name: "Python" }, { name: "JavaScript" }] },
  { title: "Frameworks", icon: "fas fa-server", skills: [{ name: ".NET MVC" }, { name: "ASP.NET" }, { name: "ASP.NET Core" }] },
  { title: "Web Development", icon: "fas fa-layer-group", skills: [{ name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }, { name: "Angular" }, { name: "jQuery" }] },
  { title: "Frontend Libraries", icon: "fas fa-palette", skills: [{ name: "TailwindCSS" }, { name: "Bootstrap" }, { name: "Angular" }] },
  { title: "Databases", icon: "fas fa-database", skills: [{ name: "SQL Server" }, { name: "MySQL" }, { name: "SQLite" }, { name: "MongoDB" }, { name: "Redis" }] },
  { title: "APIs & Integrations", icon: "fas fa-plug", skills: [{ name: "RESTful APIs" }, { name: "JSON" }, { name: "SOAP" }, { name: "WebSocket" }] },
  { title: "Development Tools", icon: "fas fa-tools", skills: [{ name: "Git" }, { name: "Visual Studio" }, { name: "Azure" }, { name: "Docker" }, { name: "Jira" }] }
];

// Projects
export const projectsData: Project[] = [
  {
    slug: "airline-reservation-system",
    title: "Airline Reservation System",
    subtitle: "Flight booking with an admin panel for data management",
    description: "Built an airline reservation system for booking and managing flights, with an admin panel for efficient data management. Improved booking process and streamlined admin operations.",
    longDescription: `An airline reservation system for booking and managing flights. Users can book flights and manage schedules, while an admin panel handles user accounts and flight details.\n\nThe result was improved booking efficiency and streamlined data management, enhancing the user experience and reducing admin workload.`,
    image: "/projects/airline-reservation-system.jpg",
    technologies: [{ name: ".NET" }, { name: "Angular" }, { name: "C#" }, { name: "HTML/CSS" }],
    period: "Jul 2022 – Apr 2023",
    role: "Full-Stack Developer",
    status: "Completed",
    category: ["All", "Web", ".NET"],
    featured: true,
    highlights: [
      "Flight booking and schedule management for users",
      "Admin panel for managing user accounts and flight details"
    ],
    outcomes: [
      "Improved booking efficiency and streamlined data management",
      "Enhanced user experience and reduced admin workload"
    ]
  },
  {
    slug: "pos-system",
    title: "Point of Sale (POS) System",
    subtitle: "Sales, inventory and customer management in one system",
    description: "Developed a Point of Sale (POS) system that serves as a comprehensive solution for managing sales, inventory, and customer data, integrating modules for payment processing, transaction tracking, and inventory control.",
    longDescription: `A Point of Sale system for managing sales, inventory and customer data, with integrated modules for payment processing, transaction tracking and inventory control.\n\nIt implements inventory tracking, sales reporting and customer management, and improved transaction processing speed by 40%, giving a more efficient checkout experience and streamlined backend operations.`,
    image: "/projects/pos-system.jpg",
    technologies: [{ name: ".NET" }, { name: "C#" }, { name: "VB.NET" }, { name: "HTML/CSS" }, { name: "JavaScript" }],
    period: "Jul 2023 – Present",
    role: "Full-Stack Developer",
    status: "Live",
    category: ["All", "Web", "Desktop", ".NET"],
    featured: true,
    metrics: [{ value: "40%", label: "Faster transactions" }],
    highlights: [
      "Inventory tracking",
      "Sales reporting",
      "Customer management",
      "Payment processing"
    ],
    outcomes: [
      "Improved transaction processing speed by 40%",
      "More efficient checkout and streamlined backend operations"
    ]
  },
  {
    slug: "real-time-chat-application",
    title: "Real-Time Chat Application",
    subtitle: "Instant messaging over WebSocket",
    description: "Developed a real-time chat application with instant messaging capabilities using WebSocket, ensuring a smooth and responsive user experience.",
    longDescription: `A real-time chat application with instant messaging built on WebSocket, focused on a smooth and responsive user experience.\n\nReliable real-time communication increased user engagement by 20%.`,
    image: "/projects/real-time-chat-application.jpg",
    technologies: [{ name: ".NET" }, { name: "WebSocket" }, { name: "HTML/CSS" }, { name: "JavaScript" }],
    period: "2021",
    role: "Full-Stack Developer",
    status: "Completed",
    category: ["All", "Web", "Real-time"],
    metrics: [{ value: "20%", label: "Higher engagement" }],
    highlights: ["Real-time messaging", "Instant communication", "Responsive user experience"],
    outcomes: ["Increased user engagement by 20% with reliable real-time communication"]
  },
  {
    slug: "google-cloud-challenge",
    title: "Google Cloud Challenge Project",
    subtitle: "30-day Google Cloud Challenge with GDSC",
    description: "Participated in Google's 30-day Cloud Challenge, building and deploying scalable applications on Google Cloud, learning advanced cloud functionalities like storage, compute, and data handling.",
    longDescription: `Part of Google's 30-day Cloud Challenge with the Google Developer Student Club (GDSC): building and deploying scalable applications on Google Cloud and learning storage, compute and data handling.\n\nGained hands-on experience in cloud deployment, improved proficiency in scalable infrastructure, and completed practical projects.`,
    image: "/projects/google-cloud-challenge.jpg",
    technologies: [{ name: "Google Cloud Platform" }, { name: "Firebase" }],
    period: "2021",
    role: "Participant",
    status: "Completed",
    category: ["All", "Cloud"],
    highlights: ["Cloud deployment", "Scalable infrastructure", "Storage, compute and data handling"],
    outcomes: ["Hands-on cloud deployment experience and practical projects completed"]
  }
];

/** URL-safe id for an experience entry, e.g. "tiffin-wale". */
export const experienceSlug = (e: Experience) =>
  e.company.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Experience Data
export const experienceData: Experience[] = [
  {
    title: "Founder & CFO",
    company: "Tiffin Wale",
    location: "Indore & Bhopal, Madhya Pradesh",
    period: "May 2025 – Present",
    description: [
      "Founded and scaled a food-tech startup for meal subscriptions serving college students, bachelors and working professionals, with React Native apps, a NestJS backend and MongoDB supporting 150+ API endpoints.",
      "Serving 1,700+ thalis daily across 34 active tiffin centers, with 800+ monthly active users on the subscription platform.",
      "Leading the tech team building the React Native mobile apps, with JWT authentication, real-time tracking and Razorpay integration.",
      "Managing company treasury, finances, investments and strategic deals as CFO; expanding operations from Indore and Bhopal to Ahmedabad, Gujarat."
    ],
    stack: ["React Native", "NestJS", "MongoDB", "Razorpay", "JWT"]
  },
  {
    title: "Co-Founder & CEO",
    company: "Trendify Mart",
    period: "Mar 2025 – Present",
    description: [
      "Co-founded and lead a premium branded clothing e-commerce platform specialising in multi-traditional, high-quality women's clothing.",
      "Served 1,000+ customers and generated ₹2 lakh+ monthly revenue through strategic marketing.",
      "Implemented Google AdSense with 30% conversion rate optimisation.",
      "Maintained 98% customer satisfaction with a curated collection of traditional and contemporary women's wear."
    ],
    stack: ["E-commerce", "Google AdSense", "Marketing"]
  },
  {
    title: ".NET Full Stack Developer",
    company: "Technometrics Solution Pvt. Ltd.",
    location: "Ahmedabad, India",
    period: "Jul 2023 – Present",
    description: [
      "Gained practical experience in .NET and C# development under senior guidance.",
      "Contributed to the Airline Reservation System project, enhancing booking and admin functionalities.",
      "Assisted in building a user-friendly interface using .NET, Angular and Bootstrap.",
      "Supported database management tasks, including schema design and data migration."
    ],
    stack: [".NET", "C#", "Angular", "Bootstrap", "SQL Server"]
  },
  {
    title: "Full-Stack Developer (Intern)",
    company: "Corecard Software India Pvt. Ltd.",
    location: "Bhopal, India",
    period: "Jul 2022 – Apr 2023",
    description: [
      "Developed software solutions using the .NET framework in collaboration with senior developers.",
      "Wrote scalable code in C# for web and desktop applications.",
      "Built POS modules for sales, inventory and payment processing, and integrated third-party APIs.",
      "Encouraged a collaborative team culture and shared technical knowledge."
    ],
    stack: [".NET", "C#", "POS", "REST APIs"]
  }
];

// Education Data
export const educationData: Education[] = [
  {
    title: "Bachelor of Technology",
    institution: "Bansal Institute of Science and Technology",
    location: "Bhopal, M.P.",
    year: "2019 – 2023",
    grade: ""
  },
  {
    title: "Higher Secondary",
    institution: "Govt. Higher Secondary School",
    location: "Betul, M.P.",
    year: "2018 – 2019",
    grade: ""
  },
  {
    title: "High School",
    institution: "Govt. Higher Secondary School",
    location: "Betul, M.P.",
    year: "2017 – 2018",
    grade: ""
  }
];

export const certificationData: Certification[] = [
  {
    title: "Google Cloud 30-Day Challenge",
    issuer: "Google Developer Student Club (GDSC)",
    year: "2021",
    description: "Built and deployed applications on Google Cloud: storage, compute and data handling."
  }
];

export const involvementData: Involvement[] = [
  {
    title: "Core Team Member",
    organization: "Google Developer Student Club (GDSC)",
    period: "2021",
    description: "Selected for the GDSC core team, showcasing leadership and technical skills.",
    icon: "fas fa-users"
  }
];

export const contactInfo: ContactInfo = {
  location: "Ahmedabad, Gujarat, India",
  email: "riyatiwari7805@gmail.com",
  phone: "+91 7805901694",
  degree: "B.Tech",
  linkedin: "https://www.linkedin.com/in/riya-tiwari-69bbb51b5",
  github: "https://github.com/Riyatiwari"
};

export const bioData = {
  name: "Riya Tiwari",
  title: ".NET Full Stack Developer",
  summary: "Proficient .NET Developer with hands-on experience in building scalable web and desktop applications using .NET MVC, ASP.NET, and C#. Skilled in developing full-stack POS and web solutions, with a collaborative approach to delivering high-quality, client-focused software.",
  profileImage: "/profile.jpeg",
  longBio: [
    "Proficient .NET Developer with hands-on experience in building scalable web and desktop applications using .NET MVC, ASP.NET, and C#. Skilled in developing full-stack POS and web solutions, with a collaborative approach to delivering high-quality, client-focused software.",
    "My journey began with a passion for problem-solving and has evolved into a career of delivering high-performance, scalable applications that make a real impact. From optimizing airline reservation systems to building real-time communication platforms, I thrive on challenges that push the boundaries of what's possible.",
    "Alongside engineering, I'm Founder & CFO of Tiffin Wale, a food-tech startup serving 1,700+ thalis a day, and Co-Founder & CEO of Trendify Mart, a women's clothing e-commerce brand."
  ],
  stats: [
    { value: "40%", label: "Faster POS Transactions" },
    { value: "30%", label: "Faster App Load Time" },
    { value: "25%", label: "Fewer Reported Bugs" },
    { value: "1700+", label: "Thalis Served Daily" }
  ]
};
