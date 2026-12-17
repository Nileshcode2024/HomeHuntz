import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT_DIR = path.join(process.cwd(), "public", "images");
const PROJECTS_OUT = path.join(OUT_DIR, "projects");

fs.mkdirSync(PROJECTS_OUT, { recursive: true });

// Remove stale project images before generating fresh ones
for (const file of fs.readdirSync(PROJECTS_OUT)) {
  if (file.endsWith(".webp")) {
    fs.unlinkSync(path.join(PROJECTS_OUT, file));
  }
}

const PROJECTS = [
  { key: "mahindra-rivenza", name: "Mahindra Rivenza", locality: "Hinjewadi, Pune West", primary: "#292929", secondary: "#3D2B27", accent: "#FF8559", gold: "#FFB578" },
  { key: "legacy-highpoint", name: "Legacy Highpoint", locality: "Punawale, Pune West", primary: "#292929", secondary: "#402E2A", accent: "#E65447", gold: "#FFB578" },
  { key: "geras-joy", name: "Geras Joy on The Tree Tops", locality: "Hinjewadi, Pune West", primary: "#292929", secondary: "#2C3B34", accent: "#FF8559", gold: "#FFB578" },
  { key: "godrej-elanor", name: "Godrej Elanor", locality: "Mahalunge, Pune West", primary: "#292929", secondary: "#3A2832", accent: "#CF5376", gold: "#FFB578" },
  { key: "vardhaman-altezza", name: "Vardhaman Altezza", locality: "Tathawade, Pune West", primary: "#292929", secondary: "#3F2F28", accent: "#FF8559", gold: "#FFB578" },
  { key: "garve-cullinan", name: "Garve Cullinan", locality: "Pimple Nilakh, Pune West", primary: "#292929", secondary: "#3A2832", accent: "#CF5376", gold: "#FFB578" },
  { key: "dream-velmore", name: "Dream Velmore", locality: "Balewadi, Pune West", primary: "#292929", secondary: "#3D2B27", accent: "#E65447", gold: "#FFB578" },
  { key: "godrej-evergreen", name: "Godrej Evergreen Square Ph 3", locality: "Hinjewadi Phase 3", primary: "#292929", secondary: "#2C3B34", accent: "#FF8559", gold: "#FFB578" },
  { key: "raheja-vistas", name: "Raheja Vistas", locality: "Mahalunge, Pune West", primary: "#292929", secondary: "#3A2D28", accent: "#E65447", gold: "#FFB578" },
  { key: "kohinoor-avantara", name: "Kohinoor Avantara", locality: "Tathawade, Pune West", primary: "#292929", secondary: "#3D2B27", accent: "#FF8559", gold: "#FFB578" },
  { key: "rohan-nitara", name: "Rohan Nitara", locality: "Mahalunge, Pune West", primary: "#292929", secondary: "#3A2832", accent: "#CF5376", gold: "#FFB578" },
  { key: "sp-vyomora", name: "Shapoorji Pallonji Vyomora", locality: "Hinjewadi, Pune West", primary: "#292929", secondary: "#402E2A", accent: "#E65447", gold: "#FFB578" },
  { key: "lodha-sylvan", name: "Lodha Sylvan", locality: "Hinjewadi, Pune West", primary: "#292929", secondary: "#2C3B34", accent: "#FF8559", gold: "#FFB578" },
  { key: "godrej-greenfront", name: "Godrej The Greenfront", locality: "Hinjewadi Phase 1", primary: "#292929", secondary: "#2C3B34", accent: "#198754", gold: "#FFB578" },
  { key: "godrej-river-royale", name: "Godrej River Royale", locality: "Mahalunge, Pune West", primary: "#292929", secondary: "#3A2832", accent: "#CF5376", gold: "#FFB578" },
  { key: "arun-sanctum", name: "Arun Sanctum", locality: "Ravet, Pune West", primary: "#292929", secondary: "#3D2B27", accent: "#FF8559", gold: "#FFB578" },
  { key: "meridian-riverside", name: "Meridian at Riverside Balewadi", locality: "Balewadi, Pune West", primary: "#292929", secondary: "#3A2D28", accent: "#E65447", gold: "#FFB578" },
  { key: "sukhwani-ambar", name: "Sukhwani Ambar", locality: "Wakad, Pune West", primary: "#292929", secondary: "#402E2A", accent: "#FF8559", gold: "#FFB578" },
  { key: "f-signature", name: "F Signature by Aishwaryam", locality: "Punawale, Pune West", primary: "#292929", secondary: "#3A2832", accent: "#CF5376", gold: "#FFB578" },
  { key: "shankeshwar-kingsland", name: "Shankeshwar Kingsland Ph 1", locality: "Hinjewadi, Pune West", primary: "#292929", secondary: "#3D2B27", accent: "#E65447", gold: "#FFB578" },
];

