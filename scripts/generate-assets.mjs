import fs from "fs";
import path from "path";

const outDir = path.join(process.cwd(), "public", "images");
fs.mkdirSync(outDir, { recursive: true });

const svgHead = (w, h, id, bg = "#080808") => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${id}">
  <defs>
    <pattern id="grid-${id}" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    </pattern>
    <linearGradient id="ygrad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFDA00"/>
      <stop offset="100%" stop-color="#D4B500"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="70%" cy="35%" r="55%">
      <stop offset="0%" stop-color="#FFDA00" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFDA00" stop-opacity="0"/>
    </radialGradient>
    <filter id="blur-${id}">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <rect width="${w}" height="${h}" fill="url(#grid-${id})"/>
  <rect width="${w}" height="${h}" fill="url(#glow-${id})"/>`;

const write = (name, content) => {
  fs.writeFileSync(path.join(outDir, name), content, "utf8");
};

// --- 7 REAL PORTFOLIO PROJECTS (1200x760) ---

// 1. Attendify: rotating QR matrix + radar geofence
{
  const cells = [];
  const seed = [1,0,1,1,0,1,0,1,1,1,0,0,1,0,1,0,1,1,0,1,1,0,0,1,1,0,1,1,0,1,1,0,1,0,0,1,0,1,1,0,1,0,1,0,1,1,0,0,1];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const idx = (r * 7 + c) % seed.length;
      const isCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      if (isCorner || seed[idx]) {
        cells.push(`<rect x="${700 + c * 36}" y="${195 + r * 36}" width="28" height="28" rx="4" fill="${isCorner ? "#FFDA00" : "#FFFFFF"}" fill-opacity="${isCorner ? 1 : 0.85}"/>`);
      }
    }
  }
  write("proj-attendify.svg", `${svgHead(1200, 760, "attendify")}
    <circle cx="826" cy="321" r="240" fill="none" stroke="#FFDA00" stroke-opacity="0.22" stroke-width="1.5" stroke-dasharray="8 10"/>
    <circle cx="826" cy="321" r="185" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1"/>
    <rect x="665" y="160" width="322" height="322" rx="20" fill="#121212" stroke="#FFDA00" stroke-width="2"/>
    ${cells.join("\n    ")}
    <line x1="675" y1="312" x2="977" y2="312" stroke="#FFDA00" stroke-width="4" stroke-opacity="0.9"/>
    <g transform="translate(80,170)">
      <rect width="172" height="34" rx="17" fill="#FFDA00"/>
      <text x="86" y="22" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#080808" text-anchor="middle" letter-spacing="1.5">ROTATING QR</text>
      <text x="0" y="128" font-family="Arial,sans-serif" font-size="78" font-weight="900" fill="#FFFFFF" letter-spacing="-3">ATTENDIFY</text>
      <text x="0" y="182" font-family="Arial,sans-serif" font-size="22" fill="#A5A5A5">Geofenced QR attendance engine</text>
      <text x="0" y="220" font-family="Arial,sans-serif" font-size="18" fill="#FFDA00">REACT • NODE.JS • FIRESTORE • JWT</text>
      <g transform="translate(0,285)">
        <rect width="260" height="84" rx="12" fill="#171717" stroke="rgba(255,255,255,0.12)"/>
        <circle cx="32" cy="42" r="10" fill="#FFDA00"/>
        <text x="58" y="38" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">TOKEN ROTATION</text>
        <text x="58" y="58" font-family="Arial,sans-serif" font-size="12" fill="#A5A5A5">Time-bound session check</text>
      </g>
    </g>
    <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 01</text>
  </svg>`);
}

