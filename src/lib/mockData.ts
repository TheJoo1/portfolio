export interface Skill {
  id?: string;
  name: string;
  category: string;
  proficiency?: string;
  icon_name: string;
  display_order: number;
}

export interface Experience {
  id?: string;
  company: string;
  role: string;
  location: string;
  start_date: string;
  end_date: string;
  is_present: boolean;
  bullet_points: string[];
  logo_url?: string;
  display_order: number;
}

export interface Project {
  id?: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  result: string;
  tech_stack: string[];
  cover_image: string;
  gallery_images: string[];
  github_url: string;
  demo_url?: string;
  featured: boolean;
  display_order: number;
}

export interface Education {
  id?: string;
  institution: string;
  degree: string;
  duration: string;
  major?: string;
  description?: string;
  certified_by?: string;
}

export const INITIAL_SKILLS: Skill[] = [
  // Android & UI
  { name: "Kotlin", category: "Android & UI", proficiency: "Expert", icon_name: "SiKotlin", display_order: 1 },
  { name: "Java", category: "Android & UI", proficiency: "Advanced", icon_name: "FaJava", display_order: 2 },
  { name: "Jetpack Compose", category: "Android & UI", proficiency: "Expert", icon_name: "SiJetpackcompose", display_order: 3 },
  { name: "Material Design 3", category: "Android & UI", proficiency: "Advanced", icon_name: "SiMaterialdesign", display_order: 4 },
  { name: "Android SDK", category: "Android & UI", proficiency: "Expert", icon_name: "FaAndroid", display_order: 5 },
  { name: "XML Layouts", category: "Android & UI", proficiency: "Advanced", icon_name: "TbBracketsAngle", display_order: 6 },

  // Architecture & Patterns
  { name: "Clean Architecture", category: "Architecture & Patterns", proficiency: "Expert", icon_name: "MdArchitecture", display_order: 7 },
  { name: "MVVM", category: "Architecture & Patterns", proficiency: "Expert", icon_name: "VscRepo", display_order: 8 },
  { name: "Repository Pattern", category: "Architecture & Patterns", proficiency: "Expert", icon_name: "TbBinaryTree", display_order: 9 },
  { name: "OOP", category: "Architecture & Patterns", proficiency: "Expert", icon_name: "TbBracketsAngle", display_order: 10 },
  { name: "SOLID Principles", category: "Architecture & Patterns", proficiency: "Expert", icon_name: "TbBinaryTree", display_order: 11 },

  // Database & Networking
  { name: "Room (kapt)", category: "Database & Networking", proficiency: "Expert", icon_name: "FaDatabase", display_order: 12 },
  { name: "Retrofit", category: "Database & Networking", proficiency: "Expert", icon_name: "TbApi", display_order: 13 },
  { name: "Coil", category: "Database & Networking", proficiency: "Expert", icon_name: "FaImage", display_order: 14 },
  { name: "OkHttp", category: "Database & Networking", proficiency: "Advanced", icon_name: "TbApi", display_order: 15 },
  { name: "SQLite", category: "Database & Networking", proficiency: "Advanced", icon_name: "SiSqlite", display_order: 16 },
  { name: "REST APIs", category: "Database & Networking", proficiency: "Expert", icon_name: "TbApi", display_order: 17 },

  // Backend & Cloud
  { name: "Firebase Auth", category: "Backend & Cloud", proficiency: "Advanced", icon_name: "SiFirebase", display_order: 18 },
  { name: "Cloud Firestore", category: "Backend & Cloud", proficiency: "Advanced", icon_name: "SiFirebase", display_order: 19 },
  { name: "Firebase Storage", category: "Backend & Cloud", proficiency: "Intermediate", icon_name: "SiFirebase", display_order: 20 },

  // Async & Reactive
  { name: "Kotlin Coroutines", category: "Async & Reactive", proficiency: "Expert", icon_name: "SiKotlin", display_order: 21 },
  { name: "StateFlow / Flow", category: "Async & Reactive", proficiency: "Expert", icon_name: "SiKotlin", display_order: 22 },
  { name: "LiveData", category: "Async & Reactive", proficiency: "Advanced", icon_name: "SiAndroid", display_order: 23 },

  // DI
  { name: "Dagger Hilt", category: "DI", proficiency: "Expert", icon_name: "SiDagger", display_order: 24 },

  // Build Tools
  { name: "Gradle (Kotlin DSL)", category: "Build Tools", proficiency: "Advanced", icon_name: "SiGradle", display_order: 25 },
  { name: "Version Catalogs", category: "Build Tools", proficiency: "Advanced", icon_name: "SiGradle", display_order: 26 },
  { name: "kapt / KSP", category: "Build Tools", proficiency: "Advanced", icon_name: "SiKotlin", display_order: 27 },

  // Tools & Dev
  { name: "Android Studio", category: "Tools", proficiency: "Expert", icon_name: "SiAndroidstudio", display_order: 28 },
  { name: "Git & GitHub", category: "Tools", proficiency: "Expert", icon_name: "FaGithub", display_order: 29 },
  { name: "Postman", category: "Tools", proficiency: "Advanced", icon_name: "SiPostman", display_order: 30 },
  { name: "Figma", category: "Tools", proficiency: "Advanced", icon_name: "FaFigma", display_order: 31 },
  { name: "Python", category: "Tools", proficiency: "Intermediate", icon_name: "SiPython", display_order: 32 },
  { name: "Blender 3D", category: "Tools", proficiency: "Intermediate", icon_name: "SiBlender", display_order: 33 },
];

