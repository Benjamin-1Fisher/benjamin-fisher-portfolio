export type ProjectLink = {
  label: "View Project" | "Source Code" | "Live Demo";
  url: string;
};

export type Project = {
  name: string;
  summary: string;
  details: string[];
  links: ProjectLink[];
  accent: "blue" | "green" | "violet" | "amber";
};

export const profile = {
  name: "Benjamin Fisher",
  initials: "BF",
  location: "Tel Aviv, Israel",
  headline: "Software Engineering Student",
  subheadline: "Software Development, Web Development and AI-Assisted Projects",
  currentGoal: "Seeking a student software engineering position",
  email: "",
  githubUrl: "",
  linkedinUrl: "",
  resumeUrl: "",
  summary:
    "Software Engineering student at Afeka College of Engineering. I am motivated, learn quickly, work well in teams, and build academic and personal software projects with the help of AI tools. I am looking for a student position where I can contribute, keep learning, and continue developing professionally.",
  education: {
    school: "Afeka College of Engineering",
    program: "Software Engineering student",
  },
  projects: [
    {
      name: "GearGuard",
      summary: "An equipment-management system developed with the assistance of AI tools.",
      details: [
        "Focused on organizing equipment information and supporting clearer management workflows.",
        "Built as a practical software project with emphasis on structure and usability.",
      ],
      links: [],
      accent: "blue",
    },
    {
      name: "BookEasy",
      summary: "A website for appointment scheduling and booking management for small businesses.",
      details: [
        "Designed around a straightforward booking flow and small-business scheduling needs.",
        "Includes customer-facing and management-oriented product thinking.",
      ],
      links: [],
      accent: "green",
    },
    {
      name: "Lecturer Management System",
      summary: "An academic team project for managing lecturers at a college.",
      details: [
        "Developed as part of an academic team project.",
        "Practiced collaboration, task ownership, and project organization.",
      ],
      links: [],
      accent: "violet",
    },
    {
      name: "Hackathon Project",
      summary: "Participation in developing a technological solution as part of a hackathon.",
      details: [
        "Contributed to a time-limited development process.",
        "Worked with a team to shape a practical solution under event constraints.",
      ],
      links: [],
      accent: "amber",
    },
  ] satisfies Project[],
  skills: [
    "Python",
    "Java",
    "Object-Oriented Programming",
    "Web Development",
    "AI Tools",
    "Teamwork",
    "Fast Learning",
  ],
  experience: [
    {
      role: "Shift Supervisor",
      organization: "Security company",
      period: "Current",
      responsibilities: [
        "Shift management",
        "Team responsibility",
        "Task coordination",
        "Working under pressure",
        "Following procedures",
        "Providing service",
      ],
    },
    {
      role: "Martial Arts Coach",
      organization: "Training participants",
      period: "2024-2025",
      responsibilities: [
        "Training and guiding participants",
        "Leadership",
        "Responsibility",
        "Self-discipline",
        "Working with people",
      ],
    },
  ],
  languages: [
    { name: "Hebrew", level: "Native" },
    { name: "English", level: "Very good" },
    { name: "Russian", level: "Very good" },
  ],
};