// 2. Space & Ladder: isometric modular kitchen blueprint
write("proj-space-ladder.svg", `${svgHead(1200, 760, "spaceladder", "#111111")}
  <g transform="translate(610,120)">
    <rect x="0" y="0" width="500" height="500" rx="18" fill="#181818" stroke="rgba(255,255,255,0.14)"/>
    <path d="M50 370 L250 470 L450 370 L450 220 L250 120 L50 220 Z" fill="#0D0D0D" stroke="#FFDA00" stroke-width="2"/>
    <path d="M50 220 L250 320 L450 220" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5"/>
    <path d="M250 320 L250 470" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1.5"/>
    <rect x="95" y="295" width="90" height="70" rx="4" transform="skewY(26)" fill="#FFDA00" fill-opacity="0.9"/>
    <rect x="275" y="425" width="125" height="65" rx="4" transform="skewY(-26)" fill="#242424" stroke="#FFFFFF" stroke-opacity="0.4"/>
    <rect x="65" y="70" width="150" height="44" rx="8" fill="#080808" stroke="#FFDA00"/>
    <text x="140" y="97" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#FFDA00" text-anchor="middle">PDF QUOTE READY</text>
    <rect x="270" y="70" width="165" height="44" rx="8" fill="#FFDA00"/>
    <text x="352" y="97" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="#080808" text-anchor="middle">WHATSAPP SHARE</text>
  </g>
  <g transform="translate(80,190)">
    <text x="0" y="0" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#FFDA00" letter-spacing="3">CONFIGURATOR</text>
    <text x="0" y="88" font-family="Arial,sans-serif" font-size="68" font-weight="900" fill="#FFFFFF" letter-spacing="-2">SPACE &amp;</text>
    <text x="0" y="160" font-family="Arial,sans-serif" font-size="68" font-weight="900" fill="#FFDA00" letter-spacing="-2">LADDER</text>
    <text x="0" y="215" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">Modular kitchen materials, finishes</text>
    <text x="0" y="246" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">and instant quotation workflows.</text>
    <g transform="translate(0,295)">
      <rect x="0" y="0" width="54" height="54" rx="10" fill="#FFFFFF"/>
      <rect x="68" y="0" width="54" height="54" rx="10" fill="#FFDA00"/>
      <rect x="136" y="0" width="54" height="54" rx="10" fill="#3A3A3A" stroke="#FFFFFF" stroke-opacity="0.3"/>
      <rect x="204" y="0" width="54" height="54" rx="10" fill="#171717" stroke="#FFDA00"/>
    </g>
  </g>
  <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 02</text>
</svg>`);

// 3. Aashima ERP
write("proj-aashima-erp.svg", `${svgHead(1200, 760, "aashima")}
  <g transform="translate(600,130)">
    <rect width="520" height="460" rx="18" fill="#141414" stroke="rgba(255,255,255,0.16)"/>
    <rect x="24" y="24" width="472" height="44" rx="8" fill="#0B0B0B"/>
    <circle cx="46" cy="46" r="6" fill="#FFDA00"/><circle cx="68" cy="46" r="6" fill="#444"/><circle cx="90" cy="46" r="6" fill="#444"/>
    <text x="476" y="51" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#FFDA00" text-anchor="end">IN DEVELOPMENT</text>
    <rect x="24" y="92" width="144" height="106" rx="10" fill="#1D1D1D" stroke="#FFDA00" stroke-opacity="0.6"/>
    <text x="42" y="128" font-family="Arial,sans-serif" font-size="12" fill="#A5A5A5">BOOKINGS</text>
    <rect x="42" y="148" width="90" height="10" rx="5" fill="#FFDA00"/>
    <rect x="42" y="168" width="60" height="8" rx="4" fill="#444"/>
    <rect x="188" y="92" width="144" height="106" rx="10" fill="#1D1D1D"/>
    <text x="206" y="128" font-family="Arial,sans-serif" font-size="12" fill="#A5A5A5">GARMENTS</text>
    <rect x="206" y="148" width="104" height="10" rx="5" fill="#FFFFFF"/>
    <rect x="206" y="168" width="76" height="8" rx="4" fill="#444"/>
    <rect x="352" y="92" width="144" height="106" rx="10" fill="#1D1D1D"/>
    <text x="370" y="128" font-family="Arial,sans-serif" font-size="12" fill="#A5A5A5">BILLING</text>
    <rect x="370" y="148" width="84" height="10" rx="5" fill="#FFDA00"/>
    <rect x="370" y="168" width="100" height="8" rx="4" fill="#444"/>
    <rect x="24" y="222" width="472" height="214" rx="10" fill="#0D0D0D" stroke="rgba(255,255,255,0.08)"/>
    <g transform="translate(48,260)" font-family="Arial,sans-serif" font-size="13">
      <text x="0" y="0" fill="#FFDA00" font-weight="700">ORDER STAGE PIPELINE</text>
      <rect x="0" y="26" width="424" height="14" rx="7" fill="#222"/><rect x="0" y="26" width="320" height="14" rx="7" fill="#FFDA00"/>
      <rect x="0" y="66" width="424" height="14" rx="7" fill="#222"/><rect x="0" y="66" width="210" height="14" rx="7" fill="#FFFFFF"/>
      <rect x="0" y="106" width="424" height="14" rx="7" fill="#222"/><rect x="0" y="106" width="380" height="14" rx="7" fill="#FFDA00"/>
      <text x="0" y="152" fill="#A5A5A5">FASTAPI • SQL • SQLALCHEMY • PLAYWRIGHT</text>
    </g>
  </g>
  <g transform="translate(80,200)">
    <rect width="164" height="32" rx="16" fill="none" stroke="#FFDA00" stroke-width="1.5"/>
    <text x="82" y="21" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#FFDA00" text-anchor="middle" letter-spacing="1.4">IN DEVELOPMENT</text>
    <text x="0" y="114" font-family="Arial,sans-serif" font-size="72" font-weight="900" fill="#FFFFFF" letter-spacing="-2">AASHIMA</text>
    <text x="0" y="188" font-family="Arial,sans-serif" font-size="72" font-weight="900" fill="#FFDA00" letter-spacing="-2">ERP</text>
    <text x="0" y="242" font-family="Arial,sans-serif" font-size="22" fill="#A5A5A5">Boutique bookings, garment tracking</text>
    <text x="0" y="274" font-family="Arial,sans-serif" font-size="22" fill="#A5A5A5">and order billing automation.</text>
  </g>
  <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 03</text>
</svg>`);

