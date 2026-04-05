import { Project, Experience, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Bus Booking Platform",
    description: "Full-Stack Backend System | Node.js, Express, PostgreSQL",
    date: "Mar 2026 - Present",
    techStack: ["Node.js", "Express", "PostgreSQL", "Audit Logs", "Role-Based Access"],
    details: [
      "Designed and developed a multi-tenant bus booking platform supporting five distinct roles — Super Admin, Vendor, Operator Admin, Operator Staff, and Passenger — each with strictly isolated data access and role-scoped APIs.",
      "Architected a normalized PostgreSQL schema covering users, routes, cities, buses, schedules, seat layouts, bookings, payments, and audit logs, with enum-based seat status transitions (available → held → booked) enforced at the database level.",
      "Implemented dynamic multi-stop route pricing where ticket cost is computed as the sum of price_to_next segments between a passenger's actual board and drop cities, preventing full-route price inflation on partial-segment bookings.",
      "Built a real-time seat management system with atomic 10-minute seat holds using FOR UPDATE row-level locking, staff-scoped hold ownership via held_by, and inline expired-hold cleanup on every seat map fetch — eliminating the need for a background cron.",
      "Developed a unified single and bulk walk-in booking flow normalized into one transactional path, with per-seat segment price computation, available seat decrement, and a single audit log entry per operation.",
      "Implemented schedule delay tracking with delay_minutes, propagating actual departure and arrival times at query time using make_interval without mutating stored data.",
      "Delivered paginated, filterable, and searchable GET APIs across all roles with dynamic parameter indexing to prevent SQL collision, COUNT(DISTINCT) for accurate pagination on aggregated results, and json_agg for seat-level detail within booking responses.",
      "Enforced data isolation at every layer — vendor-scoped queries, staff-scoped booking ownership, and operator admin created_by filtering — and maintained a full audit trail across all write operations with actor, role, old/new values, and IP address."
    ]
  },
  {
    title: "Collab studio code",
    description: "Real-time collaborative coding platform with integrated communication tools.",
    date: "Jan 2023 - Jun 2023",
    techStack: ["HTML", "CSS", "JavaScript", "WebRTC", "Socket.IO", "HTML5 Canvas"],
    details: [
      "Developed a real-time collaborative coding platform that integrates multiple communication tools in a single unified workspace.",
      "Live Code Editor: Integrated an interactive code editor with real-time syncing using WebSockets, enabling seamless pair programming and group coding.",
      "Whiteboard: Built a shared drawing board using HTML5 Canvas and Socket.IO for live visual brainstorming and diagramming.",
      "Chat System: Implemented an instant messaging feature with real-time updates for collaborative communication between users.",
      "Video Calling: Integrated WebRTC for peer-to-peer video conferencing, allowing face-to-face discussions during coding sessions."
    ]
  },
  {
    title: "SmartCare",
    description: "AI-Enabled Healthcare Appointment Triage Platform.",
    date: "Jul 2023 - Dec 2023",
    techStack: ["FastAPI", "PostgreSQL", "Docker", "Python", "Razorpay API", "Google Gemini API", "React"],
    details: [
      "Developed a healthcare appointment and triage platform aimed at streamlining doctor-patient interactions and improving accessibility in Tier 2 and rural Indian cities.",
      "Hospital Patient Login System: Implemented role-based authentication for hospitals and patients, enabling hospitals to manage appointment slots and patients to search for specialists based on symptoms, affordability, and location.",
      "Appointment Booking Engine: Designed and built a scheduling system where hospitals can control patient flow, and users can confirm appointments directly via the platform.",
      "AI Chatbot for First Aid: Integrated Google Gemini API to power a natural language chatbot offering initial triage suggestions and first aid guidance for common symptoms.",
      "Payment Gateway Integration: Planned Razorpay integration to securely handle booking payments, with sandbox mode support for MVP testing."
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Backend Lead",
    company: "Invertio",
    location: "Hyderabad, Telangana",
    date: "Dec 2025 - Present",
    description: [
      "Leading backend architecture and development for high-performance systems.",
      "Optimizing database queries and system scalability.",
      "Managing a team of backend developers to deliver robust APIs."
    ]
  },
  {
    role: "Software Engineer Intern",
    company: "Sakesh Infotech",
    location: "Hyderabad, Telangana",
    date: "Dec 2024 - Oct 2025",
    description: [
      "Led the end-to-end development of full-stack web applications, managing frontend React.js UI, backend FastAPI API design, and PostgreSQL database integration.",
      "Designed and styled dynamic, responsive frontend pages with strong UI/UX focus, improving user engagement.",
      "Implemented scalable and secure RESTful APIs and WebSocket routes in FastAPI to support real-time features across modules.",
      "Optimized PostgreSQL database operations and managed schema changes through Yoyo migrations, maintaining data integrity.",
      "Integrated Git pre-commit hooks across frontend and backend codebases to enforce code quality and reduce bugs.",
      "Identified and resolved performance bottlenecks across the stack, enhancing application reliability and scalability."
    ]
  },
  {
    role: "React Frontend Developer",
    company: "CFI",
    location: "Hyderabad, Telangana",
    date: "Jan 2024 - Oct 2024",
    description: [
      "Developed responsive and visually appealing user interfaces using HTML, CSS, JavaScript, and React.js, ensuring cross-browser compatibility and mobile responsiveness.",
      "Leveraged Tailwind CSS to create clean, consistent, and scalable styling across components, significantly speeding up UI development.",
      "Built reusable React components and optimized rendering performance to improve overall frontend efficiency and maintainability.",
      "Collaborated closely with backend developers and designers to translate UI/UX wireframes into functional, production-ready pages.",
      "Ensured code quality and maintainability by following modern JavaScript best practices and performing regular code reviews."
    ]
  }
];

export const SKILLS: Skill[] = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "SQL", "HTML", "CSS"]
  },
  {
    category: "Technologies",
    items: ["React.js", "FastAPI", "PostgreSQL", "Node.js", "Express", "Docker", "MongoDB", "Postman", "Swagger UI"]
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Microsoft Office", "Linux"]
  }
];
