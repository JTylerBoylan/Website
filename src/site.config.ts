// Site-wide settings. Edit here; pages and components read from this file.

export const site = {
  name: "JT Boylan",
  fullName: "Jonathan Tyler “JT” Boylan",
  title: "Robotics Software Engineer",
  description:
    "JT Boylan — robotics software engineer working on legged robots, path planning and control. Portfolio and web game projects.",
  url: "https://jtboylan.io",
  email: "jtylerboylan@outlook.com",
  resume: "/resume.pdf",
  socials: {
    github: "https://github.com/JTylerBoylan",
    // TODO: add your LinkedIn profile URL, e.g. "https://www.linkedin.com/in/<handle>"
    linkedin: "",
  },
} as const;

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/games/", label: "Games" },
  { href: "/about/", label: "About" },
] as const;
