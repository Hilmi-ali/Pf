/* =========================================================
   PROJECT DATA
   Edit project information here.
========================================================= */

const projects = [
  {
    name: "Android Answer Sheet Scanner",
    short:
      "Kotlin Android app that scans and grades student answer sheets automatically using camera input.",
    stack: ["Kotlin", "Android Studio", "Camera API"],
    challenge:
      "Manual grading of multiple-choice sheets was slow and error-prone for teachers.",
    solution:
      "Built a native Android app using the device camera to capture sheets and automatically detect marked answers.",
    features: [
      "Camera-based sheet scanning",
      "Automatic answer detection",
      "Instant score calculation",
      "Teacher-friendly UI",
    ],
    github: "https://github.com/Hilmi-ali",
    demo: "#",
  },
  {
    name: "School Payment System",
    short:
      "A React + Firebase web app to manage and track student tuition payments.",
    stack: ["React", "Firebase", "Firestore"],
    challenge:
      "Payments were recorded manually in spreadsheets, causing inconsistency and slow reporting.",
    solution:
      "Built a real-time app with Firestore as the backend, allowing staff to record payments and view live status.",
    features: [
      "Real-time payment recording",
      "Student search & filter",
      "Payment status dashboard",
      "Cloud-synced data",
    ],
    github: "https://github.com/Hilmi-ali/Simpan-App",
    demo: "#",
  },
  {
    name: "Graduation Announcement Website",
    short:
      "A website allowing students to securely check graduation results online.",
    stack: ["HTML", "CSS", "JS", "Firebase"],
    challenge:
      "Schools needed a fast, low-cost way to announce results without long queues.",
    solution:
      "Built a lightweight web page connected to a database where students enter a registration number to view results instantly.",
    features: [
      "Search by student ID",
      "Instant result lookup",
      "Mobile-friendly",
      "Lightweight & fast",
    ],
    github: "https://github.com/Hilmi-ali/Graduation-SMK",
    demo: "https://graduation-smk.vercel.app",
  },
  {
    name: "CBT Test Website",
    short:
      "An online platform for conducting aptitude tests with automatic scoring.",
    stack: ["React", "JS", "Firebase"],
    challenge:
      "Paper-based tests were time-consuming to score and hard to standardize.",
    solution:
      "Created a web platform presenting structured questions and calculating scores automatically.",
    features: [
      "Timed sessions",
      "Multiple question types",
      "Automatic scoring",
      "Result summaries",
    ],
    github: "https://github.com/Hilmi-ali/TEST-SPMB",
    demo: "#",
  },
  {
    name: "Futsal Field Booking System",
    short: "A booking platform to reserve futsal field schedules in real time.",
    stack: ["React", "Firebase", "Firestore"],
    challenge:
      "Manual booking via phone or chat caused double bookings and conflicts.",
    solution:
      "Built a real-time booking system with Firestore to help prevent schedule clashes.",
    features: [
      "Real-time availability",
      "Conflict-free logic",
      "Admin schedule tools",
      "Booking history",
    ],
    github: "https://github.com/Hilmi-ali/Futsal-Reservation-App",
    demo: "#",
  },
  {
    name: "CRUD Firebase Application",
    short:
      "A foundational CRUD app used to master Firebase and Firestore data handling.",
    stack: ["React", "Firebase", "Firestore"],
    challenge:
      "Needed a solid foundation in real-time database operations before building larger systems.",
    solution:
      "Implemented full CRUD covering creation, reads, updates and deletion.",
    features: [
      "Full CRUD operations",
      "Real-time sync",
      "Form validation",
      "Reusable Firestore logic",
    ],
    github: "https://github.com/Hilmi-ali",
    demo: "#",
  },
  {
    name: "School Administration Website",
    short:
      "A web system to digitize day-to-day administrative tasks for a school.",
    stack: ["HTML", "CSS", "JS", "Firebase"],
    challenge: "Records were stored across disconnected paper files.",
    solution:
      "Designed a centralized platform to store and manage administrative records for faster retrieval.",
    features: [
      "Centralized records",
      "Role-based pages",
      "Search & filter",
      "Clean admin UI",
    ],
    github: "https://github.com/Hilmi-ali",
    demo: "#",
  },
];