function escapeXml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function makeExteriorSvg(p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.primary}"/>
        <stop offset="60%" stop-color="${p.secondary}"/>
        <stop offset="100%" stop-color="#1A2639"/>
      </linearGradient>
      <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.gold}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="tower" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F1F5F9" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#94A3B8" stop-opacity="0.06"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#sky)"/>
    <circle cx="960" cy="190" r="240" fill="url(#glow)"/>
    <rect x="0" y="610" width="1200" height="190" fill="#091322"/>
    <path d="M0 610 Q320 560 640 600 T1200 580 L1200 640 L0 640 Z" fill="#16352E" opacity="0.6"/>
    <rect x="260" y="150" width="210" height="460" rx="6" fill="url(#tower)" stroke="#CBD5E1" stroke-opacity="0.25" stroke-width="2"/>
    ${Array.from({ length: 12 }, (_, r) =>
      Array.from({ length: 5 }, (_, c) =>
        `<rect x="${285 + c * 34}" y="${180 + r * 33}" width="22" height="18" rx="2" fill="${(r + c) % 3 === 0 ? p.gold : '#E2E8F0'}" opacity="${(r + c) % 4 === 0 ? '0.65' : '0.2'}"/>`
      ).join("")
    ).join("")}
    <rect x="500" y="90" width="250" height="520" rx="8" fill="url(#tower)" stroke="#F8FAFC" stroke-opacity="0.35" stroke-width="2"/>
    <rect x="520" y="90" width="210" height="12" fill="${p.accent}"/>
    ${Array.from({ length: 14 }, (_, r) =>
      Array.from({ length: 6 }, (_, c) =>
        `<rect x="${524 + c * 34}" y="${124 + r * 33}" width="24" height="19" rx="2" fill="${(r * 2 + c) % 5 === 0 ? '#FDE68A' : '#CBD5E1'}" opacity="${(r + c) % 3 === 0 ? '0.72' : '0.22'}"/>`
      ).join("")
    ).join("")}
    <rect x="780" y="210" width="190" height="400" rx="6" fill="url(#tower)" stroke="#CBD5E1" stroke-opacity="0.25" stroke-width="2"/>
    ${Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 4 }, (_, c) =>
        `<rect x="${806 + c * 38}" y="${240 + r * 34}" width="24" height="18" rx="2" fill="${(r + c) % 2 === 0 ? '#E2E8F0' : p.gold}" opacity="0.28"/>`
      ).join("")
    ).join("")}
    <rect x="210" y="575" width="810" height="40" rx="6" fill="#1E293B" stroke="${p.gold}" stroke-opacity="0.5"/>
  </svg>`;
}

function makeSceneSvg(p, sceneTitle, subtitle, accentShape) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.secondary}"/>
        <stop offset="100%" stop-color="${p.primary}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#bg)"/>
    <circle cx="220" cy="180" r="280" fill="${p.accent}" opacity="0.14"/>
    <circle cx="980" cy="620" r="300" fill="${p.gold}" opacity="0.12"/>
    ${accentShape(p)}
    <rect x="64" y="64" width="380" height="42" rx="21" fill="#091322" fill-opacity="0.55" stroke="#FFFFFF" stroke-opacity="0.18"/>
    <text x="88" y="91" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="${p.gold}">${escapeXml(sceneTitle)}</text>
  </svg>`;
}