// 4. Beemer: optical QR stream
write("proj-beemer.svg", `${svgHead(1200, 760, "beemer")}
  <g transform="translate(610,165)">
    <rect x="0" y="40" width="160" height="240" rx="16" fill="#171717" stroke="#FFDA00" stroke-width="2"/>
    <rect x="26" y="75" width="108" height="108" rx="8" fill="#FFFFFF"/>
    <rect x="40" y="89" width="32" height="32" fill="#080808"/>
    <rect x="88" y="89" width="32" height="32" fill="#FFDA00"/>
    <rect x="40" y="137" width="32" height="32" fill="#080808"/>
    <rect x="88" y="137" width="32" height="32" fill="#080808"/>
    <text x="80" y="228" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#FFDA00" text-anchor="middle">SENDER</text>

    <path d="M180 120 L315 120 M180 160 L315 160 M180 200 L315 200" stroke="#FFDA00" stroke-width="3" stroke-dasharray="10 8"/>
    <text x="247" y="96" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">OPTICAL</text>
    <text x="247" y="242" font-family="Arial,sans-serif" font-size="11" fill="#A5A5A5" text-anchor="middle">NO NETWORK</text>

    <rect x="335" y="40" width="160" height="240" rx="16" fill="#171717" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="2"/>
    <circle cx="415" cy="130" r="46" fill="none" stroke="#FFDA00" stroke-width="3"/>
    <circle cx="415" cy="130" r="22" fill="#FFDA00"/>
    <text x="415" y="228" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">OPENCV</text>
  </g>
  <g transform="translate(80,210)">
    <text x="0" y="0" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#FFDA00" letter-spacing="3">AIR-GAPPED TRANSFER</text>
    <text x="0" y="92" font-family="Arial,sans-serif" font-size="82" font-weight="900" fill="#FFFFFF" letter-spacing="-3">BEEMER</text>
    <text x="0" y="150" font-family="Arial,sans-serif" font-size="22" fill="#A5A5A5">Offline file transfer via screen,</text>
    <text x="0" y="182" font-family="Arial,sans-serif" font-size="22" fill="#A5A5A5">camera, and sequential QR frames.</text>
    <text x="0" y="236" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#FFDA00">PYTHON • JAVASCRIPT • OPENCV • QR</text>
  </g>
  <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 04</text>
</svg>`);

