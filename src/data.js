/* All site content lives here — edit this file to update the portfolio. */

export const profile = {
  name: "Pranisha Shrestha",
  email: "pranisha.shrestha14@gmail.com",
  location: "Kathmandu, Nepal",
  address: "Kathmandu, Nepal",
  github: "https://github.com/Pranisha05",
  linkedin: "https://www.linkedin.com/in/pranisha-shrestha15/",
  linkedinHandle: "/in/pranisha-shrestha15",
  cv: "/Pranisha_Shrestha_CV.pdf",
  // Your photo lives at public/portrait.JPG (4:5 portrait works best). Remove the file to show the placeholder.
  portrait: "/portrait.JPG",
};

/*
  Contact form delivery via FormSubmit (free, no backend).
  The first submission triggers an activation email to the address below —
  click "Activate Form" once and all later messages arrive in your inbox.
  After activating you may swap the email for the random alias FormSubmit
  gives you, to keep the address out of the page source.
  Can also be overridden with VITE_FORM_ENDPOINT in a .env file.
*/
export const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT ||
  `https://formsubmit.co/ajax/${profile.email}`;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "training", label: "Training" },
];

export const focusAreas = [
  "Software Development",
  "Computer Networking",
  "Cybersecurity",
  "Continuous Learning",
];

export const projects = [
  {
    id: "tamper",
    title: "Tampered Image Detection",
    kicker: "Deep learning · Web application",
    description:
      "An image analysis application that detects image tampering and highlights manipulated regions using deep learning and visual heatmaps.",
    tags: ["Deep Learning", "Image Processing", "Web App"],
    href: "https://github.com/Pranisha05/Tampered-Image-Detection",
  },
  {
    id: "social",
    title: "Social Media Website",
    kicker: "Backend · Social platform",
    description:
      "A Node.js backend with PostgreSQL, JWT authentication, real-time messaging, and post management APIs.",
    tags: ["Node.js", "PostgreSQL", "JWT"],
    href: "https://github.com/Pranisha05/Project-Node_js",
  },
  {
    id: "voice",
    title: "Nepali Speech Dataset",
    kicker: "Web development · Language data",
    description:
      "A web application that displays Nepali sentences and records audio samples to support the collection of a Nepali speech dataset.",
    tags: ["JavaScript", "Node.js", "Audio Recording"],
    href: "https://nepali-voice.khwopa.edu.np",
  },
];

// Listed after projects so the project count updates automatically
export const stats = [
  { value: "8th", label: "Semester of engineering" },
  {
    value: String(projects.length),
    label: "Projects, different possibilities",
  },
  { value: "120", unit: "h", label: "Network & VPN training" },
];

export const skills = [
  {
    icon: "network",
    title: "Networks & systems",
    blurb: "Understanding how everything connects.",
    items: [
      "TCP/IP",
      "VLAN",
      "OSPF",
      "BGP",
      "VPN",
      "Cisco Packet Tracer",
      "Linux Fundamentals",
      "Windows",
    ],
  },
  {
    icon: "code",
    title: "Software development",
    blurb: "Turning an idea into something useful.",
    items: [
      "C / C++",
      "Python",
      "JavaScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "HTML & CSS",
      "Git",
    ],
  },
  {
    icon: "shield",
    title: "Cybersecurity",
    blurb: "Learning to build with security in mind.",
    items: [
      "Ethical Hacking",
      "Network Security",
      "Security Fundamentals",
      "Penetration Testing Fundamentals",
    ],
  },
];

export const education = [
  {
    when: "Mar 2023 — Present",
    title: "Bachelor’s in Computer Engineering",
    where: "Khwopa College of Engineering · Libali, Bhaktapur",
    desc: "Currently in the 8th semester.",
  },
  {
    when: "2020 — 2022",
    title: "Higher Secondary Education",
    where: "V.S. Niketan Secondary School · Kathmandu",
    desc: "Completed with a GPA of 3.76.",
  },
  {
    when: "2020",
    title: "Secondary Education Examination (SEE)",
    where: "V.S. Niketan Secondary School · Kathmandu",
    desc: "Completed with a GPA of 4.00.",
  },
];

export const training = [
  {
    when: "Apr — Jun 2026",
    title: "Network and VPN Engineer Training",
    where: "Network World Inc. · Anamnagar, Kathmandu",
    desc: "120 hours of IT and systems engineering, CCNA, VPN, BGP and introductory Linux server administration.",
  },
  {
    when: "Jan — Feb 2025",
    title: "Backend Development with Node.js",
    where:
      "Khwopa College of Engineering, in collaboration with CECAB, Almonds AI and Sciever INC.",
    desc: "45 hours of backend development with PostgreSQL database integration.",
  },
  {
    when: "2024",
    title: "Professional Ethical Hacking Training",
    where: "Code IT Nepal",
    desc: "Introduction to ethical hacking and cybersecurity fundamentals.",
  },
  {
    when: "Jul 2024",
    title: "Software Fellowship",
    where: "LOCUS · Pulchowk, Lalitpur",
    desc: "10 days of web development fundamentals, Figma and databases.",
  },
  {
    when: "Jul 2023",
    title: "Hardware Fellowship",
    where: "LOCUS · Pulchowk, Lalitpur",
    desc: "8 days of exploring hardware, sensors, microcontrollers, circuit boards and Arduino.",
  },
];
