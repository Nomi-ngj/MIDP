// Facts that are the same in every language: numbers, machine ranges, codes, emails, addresses, links.
// Text for each language lives in lib/dictionaries/.
// Source: www.midp.com.pk and the MIDP LinkedIn company page.

export const company = {
  name: "MID Pakistan Coil Center",
  legal: "MID Pakistan Coil Center (Private) Limited",
  short: "MIDP",
  operating: 2015,
  siteArea: 20343.5, // m²
  domain: "https://www.midp.com.pk",
};

export type LineId = "slitter" | "leveler" | "mini" | "reshear";
// Published ranges (thickness × width × length, mm).
export const lines: { id: LineId; thickness: [number, number]; width: [number, number]; length: [number, number] }[] = [
  { id: "slitter", thickness: [0.4, 1.2], width: [90, 650], length: [150, 2800] },
  { id: "leveler", thickness: [0.3, 2.3], width: [400, 1600], length: [400, 4500] },
  { id: "mini", thickness: [0.4, 1.2], width: [90, 650], length: [150, 2800] },
  { id: "reshear", thickness: [0.3, 4.5], width: [10, 2500], length: [100, 1000] },
];

export type CertId = "iatf" | "iso9001" | "iso14001";
export const certifications: { id: CertId; code: string }[] = [
  { id: "iatf", code: "IATF 16949:2016" },
  { id: "iso9001", code: "ISO 9001:2015" },
  { id: "iso14001", code: "ISO 14001:2015" },
];

export type StatId = "since" | "site" | "lines" | "certs";
// Counts come from the lists above, so they can't drift.
export const stats: { id: StatId; value: number; suffix?: string }[] = [
  { id: "since", value: company.operating },
  { id: "site", value: Math.floor(company.siteArea), suffix: " m²" },
  { id: "lines", value: lines.length },
  { id: "certs", value: certifications.length },
];

export type ShareholderId = "misi" | "dawood";
export const shareholders: { id: ShareholderId; name: string; short: string }[] = [
  { id: "misi", name: "Marubeni-Itochu Steel Inc.", short: "MISI" },
  { id: "dawood", name: "Dawood Engineering (Pvt.) Ltd.", short: "Dawood" },
];

export const contact = {
  sales: "sales@midp.com.pk",
  hr: "hr@midp.com.pk",
  office: ["245/2-J, Block VI, P.E.C.H.S.", "Karachi 75400, Pakistan"],
  factory: ["Plot PP-02-A9 & PP-03-A9, NIP", "Bin Qasim Town, Karachi"],
  map: "https://www.google.com/maps/search/?api=1&query=MID+Pakistan+Coil+Center+Bin+Qasim+Karachi",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/mid-pakistan-coil-center/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100089868993520" },
  { name: "Instagram", href: "https://www.instagram.com/support.midp" },
  { name: "X", href: "https://twitter.com/MidCoil" },
];

export type NavId = "about" | "services" | "quality" | "careers" | "contact";
export const nav: { id: NavId; path: string }[] = [
  { id: "about", path: "/about" },
  { id: "services", path: "/services" },
  { id: "quality", path: "/quality" },
  { id: "careers", path: "/careers" },
  { id: "contact", path: "/contact" },
];