// 5. Legal Document Summarizer
write("proj-legal-nlp.svg", `${svgHead(1200, 760, "legalnlp")}
  <g transform="translate(650,115)">
    <rect x="0" y="0" width="240" height="320" rx="14" fill="#171717" stroke="rgba(255,255,255,0.2)"/>
    ${Array.from({ length: 11 }, (_, i) => `<rect x="28" y="${38 + i * 23}" width="${120 + (i % 3) * 32}" height="8" rx="4" fill="#444"/>`).join("")}
    <path d="M250 160 L300 160" stroke="#FFDA00" stroke-width="4"/>
    <polygon points="300,148 324,160 300,172" fill="#FFDA00"/>
    <rect x="210" y="220" width="265" height="260" rx="14" fill="#101010" stroke="#FFDA00" stroke-width="2"/>
    <text x="236" y="264" font-family="Arial,sans-serif" font-size="14" font-weight="800" fill="#FFDA00">BART SUMMARY</text>
    <rect x="236" y="290" width="210" height="10" rx="5" fill="#FFFFFF"/>
    <rect x="236" y="314" width="180" height="10" rx="5" fill="#FFFFFF"/>
    <rect x="236" y="338" width="196" height="10" rx="5" fill="#FFDA00"/>
    <rect x="236" y="362" width="145" height="10" rx="5" fill="#FFFFFF"/>
    <text x="236" y="432" font-family="Arial,sans-serif" font-size="12" fill="#A5A5A5">ROUGE EVALUATION • NLTK</text>
  </g>
  <g transform="translate(80,195)">
    <text x="0" y="0" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#FFDA00" letter-spacing="3">APPLIED NLP</text>
    <text x="0" y="84" font-family="Arial,sans-serif" font-size="60" font-weight="900" fill="#FFFFFF" letter-spacing="-2">LEGAL DOC</text>
    <text x="0" y="150" font-family="Arial,sans-serif" font-size="60" font-weight="900" fill="#FFDA00" letter-spacing="-2">SUMMARIZER</text>
    <text x="0" y="210" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">Transformer-powered legal brief</text>
    <text x="0" y="242" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">generation with PyTorch &amp; Streamlit.</text>
    <text x="0" y="296" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#FFDA00">PYTHON • PYTORCH • BART • ROUGE</text>
  </g>
  <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 05</text>
</svg>`);

// 6. Accident Severity Prediction
write("proj-accident-ml.svg", `${svgHead(1200, 760, "accidentml")}
  <g transform="translate(620,160)">
    <rect width="480" height="390" rx="18" fill="#141414" stroke="rgba(255,255,255,0.14)"/>
    <text x="36" y="54" font-family="Arial,sans-serif" font-size="14" font-weight="800" fill="#FFDA00" letter-spacing="1.5">FEATURE IMPORTANCE MATRIX</text>
    ${[
      ["Road Surface", 320, "#FFDA00"],
      ["Lighting", 260, "#FFFFFF"],
      ["Weather", 210, "#FFDA00"],
      ["Vehicle Type", 175, "#FFFFFF"],
      ["Junction", 130, "#A5A5A5"],
    ].map(([label, w, col], i) => `
      <text x="36" y="${110 + i * 52}" font-family="Arial,sans-serif" font-size="14" fill="#DDDDDD">${label}</text>
      <rect x="155" y="${94 + i * 52}" width="290" height="20" rx="6" fill="#232323"/>
      <rect x="155" y="${94 + i * 52}" width="${w * 0.85}" height="20" rx="6" fill="${col}"/>
    `).join("")}
  </g>
  <g transform="translate(80,195)">
    <text x="0" y="0" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#FFDA00" letter-spacing="3">CLASSIFICATION ML</text>
    <text x="0" y="84" font-family="Arial,sans-serif" font-size="60" font-weight="900" fill="#FFFFFF" letter-spacing="-2">ACCIDENT</text>
    <text x="0" y="150" font-family="Arial,sans-serif" font-size="60" font-weight="900" fill="#FFDA00" letter-spacing="-2">SEVERITY ML</text>
    <text x="0" y="210" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">Multi-factor crash risk prediction</text>
    <text x="0" y="242" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">using XGBoost &amp; Scikit-learn.</text>
    <text x="0" y="296" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#FFDA00">PYTHON • XGBOOST • PANDAS • STREAMLIT</text>
  </g>
  <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 06</text>
</svg>`);