const clubhouseShape = (p) => `
  <rect x="140" y="180" width="920" height="380" rx="20" fill="#0F172A" fill-opacity="0.45" stroke="#FFFFFF" stroke-opacity="0.2"/>
  <rect x="200" y="340" width="800" height="160" rx="14" fill="#0EA5E9" fill-opacity="0.32" stroke="#7DD3FC" stroke-opacity="0.5"/>
  <path d="M220 400 Q400 375 580 400 T980 400" fill="none" stroke="#BAE6FD" stroke-width="3" opacity="0.55"/>
  <rect x="240" y="210" width="280" height="100" rx="10" fill="${p.gold}" fill-opacity="0.25" stroke="${p.gold}" stroke-opacity="0.6"/>
  <rect x="560" y="210" width="400" height="100" rx="10" fill="#FFFFFF" fill-opacity="0.1" stroke="#FFFFFF" stroke-opacity="0.2"/>
`;

const interiorShape = (p) => `
  <rect x="160" y="130" width="880" height="450" rx="18" fill="#F8FAFC" fill-opacity="0.08" stroke="#FFFFFF" stroke-opacity="0.22"/>
  <rect x="210" y="170" width="420" height="280" rx="8" fill="#38BDF8" fill-opacity="0.18" stroke="#E2E8F0" stroke-opacity="0.35"/>
  <rect x="660" y="190" width="330" height="240" rx="10" fill="${p.gold}" fill-opacity="0.16" stroke="${p.gold}" stroke-opacity="0.4"/>
  <rect x="230" y="475" width="740" height="65" rx="12" fill="#FFFFFF" fill-opacity="0.14"/>
`;

const podiumShape = (p) => `
  <rect x="120" y="160" width="960" height="420" rx="22" fill="#064E3B" fill-opacity="0.35" stroke="#34D399" stroke-opacity="0.3"/>
  <circle cx="320" cy="360" r="110" fill="#10B981" fill-opacity="0.25" stroke="#6EE7B7" stroke-opacity="0.4"/>
  <circle cx="620" cy="320" r="140" fill="#059669" fill-opacity="0.28" stroke="#A7F3D0" stroke-opacity="0.4"/>
  <circle cx="890" cy="390" r="95" fill="${p.gold}" fill-opacity="0.22" stroke="${p.gold}" stroke-opacity="0.45"/>
  <path d="M160 470 Q580 340 1040 460" fill="none" stroke="#FDE68A" stroke-width="10" stroke-linecap="round" opacity="0.5"/>
`;

async function generateAll() {
  for (const p of PROJECTS) {
    await sharp(Buffer.from(makeExteriorSvg(p)))
      .webp({ quality: 84 })
      .toFile(path.join(PROJECTS_OUT, `${p.key}-exterior.webp`));

    await sharp(
      Buffer.from(
        makeSceneSvg(
          p,
          "Clubhouse & Pool Deck",
          `${p.locality} • Resident Amenities`,
          clubhouseShape
        )
      )
    )
      .webp({ quality: 84 })
      .toFile(path.join(PROJECTS_OUT, `${p.key}-clubhouse.webp`));

    await sharp(
      Buffer.from(
        makeSceneSvg(
          p,
          "Apartment Interior",
          `${p.locality} • Living & Balcony Layout`,
          interiorShape
        )
      )
    )
      .webp({ quality: 84 })
      .toFile(path.join(PROJECTS_OUT, `${p.key}-interior.webp`));

    await sharp(
      Buffer.from(
        makeSceneSvg(
          p,
          "Landscaped Podium Greens",
          `${p.locality} • Open Spaces & Walking Trail`,
          podiumShape
        )
      )
    )
      .webp({ quality: 84 })
      .toFile(path.join(PROJECTS_OUT, `${p.key}-podium.webp`));
  }

  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#FFF2EA"/>
    <rect x="70" y="80" width="12" height="110" rx="6" fill="#FF8559"/>
    <text x="106" y="135" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="800" fill="#292929">HomeHuntz</text>
    <text x="106" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#E65447">Discover Projects. Compare Locations. Find Your Future.</text>
    <text x="106" y="295" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#292929">Hinjewadi • Mahalunge • Balewadi • Wakad • Punawale</text>
    <text x="106" y="360" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#64748B">MahaRERA Verified • Carpet Areas • Possession Dates • Pune</text>
    <rect x="106" y="450" width="340" height="62" rx="12" fill="#FF8559"/>
    <text x="150" y="490" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#292929">Explore Pune Projects →</text>
  </svg>`;

  await sharp(Buffer.from(ogSvg))
    .png()
    .toFile(path.join(OUT_DIR, "og-default.png"));

  console.log(`Generated WebP images for ${PROJECTS.length} projects.`);
}

generateAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
