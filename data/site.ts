import type { NavLink, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Dream Placers Academy",
  shortName: "Dream Placers",
  tagline: "Learn. Build. Get Placed.",
  description:
    "Dream Placers Academy is an IT training institute in Chennai with job-focused courses in Full-Stack Development, DevOps, Manual & Automation Testing, Data Analytics and AI & Machine Learning, taught through real projects with placement support.",
  // No "www": the domain redirects www here, and canonicals must not redirect.
  url: "https://dreamplacersacademy.com",
  phone: "+919384888770",
  phoneDisplay: "93848 88770",
  whatsapp: "919384888770",
  email: "dreamplacersacademy@gmail.com",
  address: {
    line1: "2nd Floor, Crown SM Plaza",
    line2: "Velachery Tambaram Main Road, Santhospuram",
    city: "Chennai",
    state: "Tamil Nadu",
    // Pincode intentionally omitted — add it here once confirmed.
  },
  geo: { latitude: 12.9194, longitude: 80.1698 },
  hours: "Mon – Sat · 9:00 AM to 8:00 PM",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "WhatsApp", href: "https://wa.me/919384888770" },
    { label: "Facebook", href: "#" },
  ],
};

/** Socials with a real link. Placeholders ("#") stay hidden until filled in. */
export const activeSocials = siteConfig.socials.filter((social) =>
  social.href.startsWith("http"),
);

/** Date the site copy last changed. Bump it with content edits; the sitemap reports it to Google. */
export const contentUpdated = "2026-12-23";

/** Prefilled WhatsApp message used by every enquiry CTA on the site. */
export const whatsappMessage =
  "Hello Dream Placers Academy, I'm interested in your courses.";

/** Google Maps listing from the old site's address link. */
export const mapsUrl = "https://share.google/lvzzKzvQyRuc04fh4";

/** Pinned Google Maps embed for the real Dream Placers Academy listing. */
export const mapEmbedSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d972.2046299473033!2d80.16975495630584!3d12.919382849474005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f101d32a0bd%3A0x49f04b561f3d1178!2sDREAM%20PLACERS%20ACADEMY!5e0!3m2!1sen!2sin!4v1786180311093!5m2!1sen!2sin";

/**
 * Areas the institute serves. Used for `areaServed` in the LocalBusiness
 * schema and for the locations section — both signals that help the site
 * surface for "IT training institute near <place>" searches across Tamil Nadu.
 *
 * Only list places you genuinely serve. Inventing branch locations you do not
 * operate is treated by Google as spam and can get a listing suppressed.
 */
export const serviceAreas = {
  primary: "Chennai",
  neighbourhoods: [
    "Santhospuram",
    "Velachery",
    "Tambaram",
    "Chromepet",
    "Pallikaranai",
    "Medavakkam",
    "Guduvanchery",
    "Perungalathur",
  ],
  /** Students commonly travel or attend online from these Tamil Nadu cities. */
  cities: [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Tiruchirappalli",
    "Salem",
    "Tirunelveli",
    "Erode",
    "Vellore",
  ],
} as const;

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Placements", href: "/placements" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Courses",
    links: [
      { label: "Front-End Development", href: "/courses/front-end-development" },
      { label: "Back-End Development", href: "/courses/back-end-development" },
      { label: "MERN Stack Developer", href: "/courses/full-stack-development" },
      { label: "All Courses", href: "/courses" },
    ],
  },
  {
    title: "Testing",
    links: [
      { label: "UI Testing", href: "/courses/ui-testing" },
      { label: "Mobile Testing", href: "/courses/mobile-testing" },
      { label: "API Testing", href: "/courses/api-testing" },
      { label: "Database Testing", href: "/courses/database-testing" },
    ],
  },
  {
    title: "Career Tracks",
    links: [
      { label: "DevOps / AWS Cloud", href: "/courses/devops-engineer" },
      { label: "Data Analyst", href: "/courses/data-analyst" },
      { label: "AI & Machine Learning", href: "/courses/ai-and-ml" },
      { label: "UI/UX Design", href: "/courses/ui-ux-design" },
    ],
  },
  {
    title: "Academy",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Placements", href: "/placements" },
      { label: "Guides", href: "/guides" },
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