// 7. House Price Prediction
write("proj-house-ml.svg", `${svgHead(1200, 760, "houseml")}
  <g transform="translate(620,160)">
    <rect width="480" height="390" rx="18" fill="#141414" stroke="rgba(255,255,255,0.14)"/>
    <text x="36" y="54" font-family="Arial,sans-serif" font-size="14" font-weight="800" fill="#FFDA00" letter-spacing="1.5">5-CITY SIMULATED VALUATION DEMO</text>
    <polyline points="48,300 120,250 205,270 290,170 375,190 440,110" fill="none" stroke="#FFDA00" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    ${[[48,300],[120,250],[205,270],[290,170],[375,190],[440,110]].map(([cx,cy]) => `<circle cx="${cx}" cy="${cy}" r="8" fill="#080808" stroke="#FFDA00" stroke-width="3"/>`).join("")}
    <g transform="translate(36,336)" font-family="Arial,sans-serif" font-size="12" fill="#A5A5A5">
      <text x="0" y="0">SIMULATED HOUSING DATA • FASTAPI + XGBOOST</text>
    </g>
  </g>
  <g transform="translate(80,195)">
    <text x="0" y="0" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#FFDA00" letter-spacing="3">REGRESSION API</text>
    <text x="0" y="84" font-family="Arial,sans-serif" font-size="60" font-weight="900" fill="#FFFFFF" letter-spacing="-2">HOUSE PRICE</text>
    <text x="0" y="150" font-family="Arial,sans-serif" font-size="60" font-weight="900" fill="#FFDA00" letter-spacing="-2">PREDICTION</text>
    <text x="0" y="210" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">Property estimation demo across</text>
    <text x="0" y="242" font-family="Arial,sans-serif" font-size="21" fill="#A5A5A5">five Indian cities (simulated data).</text>
    <text x="0" y="296" font-family="Arial,sans-serif" font-size="16" font-weight="700" fill="#FFDA00">FASTAPI • PANDAS • XGBOOST • JS</text>
  </g>
  <text x="80" y="695" font-family="Arial,sans-serif" font-size="13" fill="#666666" letter-spacing="2">JYNTRA • TEAM PORTFOLIO ARCHIVE 07</text>
</svg>`);

// --- 8 CREATIVE CONCEPT SHOWCASE ---
const concepts = [
  ["concept-fashion.svg", "NOCTURNE", "FASHION CAMPAIGN", "CONCEPT", "#0E0E0E", "#FFDA00"],
  ["concept-product.svg", "VOLT X1", "PRODUCT AD SYSTEM", "CONCEPT", "#131313", "#FFFFFF"],
  ["concept-web.svg", "KINETIC", "WEB UI MOCKUP", "CONCEPT", "#080808", "#FFDA00"],
  ["concept-restaurant.svg", "SAFFRON", "DINING IDENTITY", "CONCEPT", "#17130C", "#FFDA00"],
  ["concept-realestate.svg", "AXIS", "ARCHITECTURAL AD", "CONCEPT", "#0D1014", "#FFFFFF"],
  ["concept-social.svg", "SIGNAL", "SOCIAL SYSTEM", "CONCEPT", "#FFDA00", "#080808"],
  ["concept-reels.svg", "PULSE CUT", "REELS & MOTION", "CONCEPT", "#0A0A0A", "#FFDA00"],
  ["concept-ecommerce.svg", "MONO SKIN", "D2C CAMPAIGN", "CONCEPT", "#F5F5F5", "#080808"],
];

concepts.forEach(([file, title, sub, badge, bg, fg], idx) => {
  const isLight = bg === "#FFDA00" || bg === "#F5F5F5";
  const accent = isLight ? "#080808" : "#FFDA00";
  const muted = isLight ? "rgba(8,8,8,0.65)" : "#A5A5A5";
  write(file, `${svgHead(900, 900, `c${idx}`, bg)}
    ${idx % 2 === 0
      ? `<circle cx="670" cy="240" r="190" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.35"/>
         <circle cx="670" cy="240" r="110" fill="${accent}" fill-opacity="0.14"/>`
      : `<rect x="520" y="100" width="280" height="280" rx="28" transform="rotate(14 660 240)" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.4"/>
         <rect x="560" y="140" width="200" height="200" rx="18" transform="rotate(-10 660 240)" fill="${accent}" fill-opacity="0.16"/>`}
    <line x1="72" y1="620" x2="828" y2="620" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>
    <rect x="72" y="72" width="176" height="36" rx="18" fill="${accent}"/>
    <text x="160" y="95" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="${bg === "#FFDA00" ? "#FFDA00" : isLight ? "#FFFFFF" : "#080808"}" text-anchor="middle" letter-spacing="2">${badge} PROJECT</text>
    <text x="72" y="540" font-family="Arial,sans-serif" font-size="108" font-weight="900" fill="${fg}" letter-spacing="-4">${title}</text>
    <text x="72" y="688" font-family="Arial,sans-serif" font-size="24" font-weight="700" fill="${muted}" letter-spacing="4">${sub}</text>
    <text x="72" y="820" font-family="Arial,sans-serif" font-size="15" fill="${muted}" letter-spacing="2">JYNTRA CREATIVE LAB • DEMONSTRATION WORK</text>
  </svg>`);
});

