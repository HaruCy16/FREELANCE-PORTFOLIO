// Everything the page displays lives here, so updating the portfolio
// means editing this file, not the components.

export const profile = {
  name: "Cyrus Wilson",
  roles: ["Web Developer", "Software QA", "Video Editor", "Content Creator", "Freelancer"],
  // Shown as a small badge in the hero. Set to "" to hide it.
  availability: "Available for freelance work",
  intro:
    "I build websites, edit videos and create content that is functional, polished and made to get results.",
  portrait: "/profiles/hero_profile.jpg",
  aboutPhoto: "/profiles/about_profile.jpg",
  logo: "/brand/cyxs-logo.png",
  about: [
    "Hi! I'm Cyrus Wilson, a third-year Bachelor of Science in Information Technology student. Technology is my passion and my niche: I create websites, edit videos and photos, and make content on TikTok.",
    "I deliver end-to-end digital work across web development, video editing and content creation. I keep refining my skills to stay current with industry standards and to bring real value to every client.",
  ],
  facts: [
    { label: "Studying", value: "BS Information Technology, major in Business Analytics" },
    { label: "Open to", value: "Freelance projects" },
    // `wide: true` stretches a fact across the full row.
    { label: "Focus", value: "Marketing · Content Creation · Web Development · Video Editing", wide: true },
  ],
  // Shown at the bottom of the About section. `icon` must be a key in About.jsx.
  experience: [
    { role: "Software Quality Assurance (SQA)", company: "7AI Ventures", icon: "qa" },
    { role: "Video Editor", company: "7AI Ventures", icon: "video" },
  ],
};

export const services = [
  {
    id: "web",
    title: "Web Development",
    text: "Responsive websites and landing pages that load fast and work on every screen.",
    tools: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "PHP", "MySQL"],
  },
  {
    id: "video",
    title: "Video Editing",
    text: "Short-form and long-form edits with clean pacing that keeps viewers watching.",
    tools: ["CapCut", "Photoshop", "Canva"],
  },
  {
    id: "content",
    title: "Content Creation",
    text: "Social content for TikTok and beyond, from first idea to final cut.",
    tools: ["TikTok", "Canva", "CapCut"],
  },
];

// The scrolling strip of tools under the hero. `icon` must be a key in Marquee.jsx.
export const tools = [
  { name: "HTML", icon: "html" },
  { name: "CSS", icon: "css" },
  { name: "JavaScript", icon: "js" },
  { name: "React", icon: "react" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "PHP", icon: "php" },
  { name: "MySQL", icon: "mysql" },
  { name: "C++", icon: "cpp" },
  { name: "VS Code", icon: "vscode" },
  { name: "WebStorm", icon: "webstorm" },
  { name: "Photoshop", icon: "photoshop" },
  { name: "CapCut" },
  { name: "Canva" },
];

