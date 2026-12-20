// All website content in one place. Edit here to update the site.
// Source: www.midp.com.pk and the MIDP LinkedIn company page.

export const company = {
  name: "MID Pakistan Coil Center",
  legal: "MID Pakistan Coil Center (Private) Limited",
  short: "MIDP",
  tagline: "Precision-processed steel for the industry that builds Pakistan.",
  incorporated: "July 2014",
  operating: "2015",
  ceo: "Mr. Keisuke Kikuchi",
  siteArea: "20,343.50 m²",
  park: "Bin Qasim Industrial Park, Karachi",
  intro:
    "MIDP was established to serve the demand for steel in the prospering industry of Pakistan. Through the vast resources and experience of its owners, Marubeni-Itochu Steel Inc. and Dawood Engineering, the company has played a major role in the growth of the country's industry.",
  intro2:
    "MID Pakistan Coil Center is praised for its quality products, excellent service, modern technology and professionally trained technicians, and continues to benefit society through safe, environmentally responsible and durable products.",
  mission:
    "To build an efficient steel supply chain for Pakistani manufacturers as the country's first high-quality, professional coil center.",
};

export const stats = [
  { value: 2015, suffix: "", label: "Serving industry since" },
  { value: 20343, suffix: " m²", label: "Plant site at Bin Qasim" },
  { value: 4, suffix: "", label: "Precision processing lines" },
  { value: 3, suffix: "", label: "International certifications" },
];

export const shareholders = [
  {
    name: "Marubeni-Itochu Steel Inc.",
    short: "MISI",
    country: "Japan",
    role: "Principal shareholder",
    body: "One of the world's leading steel trading and processing groups, with 51 companies and 84 factories engaged in a diverse range of steel businesses in Japan and overseas. Its people are steel professionals who solve a wide range of steel-related issues.",
    facts: [
      { k: "Group companies", v: "51" },
      { k: "Factories", v: "84" },
    ],
  },
  {
    name: "Dawood Engineering (Pvt.) Ltd.",
    short: "Dawood",
    country: "Pakistan",
    role: "Shareholder",
    body: "Specialists in die design and manufacturing, precision stamping dies, jigs and fixtures, die casting and machining, with mechanical and hydraulic presses from 60 to 600 tons.",
    facts: [
      { k: "Press range", v: "60–600 t" },
      { k: "Core", v: "Dies & stamping" },
    ],
  },
];

export type Line = {
  id: string;
  name: string;
  kind: string;
  summary: string;
  thickness: [number, number]; // mm
  width: [number, number]; // mm
  length: [number, number]; // mm (cut length / coil OD range as published)
  uses: string[];
};

// Ranges as published on midp.com.pk (thickness × width × length, mm).
export const lines: Line[] = [
  {
    id: "slitter",
    name: "Slitter Line",
    kind: "Slitting",
    summary: "Cuts master coils lengthwise into narrow strips with clean, burr-controlled edges, ready for roll forming, stamping and tube making.",
    thickness: [0.4, 1.2],
    width: [90, 650],
    length: [150, 2800],
    uses: ["Automotive parts", "Tube & pipe", "Roll forming"],
  },
  {
    id: "leveler",
    name: "Leveler Shear Line",
    kind: "Cut-to-length · Oscillating",
    summary: "Flattens coil and shears it into precise sheets and blanks. The oscillating shear produces trapezoid blanks to reduce scrap.",
    thickness: [0.3, 2.3],
    width: [400, 1600],
    length: [400, 4500],
    uses: ["Appliances", "Panels & enclosures", "Blanks for stamping"],
  },
  {
    id: "mini",
    name: "Mini Leveler",
    kind: "Cut-to-length · Narrow",
    summary: "A compact levelling and cutting line for narrow material and short runs, giving flat, accurate sheets for small components.",
    thickness: [0.4, 1.2],
    width: [90, 650],
    length: [150, 2800],
    uses: ["Small components", "Brackets", "Short runs"],
  },
  {
    id: "reshear",
    name: "Re-Shear Machine",
    kind: "Secondary shearing",
    summary: "Re-cuts sheets into smaller pieces with tight tolerances, handling the widest thickness range in the plant up to 4.5 mm.",
    thickness: [0.3, 4.5],
    width: [10, 2500],
    length: [100, 1000],
    uses: ["Heavy-gauge parts", "Custom sizes", "Strips & pieces"],
  },
];

export const certifications = [
  { code: "IATF 16949:2016", title: "Automotive Quality Management", body: "The global automotive standard, so our material can go straight into car makers' supply chains." },
  { code: "ISO 9001:2015", title: "Quality Management System", body: "Consistent, documented processes from coil receipt to dispatch." },
  { code: "ISO 14001:2015", title: "Environmental Management", body: "Safe, environmentally responsible operations and products." },
];

export const process = [
  { step: "Receive", body: "Master coils arrive and are inspected, tagged and traced." },
  { step: "Plan", body: "Each order is matched to the right line for size and tolerance." },
  { step: "Process", body: "Slit, levelled, sheared or re-sheared to specification." },
  { step: "Inspect", body: "Dimension, flatness and surface checks under IATF control." },
  { step: "Deliver", body: "Packed and dispatched just-in-time to your production line." },
];

export const industries = ["Automotive", "Home appliances", "Electrical & HVAC", "Construction", "Furniture & racking", "General engineering"];

export const careers = {
  email: "hr@midp.com.pk",
  locations: ["Karachi", "Lahore"],
  departments: ["Sales", "Planning", "Production", "Quality", "Finance & Accounts", "Human Resources", "General Affairs", "IT"],
};

export const contact = {
  sales: "sales@midp.com.pk",
  hr: "hr@midp.com.pk",
  office: { label: "Head Office", lines: ["245/2-J, Block VI, P.E.C.H.S.", "Karachi 75400, Pakistan"] },
  factory: { label: "Factory", lines: ["Plot PP-02-A9 & PP-03-A9, NIP", "Bin Qasim Town, Karachi"] },
  map: "https://www.google.com/maps/search/?api=1&query=MID+Pakistan+Coil+Center+Bin+Qasim+Karachi",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/mid-pakistan-coil-center/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100089868993520" },
  { name: "Instagram", href: "https://www.instagram.com/support.midp" },
  { name: "X", href: "https://twitter.com/MidCoil" },
];

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Processing" },
  { href: "/quality", label: "Quality" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];