// --- 8 SERVICE VISUALS ---
const srvs = [
  ["srv-web.svg", "WEB DEV", "FULL-STACK & ERP", "01"],
  ["srv-app.svg", "MOBILE", "FLUTTER & RN", "02"],
  ["srv-dm.svg", "GROWTH", "PERFORMANCE", "03"],
  ["srv-smm.svg", "SOCIAL", "REELS & BRAND", "04"],
  ["srv-seo.svg", "AI SEO", "AEO & GEO", "05"],
  ["srv-gads.svg", "GOOGLE", "ADS & PMAX", "06"],
  ["srv-mads.svg", "META", "PIXEL & CAPI", "07"],
  ["srv-video.svg", "VIDEO", "EDIT & MOTION", "08"],
];

srvs.forEach(([file, title, sub, num], i) => {
  write(file, `${svgHead(1000, 625, `s${i}`)}
    <text x="930" y="230" font-family="Arial,sans-serif" font-size="210" font-weight="900" fill="none" stroke="#FFDA00" stroke-opacity="0.18" stroke-width="2" text-anchor="end">${num}</text>
    <path d="M 70 460 Q 320 260 620 400 T 940 220" fill="none" stroke="#FFDA00" stroke-width="3" stroke-opacity="0.6"/>
    <circle cx="620" cy="400" r="10" fill="#FFDA00"/>
    <text x="70" y="260" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#FFDA00" letter-spacing="4">JYNTRA SERVICE ${num}</text>
    <text x="70" y="365" font-family="Arial,sans-serif" font-size="96" font-weight="900" fill="#FFFFFF" letter-spacing="-3">${title}</text>
    <text x="70" y="425" font-family="Arial,sans-serif" font-size="26" fill="#A5A5A5" letter-spacing="3">${sub}</text>
  </svg>`);
});

// --- 8 BLOG COVERS ---
const blogs = [
  ["blog-seo.svg", "SEO / AEO", "ANSWER ENGINES"],
  ["blog-nextjs.svg", "NEXT.JS", "APP ROUTER SPEED"],
  ["blog-automation.svg", "AUTOMATION", "PRACTICAL AI"],
  ["blog-meta.svg", "META ADS", "PIXEL + CAPI"],
  ["blog-mobile.svg", "MOBILE", "FLUTTER VS RN"],
  ["blog-ml.svg", "ML OPS", "FASTAPI MODELS"],
  ["blog-reels.svg", "CREATIVE", "REELS RETENTION"],
  ["blog-ecommerce.svg", "COMMERCE", "CRO CHECKLIST"],
];

blogs.forEach(([file, tag, title], i) => {
  const light = i % 3 === 1;
  const bg = light ? "#F5F5F5" : "#0B0B0B";
  const fg = light ? "#080808" : "#FFFFFF";
  const acc = light ? "#080808" : "#FFDA00";
  write(file, `${svgHead(1200, 675, `b${i}`, bg)}
    <rect x="76" y="76" width="160" height="36" rx="18" fill="${acc}"/>
    <text x="156" y="99" font-family="Arial,sans-serif" font-size="13" font-weight="800" fill="${light ? "#FFDA00" : "#080808"}" text-anchor="middle" letter-spacing="2">${tag}</text>
    <g transform="translate(860,180)">
      <polygon points="120,0 240,120 120,240 0,120" fill="none" stroke="${acc}" stroke-width="2" stroke-opacity="0.4"/>
      <polygon points="120,40 200,120 120,200 40,120" fill="#FFDA00" fill-opacity="${light ? 0.9 : 0.2}"/>
    </g>
    <text x="76" y="420" font-family="Arial,sans-serif" font-size="78" font-weight="900" fill="${fg}" letter-spacing="-2">${title}</text>
    <line x1="76" y1="470" x2="1124" y2="470" stroke="${acc}" stroke-opacity="0.3" stroke-width="2"/>
    <text x="76" y="545" font-family="Arial,sans-serif" font-size="20" fill="${light ? "#444" : "#A5A5A5"}">JYNTRA JOURNAL • ORIGINAL EDITORIAL</text>
  </svg>`);
});

console.log("Generated", fs.readdirSync(outDir).length, "bespoke SVG assets in public/images/");
