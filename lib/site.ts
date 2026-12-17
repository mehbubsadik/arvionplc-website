// Single source of truth. To add a new concern, add one entry to `concerns`.
// The home grid, concerns page, sectors and footer all update from it.
// Any value left empty is simply not shown on the site.

export const company = {
  name: "Arvion PLC",
  tagline: "", // pending from Sadik Bhai
  domain: "arvionplc.com",
  address: "Level 4, House no 53-55, Road no 3, Block B, Niketan, Gulshan 1212, Dhaka",
  phone: "+880 1853-323749", // confirm this is also the holding number
  email: "", // pending
  indexable: false, // flip to true at launch
};

export type Concern = {
  slug: string;
  name: string;
  sector: string;
  blurb: string;
  url: string;
  status: "live" | "soon";
};

export const concerns: Concern[] = [
  {
    slug: "arvion-agency",
    name: "Arvion Agency",
    sector: "Integrated Marketing",
    blurb:
      "An integrated marketing agency covering ATL, BTL and TTL, production, web and every digital service.",
    url: "https://arvion.agency",
    status: "live",
  },
  {
    slug: "arvion-lifestyle",
    name: "Arvion Lifestyle",
    sector: "Retail",
    blurb: "Menswear and footwear, with more categories on the way.",
    url: "https://arvionlifestyle.com",
    status: "soon",
  },
  {
    slug: "goprint-bangladesh",
    name: "GoPrint Bangladesh",
    sector: "Printing and Packaging",
    blurb: "Printing and packaging solutions for businesses across Bangladesh.",
    url: "https://goprintbangladesh.com",
    status: "live",
  },
];

export const leadership = [
  {
    name: "Abir",
    role: "Chief Executive Officer",
    bio: "", // pending
    photo: "", // pending, e.g. /abir.jpg in /public
  },
];

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Our Concerns", href: "/concerns/" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Contact", href: "/contact/" },
];

export const sectors = Array.from(new Set(concerns.map((c) => c.sector)));
