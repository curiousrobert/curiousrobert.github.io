export const site = {
  name: "curioustudio*",
  city: "Bucuresti",
  email: "rob@curioustudio.com",

  headline: ["Motion design", "pentru branduri", "si produse"],

  intro:
    "Animatie si motion design pentru branduri, produse si lansari. De la brief la livrare, cu un singur punct de contact.",

  about:
    "Lucram cu identitati, filme de lansare si titlu, animatii pentru produse si continut social. Ne intereseaza miscarea clara, atenta si potrivita fiecarui proiect.",

  services: [
    "Identitate vizuala",
    "Animatie de brand",
    "Filme de lansare si titlu",
    "Motion design pentru produse",
    "Motion design pentru social media",
  ],

  links: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Vimeo", href: "https://vimeo.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  type: string;
  client: string;
  role: string;
  summary: string;
  vimeo?: string;
  mp4?: string;
  poster?: string;
  images?: string[];
};

export const projects: Project[] = [
  {
    slug: "p1",
    title: "Drip Soda",
    year: "2024",
    type: "Brand motion",
    client: "Personal project",
    role: "Motion design",
    summary:
      "I animated a series of short loops for Drip Soda, a fictional beverage brand. The project explores vibrant colors and fluid motion to create an engaging visual identity.",
  },
  {
    slug: "p2",
    title: "SH.Library",
    year: "2026",
    type: "Identity",
    client: "Semn",
    role: "Identity and motion",
    summary:
      "Open source active library for motion design. I designed the identity and created motion graphics to showcase the library's capabilities.",
  },
  {
    slug: "p3",
    title: "Shaper",
    year: "2026",
    type: "Product motion",
    client: "Promptlab.io",
    role: "Motion design",
    summary: "Motion design de produs pentru Shaper.",
  },
  {
    slug: "p4",
    title: "Visit Bucharest",
    year: "2026",
    type: "Campaign",
    client: "Visit Bucharest",
    role: "Motion design",
    summary: "Motion design pentru campania Visit Bucharest.",
    images: ["/img/vid1.jpg"],
  },
];