export const INITIAL_EXPERIENCE: Experience[] = [
  {
    company: "Harvest",
    role: "Android Developer Intern & Technical Team Lead",
    location: "Mansoura, Egypt",
    start_date: "June 2025",
    end_date: "December 2025",
    is_present: false,
    bullet_points: [
      "Selected for the highly competitive Digital Egypt Pioneers Initiative (DEPI) program — a government-backed track under Egypt's Ministry of Communications and Information Technology (MCIT).",
      "Appointed as Technical Team Lead, coordinating a cross-functional team of Android developers to deliver a production-ready Movie Discovery application on schedule.",
      "Owned end-to-end system architecture, enforcing a strict 3-layer Clean Architecture (Data / Domain / UI) pattern with MVVM to maximize testability and separation of concerns.",
      "Engineered an offline-first experience using Room Database with kapt annotation processing and custom TypeConverters, ensuring seamless performance without network connectivity.",
      "Integrated Retrofit + OkHttp with centralized error-handling interceptors and Coil for high-performance, cache-aware image loading.",
      "Configured Firebase Authentication and Cloud Firestore to power real-time watchlist synchronization across user sessions.",
      "Led structured GitHub code review sessions, enforced team-wide coding standards, and managed Git branching/merging strategy.",
      "Pioneered Compose Multiplatform (CMP) exploration to demonstrate UI-logic reuse across Android and Desktop targets within the same codebase.",
    ],
    display_order: 1,
  },
  {
    company: "Self-Directed E-Commerce Venture",
    role: "Co-Founder & Operations Lead",
    location: "Remote",
    start_date: "2023",
    end_date: "Present",
    is_present: true,
    bullet_points: [
      "Planned, launched, and scaled an independent e-commerce brand, managing digital marketing campaigns, supplier relations, and order fulfillment workflows.",
      "Applied data-driven decision-making to optimize ad spend, product listings, and customer conversion funnels — translating business metrics into actionable engineering priorities.",
      "Developed a first-hand understanding of how software quality and UX decisions directly impact business revenue, informing a product-oriented mindset in all technical work.",
    ],
    display_order: 2,
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    title: "Movie Discovery App",
    description:
      "DEPI capstone project — a production-grade, offline-first movie discovery application powered by Clean Architecture, Firebase, and real-time data synchronization.",
    problem:
      "Most movie-browsing apps are brittle in low-connectivity environments and fail to keep user data (watchlists, favorites) consistent across app restarts or devices. The challenge was delivering a seamless experience regardless of network quality.",
    solution:
      "Built an offline-first architecture where Room Database — configured with kapt and custom TypeConverters — acts as the single source of truth. Retrofit fetches and refreshes remote data; Coil handles efficient, cache-aware image loading. Firebase Auth + Firestore power cross-device watchlist sync.",
    architecture:
      "Strict 3-layer Clean Architecture: the Data layer owns Retrofit/Room implementations; the Domain layer exposes use-case-driven business logic as Kotlin Flows; the UI layer reacts via ViewModel + StateFlow. Dagger Hilt provides compile-time dependency injection at every layer.",
    result:
      "Delivered 60fps UI animations, fully functional offline browsing via Room cache, real-time watchlist sync with Firestore, and zero reported architecture regressions across 6 months of team development.",
    tech_stack: [
      "Kotlin",
      "Jetpack Compose",
      "Clean Architecture",
      "MVVM",
      "Room (kapt)",
      "Retrofit",
      "Coil",
      "Firebase Auth",
      "Firestore",
      "Coroutines",
      "StateFlow",
      "Dagger Hilt",
    ],
    cover_image: "/images/project_movie_mockup.png",
    gallery_images: [],
    github_url: "https://github.com/TheJoo1",
    featured: true,
    display_order: 1,
  },
  {
    title: "Linear System Solver",
    description:
      "A desktop-grade mathematical utility that solves systems of linear equations using Gaussian Elimination — built as a deep-dive into OOP design and numerical algorithms.",
    problem:
      "Students and engineers working with linear systems need a reliable, step-transparent solver that not only returns results but clearly shows each elimination step — making it a learning tool, not just a calculator.",
    solution:
      "Implemented the full Gaussian Elimination algorithm (with partial pivoting for numerical stability) in a cleanly object-oriented design. Each stage of the elimination is exposed as a discrete, inspectable step, enabling educational transparency.",
    architecture:
      "Designed around core OOP principles: a Matrix class encapsulates state and operations, a Solver interface abstracts the algorithm, and a GaussianEliminationSolver concrete class fulfills the contract. SOLID principles — particularly Single Responsibility and Open/Closed — guided every design decision.",
    result:
      "Successfully solves n×n systems with full step-by-step output, handles edge cases (singular matrices, no-solution and infinite-solution detection), and serves as a practical demonstration of applied algorithm design and clean OOP architecture.",
    tech_stack: [
      "Kotlin",
      "OOP",
      "SOLID Principles",
      "Gaussian Elimination",
      "Numerical Algorithms",
      "Data Structures",
    ],
    cover_image: "/images/project_tasks_mockup.png",
    gallery_images: [],
    github_url: "https://github.com/TheJoo1",
    featured: true,
    display_order: 2,
  },
  {
    title: "E-Commerce Android App",
    description:
      "A full-featured shopping application with catalog browsing, dynamic cart management, and Dagger Hilt dependency injection — architected for production reliability.",
    problem:
      "Shopping apps must handle asynchronous network calls, complex UI state (cart totals, filters, loading/error states), and resilient error recovery — all while keeping the codebase maintainable as features grow.",
    solution:
      "Engineered a layered MVVM app with Dagger Hilt for compile-time DI, Retrofit + OkHttp with retry interceptors for resilient API calls, and Kotlin Coroutines driving a reactive, StateFlow-powered cart and catalog experience.",
    architecture:
      "MVVM with Repository pattern. Hilt modules scope dependencies by lifecycle. ViewModel exposes sealed-class UI states consumed by Jetpack Compose screens. Network errors are mapped to typed domain errors in the repository layer — never leaked to the UI.",
    result:
      "Clean, testable architecture with zero hardcoded dependencies. Smooth checkout flow, real-time cart updates, and graceful degradation on network failure.",
    tech_stack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Dagger Hilt",
      "Retrofit",
      "OkHttp",
      "Coroutines",
      "StateFlow",
    ],
    cover_image: "/images/project_ecommerce_mockup.png",
    gallery_images: [],
    github_url: "https://github.com/TheJoo1",
    featured: true,
    display_order: 3,
  },
];

export const INITIAL_EDUCATION: Education[] = [
  {
    institution: "Mansoura University",
    degree: "B.Sc. Computer and Information Sciences",
    duration: "2024 – 2028 (Expected)",
    major: "Faculty of Computers and Information",
    description:
      "Rigorous academic foundation in Algorithms, Data Structures, Operating Systems, Database Systems, Software Engineering, and Numerical Methods — applying CS theory directly to engineering practice.",
  },
  {
    institution: "DEPI / MCIT",
    degree: "Professional Android Development Track",
    duration: "June 2025 – December 2025",
    certified_by: "Egyptian Ministry of Communications and Information Technology",
    description:
      "Selective, government-backed intensive program in professional Android development. Covered Kotlin, Jetpack Compose, Clean Architecture, Firebase, and modern Gradle configurations. Graduated as Technical Team Lead.",
  },
];
