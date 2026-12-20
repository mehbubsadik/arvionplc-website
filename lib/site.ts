// Single source of truth. To add a new concern, add one entry to `concerns`.
// The home grid, concerns page, sectors and footer all update from it.
// Any value left empty is simply not shown on the site.

export const company = {
  name: "Arvion PLC",
  tagline: "Built to last.",
  domain: "arvionplc.com",
  address: "Level 4, House no 53-55, Road no 3, Block B, Niketan, Gulshan 1212, Dhaka",
  phone: "+880 1853-323749",
  email: "info@arvionplc.com",
  indexable: false, // flip to true at launch
};

export type Concern = {
  slug: string;
  preview?: string;
  name: string;
  sector: string;
  blurb: string;
  url: string;
  status: "live" | "soon";
};

export const concerns: Concern[] = [
  {
    slug: "arvion-agency",
    preview: "/previews/arvion-agency.webp",
    name: "Arvion Agency",
    sector: "Integrated Marketing",
    blurb:
      "An integrated marketing agency covering ATL, BTL and TTL, production, web and every digital service.",
    url: "https://arvion.agency",
    status: "live",
  },
  {
    slug: "arvion-lifestyle",
    preview: "/previews/arvion-lifestyle.webp",
    name: "Arvion Lifestyle",
    sector: "Retail",
    blurb: "Menswear and footwear, with more categories on the way.",
    url: "https://arvionlifestyle.com",
    status: "live",
  },
  {
    slug: "goprint-bangladesh",
    preview: "/previews/goprint-bangladesh.webp",
    name: "GoPrint Bangladesh",
    sector: "Printing and Packaging",
    blurb: "Printing and packaging solutions for businesses across Bangladesh.",
    url: "https://goprintbangladesh.com",
    status: "live",
  },
];

export const leadership = [
  {
    name: "Abir Rahman",
    role: "Founder and Chief Executive Officer",
    bio: "Abir founded Arvion and leads the group as Chief Executive Officer. He sets the vision and strategy across every concern, and holds each one to the same standard of quality and accountability.",
    photo: "/abir.webp",
  },
];

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Our Concerns", href: "/concerns/" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Contact", href: "/contact/" },
];

export const sectors = Array.from(new Set(concerns.map((c) => c.sector)));
