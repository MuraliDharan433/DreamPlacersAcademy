import type { NavLink, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Dream Placers Academy",
  shortName: "Dream Placers",
  tagline: "Learn. Build. Get Placed.",
  description:
    "Dream Placers Academy is a trusted IT training institute in Chennai offering job-oriented courses in Full-Stack Development, DevOps, Software Testing and Data Analytics — with real, hands-on placement support.",
  url: "https://www.dreamplacersacademy.com",
  phone: "+919384888770",
  phoneDisplay: "93848 88770",
  whatsapp: "919384888770",
  email: "dreamplacersacademy@gmail.com",
  address: {
    line1: "Crown SM Plaza",
    line2: "Velachery Tambaram Main Road, Santhospuram",
    city: "Chennai",
    state: "Tamil Nadu",
    // Pincode intentionally omitted — add it here once confirmed.
  },
  hours: "Mon – Sat · 9:00 AM to 8:00 PM",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "WhatsApp", href: "https://wa.me/919384888770" },
    { label: "Facebook", href: "#" },
  ],
};

/** Prefilled WhatsApp message used by every enquiry CTA on the site. */
export const whatsappMessage =
  "Hello Dream Placers Academy, I'm interested in your courses.";

/** Google Maps listing from the old site's address link. */
export const mapsUrl = "https://share.google/lvzzKzvQyRuc04fh4";

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Courses",
    links: [
      { label: "Front-End Development", href: "/courses/front-end-development" },
      { label: "Back-End Development", href: "/courses/back-end-development" },
      { label: "Full-Stack Development", href: "/courses/full-stack-development" },
      { label: "All Courses", href: "/courses" },
    ],
  },
  {
    title: "Career Tracks",
    links: [
      { label: "Software Test Engineer", href: "/courses/software-test-engineer" },
      { label: "DevOps Engineer", href: "/courses/devops-engineer" },
      { label: "Data Analyst", href: "/courses/data-analyst" },
    ],
  },
  {
    title: "Academy",
    links: [
      { label: "About Us", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