// frame: "browser" (desktop screenshot), "phone" (mobile screenshot) or "video".
// size: "wide" spans two columns, "tall" spans two rows (large screens only).
// color: the glow behind the card and its hover border.
// featured: order on the home page timeline (1, 2…). summary, purpose, solution and cta
// (the button label) are shown there.
export const projects = [
  {
    title: "Bella Vista Dining",
    category: "web",
    description:
      "A restaurant website for Filipino food with a continental touch, with table reservations, menu preorders and a booking lookup.",
    url: "https://bella-vista-dining.free.nf/",
    image: "/projects_images/bella-vista-dining.jpg",
    alt: "Bella Vista Dining homepage: Good food. Beautiful views. Better company.",
    frame: "browser",
    size: "wide",
    color: "#4f9a6f",
    featured: 1,
    summary:
      "A restaurant website for Filipino food with a continental touch.",
    purpose:
      "Let guests book a table and order ahead without having to call or message the restaurant.",
    solution:
      "Online table reservations, menu preorders so food is ready on arrival, and a booking lookup guests can check any time.",
    cta: "See the reservation flow",
  },
  {
    title: "JPCS Malvar Chapter Portal",
    category: "web",
    description:
      "The official web portal of the Junior Philippine Computer Society, Malvar chapter: events, officers, a journal and an admin dashboard.",
    url: "https://jpcs-malvar-webapp.vercel.app/",
    image: "/projects_images/jpcs-malvar.jpg",
    alt: "JPCS Malvar chapter portal homepage with the JPCS logo over a group photo of members",
    frame: "browser",
    color: "#4f7cff",
    featured: 3,
    summary:
      "The official web portal of the Junior Philippine Computer Society, BatStateU TNEU Malvar chapter.",
    purpose:
      "Give the chapter one official home for its events, officers and news.",
    solution:
      "A public portal with events, officer profiles and a journal, plus an admin dashboard so officers can update it themselves.",
    cta: "Explore the portal",
  },
  {
    title: "WellNest — Mental Health Support System",
    category: "web",
    description:
      "A mental-health check-in system for schools, first built for a client, Nova Schola. This is the public demo with a fictional school.",
    url: "https://mental-health-therapeutic-system.site.je/",
    image: "/projects_images/wellnest.jpg",
    alt: "WellNest homepage: See the low tide coming, with a student's mood chart for the week and the counselor's view",
    frame: "browser",
    color: "#3aa39a",
    featured: 4,
    summary:
      "A mental-health support system for schools, first built for a client, Nova Schola. The live site is a public demo with a fictional school.",
    purpose:
      "Help guidance offices notice students who are struggling early, before it becomes a crisis.",
    solution:
      "One-tap daily mood check-ins and short self-assessments, with a counselor view that puts falling trends and high-risk results first.",
    cta: "Try the live demo",
  },
  {
    title: "SideKick",
    category: "web",
    description:
      "A freelance management ERP: projects, tasks, notes and reporting for freelancers, project managers and their clients.",
    url: "https://sidekick.page.gd/sidekick/",
    image: "/projects_images/sidekick.jpg",
    alt: "SideKick homepage: Plan clearly. Deliver faster. Keep clients close. With a delivery analytics dashboard",
    frame: "browser",
    size: "wide",
    color: "#6d7cff",
    featured: 2,
    summary:
      "A freelance management ERP for freelancers, project managers and the clients they work for.",
    purpose:
      "Keep freelancers, managers and clients on the same page, instead of scattered chats and spreadsheets.",
    solution:
      "Role-based dashboards for projects, tasks, notes and delivery reports, with demo accounts for every role.",
    cta: "Try the demo dashboard",
  },
  {
    title: "Weatherly",
    category: "web",
    description:
      "A weather app with current conditions, an hourly forecast and temperature chart, saved favourite cities, °C/°F and light or dark themes.",
    url: "https://modern-weather-website.vercel.app/",
    image: "/projects_images/weatherly.jpg",
    alt: "Weatherly showing current conditions in Santa Cruz, Philippines: 29 degrees and partly cloudy",
    frame: "browser",
    color: "#f2b36b",
  },
  {
    title: "Genshin Impact Landing Page",
    category: "web",
    description: "A fan-made landing page inspired by the game, with a bold hero and character showcase.",
    url: "https://genshin-impact-sand.vercel.app/",
    image: "/projects_images/genshin-impact.png",
    alt: "Genshin Impact landing page",
    frame: "browser",
    color: "#e0a84e",
  },
  {
    title: "Pokedex",
    category: "web",
    description: "Look up any Pokémon and see its type and details.",
    url: "https://pokedex-ochre-omega-98.vercel.app/",
    image: "/projects_images/pokedex_website.png",
    alt: "Pokedex web app showing Pikachu",
    frame: "browser",
    color: "#ef4444",
  },
  {
    title: "Short Form Edit",
    category: "video",
    description: "Vertical edits made for TikTok and Reels: raw footage in, scroll-stopping clip out.",
    url: "https://drive.google.com/drive/folders/1LTXN8mzyyN5FT780dAIfHCiwqCVLcBAj?usp=sharing",
    image: "/projects_images/short-form.png",
    alt: "Short form video edit sample, raw versus edited",
    frame: "video",
    color: "#22d3ee",
  },
  {
    title: "Long Form Edit — Taal, Little Vigan of the South",
    category: "video",
    description: "A travel feature with a clear story, steady pacing and bold titles.",
    url: "https://drive.google.com/drive/folders/1dhBo4T3uXW3b_rJmwlqRppE9quhI2Vwb",
    image: "/projects_images/long_form_sample.png",
    alt: "Long form video title card reading Taal, Little Vigan of the South",
    frame: "video",
    size: "wide",
    color: "#facc15",
  },
];

export const contact = {
  email: "cyrus.freelancer.ve.webdev@gmail.com",
};

// Leave a url empty ("") to hide that link until you have one.
export const socials = [
  { name: "GitHub", url: "https://github.com/HaruCy16", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/cyrus-wilson-59a28b265/", icon: "linkedin" },
  { name: "TikTok", url: "https://www.tiktok.com/@dev.create.cyy", icon: "tiktok" },
  { name: "Instagram", url: "https://www.instagram.com/_cywilson_/", icon: "instagram" },
];
