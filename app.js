const CONDUCTOR_TYPES = ["All", "ACSR", "ACSR/TW", "ACSS", "AAAC", "AAC", "ACCC", "ACCR", "OHGW", "OPGW"];

const CONDUCTORS = [
  // Standard ACSR (ASTM B232)
  { codeWord: "Hawk", type: "ACSR", kcmil: 477.0, stranding: "26/7", diamIn: 0.858, wtLbFt: 0.655, rbsLbf: 19500, r75: 0.219, amp: 659, maxTempC: 75 },
  { codeWord: "Drake", type: "ACSR", kcmil: 795.0, stranding: "26/7", diamIn: 1.108, wtLbFt: 1.094, rbsLbf: 31500, r75: 0.139, amp: 907, maxTempC: 75 },
  { codeWord: "Raven", type: "ACSR", kcmil: 105.6, stranding: "6/1", diamIn: 0.398, wtLbFt: 0.145, rbsLbf: 4380, r75: 0.875, amp: 240, maxTempC: 75 },
  { codeWord: "Pigeon", type: "ACSR", kcmil: 167.8, stranding: "6/1", diamIn: 0.502, wtLbFt: 0.231, rbsLbf: 6620, r75: 0.556, amp: 315, maxTempC: 75 },
  { codeWord: "Penguin", type: "ACSR", kcmil: 211.6, stranding: "6/1", diamIn: 0.563, wtLbFt: 0.291, rbsLbf: 8290, r75: 0.442, amp: 430, maxTempC: 75 },
  { codeWord: "Waxwing", type: "ACSR", kcmil: 266.8, stranding: "18/1", diamIn: 0.609, wtLbFt: 0.289, rbsLbf: 6880, r75: 0.390, amp: 449, maxTempC: 75 },
  { codeWord: "Partridge", type: "ACSR", kcmil: 266.8, stranding: "26/7", diamIn: 0.642, wtLbFt: 0.367, rbsLbf: 11300, r75: 0.385, amp: 475, maxTempC: 75 },
  { codeWord: "Ostrich", type: "ACSR", kcmil: 300.0, stranding: "26/7", diamIn: 0.680, wtLbFt: 0.413, rbsLbf: 12700, r75: 0.342, amp: 505, maxTempC: 75 },
  { codeWord: "Merlin", type: "ACSR", kcmil: 336.4, stranding: "18/1", diamIn: 0.684, wtLbFt: 0.365, rbsLbf: 8680, r75: 0.309, amp: 519, maxTempC: 75 },
  { codeWord: "Linnet", type: "ACSR", kcmil: 336.4, stranding: "26/7", diamIn: 0.720, wtLbFt: 0.463, rbsLbf: 14100, r75: 0.306, amp: 535, maxTempC: 75 },
  { codeWord: "Oriole", type: "ACSR", kcmil: 336.4, stranding: "30/7", diamIn: 0.741, wtLbFt: 0.527, rbsLbf: 17300, r75: 0.304, amp: 540, maxTempC: 75 },
  { codeWord: "Ibis", type: "ACSR", kcmil: 397.5, stranding: "26/7", diamIn: 0.783, wtLbFt: 0.547, rbsLbf: 16300, r75: 0.260, amp: 594, maxTempC: 75 },
  { codeWord: "Lark", type: "ACSR", kcmil: 397.5, stranding: "30/7", diamIn: 0.806, wtLbFt: 0.623, rbsLbf: 20300, r75: 0.258, amp: 598, maxTempC: 75 },
  { codeWord: "Flicker", type: "ACSR", kcmil: 477.0, stranding: "24/7", diamIn: 0.846, wtLbFt: 0.615, rbsLbf: 17200, r75: 0.220, amp: 652, maxTempC: 75 },
  { codeWord: "Hen", type: "ACSR", kcmil: 477.0, stranding: "30/7", diamIn: 0.883, wtLbFt: 0.747, rbsLbf: 23800, r75: 0.217, amp: 666, maxTempC: 75 },
  { codeWord: "Dove", type: "ACSR", kcmil: 556.5, stranding: "26/7", diamIn: 0.927, wtLbFt: 0.766, rbsLbf: 22600, r75: 0.188, amp: 726, maxTempC: 75 },
  { codeWord: "Eagle", type: "ACSR", kcmil: 556.5, stranding: "30/7", diamIn: 0.953, wtLbFt: 0.872, rbsLbf: 27800, r75: 0.186, amp: 734, maxTempC: 75 },
  { codeWord: "Rook", type: "ACSR", kcmil: 636.0, stranding: "24/7", diamIn: 0.977, wtLbFt: 0.819, rbsLbf: 22600, r75: 0.175, amp: 779, maxTempC: 75 },
  { codeWord: "Grosbeak", type: "ACSR", kcmil: 636.0, stranding: "26/7", diamIn: 0.990, wtLbFt: 0.875, rbsLbf: 25200, r75: 0.174, amp: 786, maxTempC: 75 },
  { codeWord: "Egret", type: "ACSR", kcmil: 636.0, stranding: "30/19", diamIn: 1.019, wtLbFt: 0.988, rbsLbf: 31500, r75: 0.172, amp: 795, maxTempC: 75 },
  { codeWord: "Starling", type: "ACSR", kcmil: 715.5, stranding: "26/7", diamIn: 1.051, wtLbFt: 0.985, rbsLbf: 28400, r75: 0.155, amp: 848, maxTempC: 75 },
  { codeWord: "Tern", type: "ACSR", kcmil: 795.0, stranding: "45/7", diamIn: 1.063, wtLbFt: 0.896, rbsLbf: 22100, r75: 0.142, amp: 887, maxTempC: 75 },
  { codeWord: "Condor", type: "ACSR", kcmil: 795.0, stranding: "54/7", diamIn: 1.092, wtLbFt: 1.024, rbsLbf: 28200, r75: 0.140, amp: 899, maxTempC: 75 },
  { codeWord: "Mallard", type: "ACSR", kcmil: 795.0, stranding: "30/19", diamIn: 1.140, wtLbFt: 1.235, rbsLbf: 38400, r75: 0.138, amp: 918, maxTempC: 75 },
  { codeWord: "Ruddy", type: "ACSR", kcmil: 900.0, stranding: "45/7", diamIn: 1.131, wtLbFt: 1.015, rbsLbf: 24400, r75: 0.126, amp: 959, maxTempC: 75 },
  { codeWord: "Rail", type: "ACSR", kcmil: 954.0, stranding: "45/7", diamIn: 1.165, wtLbFt: 1.075, rbsLbf: 26300, r75: 0.120, amp: 990, maxTempC: 75 },
  { codeWord: "Cardinal", type: "ACSR", kcmil: 954.0, stranding: "54/7", diamIn: 1.196, wtLbFt: 1.226, rbsLbf: 33800, r75: 0.117, amp: 1014, maxTempC: 75 },
  { codeWord: "Ortolan", type: "ACSR", kcmil: 1033.5, stranding: "45/7", diamIn: 1.212, wtLbFt: 1.165, rbsLbf: 27700, r75: 0.111, amp: 1042, maxTempC: 75 },
  { codeWord: "Curlew", type: "ACSR", kcmil: 1033.5, stranding: "54/7", diamIn: 1.246, wtLbFt: 1.328, rbsLbf: 36300, r75: 0.108, amp: 1063, maxTempC: 75 },
  { codeWord: "Bluejay", type: "ACSR", kcmil: 1113.0, stranding: "45/7", diamIn: 1.259, wtLbFt: 1.254, rbsLbf: 30700, r75: 0.103, amp: 1109, maxTempC: 75 },
  { codeWord: "Finch", type: "ACSR", kcmil: 1113.0, stranding: "54/19", diamIn: 1.293, wtLbFt: 1.431, rbsLbf: 39100, r75: 0.102, amp: 1115, maxTempC: 75 },
  { codeWord: "Bunting", type: "ACSR", kcmil: 1192.5, stranding: "45/7", diamIn: 1.302, wtLbFt: 1.344, rbsLbf: 32000, r75: 0.097, amp: 1160, maxTempC: 75 },
  { codeWord: "Grackle", type: "ACSR", kcmil: 1192.5, stranding: "54/19", diamIn: 1.338, wtLbFt: 1.533, rbsLbf: 41900, r75: 0.096, amp: 1168, maxTempC: 75 },
  { codeWord: "Bittern", type: "ACSR", kcmil: 1272.0, stranding: "45/7", diamIn: 1.345, wtLbFt: 1.434, rbsLbf: 34100, r75: 0.091, amp: 1205, maxTempC: 75 },
  { codeWord: "Pheasant", type: "ACSR", kcmil: 1272.0, stranding: "54/19", diamIn: 1.382, wtLbFt: 1.635, rbsLbf: 43600, r75: 0.090, amp: 1210, maxTempC: 75 },
  { codeWord: "Bobolink", type: "ACSR", kcmil: 1431.0, stranding: "45/7", diamIn: 1.427, wtLbFt: 1.613, rbsLbf: 38300, r75: 0.082, amp: 1298, maxTempC: 75 },
  { codeWord: "Plover", type: "ACSR", kcmil: 1431.0, stranding: "54/19", diamIn: 1.465, wtLbFt: 1.840, rbsLbf: 49100, r75: 0.081, amp: 1308, maxTempC: 75 },
  { codeWord: "Lapwing", type: "ACSR", kcmil: 1590.0, stranding: "45/7", diamIn: 1.504, wtLbFt: 1.792, rbsLbf: 42200, r75: 0.075, amp: 1380, maxTempC: 75 },
  { codeWord: "Falcon", type: "ACSR", kcmil: 1590.0, stranding: "54/19", diamIn: 1.545, wtLbFt: 2.044, rbsLbf: 54500, r75: 0.074, amp: 1385, maxTempC: 75 },
  { codeWord: "Chukar", type: "ACSR", kcmil: 1780.0, stranding: "84/19", diamIn: 1.602, wtLbFt: 2.074, rbsLbf: 51000, r75: 0.068, amp: 1465, maxTempC: 75 },
  { codeWord: "Bluebird", type: "ACSR", kcmil: 2156.0, stranding: "84/19", diamIn: 1.762, wtLbFt: 2.511, rbsLbf: 60300, r75: 0.058, amp: 1623, maxTempC: 75 },
  { codeWord: "Thrasher", type: "ACSR", kcmil: 2312.0, stranding: "76/19", diamIn: 1.802, wtLbFt: 2.526, rbsLbf: 56700, r75: 0.055, amp: 1685, maxTempC: 75 },
  // Trapezoidal Wire ACSR/TW (ASTM B779)
  { codeWord: "Suwannee (795 TW)", type: "ACSR/TW", kcmil: 795.0, stranding: "20/7 TW", diamIn: 0.993, wtLbFt: 1.094, rbsLbf: 31500, r75: 0.138, amp: 915, maxTempC: 75 },
  { codeWord: "Calumet (954 TW)", type: "ACSR/TW", kcmil: 954.0, stranding: "32/7 TW", diamIn: 1.084, wtLbFt: 1.229, rbsLbf: 33500, r75: 0.116, amp: 1020, maxTempC: 75 },
  { codeWord: "Catawba (1272 TW)", type: "ACSR/TW", kcmil: 1272.0, stranding: "39/19 TW", diamIn: 1.245, wtLbFt: 1.635, rbsLbf: 43600, r75: 0.089, amp: 1220, maxTempC: 75 },
  { codeWord: "Yukon (1590 TW)", type: "ACSR/TW", kcmil: 1590.0, stranding: "36/7 TW", diamIn: 1.380, wtLbFt: 1.792, rbsLbf: 42200, r75: 0.074, amp: 1390, maxTempC: 75 },
  // Aluminum Conductor Steel Supported ACSS (ASTM B856)
  { codeWord: "Hawk/ACSS", type: "ACSS", kcmil: 477.0, stranding: "26/7", diamIn: 0.858, wtLbFt: 0.655, rbsLbf: 19500, r75: 0.219, amp: 1080, maxTempC: 200 },
  { codeWord: "Grosbeak/ACSS", type: "ACSS", kcmil: 636.0, stranding: "26/7", diamIn: 0.990, wtLbFt: 0.875, rbsLbf: 25200, r75: 0.174, amp: 1270, maxTempC: 200 },
  { codeWord: "Drake/ACSS", type: "ACSS", kcmil: 795.0, stranding: "26/7", diamIn: 1.108, wtLbFt: 1.094, rbsLbf: 31500, r75: 0.139, amp: 1420, maxTempC: 200 },
  { codeWord: "Cardinal/ACSS", type: "ACSS", kcmil: 954.0, stranding: "54/7", diamIn: 1.196, wtLbFt: 1.226, rbsLbf: 33800, r75: 0.117, amp: 1590, maxTempC: 200 },
  { codeWord: "Bittern/ACSS", type: "ACSS", kcmil: 1272.0, stranding: "45/7", diamIn: 1.345, wtLbFt: 1.434, rbsLbf: 34100, r75: 0.091, amp: 1890, maxTempC: 200 },
  { codeWord: "Falcon/ACSS", type: "ACSS", kcmil: 1590.0, stranding: "54/19", diamIn: 1.545, wtLbFt: 2.044, rbsLbf: 54500, r75: 0.074, amp: 2190, maxTempC: 200 },
  // All-Aluminum Alloy Conductor AAAC 6201 (ASTM B399)
  { codeWord: "Darien", type: "AAAC", kcmil: 559.5, stranding: "19", diamIn: 0.858, wtLbFt: 0.524, rbsLbf: 18800, r75: 0.194, amp: 650, maxTempC: 75 },
  { codeWord: "Flint", type: "AAAC", kcmil: 740.8, stranding: "37", diamIn: 0.991, wtLbFt: 0.693, rbsLbf: 24400, r75: 0.148, amp: 780, maxTempC: 75 },
  { codeWord: "Greeley", type: "AAAC", kcmil: 927.2, stranding: "37", diamIn: 1.108, wtLbFt: 0.868, rbsLbf: 28200, r75: 0.119, amp: 930, maxTempC: 75 },
  { codeWord: "Notrees", type: "AAAC", kcmil: 1233.6, stranding: "61", diamIn: 1.279, wtLbFt: 1.155, rbsLbf: 39600, r75: 0.092, amp: 1110, maxTempC: 75 },
  // All-Aluminum Conductor AAC 1350 (ASTM B231)
  { codeWord: "Arbutus", type: "AAC", kcmil: 795.0, stranding: "37", diamIn: 1.026, wtLbFt: 0.746, rbsLbf: 13900, r75: 0.142, amp: 875, maxTempC: 75 },
  { codeWord: "Magnolia", type: "AAC", kcmil: 954.0, stranding: "37", diamIn: 1.124, wtLbFt: 0.895, rbsLbf: 16400, r75: 0.120, amp: 975, maxTempC: 75 },
  { codeWord: "Narcissus", type: "AAC", kcmil: 1272.0, stranding: "61", diamIn: 1.300, wtLbFt: 1.193, rbsLbf: 22000, r75: 0.092, amp: 1165, maxTempC: 75 },
  // HTLS Carbon Composite Core ACCC (ASTM B987)
  { codeWord: "Drake/ACCC", type: "ACCC", kcmil: 1020.0, stranding: "TW Composite", diamIn: 1.108, wtLbFt: 0.990, rbsLbf: 41100, r75: 0.106, amp: 1790, maxTempC: 180 },
  { codeWord: "Cardinal/ACCC", type: "ACCC", kcmil: 1222.0, stranding: "TW Composite", diamIn: 1.196, wtLbFt: 1.186, rbsLbf: 42400, r75: 0.089, amp: 1980, maxTempC: 180 },
  // HTLS Metal Matrix Composite Core ACCR
  { codeWord: "Drake/ACCR", type: "ACCR", kcmil: 795.0, stranding: "26/7 MMC", diamIn: 1.108, wtLbFt: 0.930, rbsLbf: 31400, r75: 0.141, amp: 1640, maxTempC: 210 },
  // OHGW & OPGW Shield Wires
  { codeWord: "3/8\" EHS Steel", type: "OHGW", kcmil: 79.2, stranding: "7-Strand", diamIn: 0.360, wtLbFt: 0.273, rbsLbf: 15400, r75: 5.800, amp: 120, maxTempC: 75 },
  { codeWord: "7/16\" EHS Steel", type: "OHGW", kcmil: 108.0, stranding: "7-Strand", diamIn: 0.435, wtLbFt: 0.399, rbsLbf: 20800, r75: 4.100, amp: 150, maxTempC: 75 },
  { codeWord: "7 No. 8 Alumoweld", type: "OHGW", kcmil: 115.6, stranding: "7-Strand AW", diamIn: 0.385, wtLbFt: 0.262, rbsLbf: 15930, r75: 1.410, amp: 195, maxTempC: 75 },
  { codeWord: "OPGW 48-Fiber", type: "OPGW", kcmil: 112.0, stranding: "Alumoweld", diamIn: 0.546, wtLbFt: 0.425, rbsLbf: 18500, r75: 0.920, amp: 260, maxTempC: 75 },
  { codeWord: "OPGW 96-Fiber HD", type: "OPGW", kcmil: 165.0, stranding: "Al/AW Dual", diamIn: 0.642, wtLbFt: 0.565, rbsLbf: 24200, r75: 0.610, amp: 340, maxTempC: 75 }
];

function conductorSelectOptionsHtml(defaultCodeWord = "Drake", excludeGroundWires = false) {
  return CONDUCTORS.map((c, idx) => {
    if (excludeGroundWires && (c.type === "OHGW" || c.type === "OPGW")) return "";
    const sizeText = c.kcmil > 0 ? `${c.kcmil} kcmil ` : "";
    return `<option value="${idx}" ${c.codeWord === defaultCodeWord ? "selected" : ""}>${c.codeWord} — ${c.type} (${sizeText}${c.diamIn}" / ${c.wtLbFt} lb/ft)</option>`;
  }).join("");
}

const GLOSSARY_TERMS = [
  {
    "id": "cat_01",
    "cat": "Line Design",
    "term": "Catenary Curve",
    "std": "IEEE Std 738 / ASCE 74",
    "def": "The hyperbolic cosine curve y = C \u00b7 (cosh(x/C) - 1) assumed by a flexible overhead cable hanging freely under its distributed weight between two supports.",
    "ctx": "Used in transmission line engineering to calculate mid-span sag, clearance to ground, conductor length, and maximum tension under wind and ice loadings."
  },
  {
    "id": "cat_02",
    "cat": "Line Design",
    "term": "Ruling Span (Equivalent Span)",
    "std": "NESC Section 25 / CIGRE SC22",
    "def": "A hypothetical single level span length whose tension responds to changes in temperature, ice, and wind in the same manner as the average span in a long dead-end section with suspension insulators.",
    "ctx": "Calculated as S_r = sqrt(sum(S_i\u00b3) / sum(S_i)). Suspension insulators swing freely to equalize horizontal tension across spans to the ruling span tension."
  },
  {
    "id": "cat_03",
    "cat": "Line Design",
    "term": "NESC Rule 232 (Vertical Ground Clearances)",
    "std": "NESC C2-2023 Table 232-1",
    "def": "Regulatory minimum vertical clearances of wires, conductors, and cables above ground, roadway, railroad track, and water surfaces.",
    "ctx": "Prescribes base clearance up to 22 kV plus a mandatory voltage adder of 0.4 inches per kV in excess of 22 kV, with a 3% per 1000 ft altitude adder above 3300 ft."
  },
  {
    "id": "cat_04",
    "cat": "Line Design",
    "term": "NESC Rule 234 (Clearance to Buildings & Bridges)",
    "std": "NESC C2-2023 Table 234-1",
    "def": "Regulatory minimum horizontal and vertical clearances between energized transmission conductors and adjacent structures, buildings, signs, and bridges.",
    "ctx": "Evaluated at rest and under blowout sway (typically 6 psf wind at 60\u00b0F) to ensure sufficient insulation buffer and prevent flashovers."
  },
  {
    "id": "cat_05",
    "cat": "Line Design",
    "term": "Blowout Angle",
    "std": "NESC Rule 234 / ASCE 74",
    "def": "The angular displacement of a conductor from the vertical plane under transverse wind pressure: arctan(W_wind / W_vertical).",
    "ctx": "Dictates right-of-way width requirements and minimum clearance to adjacent trees, buildings, and transmission towers to prevent flashover during extreme wind events."
  },
  {
    "id": "cat_06",
    "cat": "Line Design",
    "term": "NESC Loading Districts (Rule 250B)",
    "std": "NESC C2-2023 Table 250-1",
    "def": "Three geographic climatic zones in North America (Heavy, Medium, Light) defining regulatory radial ice thickness, transverse wind pressure, ambient temperature, and constant K added to resultant conductor loading.",
    "ctx": "Heavy loading requires 0.50 in radial ice, 4 psf wind at 0\u00b0F, plus 0.30 lb/ft constant. Mandatory minimum for structural safety in northern and northeastern US."
  },
  {
    "id": "cat_07",
    "cat": "Line Design",
    "term": "NESC Extreme Wind (Rule 250C)",
    "std": "NESC C2-2023 Rule 250C / ASCE 74",
    "def": "Special load case applying high-velocity gust wind (up to 140+ mph) without ice to transmission structures whose height exceeds 60 ft above ground or water.",
    "ctx": "Prevents catastrophic structural failure from extreme hurricane and derecho winds; governs tall lattice towers and wide river crossing structures."
  },
  {
    "id": "cat_08",
    "cat": "Line Design",
    "term": "NESC Extreme Ice with Concurrent Wind (Rule 250D)",
    "std": "NESC C2-2023 Rule 250D",
    "def": "Load case applying site-specific 50-year mean recurrence radial glaze ice (up to 1.0\u20131.5 inches) combined with concurrent 30\u201350 mph wind without the K constant.",
    "ctx": "Primary defense against catastrophic freezing rain and ice storm cascade failures across North America."
  },
  {
    "id": "cat_09",
    "cat": "Line Design",
    "term": "NESC Grade of Construction (Grade B vs Grade C)",
    "std": "NESC Section 24 & Rule 261",
    "def": "Regulatory classification system specifying safety factors and strength requirements for overhead line supports.",
    "ctx": "Grade B is the highest standard, mandatory for major highway, railroad, and transmission line crossings. Grade C is permitted for minor distribution lines."
  },
  {
    "id": "cat_10",
    "cat": "Line Design",
    "term": "Conductor Creep & Inelastic Strain",
    "std": "Aluminum Association / IEEE 738",
    "def": "The irreversible metallurgical plastic elongation of a stranded aluminum conductor occurring under sustained mechanical tension over decades of service.",
    "ctx": "Creates permanent sag increase. Line engineers account for 10-year creep when calculating 50-year ground clearance margins."
  },
  {
    "id": "cat_11",
    "cat": "Line Design",
    "term": "Conductor Galloping",
    "std": "CIGRE TB 322 / IEEE 563",
    "def": "High-amplitude, low-frequency (0.1 to 1.0 Hz) wind-induced standing-wave oscillations of overhead lines, typically triggered by asymmetric ice accretions creating aerodynamic lift.",
    "ctx": "Can cause phase-to-phase contact or structural crossarm failures. Mitigated using interphase spacers and aerodynamic drag dampers."
  },
  {
    "id": "cat_12",
    "cat": "Line Design",
    "term": "Emissivity & Solar Absorptivity",
    "std": "IEEE Std 738 / CIGRE TB 601",
    "def": "Dimensionless surface thermal coefficients defining radiative heat rejection (emissivity \u03b5) and solar irradiance absorption (absorptivity \u03b1) of bare overhead conductors.",
    "ctx": "New shiny aluminum has low emissivity (\u03b5\u22480.23), radiating less heat and running hotter than aged dark aluminum (\u03b5\u22480.80\u20130.90). Crucial for ampacity ratings under FERC Order 881."
  },
  {
    "id": "cat_13",
    "cat": "Line Design",
    "term": "Ambient-Adjusted Ratings (AAR) & FERC Order 881",
    "std": "FERC Order 881 / IEEE 738",
    "def": "Federal regulation requiring transmission providers to implement transmission line ratings that adjust dynamically based on forecasted ambient temperatures in 1-hour increments.",
    "ctx": "Replaces static summer/winter seasonal ratings with temperature-dependent ampacity, unlocking 10%\u201330% extra transmission capacity during cooler hours."
  },
  {
    "id": "cat_14",
    "cat": "Line Design",
    "term": "Dynamic Line Rating (DLR)",
    "std": "CIGRE TB 601 / EPRI Guidelines",
    "def": "Real-time calculation of conductor thermal capacity based on concurrent measurements of ambient temperature, wind speed, wind angle, solar radiation, and conductor tension/sag.",
    "ctx": "Utilizes line-mounted sensors and weather stations to dramatically increase transmission transfer limits above conservative static planning assumptions."
  },
  {
    "id": "cor_01",
    "cat": "Corrosion",
    "term": "Atmospheric Corrosivity Category (C1-CX)",
    "std": "ISO 9223 / ASTM G92",
    "def": "International standardized classification quantifying the aggressiveness of atmospheric environments based on sulfur dioxide (SO2), airborne salinity (Cl-), temperature, and time of wetness.",
    "ctx": "Determines hot-dip galvanizing zinc loss rate (from 0.1 \u00b5m/yr in C1 up to >8.4 \u00b5m/yr in C5/CX), driving life-cycle repaint or replacement intervals for transmission towers."
  },
  {
    "id": "cor_02",
    "cat": "Corrosion",
    "term": "Galvanic Corrosion",
    "std": "ASTM G82 / NACE SP0169",
    "def": "Accelerated electrochemical degradation occurring when two dissimilar metals with different electrode potentials are in direct electrical contact within a common electrolyte.",
    "ctx": "In transmission lines, dangerous at aluminum-to-copper hardware connections or steel-to-aluminum core interfaces in ACSR conductors without protective grease barriers."
  },
  {
    "id": "cor_03",
    "cat": "Corrosion",
    "term": "Romanoff Soil Corrosion Model",
    "std": "NIST Circular 579",
    "def": "Empirical power-law model P = k \u00b7 t^n estimating the maximum underground corrosion penetration depth P of carbon steel as a function of exposure time t and soil properties.",
    "ctx": "Used by transmission asset managers to predict remaining steel guy anchor rod thickness and foundation grillage degradation in low resistivity soils."
  },
  {
    "id": "cor_04",
    "cat": "Corrosion",
    "term": "AC Induced Corrosion",
    "std": "ISO 18086 / NACE SP0106",
    "def": "Rapid localized electrochemical metal loss driven by alternating current discharge from buried metallic structures (e.g., pipelines or anchor rods) into the soil, induced by electromagnetic coupling from adjacent high-voltage lines.",
    "ctx": "Current densities exceeding 100 A/m\u00b2 create severe pitting risks. Requires solid-state decouplers and sacrificial zinc mitigation ribbons."
  },
  {
    "id": "cor_05",
    "cat": "Corrosion",
    "term": "Cathodic Protection (CP)",
    "std": "NACE SP0169 / IEEE 1695",
    "def": "A technique used to control corrosion of a metal surface by making it the cathode of an electrochemical cell, using either sacrificial galvanic anodes (magnesium/zinc) or impressed direct current (ICCP).",
    "ctx": "Applied to transmission tower grillage footings, steel direct-embedded monopoles, and buried guy anchor assemblies in aggressive soils."
  },
  {
    "id": "cor_06",
    "cat": "Corrosion",
    "term": "Soil-Line Necking",
    "std": "ASCE Manual 141",
    "def": "Accelerated localized corrosion concentrated within the top 6 to 24 inches of soil where fluctuating oxygen concentration and moisture create intense differential aeration cells.",
    "ctx": "Responsible for abrupt failure of direct-embedded steel poles and guy anchor rods. Requires mandatory excavation and ultrasonic thickness (UT) inspection."
  },
  {
    "id": "ins_01",
    "cat": "Inspection and Assessment",
    "term": "Minimum Approach Distance (MAD)",
    "std": "OSHA 29 CFR 1910.269 / IEEE 516",
    "def": "The minimum air distance that a qualified electrical worker must maintain from energized parts without approved live-line tools or protective insulating equipment.",
    "ctx": "Calculated as electrical component D_E plus ergonomic inadvertent movement adder D_M (typically 2 ft / 0.61 m), adjusted for per-unit transient overvoltages (T) and altitude."
  },
  {
    "id": "ins_02",
    "cat": "Inspection and Assessment",
    "term": "NERC FAC-003 (Vegetation Management)",
    "std": "NERC Standard FAC-003-4",
    "def": "Mandatory North American electric reliability standard requiring transmission owners to prevent tree-caused outages on lines operating at 200 kV and above.",
    "ctx": "Enforces Minimum Vegetation Clearance Distances (MVCD). Violations carry severe federal financial penalties up to $1 million per day per violation."
  },
  {
    "id": "ins_03",
    "cat": "Inspection and Assessment",
    "term": "NERC FAC-008 (Facility Ratings & Most Limiting Element)",
    "std": "NERC Standard FAC-008-5",
    "def": "Mandatory reliability standard requiring transmission owners to document the facility rating of each circuit based on its single most limiting series element.",
    "ctx": "Identifies whether the line thermal limit is constrained by the conductor, wave trap, current transformer (CT), disconnect switch, or protective relay setting."
  },
  {
    "id": "ins_04",
    "cat": "Inspection and Assessment",
    "term": "Transmission Defect Priority Index (DSI)",
    "std": "EPRI Transmission Inspection Guidelines",
    "def": "A structured risk-matrix ranking system categorizing physical tower, conductor, and insulator defects from P1 (immediate hazard <24h) to P5 (monitor during standard patrol).",
    "ctx": "Ensures critical public safety hazards (e.g. sheared tower leg bolts, burnt conductor strands, or washed out foundations) trigger emergency clearances."
  },
  {
    "id": "ins_05",
    "cat": "Inspection and Assessment",
    "term": "Wood Pole Sounding & Boring",
    "std": "ANSI O5.1 / ASCE Manual 91",
    "def": "Non-destructive acoustic hammer tapping combined with incremental resistance core drilling to detect internal decay pockets and quantify residual sound wood shell thickness.",
    "ctx": "NESC Rule 261 mandates that when a wood transmission pole loses more than one-third of its original moment capacity (remaining strength <67%), it must be reinforced (C-Truss) or replaced."
  },
  {
    "id": "ins_06",
    "cat": "Inspection and Assessment",
    "term": "Slenderness Ratio (KL/r)",
    "std": "ASCE 10 / AISC 360",
    "def": "The ratio of the effective unbraced buckling length KL of a structural compression member to the minimum radius of gyration r of its cross-section.",
    "ctx": "ASCE 10 specifies maximum KL/r limits for latticed steel transmission towers (typically <= 200 for leg members). Bent or missing diagonal members drastically increase KL/r and trigger premature buckling."
  },
  {
    "id": "ins_07",
    "cat": "Inspection and Assessment",
    "term": "Conductor Kneepoint Temperature",
    "std": "CIGRE TB 244 / IEEE 738",
    "def": "The thermal transition point in bi-metal conductors (e.g., ACSR) where aluminum thermal expansion exceeds steel, transferring all mechanical tension entirely to the central steel core.",
    "ctx": "Above the knee-point, sag rate decreases markedly because steel has a lower thermal expansion coefficient than aluminum. Crucial for thermal uprating studies."
  },
  {
    "id": "ins_08",
    "cat": "Inspection and Assessment",
    "term": "Equipotential Zone (EPZ Grounding)",
    "std": "OSHA 1910.269(n) / IEEE 1048",
    "def": "A protective temporary bonding arrangement that minimizes differences in potential between work equipment, conductors, structures, and worker hands and feet.",
    "ctx": "Mandated by OSHA during de-energized line maintenance to protect lineworkers from induced voltages or accidental re-energization."
  },
  {
    "id": "lgt_01",
    "cat": "Lightning and Grounding",
    "term": "Backflashover (BFOR)",
    "std": "IEEE Std 1243 / CIGRE SC33",
    "def": "A dielectric flashover across an insulator string occurring when lightning strikes the shield wire or tower top, raising the tower structure voltage above the phase conductor potential due to high tower footing resistance.",
    "ctx": "The dominant cause of lightning outages on high-voltage lines. Controlled by reducing tower footing resistance below 10-15 ohms and adding radial counterpoise."
  },
  {
    "id": "lgt_02",
    "cat": "Lightning and Grounding",
    "term": "Shielding Failure (SFFOR)",
    "std": "IEEE Std 1243 / IEEE 1410",
    "def": "A direct lightning strike terminating directly on a phase conductor instead of the overhead shield wire (OHGW/OPGW), occurring when the lightning leader penetrates the protective cone of protection.",
    "ctx": "Evaluated using the Electrogeometric Model (EGM). Mitigated by maintaining a small shielding angle (typically <= 30\u00b0 on single-circuit towers and negative angles on tall river crossings)."
  },
  {
    "id": "lgt_03",
    "cat": "Lightning and Grounding",
    "term": "Ground Potential Rise (GPR)",
    "std": "IEEE Std 80 / IEEE 367",
    "def": "The maximum electrical potential with respect to remote earth that a transmission tower or grounding grid can attain during a phase-to-ground fault: GPR = I_fault \u00b7 R_ground.",
    "ctx": "Drives dangerous touch and step voltages and can transfer lethal voltages onto co-located communication cables or utility pipelines."
  },
  {
    "id": "lgt_04",
    "cat": "Lightning and Grounding",
    "term": "Tolerable Touch & Step Voltages",
    "std": "IEEE Std 80-2013",
    "def": "The maximum potential difference that a human body can safely withstand without ventricular fibrillation when touching a grounded metallic object (touch) or standing between feet 1 meter apart (step).",
    "ctx": "Calculated using body weight (50 kg or 70 kg) and surface layer resistivity (e.g. crushed rock surfacing) to guarantee public and crew safety."
  },
  {
    "id": "lgt_05",
    "cat": "Lightning and Grounding",
    "term": "Ground Flash Density (GFD / Ng)",
    "std": "IEEE Std 1410 / CIGRE 63",
    "def": "The average number of cloud-to-ground lightning flashes per square kilometer per year in a given geographic region.",
    "ctx": "Direct input to line lightning trip-rate calculations. In North America, ranges from <1 flash/km\u00b2/yr in the Pacific Northwest to >12 flashes/km\u00b2/yr in Florida and the Gulf Coast."
  },
  {
    "id": "lgt_06",
    "cat": "Lightning and Grounding",
    "term": "Wenner 4-Point Soil Method",
    "std": "IEEE Std 81",
    "def": "A specialized geophysical test method using four collinear equally-spaced ground pins driven into the soil to measure apparent resistivity rho = 2 \u00b7 pi \u00b7 a \u00b7 R as a function of pin spacing a.",
    "ctx": "Provides depth-stratified soil resistivity profiles (two-layer soil models) essential for accurate substation and transmission tower grounding design."
  },
  {
    "id": "lgt_07",
    "cat": "Lightning and Grounding",
    "term": "Critical Flashover Voltage (CFO)",
    "std": "IEEE Std 4 / IEC 60060",
    "def": "The crest value of standard 1.2/50 \u00b5s lightning impulse voltage that has a 50% probability of causing electrical breakdown across an insulator string or air gap.",
    "ctx": "Defines the basic impulse insulation level (BIL) of the line. A 230 kV suspension string with 14 standard porcelain bells has a dry lightning CFO of approximately 1200-1300 kV."
  },
  {
    "id": "cnd_01",
    "cat": "Conductor and Hardware",
    "term": "ACSR (Aluminum Conductor Steel Reinforced)",
    "std": "ASTM B232 / CSA C49",
    "def": "A concentric-lay-stranded conductor composed of one or more layers of hard-drawn 1350-H19 aluminum wires surrounding a central high-strength galvanized steel core.",
    "ctx": "The historical industry standard for high-voltage transmission, named after birds (e.g. Drake, Hawk, Cardinal) due to its high strength-to-weight ratio."
  },
  {
    "id": "cnd_02",
    "cat": "Conductor and Hardware",
    "term": "ACSS (Aluminum Conductor Steel Supported)",
    "std": "ASTM B856",
    "def": "A stranded transmission conductor with annealed (O-temper) aluminum wires over a high-strength mischmetal or aluminum-clad steel core, rated for continuous operation up to 200\u00b0C\u2013250\u00b0C.",
    "ctx": "High-temperature low-sag (HTLS) workhorse for reconductoring existing transmission corridors without exceeding structure tower loading limits."
  },
  {
    "id": "cnd_03",
    "cat": "Conductor and Hardware",
    "term": "HTLS (High-Temperature Low-Sag Conductors)",
    "std": "CIGRE TB 498 / IEEE 1591",
    "def": "Advanced transmission conductors designed to operate continuously at 150\u00b0C\u2013250\u00b0C while maintaining thermal sag comparable to conventional ACSR operating at 75\u00b0C.",
    "ctx": "Includes ACSS, ACCC (carbon composite core), and ACCR (aluminum matrix composite), providing up to 2x capacity without tower replacement."
  },
  {
    "id": "cnd_04",
    "cat": "Conductor and Hardware",
    "term": "Aeolian Vibration & Stockbridge Damper",
    "std": "IEEE Std 664 / CIGRE SC22",
    "def": "High-frequency (3 to 40 Hz), low-amplitude wind-induced vortex-shedding vibrations causing fatigue failure of conductor strands at suspension clamps. Dampened using Stockbridge resonant weights.",
    "ctx": "Stockbridge dampers are positioned at specific nodal distances (0.8 \u00b7 half-loop length) from suspension clamps to maximize vibrational energy dissipation."
  },
  {
    "id": "cnd_05",
    "cat": "Conductor and Hardware",
    "term": "Insulator Creepage Distance",
    "std": "IEC 60815 / IEEE 1313",
    "def": "The shortest path along the external surface contours of an insulator ceramic or polymer shed between live line hardware and grounded metal fittings.",
    "ctx": "Mandates minimum leakage distance (e.g., 25-31 mm per kV line-to-line) to prevent dry band arcing and pollution flashovers in coastal or industrial environments."
  },
  {
    "id": "cnd_06",
    "cat": "Conductor and Hardware",
    "term": "Corona Ring (Grading Ring)",
    "std": "IEEE Std 1827 / EPRI",
    "def": "A smooth toroidal metallic ring installed at the energized end (and ground end above 345 kV) of an insulator string to distribute the steep non-linear electric field gradient.",
    "ctx": "Prevents localized air ionization (corona discharge), radio frequency interference (RFI), and polymer housing erosion on EHV/UHV lines."
  },
  {
    "id": "cnd_07",
    "cat": "Conductor and Hardware",
    "term": "OPGW (Optical Ground Wire)",
    "std": "IEEE Std 1138",
    "def": "An overhead shield wire combining traditional lightning protection and fault current carrying capability with optical fiber bundles embedded inside hermetically sealed metal tubes.",
    "ctx": "Serves simultaneously as the line top shield wire and the high-speed optical telecommunication backbone for grid SCADA and relay protection."
  },
  {
    "id": "row_01",
    "cat": "Right-of-Way and Environment",
    "term": "Electric and Magnetic Fields (EMF)",
    "std": "IEEE Std 644 / ICNIRP Guidelines",
    "def": "Low-frequency (50/60 Hz) non-ionizing physical fields produced by line voltage (electric field, kV/m) and line current (magnetic flux density, mG / \u00b5T).",
    "ctx": "Engineers calculate lateral ground profiles to verify compliance with public exposure standards (ICNIRP 5 kV/m electric, 200 \u00b5T / 2000 mG magnetic) at right-of-way boundaries."
  },
  {
    "id": "row_02",
    "cat": "Right-of-Way and Environment",
    "term": "Audible Noise (Wet Conductor Corona)",
    "std": "EPRI Reference Book / IEEE 656",
    "def": "Acoustic buzzing, frying, and crackling sounds generated by electrical discharges into moist air at water droplets adhering to conductor surfaces under high electric gradient.",
    "ctx": "Predominant at 345 kV and above during rain or heavy fog. Mitigated by using bundle conductors (2, 3, or 4 subconductors per phase) to reduce surface voltage gradient."
  },
  {
    "id": "row_03",
    "cat": "Right-of-Way and Environment",
    "term": "Danger Tree / Clearance Zone",
    "std": "NERC FAC-003-4 / NESC Rule 218",
    "def": "Any tree located inside or adjacent to the transmission right-of-way that could contact a phase conductor under max blowout, max operating sag, or fall-in trajectory.",
    "ctx": "Federal mandatory reliability compliance standard (FAC-003) enforcing zero vegetation-related line outages on bulk electric systems (200 kV+)."
  },
  {
    "id": "row_04",
    "cat": "Right-of-Way and Environment",
    "term": "MVCD (Minimum Vegetation Clearance Distance)",
    "std": "NERC FAC-003-4 Table 2 / Gallet Equation",
    "def": "The minimum calculated air-gap distance that must be maintained at all times between energized transmission conductors and vegetation to prevent flashover.",
    "ctx": "Derived from switching surge transient overvoltage factors and air density altitude correction factors. Mandatory compliance threshold under federal audits."
  },
  {
    "id": "row_05",
    "cat": "Right-of-Way and Environment",
    "term": "FAA Part 77 Obstruction Evaluation (100:1 / 50:1)",
    "std": "FAA 14 CFR Part 77 / AC 70/7460-1M",
    "def": "Federal aviation regulations defining imaginary obstruction slopes radiating outward from airport runways. Structures exceeding 200 ft AGL or penetrating runway slope surfaces trigger mandatory FAA Form 7460-1 notice.",
    "ctx": "Dictates whether transmission towers or catenary river crossings require aviation orange/white paint banding, top obstruction beacons, or catenary marker balls."
  },
  {
    "id": "row_06",
    "cat": "Right-of-Way and Environment",
    "term": "Catenary Spherical Aviation Marker Balls",
    "std": "FAA AC 70/7460-1M Chapter 12",
    "def": "High-visibility 36-inch diameter fiberglass or aluminum spherical marker balls installed on overhead transmission shield wires across navigable waters, canyons, and highway crossings.",
    "ctx": "Installed on the highest wire (OHGW/OPGW) at intervals of 200 feet, alternating between aviation orange, white, and aviation yellow to prevent low-flying aircraft collisions."
  },
  {
    "id": "row_07",
    "cat": "Right-of-Way and Environment",
    "term": "Avian Protection Plan (APLIC Standards)",
    "std": "APLIC Guidelines / USFWS Bald & Golden Eagle Act",
    "def": "Engineering and environmental standards designed to minimize bird electrocutions and collisions with overhead transmission lines.",
    "ctx": "Requires 60-inch minimum horizontal separation between phase conductors and grounded structures to accommodate eagle wingspans, along with spiral flight diverters on shield wires."
  },
  {
    "id": "row_08",
    "cat": "Right-of-Way and Environment",
    "term": "Radio & Television Interference (RI / TVI)",
    "std": "IEEE Std 430 / CISPR 18",
    "def": "High-frequency electromagnetic noise generated by corona discharges at conductor surface irregularities, water droplets, and hardware sharp points, interfering with AM radio and broadcast signals.",
    "ctx": "Regulated at right-of-way boundaries (typically <= 40\u201345 dB\u00b5V/m at 0.5 MHz). Controlled by bundling conductors and installing grading rings on insulator strings."
  },
  {
    "id": "cat_15",
    "cat": "Line Design",
    "term": "Conductor Annealing & Loss of Tensile Strength",
    "std": "IEEE Std 738 Clause 5 / Harvey & Foote",
    "def": "Permanent metallurgical recrystallization and softening of hard-drawn 1350-H19 aluminum strands under sustained elevated temperatures (>93\u00b0C to 100\u00b0C), resulting in cumulative loss of breaking strength.",
    "ctx": "Sets the upper thermal limit for ACSR emergency operation (typically 100\u00b0C for <24 hours, limiting cumulative loss of strength to <10% over the conductor life)."
  },
  {
    "id": "cat_16",
    "cat": "Line Design",
    "term": "NESC Rule 261 (Structural Strength Overload Factors)",
    "std": "NESC C2-2023 Table 261-1A",
    "def": "Regulatory strength factors applied to nominal loads for Grade B and Grade C transmission construction, specifying overload multipliers for vertical, transverse wind, and longitudinal wire tension loads.",
    "ctx": "Grade B construction requires a 2.50 overload factor on transverse wind loads and 1.50 on vertical ice/wire loads for wood and reinforced concrete poles."
  },
  {
    "id": "cat_17",
    "cat": "Line Design",
    "term": "ASCE Manual 74 (Transmission Line Structural Loading)",
    "std": "ASCE Manual of Practice 74",
    "def": "Authoritative civil engineering guide specifying wind, ice, and combined loading criteria, spatial gust response factors, and longitudinal broken conductor cascade mitigation.",
    "ctx": "Standard reference for utility structural engineers calculating design loads for steel lattice towers, tubular steel poles, and guyed masts across North America."
  },
  {
    "id": "cat_18",
    "cat": "Line Design",
    "term": "FERC Order 1920 (Long-Term Transmission Planning)",
    "std": "FERC Order 1920 (18 CFR Part 35)",
    "def": "Landmark federal rule requiring regional transmission operators to conduct 20-year long-term proactive transmission planning considering changing resource mixes and extreme weather reliability.",
    "ctx": "Mandates evaluation of grid-enhancing technologies (GETs) including dynamic line ratings (DLR), advanced conductors, and power flow controllers."
  },
  {
    "id": "cat_19",
    "cat": "Line Design",
    "term": "Conductor Splay & Birdcaging",
    "std": "IEEE Std 524 / EPRI Guide",
    "def": "Deformation where outer aluminum strands loosen, expand radially, and separate from inner strands or steel core, resembling a birdcage, caused by excessive stringing tension release or sudden mechanical shock.",
    "ctx": "Permanently degrades conductor structural integrity and creates severe local electric field concentration, triggering intense corona and acoustic noise."
  },
  {
    "id": "cor_07",
    "cat": "Corrosion",
    "term": "Microbiologically Influenced Corrosion (MIC)",
    "std": "NACE TM0106 / ASTM G161",
    "def": "Electrochemical deterioration initiated or accelerated by metabolic activity of microorganisms, primarily anaerobic sulfate-reducing bacteria (SRB) in dense clay or waterlogged soils.",
    "ctx": "Attacks deep transmission steel foundation piles and guy anchors, producing deep localized hemispherical pitting beneath dense black iron sulfide scale."
  },
  {
    "id": "cor_08",
    "cat": "Corrosion",
    "term": "Sacrificial Anode Cathodic Protection (SACP)",
    "std": "NACE SP0169 / ASTM B843",
    "def": "Galvanic corrosion mitigation system employing highly electronegative metals (magnesium alloy or zinc) connected via copper leads directly to buried transmission anchor rods or grillage footings.",
    "ctx": "Standard utility remediation practice for transmission structures exhibiting anchor rod thickness loss in corrosive soils with resistivity < 2,000 ohm-cm."
  },
  {
    "id": "cor_09",
    "cat": "Corrosion",
    "term": "ASTM A123 (Hot-Dip Galvanized Zinc Specification)",
    "std": "ASTM A123 / ASTM A153",
    "def": "Standard specification for zinc coatings on fabricated iron and steel products, specifying minimum coating thickness grades (e.g. Grade 100 = 100 \u00b5m / 3.9 mils zinc).",
    "ctx": "Defines the metallurgical alloy layers (Gamma, Delta, Zeta, Eta) providing both barrier and sacrificial protection to structural transmission lattice members."
  },
  {
    "id": "cor_10",
    "cat": "Corrosion",
    "term": "Stray DC Current Electrolysis",
    "std": "NACE SP0169 / IEEE 1695",
    "def": "Severe rapid metal loss occurring where direct electric currents from external sources (e.g., DC transit systems, neighboring impressed current CP, or HVDC ground return electrodes) exit metallic structures into earth.",
    "ctx": "One ampere of DC current discharging from steel into soil removes approximately 20 pounds of steel per year (Faraday's law), capable of severing guy anchor rods in months."
  },
  {
    "id": "ins_09",
    "cat": "Inspection and Assessment",
    "term": "NERC PRC-023 (Transmission Relay Loadability)",
    "std": "NERC Standard PRC-023-4",
    "def": "Mandatory reliability standard preventing transmission line protective relays from tripping during non-fault emergency overload conditions or extreme line sag events.",
    "ctx": "Ensures phase distance (21) relays do not mistake heavy post-contingency power transfers for line faults, which was the primary trigger of the 2003 Northeast Blackout."
  },
  {
    "id": "ins_10",
    "cat": "Inspection and Assessment",
    "term": "NERC CIP-014 (Physical Security of Transmission Facilities)",
    "std": "NERC Standard CIP-014-3",
    "def": "Mandatory federal reliability standard requiring transmission owners to perform risk assessments on transmission substations and associated primary line corridors whose destruction could cause instability.",
    "ctx": "Governs perimeter ballistic fencing, intrusion detection cameras, and physical hardening against physical attacks and sabotage."
  },
  {
    "id": "ins_11",
    "cat": "Inspection and Assessment",
    "term": "Airborne LiDAR Transmission Inspection",
    "std": "IEEE Std 1591 / EPRI Guidelines",
    "def": "Helicopter or drone-mounted Light Detection and Ranging scanning emitting hundreds of thousands of laser pulses per second to create high-density 3D digital point clouds of transmission corridors.",
    "ctx": "Used in conjunction with PLS-CADD software to calibrate conductor catenary profiles, verify actual operating sag, and pinpoint vegetation encroachments with sub-inch precision."
  },
  {
    "id": "ins_12",
    "cat": "Inspection and Assessment",
    "term": "Solar-Blind Ultraviolet (UV) Corona Inspection",
    "std": "EPRI Corona Inspection Guide",
    "def": "Specialized optical camera operating in the solar-blind UV-C band (240\u2013280 nm) that detects faint photon emissions from electrical corona discharges in broad daylight.",
    "ctx": "Pinpoints surface tracking on composite polymer insulators, broken ceramic bells, loose cotter keys, and sharp burrs on conductor hardware prior to dielectric flashover."
  },
  {
    "id": "ins_13",
    "cat": "Inspection and Assessment",
    "term": "Infrared Thermography (IR Inspection)",
    "std": "ASTM E1934 / IEEE 738",
    "def": "Thermal imaging technique detecting localized elevated temperatures caused by abnormally high electrical contact resistance in energized compression splices, dead-ends, and jumpers.",
    "ctx": "Identifies thermal hot spots (delta T > 10\u00b0C\u201330\u00b0C over conductor ambient) before splice failure causes a dropped conductor outage."
  },
  {
    "id": "ins_14",
    "cat": "Inspection and Assessment",
    "term": "Wood Pole Fiber Stress at Groundline",
    "std": "ANSI O5.1 / NESC Rule 261A2",
    "def": "The designated ultimate bending fiber stress of wood species used for transmission poles (Southern Yellow Pine = 8,000 psi, Douglas Fir = 8,000 psi, Western Red Cedar = 6,000 psi).",
    "ctx": "Fundamental baseline parameter used in calculating allowable resisting moment M_r = (pi/32) \u00b7 f_b \u00b7 d^3 and evaluating decay shell loss."
  },
  {
    "id": "lgt_08",
    "cat": "Lightning and Grounding",
    "term": "Continuous Buried Counterpoise Wire",
    "std": "IEEE Std 80 / IEEE Std 1243",
    "def": "Bare metallic wire (typically copper-clad steel or galvanized steel) buried 18 to 36 inches deep in the transmission right-of-way, connecting adjacent tower grounding systems together.",
    "ctx": "Dramatically reduces tower footing surge impedance in rocky, high-resistivity soil by acting as a distributed transmission line for lightning wavefronts."
  },
  {
    "id": "lgt_09",
    "cat": "Lightning and Grounding",
    "term": "Soil Ionization & Critical Breakdown Gradient (E0)",
    "std": "IEEE Std 80 / CIGRE WG 33.01",
    "def": "The physical breakdown of soil air voids occurring when the electric field around a grounding electrode exceeds the critical ionization gradient (E0 \u2248 300 to 400 kV/m) under large lightning stroke currents.",
    "ctx": "Effectively increases the apparent radius of ground rods and counterpoise wires during lightning surges, lowering the transient impulse impedance below low-frequency resistance."
  },
  {
    "id": "lgt_10",
    "cat": "Lightning and Grounding",
    "term": "Transmission Line Surge Arresters (TLSA / NGLA)",
    "std": "IEEE Std C62.11 / IEC 60099-4",
    "def": "Non-gapped metal-oxide varistor (MOV) surge arresters mounted directly in parallel with transmission insulator strings across tower crossarms.",
    "ctx": "Extinguishes overvoltages during lightning strikes to shield wires or towers, completely eliminating backflashover outages on lines with poor grounding terrain."
  },
  {
    "id": "lgt_11",
    "cat": "Lightning and Grounding",
    "term": "Dalziel Human Body Tolerance Equation",
    "std": "IEEE Std 80-2013 / Dalziel (1960)",
    "def": "Empirical physiological formula I_b = k / sqrt(t_s) determining the maximum non-fibrillating shock current tolerable by 99.5% of human beings as a function of shock duration t_s.",
    "ctx": "Forms the absolute mathematical foundation for tolerable step and touch voltage safety criteria on all high-voltage utility transmission and substation assets."
  },
  {
    "id": "cnd_08",
    "cat": "Conductor and Hardware",
    "term": "ACCC (Aluminum Conductor Composite Core)",
    "std": "ASTM B987 / CIGRE TB 498",
    "def": "Advanced HTLS transmission conductor featuring a high-strength carbon and glass fiber composite core enveloped by trapezoidal-shaped fully annealed (1350-O) aluminum wires.",
    "ctx": "Operates up to 180\u00b0C continuous with virtually zero thermal sag due to near-zero thermal expansion coefficient of carbon composite, enabling doubling of circuit capacity."
  },
  {
    "id": "cnd_09",
    "cat": "Conductor and Hardware",
    "term": "Preformed Armor Rods",
    "std": "IEEE Std 524 / PLP Standard",
    "def": "High-strength aluminum alloy helical rods applied by hand over conductors at suspension clamps, extending several feet in each direction from the clamp mouth.",
    "ctx": "Reduces localized dynamic bending stresses from Aeolian vibration, cushions clamp clamping pressure, and protects conductor from flashover arc burns."
  },
  {
    "id": "cnd_10",
    "cat": "Conductor and Hardware",
    "term": "Suspension Clamp Magnetic Heating & Hysteresis",
    "std": "EPRI Conductor Hardware Guide",
    "def": "Parasitic power loss and dangerous heat generation caused by alternating magnetic flux in ferrous ductile iron suspension clamps surrounding AC transmission conductors.",
    "ctx": "On lines carrying >800 to 1,000 amperes, ferrous clamps can heat to >150\u00b0C, damaging conductor strands. Requires non-magnetic cast aluminum alloy suspension clamps."
  },
  {
    "id": "cnd_11",
    "cat": "Conductor and Hardware",
    "term": "Interphase Spacers (IPS)",
    "std": "CIGRE TB 322 / IEEE 563",
    "def": "Rigid or semi-rigid composite insulating cross-struts installed directly between phase conductors at designated fractions of the span (e.g. 1/3 and 2/3 points).",
    "ctx": "Prevents mid-span phase-to-phase contact, flashovers, and conductor burning during asymmetric ice shedding and wind-induced galloping."
  },
  {
    "id": "cnd_12",
    "cat": "Conductor and Hardware",
    "term": "Non-Ceramic Composite Insulator (NCI)",
    "std": "IEC 61109 / IEEE Std 1024",
    "def": "Transmission insulator constructed from an axial high-strength fiberglass epoxy rod covered with an extruded or molded high-temperature vulcanized (HTV) silicone rubber housing with weather sheds.",
    "ctx": "Provides superior pollution flashover resistance due to silicone hydrophobicity transfer, light weight (10% of porcelain), and vandalism resistance against gunshots."
  },
  {
    "id": "reg_std_01",
    "cat": "Line Design",
    "term": "Spatial Wind Gust Coherence (Turbulence Scale)",
    "std": "ASCE Manual 74 / IEEE Std 738",
    "def": "The spatial correlation of wind velocity gusts across long transmission spans, dictating that peak localized gusts do not act simultaneously across an entire wire length.",
    "ctx": "ASCE 74 applies span reduction factors (C_w) reducing effective transverse design wind load on ruling spans exceeding 600-1,000 ft."
  },
  {
    "id": "reg_std_02",
    "cat": "Line Design",
    "term": "Thermal Knee Point (Knee-Point Temperature)",
    "std": "CIGRE TB 498 / IEEE Std 1591",
    "def": "The temperature at which the outer aluminum strands of an overhead conductor become completely relaxed (zero tension), transferring 100% of the mechanical tension to the central core.",
    "ctx": "Above the knee point, conductor thermal sag increases at only the low thermal expansion rate of the core (e.g. Invar or carbon composite), flattening the sag curve."
  },
  {
    "id": "reg_std_03",
    "cat": "Corrosion",
    "term": "AC Corrosion Density (i_AC)",
    "std": "NACE SP0106 / ISO 18086",
    "def": "Alternating current leakage density discharging from a holiday (coating defect) on buried steel into electrolyte: i_AC = (8 \u00b7 V_AC) / (\u03c0 \u00b7 \u03c1 \u00b7 d).",
    "ctx": "When i_AC exceeds 30-100 A/m\u00b2, rapid localized electrochemical dissolution occurs even when standard -850 mV DC cathodic protection criteria are satisfied."
  },
  {
    "id": "reg_std_04",
    "cat": "Inspection and Assessment",
    "term": "Daytime Solar-Blind UV Sensitivity Threshold",
    "std": "IEEE Std 1829 / EPRI 1019881",
    "def": "The minimum optical discharge detectable by a solar-blind bi-spectral UV corona camera in daylight, typically calibrated at ~1 picocoulomb (pC) at 10 meters distance.",
    "ctx": "Permits early airborne detection of incipient insulator tracking, loose cotter keys, and split washers before catastrophic mechanical drop occurs."
  },
  {
    "id": "reg_std_05",
    "cat": "Lightning and Grounding",
    "term": "Shielding Failure Flashover Rate (SFFOR)",
    "std": "IEEE Std 1410 / CIGRE WG C4.401",
    "def": "The expected annual rate of lightning strokes that bypass overhead shield wires (striking phase conductors directly) and exceed conductor impulse CFO.",
    "ctx": "Minimized by optimizing shield wire shielding angle (typically negative to <20 degrees) via Armstrong-Whitehead electrogeometric rolling sphere models."
  },
  {
    "id": "reg_std_06",
    "cat": "Right-of-Way and Environment",
    "term": "ROW Boundary Magnetic Field Threshold",
    "std": "IEEE Std 644 / ICNIRP Guidelines",
    "def": "Public and occupational magnetic flux density limits at edge of right-of-way under peak continuous load current.",
    "ctx": "ICNIRP public guidance is 2,000 mG (200 \u00b5T); typical state utility commissions enforce 150-200 mG maximum at edge of transmission ROW."
  },
  {
    "id": "reg_std_07",
    "cat": "Right-of-Way and Environment",
    "term": "Catenary Aerial Marker Spheres (Warning Balls)",
    "std": "FAA AC 70/7460-1M / 14 CFR Part 77",
    "def": "Aviation warning spheres (minimum 36 inches / 91 cm diameter) installed on overhead transmission conductors or shield wires traversing waterways and highways.",
    "ctx": "Must alternate in aviation orange, white, and yellow colors with maximum spacing of 200 feet (61 m) along the highest catenary wire."
  },
  {
    "id": "ext_01",
    "cat": "Line Design",
    "term": "NESC Loading Districts (Heavy, Medium, Light)",
    "std": "NESC C2-2023 Rule 250B / Table 250-1",
    "def": "Geographic weather loading zones prescribing combined radial glaze ice thickness, transverse wind pressure, ambient temperature, and additive constant K.",
    "ctx": "Heavy district specifies 0.50 in radial ice, 4 psf wind, 0°F, and K = 0.30 lb/ft. Engineers also verify Rule 250C extreme wind and Rule 250D extreme ice with concurrent wind."
  },
  {
    "id": "ext_02",
    "cat": "Line Design",
    "term": "Weight Span vs. Wind Span",
    "std": "ASCE Manual 74 / NESC Rule 252",
    "def": "Wind span is the average of the two adjacent horizontal span lengths supporting transverse wind load; weight span is the horizontal distance between the low points of adjacent catenaries supporting vertical dead and ice load.",
    "ctx": "In hilly terrain, a tower in a valley can experience negative weight span (uplift), requiring hold-down weights or dead-end structures."
  },
  {
    "id": "ext_03",
    "cat": "Line Design",
    "term": "Differential Ice (Unbalanced Longitudinal Load)",
    "std": "ASCE Manual 74 Section 2.4",
    "def": "Longitudinal tension imbalance across a tangent or angle structure caused by unequal ice accumulation or sudden ice shedding on one adjacent span.",
    "ctx": "Can twist lattice crossarms or fail tangent monopoles in cascade; mitigated by designing anti-cascading dead-end structures every 5 to 10 miles."
  },
  {
    "id": "ext_04",
    "cat": "Line Design",
    "term": "Dynamic Line Rating (DLR)",
    "std": "IEEE Std 738 / CIGRE TB 601",
    "def": "Real-time transmission line thermal capacity calculated continuously from field sensors measuring live wind speed/direction, ambient temperature, solar irradiance, conductor temperature, or line tension/sag.",
    "ctx": "Goes beyond FERC 881 Ambient-Adjusted Ratings (AAR) by capturing actual convective wind cooling, frequently unlocking 20%–45% extra transfer capacity."
  },
  {
    "id": "ext_05",
    "cat": "Line Design",
    "term": "Conductor Creep (Permanent Plastic Elongation)",
    "std": "ASCE Manual 74 / IEEE Std 1283",
    "def": "Time-dependent inelastic metallurgical stretching of aluminum strands under sustained everyday mechanical tension and elevated operating temperatures.",
    "ctx": "Increases final conductor sag over a 10–30 year service life. Designers prestretch conductors or apply initial stringing creep compensation offsets."
  },
  {
    "id": "ext_06",
    "cat": "Conductor and Hardware",
    "term": "Surge Impedance Loading (SIL)",
    "std": "EPRI Red Book / IEEE Std 1313",
    "def": "The three-phase power transfer level (SIL = V_LL² / Z_c) at which a transmission line's inductive reactive power absorption exactly equals its shunt capacitive charging generation.",
    "ctx": "Operating near SIL yields a flat voltage profile (~130 MW at 230 kV, ~900 MW at 500 kV). Below SIL lines generate net MVAR; above SIL lines consume reactive power."
  },
  {
    "id": "ext_07",
    "cat": "Conductor and Hardware",
    "term": "ACSR/TW (Trapezoidal-Shaped Wire Conductor)",
    "std": "ASTM B779",
    "def": "Aluminum Conductor Steel-Reinforced constructed with interlocking trapezoidal aluminum wires instead of round strands, achieving ~90%–95% fill factor.",
    "ctx": "Provides either ~10% smaller outer diameter for the same kcmil (lowering wind & ice loads) or up to 25% more aluminum cross-section in the same outer diameter."
  },
  {
    "id": "ext_08",
    "cat": "Conductor and Hardware",
    "term": "ESDD & NSDD (Insulator Pollution Metrics)",
    "std": "IEC 60815-1 / IEEE Std 957",
    "def": "Equivalent Salt Deposit Density (mg NaCl/cm²) measures conductive soluble contamination, while Non-Soluble Deposit Density (mg/cm²) measures inert dust/clay binding moisture on insulator sheds.",
    "ctx": "Field swab testing determines Site Pollution Severity (SPS) class, driving required specific creepage distance (16 to 31 mm/kV) or RTV silicone coating programs."
  },
  {
    "id": "ext_09",
    "cat": "Conductor and Hardware",
    "term": "V-String Insulator Assembly",
    "std": "IEEE Std 951 / ANSI C29",
    "def": "Two suspension insulator strings arranged in a V configuration anchored to a crossarm to restrain lateral conductor blowout swing.",
    "ctx": "Eliminates insulator swing toward tower steel, narrowing phase-to-tower window clearance and reducing required Right-of-Way corridor width on 230–765 kV lines."
  },
  {
    "id": "ext_10",
    "cat": "Conductor and Hardware",
    "term": "Wake-Induced Subspan Oscillation",
    "std": "EPRI Orange Book / CIGRE TB 273",
    "def": "Aerodynamic flutter (1 to 4 Hz) occurring on leeward subconductors in bundled phases caused by turbulent airflow wakes shed from windward subconductors.",
    "ctx": "Can cause subconductor clashing and spacer clamp fatigue; mitigated by asymmetric subspan spacing and elastomeric spacer-dampers."
  },
  {
    "id": "ext_11",
    "cat": "Conductor and Hardware",
    "term": "OPGW Short-Circuit Fault Rating (I²t)",
    "std": "IEEE Std 1138",
    "def": "Thermal energy withstand rating (in kA²·s) of an Optical Ground Wire during single-line-to-ground faults without exceeding aluminum/steel core annealing or optical fiber buffer temperature limits.",
    "ctx": "Undersized OPGW near high-fault-duty substations can melt or sever during line faults; often paired with a second high-conductivity OHGW to split fault return current."
  },
  {
    "id": "ext_12",
    "cat": "Conductor and Hardware",
    "term": "Helical Armor Rods",
    "std": "IEEE Std 664 / EPRI",
    "def": "Preformed spiral aluminum alloy rods wrapped tightly around a conductor at suspension clamp attachment points.",
    "ctx": "Reduces static bending stress, protects outer strands from clamp crushing, shields against power-arc burn, and provides modest aeolian vibration fatigue relief."
  },
  {
    "id": "ext_13",
    "cat": "Conductor and Hardware",
    "term": "Phase Transposition Structure",
    "std": "EPRI Red Book",
    "def": "Specialized transmission structure that cyclically rotates the physical spatial positions of Phases A, B, and C along a long transmission corridor.",
    "ctx": "Balances per-phase inductive reactance and capacitive susceptance on long EHV lines (>50–100 miles), minimizing negative-sequence currents and pipeline induction."
  },
  {
    "id": "ext_14",
    "cat": "Inspection and Assessment",
    "term": "Tubular Steel Pole Slip-Joint Overlap",
    "std": "ASCE 48 / IEEE Std 751",
    "def": "Telescoping friction splice connecting tapered polygonal steel pole sections, requiring minimum overlap of 1.5 times the maximum inside flat-to-flat diameter.",
    "ctx": "Inspectors verify slip-joint jacking marks and weld toe cracking (especially near base plates and handholes) to ensure full moment transfer."
  },
  {
    "id": "ext_15",
    "cat": "Inspection and Assessment",
    "term": "Compression Splice Resistance & IR Hot-Spot",
    "std": "ANSI C119.4 / EPRI",
    "def": "Elevated electrical contact resistance inside an aluminum compression sleeve caused by improper cleaning, missing inhibitor compound, or steel-core centering errors.",
    "ctx": "Infrared thermography detects ΔT > 15°C–30°C anomalies; degraded splices can anneal aluminum strands and drop energized conductors under peak summer loads."
  },
  {
    "id": "ext_16",
    "cat": "Lightning and Grounding",
    "term": "Fall-of-Potential (3-Point) Ground Resistance Test",
    "std": "IEEE Std 80 / IEEE Std 81",
    "def": "Field measurement injecting test current between a grounding electrode and remote current probe while sweeping a voltage probe to identify the 61.8% flat potential plateau.",
    "ctx": "Requires disconnecting overhead ground wires (or using a high-frequency clamp-on tower ground tester) so parallel adjacent tower footings do not skew readings."
  },
  {
    "id": "ext_17",
    "cat": "Lightning and Grounding",
    "term": "Transmission Line Surge Arrester (TLA)",
    "std": "IEEE Std 1243 / IEEE C62.11",
    "def": "Externally gapped (EGLA) or non-gapped (NGLA) metal-oxide varistor arresters installed in parallel with line insulator strings on high-isokeraunic or high-footing-resistance towers.",
    "ctx": "Clamps crossarm overvoltage below string CFO during direct lightning hits, virtually eliminating backflashover outages where rocky soil prevents low footing resistance."
  },
  {
    "id": "ext_18",
    "cat": "Construction and Stringing",
    "term": "Stringing Block Sheave-to-Conductor Diameter Ratio",
    "std": "IEEE Std 524-2016 Section 9",
    "def": "Minimum ratio of stringing traveler root groove diameter to conductor outside diameter required to prevent permanent strand kinking, birdcaging, or core fatigue during tension stringing.",
    "ctx": "IEEE 524 specifies ≥20× conductor diameter for pulling/angle blocks and HTLS conductors (ACSS/ACCC), and ≥14× for minor tangent travelers."
  },
  {
    "id": "ext_19",
    "cat": "Construction and Stringing",
    "term": "Conductor Birdcaging",
    "std": "IEEE Std 524-2016",
    "def": "Permanent outward buckling and separation of outer aluminum strands from the steel or composite core into a cage-like bulge.",
    "ctx": "Caused by excessive bending over undersized stringing sheaves, axial compression during pulling, or sudden tension release; severely weakens the conductor and requires cutting/splicing."
  },
  {
    "id": "ext_20",
    "cat": "Construction and Stringing",
    "term": "Guy Wire Lead-to-Height Ratio",
    "std": "IEEE Std 524 / NESC Section 26",
    "def": "Horizontal distance from the pole base to the ground anchor divided by the vertical height of the guy attachment point.",
    "ctx": "Optimal lead-to-height ratio is ≥ 1.0 (≤45° guy angle). Steep ratios (<0.58 or >60°) multiply guy wire tension and induce dangerous axial buckling compression in the pole."
  },
  {
    "id": "ext_21",
    "cat": "Construction and Stringing",
    "term": "Broms Drilled Pier Lateral Capacity Method",
    "std": "IEEE Std 691 / ASCE Manual 113",
    "def": "Classical geotechnical analytical method predicting ultimate lateral shear and overturning moment resistance of rigid drilled concrete shafts in cohesive clay or granular sand.",
    "ctx": "Used for preliminary transmission monopole and H-frame caisson sizing, neglecting top 1.5·B clay crust resistance and checking safety factor ≥ 2.0 against factored overturning moments."
  },
  {
    "id": "ext_22",
    "cat": "Construction and Stringing",
    "term": "Tension Stringing (Puller-Tensioner Method)",
    "std": "IEEE Std 524-2016 Section 11",
    "def": "Controlled conductor installation method keeping wires suspended off the ground under continuous bullwheel back-tension while pulling through tower-mounted traveler blocks.",
    "ctx": "Prevents aluminum surface abrasion (which triggers EHV corona noise), protects crops/environment, and enables energized crossing over roadways via guard structures."
  },
  {
    "id": "ext_23",
    "cat": "Construction and Stringing",
    "term": "Implosive Compression Splice",
    "std": "IEEE Std 524 / ANSI C119.4",
    "def": "High-energy field splicing method using a precision detonating cord wrapped around an aluminum sleeve to uniformly cold-weld the sleeve onto conductor strands.",
    "ctx": "Produces exceptionally low electrical resistance and uniform 360° compression without heavy hydraulic presses, commonly used on large EHV ACSR/ACSS bundles."
  },
  {
    "id": "ext_24",
    "cat": "Construction and Stringing",
    "term": "Running Ground (Traveling Ground)",
    "std": "IEEE Std 524 / OSHA 1910.269",
    "def": "Spring-loaded conductive roller assembly clamped onto a moving conductor or pulling rope and bonded to a ground grid during stringing operations.",
    "ctx": "Drains dangerous induced AC voltages and static charges when stringing parallel to energized transmission circuits, safeguarding puller/tensioner crews."
  }
];

const FLASHCARDS = [
  {
    "id": "fc_01",
    "term": "Catenary Sag",
    "std": "IEEE Std 738 / ASCE 74",
    "cat": "Line Design",
    "shortDef": "Hyperbolic cosine curve assumed by a flexible overhead cable hanging under distributed weight.",
    "formula": "Sag S = (w \u00b7 L\u00b2) / (8 \u00b7 H) where H is horizontal tension.",
    "context": "Governs line clearance above ground datum under max operating temperature or heavy ice/wind load cases."
  },
  {
    "id": "fc_02",
    "term": "Ruling Span (Equivalent Span)",
    "std": "NESC Section 25 / CIGRE SC22",
    "cat": "Line Design",
    "shortDef": "Hypothetical uniform level span whose tension changes identically to the average span in a dead-end section.",
    "formula": "S_r = \u221a(\u2211S_i\u00b3 / \u2211S_i). Equalizes horizontal tension via suspension insulator swing.",
    "context": "Simplifies line design and sag-tension calculations across varied span lengths between strain towers."
  },
  {
    "id": "fc_03",
    "term": "NESC Rule 232 Ground Clearance",
    "std": "NESC C2-2023 Table 232-1",
    "cat": "Line Design",
    "shortDef": "Mandatory legal vertical clearance of energized phase conductors above ground, roadways, rails, and water.",
    "formula": "Base clearance up to 22 kV + 0.4 in/kV over 22 kV + 3% per 1,000 ft altitude above 3,300 ft.",
    "context": "Ensures safe clearance under maximum operating conductor temperature or extreme ice without wind."
  },
  {
    "id": "fc_04",
    "term": "Blowout Angle & Sway",
    "std": "NESC Rule 234 / ASCE 74",
    "cat": "Line Design",
    "shortDef": "Angular deflection of overhead conductors from vertical under transverse wind pressure.",
    "formula": "\u03b8 = arctan(F_wind / W_vertical). Dictates Right-of-Way boundary clearance.",
    "context": "Evaluated at rest and under blowout sway (typically 6 psf wind) to prevent air flashover to trees or structures."
  },
  {
    "id": "fc_05",
    "term": "FERC Order 881 Ambient-Adjusted Ratings (AAR)",
    "std": "FERC Order 881 / 18 CFR \u00a7 35.28",
    "cat": "Line Design",
    "shortDef": "Federal rule requiring transmission providers to implement hourly ambient-adjusted thermal line ratings.",
    "formula": "Requires hourly AARs evaluated at \u22645\u00b0F (\u22642.8\u00b0C) temperature bins for at least 10 days ahead.",
    "context": "Replaces conservative seasonal static ratings with weather-responsive capacities, unlocking transmission transfer."
  },
  {
    "id": "fc_06",
    "term": "Conductor Emissivity & Solar Absorptivity",
    "std": "IEEE Std 738 Clause 6 / CIGRE TB 601",
    "cat": "Line Design",
    "shortDef": "Radiative heat emission (\u03b5) and solar absorption (\u03b1) coefficients governing steady-state conductor ampacity.",
    "formula": "New shiny aluminum: \u03b5=0.23, \u03b1=0.23. Weathered dark conductor: \u03b5=0.70 to 0.90, \u03b1=0.90.",
    "context": "Weathered conductors emit far more thermal radiation, significantly boosting summer thermal current carrying capacity."
  },
  {
    "id": "fc_07",
    "term": "ISO 9223 Corrosivity Category",
    "std": "ISO 9223 / ISO 9224",
    "cat": "Corrosion",
    "shortDef": "International standard classifying atmospheric corrosivity from C1 (Very Low) to CX (Extreme Offshore).",
    "formula": "Zinc loss ranges from <0.1 \u00b5m/yr (C1) up to >8.4 \u00b5m/yr (CX) in marine/industrial zones.",
    "context": "Directly predicts galvanization life on steel lattice towers, guy anchors, and hardware."
  },
  {
    "id": "fc_08",
    "term": "Zinc Galvanization Consumption",
    "std": "ASTM A123 / ASTM A153",
    "cat": "Corrosion",
    "shortDef": "Sacrificial anodic protection of structural steel by hot-dip zinc coating.",
    "formula": "Typical coating ~85 \u00b5m (~610 g/m\u00b2). Useful life = Coating Thickness \u00f7 ISO Corrosion Rate.",
    "context": "Once sacrificial zinc is consumed, base carbon steel rusts at 10x-50x faster rate, threatening structural collapse."
  },
  {
    "id": "fc_09",
    "term": "Cathodic Protection 850 mV Criterion",
    "std": "NACE SP0169 / ISO 15589",
    "cat": "Corrosion",
    "shortDef": "Electrochemical threshold for full corrosion mitigation of buried steel structures.",
    "formula": "-0.850 V (or -850 mV) DC relative to a saturated copper-copper sulfate (CSE) reference electrode.",
    "context": "Applied to transmission tower grillage footings, guy anchor rods, and buried counterpoise wires."
  },
  {
    "id": "fc_10",
    "term": "Solar-Blind UV Corona Camera",
    "std": "EPRI Assessment Guide / IEEE Std 1829",
    "cat": "Inspection and Assessment",
    "shortDef": "Optical inspection instrument detecting UV-C photon emissions (240-280 nm) from high-voltage electrical corona.",
    "formula": "Detects micro-arcs, broken insulator bells, loose hardware, and contamination in broad daylight.",
    "context": "Solar radiation in the 240-280 nm band is fully absorbed by atmospheric ozone, enabling high-contrast daytime imaging."
  },
  {
    "id": "fc_11",
    "term": "Airborne LiDAR Inspection",
    "std": "NERC FAC-003 / EPRI LiDAR Guide",
    "cat": "Inspection and Assessment",
    "shortDef": "Helicopter or drone laser scanning yielding high-density 3D georeferenced point clouds of transmission corridors.",
    "formula": "Calibrates PLS-CADD wire sag models to within 1-2 cm under actual operating temperatures.",
    "context": "Validates NERC vegetation encroachments, conductor blowouts, and terrain clearance clearances across thousands of miles."
  },
  {
    "id": "fc_12",
    "term": "OSHA 1910.269 Minimum Approach Distance (MAD)",
    "std": "29 CFR \u00a7 1910.269 Table R-6",
    "cat": "Inspection and Assessment",
    "shortDef": "Legally mandated minimum separation distance unqualified or live-line electrical workers must maintain from conductors.",
    "formula": "MAD = Electrical Component (air breakdown) + Ergonomic Inadvertent Movement Buffer (0.61 m / 2 ft).",
    "context": "Adjusted for altitude (>900 m) and max transient overvoltage (T) to protect live-line maintenance crews from flashover."
  },
  {
    "id": "fc_13",
    "term": "Lightning Backflashover",
    "std": "IEEE Std 1243 / CIGRE TB 63",
    "cat": "Lightning and Grounding",
    "shortDef": "Insulation flashover from a grounded steel tower structure back across the insulator string to a phase conductor.",
    "formula": "V_cross = I_stroke \u00b7 R_footing + L \u00b7 (di/dt) - e_coupling \u00b7 V_phase. Triggered when V_cross > CFO.",
    "context": "Occurs when lightning strikes the shield wire or tower top and high footing resistance drives tower potential above string withstand."
  },
  {
    "id": "fc_14",
    "term": "Tower Footing Resistance Target",
    "std": "IEEE Std 80 / IEEE Std 1243",
    "cat": "Lightning and Grounding",
    "shortDef": "Grounding resistance from tower steel foundation to deep remote earth.",
    "formula": "Target < 10 \u03a9 (preferred) or < 15 \u03a9 to prevent lightning backflashovers on EHV transmission lines.",
    "context": "Mitigated by installing buried radial counterpoise copper wires, chemical ground rods, or bentonite slurry."
  },
  {
    "id": "fc_15",
    "term": "Critical Flashover Voltage (CFO / U50)",
    "std": "IEEE Std 1313.1 / IEC 60071-1",
    "cat": "Lightning and Grounding",
    "shortDef": "Peak impulse crest voltage (1.2/50 \u00b5s) at which an insulator string or air gap has a 50% probability of flashover.",
    "formula": "Rule of thumb for standard porcelain bells: ~75-80 kV lightning impulse withstand per 5-3/4\\",
    "context": "Fundamental metric for insulation coordination against lightning strokes and switching surges."
  },
  {
    "id": "fc_16",
    "term": "Dalziel Human Body Tolerance Equation",
    "std": "IEEE Std 80-2013 / Dalziel",
    "cat": "Lightning and Grounding",
    "shortDef": "Empirical physiological formula defining non-fibrillating AC shock current threshold for 99.5% of humans.",
    "formula": "I_b = k / \u221at_s, where k = 0.116 for 50 kg body weight and t_s is shock duration in seconds.",
    "context": "Determines tolerable Step and Touch voltages around energized transmission towers and substation switchyards."
  },
  {
    "id": "fc_17",
    "term": "Aeolian Vibration & Strouhal Frequency",
    "std": "IEEE Std 563 / CIGRE SC22 WG01",
    "cat": "Conductor and Hardware",
    "shortDef": "High-frequency (3 to 120 Hz) low-amplitude vortex shedding standing wave vibration on taut overhead conductors.",
    "formula": "f = (St \u00b7 V) / D, where St \u2248 0.185 (Strouhal number), V is transverse wind velocity, D is diameter.",
    "context": "Causes fatigue strand breakage under suspension clamp mouths; prevented using Stockbridge resonant dampers."
  },
  {
    "id": "fc_18",
    "term": "Conductor Galloping",
    "std": "CIGRE TB 322 / EPRI Galloping Guide",
    "cat": "Conductor and Hardware",
    "shortDef": "Low-frequency (0.1 to 1.0 Hz) high-amplitude aerodynamic instability caused by moderate wind on asymmetric ice-coated conductors.",
    "formula": "Vertical oscillations can span entire sag height, creating Den Hartog torsional instability.",
    "context": "Causes destructive phase-to-phase mid-span faults and crossarm structural failures; mitigated by interphase spacers."
  },
  {
    "id": "fc_19",
    "term": "ACCC & HTLS Conductors",
    "std": "ASTM B987 / CIGRE TB 498",
    "cat": "Conductor and Hardware",
    "shortDef": "High-Temperature Low-Sag conductors using carbon composite or Invar cores with annealed trapezoidal aluminum.",
    "formula": "Continuous operation up to 180\u00b0C (vs 75-90\u00b0C for ACSR) with near-zero thermal sag knee point.",
    "context": "Enables doubling line ampacity on existing towers without costly structure replacements or clearance violations."
  },
  {
    "id": "fc_20",
    "term": "Non-Ceramic Composite Insulator (NCI)",
    "std": "IEC 61109 / IEEE Std 1024",
    "cat": "Conductor and Hardware",
    "shortDef": "Insulator featuring a high-strength fiberglass rod housed in hydrophobic silicone rubber weather sheds.",
    "formula": "Hydrophobic surface transfer prevents continuous moisture film, preventing pollution flashovers.",
    "context": "Weighs ~90% less than porcelain disc strings and resists gunshot vandalism and seismic stresses."
  },
  {
    "id": "fc_21",
    "term": "NERC FAC-003 Minimum Vegetation Clearance Distance (MVCD)",
    "std": "NERC FAC-003-4 Reliability Standard",
    "cat": "Right-of-Way and Environment",
    "shortDef": "Federal reliability clearance between energized overhead line conductors and unpruned vegetation.",
    "formula": "MVCD = Gallet Air Breakdown Distance (cd) + Overvoltage Switching Surge Factor + Wind Sway Allowance.",
    "context": "Zero-tolerance compliance standard; violations causing vegetation-induced flashovers incur fines up to $1M/day."
  },
  {
    "id": "fc_22",
    "term": "FAA 14 CFR Part 77 Obstruction Marking & Lighting",
    "std": "FAA AC 70/7460-1 / 14 CFR Part 77",
    "cat": "Right-of-Way and Environment",
    "shortDef": "Federal aviation rules for structures exceeding 200 ft AGL or intersecting airport imaginary approach slopes.",
    "formula": "Requires alternating aviation orange/white bands (7 equal bands) and red/white beacon lighting.",
    "context": "Requires spherical aerial marker balls (≥36\" diameter) spaced ≤200 ft on long river, highway, or canyon spans."
  },
  {
    "id": "fc_23",
    "term": "Corona Audible Noise & Radio Interference",
    "std": "EPRI Red Book / IEEE Std 430",
    "cat": "Right-of-Way and Environment",
    "shortDef": "Acoustic hiss/crackle and RF interference caused by high surface electric field gradient exceeding air breakdown (30 kV/cm).",
    "formula": "EPRI Heavy Rain Noise: L_50 ≈ 52 to 58 dBA at ROW boundary for 500 kV AC lines.",
    "context": "Mitigated by bundling phase conductors (2, 3, 4+ subconductors) and installing corona grading rings at hardware fittings."
  },
  {
    "id": "fc_24",
    "term": "AC Interference on Collocated Pipelines",
    "std": "NACE SP0177 / IEEE Std 80",
    "cat": "Right-of-Way and Environment",
    "shortDef": "Inductive and conductive voltage coupling from high-voltage AC lines into parallel buried steel pipelines.",
    "formula": "Max touch voltage on above-ground appurtenances ≤ 15 V AC steady state (NACE SP0177).",
    "context": "Mitigated by zinc ribbon counterpoise, solid-state DC decouplers, and deep grounding beds."
  },
  {
    "id": "fc_25",
    "term": "Surge Impedance Loading (SIL)",
    "std": "EPRI Red Book / IEEE Std 1313",
    "cat": "Conductor and Hardware",
    "shortDef": "3-phase power transfer where inductive reactive absorption exactly matches capacitive line charging.",
    "formula": "SIL (MW) = V_LL² / Z_c (~130 MW @ 230 kV single, ~900 MW @ 500 kV tri-bundle).",
    "context": "Provides a flat voltage profile; lines loaded below SIL raise voltage (Ferranti effect) and above SIL depress voltage."
  },
  {
    "id": "fc_26",
    "term": "NESC Rule 250B Heavy Ice & Wind Load",
    "std": "NESC C2-2023 Table 250-1",
    "cat": "Line Design",
    "shortDef": "Combined weather load criteria defining radial glaze ice, transverse wind pressure, and additive constant K.",
    "formula": "Heavy: 0.50\" ice, 4 psf wind, K = 0.30 lb/ft at 0°F; W_ice = 1.2435·t·(d + t).",
    "context": "Paired with Grade B Table 253-1 overload factors (1.50× vertical, 2.50× wind, 1.65× angle tension)."
  },
  {
    "id": "fc_27",
    "term": "Weight Span vs. Wind Span",
    "std": "ASCE Manual 74 / NESC Rule 252",
    "cat": "Line Design",
    "shortDef": "Wind span averages adjacent horizontal spans; weight span measures between adjacent catenary low points.",
    "formula": "Negative weight span = Net Uplift on suspension insulators in deep valleys.",
    "context": "Cold-weather uplift can invert suspension strings unless hold-down weights or dead-end structures are applied."
  },
  {
    "id": "fc_28",
    "term": "ACSR/TW (Trapezoidal Wire Conductor)",
    "std": "ASTM B779",
    "cat": "Conductor and Hardware",
    "shortDef": "Interlocking trapezoidal aluminum strands eliminating void space to achieve ~92%–95% fill factor.",
    "formula": "~10% smaller diameter for equal kcmil, or ~25% more aluminum area in equal diameter.",
    "context": "Reduces ice and wind drag on existing structures during reconductoring upgrades."
  },
  {
    "id": "fc_29",
    "term": "Stringing Block Sheave Diameter Ratio",
    "std": "IEEE Std 524-2016 Section 9",
    "cat": "Construction and Stringing",
    "shortDef": "Minimum traveler groove root diameter relative to conductor OD to prevent birdcaging and strand kinking.",
    "formula": "D_sheave ≥ 20 × d_cond (angle/pulling/HTLS blocks); ≥ 14 × d_cond (minor tangent).",
    "context": "Undersized sheaves permanently deform outer aluminum layers and damage composite cores."
  },
  {
    "id": "fc_30",
    "term": "Guy Wire Lead-to-Height Ratio",
    "std": "NESC Table 253-1 / RUS 1724E-200",
    "cat": "Construction and Stringing",
    "shortDef": "Ratio of horizontal anchor lead distance to vertical guy attachment height on dead-end or angle poles.",
    "formula": "T_guy = H / cos(θ); Axial Pole Compression = H · tan(θ). Target lead/height ≥ 1.0 (θ ≤ 45°).",
    "context": "Steep guy angles (>60°) overload guy strand and induce severe axial column buckling in wood/steel poles."
  },
  {
    "id": "fc_31",
    "term": "Broms Drilled Pier Foundation Method",
    "std": "IEEE Std 691 / ASCE Manual 113",
    "cat": "Construction and Stringing",
    "shortDef": "Geotechnical method calculating ultimate lateral shear and overturning resistance of rigid drilled concrete piers.",
    "formula": "Cohesive clay neglects top 1.5·B crust; Granular sand scales with K_p = tan²(45° + φ/2) and L³.",
    "context": "Provides quick lateral overturning safety factor checks (target SF ≥ 2.0) for steel monopole and dead-end caissons."
  },
  {
    "id": "fc_32",
    "term": "Differential Ice & Anti-Cascading Structures",
    "std": "ASCE Manual 74 / NESC Rule 252",
    "cat": "Line Design",
    "shortDef": "Unbalanced longitudinal wire pull created when ice sheds from one span while remaining intact on the adjacent span.",
    "formula": "Install full-tension dead-end anti-cascading towers every 5–10 miles to arrest progressive domino failures.",
    "context": "Tangent steel poles and H-frames have limited longitudinal bending capacity compared to transverse wind capacity."
  }
];

const QUIZ_QUESTIONS = [
  {
    "id": "q_01",
    "question": "Under NESC Rule 232, how is the ground clearance voltage adder calculated for transmission lines exceeding 22 kV?",
    "std": "NESC C2-2023 Table 232-1",
    "cat": "Line Design",
    "options": [
      "0.4 inches per kV in excess of 22 kV",
      "1.0 inch per kV in excess of 22 kV",
      "0.2 inches per kV in excess of 50 kV",
      "A flat 3.0 feet for all transmission class lines"
    ],
    "correctIndex": 0,
    "explanation": "NESC Rule 232 mandates a base clearance up to 22 kV plus 0.4 inches (0.033 ft) per kV over 22 kV, plus 3% per 1,000 ft above 3,300 ft altitude."
  },
  {
    "id": "q_02",
    "question": "Which federal mandate requires transmission providers to implement hourly Ambient-Adjusted Ratings (AAR) based on forecasted ambient air temperature?",
    "std": "18 CFR § 35.28",
    "cat": "Line Design",
    "options": [
      "NERC CIP-014",
      "FERC Order 881",
      "FERC Order 1000",
      "OSHA 1910.269"
    ],
    "correctIndex": 1,
    "explanation": "FERC Order 881 requires hourly Ambient-Adjusted Ratings (AARs) evaluated at ≤5°F temperature bins and separate daytime/nighttime solar heating."
  },
  {
    "id": "q_03",
    "question": "Why do weathered overhead conductors generally achieve higher steady-state thermal ampacity than brand-new shiny conductors under IEEE Std 738?",
    "std": "IEEE Std 738 Clause 6",
    "cat": "Line Design",
    "options": [
      "DC electrical resistance decreases as aluminum oxidizes",
      "Conductor tensile strength increases over service life",
      "Surface emissivity (ε) increases from ~0.23 up to 0.70–0.90, boosting radiative cooling",
      "Weathered strands absorb less convective wind drag"
    ],
    "correctIndex": 2,
    "explanation": "Oxidation darkens aluminum strands, raising emissivity (ε) from ~0.23 to 0.70–0.90, which substantially increases radiative heat dissipation (q_r ∝ ε)."
  },
  {
    "id": "q_04",
    "question": "According to NACE SP0169, what is the primary polarized cathodic protection potential criterion for protecting buried tower steel?",
    "std": "NACE SP0169 / ISO 15589",
    "cat": "Corrosion",
    "options": [
      "-500 mV DC vs. silver/silver chloride",
      "+850 mV DC vs. saturated calomel",
      "0.00 mV neutral potential",
      "-850 mV DC relative to a saturated Cu/CuSO4 (CSE) reference electrode"
    ],
    "correctIndex": 3,
    "explanation": "A cathodic potential of at least -850 mV (-0.85 V) DC relative to a saturated copper-copper sulfate reference electrode verifies full cathodic protection."
  },
  {
    "id": "q_05",
    "question": "Under IEEE Std 1243, why is maintaining tower footing resistance below 10–15 Ω essential on EHV transmission lines?",
    "std": "IEEE Std 1243 / IEEE Std 80",
    "cat": "Lightning and Grounding",
    "options": [
      "To reduce steady-state 60 Hz load losses",
      "To keep tower crossarm potential below insulator CFO and prevent backflashover",
      "To prevent galvanic zinc corrosion on tower legs",
      "To reduce wet-weather corona audible noise"
    ],
    "correctIndex": 1,
    "explanation": "During a lightning strike to the shield wire or tower top, high footing resistance drives V = I·R above the insulator Critical Flashover Voltage (CFO), triggering backflashover."
  },
  {
    "id": "q_06",
    "question": "What aerodynamic mechanism drives high-frequency (3–120 Hz), low-amplitude conductor strand fatigue adjacent to suspension clamps?",
    "std": "IEEE Std 563 / IEEE Std 664",
    "cat": "Conductor and Hardware",
    "options": [
      "Aeolian vibration caused by alternating Karman vortex shedding",
      "Subconductor wake flutter in twin bundles",
      "Full-span asymmetric ice galloping",
      "Magnetostriction in the galvanized steel core"
    ],
    "correctIndex": 0,
    "explanation": "Light steady laminar winds (1–7 m/s) shed alternating Karman vortices at Strouhal frequency f = 0.185·V/D, mitigated with Stockbridge dampers."
  },
  {
    "id": "q_07",
    "question": "What is the primary operational benefit of HTLS ACCC (Aluminum Conductor Composite Core) over conventional ACSR?",
    "std": "ASTM B987 / CIGRE TB 498",
    "cat": "Conductor and Hardware",
    "options": [
      "Weighs twice as much to resist blowout wind sway",
      "Eliminates the need for vibration dampers on all spans",
      "Operates up to ~180°C continuous with minimal thermal sag elongation",
      "Eliminates corona discharge above 500 kV without bundling"
    ],
    "correctIndex": 2,
    "explanation": "ACCC's carbon-glass composite core has an ultra-low thermal expansion coefficient, allowing near-2× ampacity upgrades without violating ground clearances."
  },
  {
    "id": "q_08",
    "question": "Under FAA 14 CFR Part 77, at what general structure height Above Ground Level (AGL) does FAA obstruction notice become mandatory regardless of airport proximity?",
    "std": "14 CFR Part 77 / AC 70/7460-1M",
    "cat": "Right-of-Way and Environment",
    "options": [
      "100 feet (30.5 m) AGL",
      "150 feet (45.7 m) AGL",
      "350 feet (107 m) AGL",
      "200 feet (61 m) AGL"
    ],
    "correctIndex": 3,
    "explanation": "Any structure exceeding 200 ft AGL—or penetrating airport 100:1 / 50:1 imaginary surfaces—requires FAA Form 7460-1 filing and marking/lighting review."
  },
  {
    "id": "q_09",
    "question": "In OSHA 29 CFR 1910.269, what two components sum to form the Minimum Approach Distance (MAD) for live-line transmission work?",
    "std": "29 CFR § 1910.269 / IEEE Std 516",
    "cat": "Inspection and Assessment",
    "options": [
      "Physical arm reach + step potential radius",
      "Electrical air breakdown distance (D_E) + Inadvertent movement ergonomic buffer (2 ft / 0.61 m)",
      "Mid-span sag depth + blowout sway angle",
      "Arc flash boundary + limited approach boundary"
    ],
    "correctIndex": 1,
    "explanation": "MAD = D_E (altitude- and surge-adjusted electrical air gap) + D_M (2.0 ft / 0.61 m ergonomic allowance for inadvertent worker movement)."
  },
  {
    "id": "q_10",
    "question": "Under NACE SP0177, what is the maximum allowable steady-state AC touch voltage on above-ground metallic appurtenances of a collocated pipeline?",
    "std": "NACE SP0177 / IEEE Std 80",
    "cat": "Right-of-Way and Environment",
    "options": [
      "50 Volts AC",
      "120 Volts AC",
      "15 Volts AC",
      "5 Volts AC"
    ],
    "correctIndex": 2,
    "explanation": "NACE SP0177 limits steady-state AC touch voltage on accessible metallic pipeline structures within a shared corridor to ≤15 V AC."
  },
  {
    "id": "q_11",
    "question": "What are the NESC Rule 250B Heavy Loading District radial glaze ice thickness, wind pressure, and additive constant K?",
    "std": "NESC C2-2023 Table 250-1",
    "cat": "Line Design",
    "options": [
      "0.50 in radial ice, 4.0 psf wind, K = 0.30 lb/ft at 0°F",
      "0.25 in radial ice, 6.0 psf wind, K = 0.20 lb/ft at 15°F",
      "1.00 in radial ice, 9.0 psf wind, K = 0.50 lb/ft at 0°F",
      "0.00 in ice, 9.0 psf wind, K = 0.05 lb/ft at 30°F"
    ],
    "correctIndex": 0,
    "explanation": "NESC Heavy District prescribes 0.50 in radial ice, 4.0 psf wind, 0°F temperature, and K = 0.30 lb/ft."
  },
  {
    "id": "q_12",
    "question": "For a level dead-end section containing spans of unequal length, how is the Ruling Span (S_r) computed?",
    "std": "NESC Section 25 / ASCE 74",
    "cat": "Line Design",
    "options": [
      "Arithmetic mean of all spans: Σ(S_i) / N",
      "Square root of the sum of cubes divided by sum of spans: √[Σ(S_i³) / Σ(S_i)]",
      "Maximum single span multiplied by 0.85",
      "Geometric mean of the shortest and longest spans"
    ],
    "correctIndex": 1,
    "explanation": "Ruling span S_r = √[Σ(S_i³) / Σ(S_i)] accurately weights longer spans because thermal and elastic sag changes scale with span length cubed."
  },
  {
    "id": "q_13",
    "question": "In a transmission structure running angle of θ degrees with horizontal conductor tension H on both sides, what is the transverse angle pull per phase?",
    "std": "ASCE Manual 74 / NESC 252",
    "cat": "Line Design",
    "options": [
      "H · cos(θ)",
      "H · tan(θ)",
      "2 · H · sin(θ / 2)",
      "H · sin(θ)"
    ],
    "correctIndex": 2,
    "explanation": "Vector summation of equal tensions H deflected by angle θ produces a resultant bisecting angle pull of 2·H·sin(θ/2)."
  },
  {
    "id": "q_14",
    "question": "What happens when a valley transmission tower experiences a negative weight span under cold temperature conditions?",
    "std": "ASCE Manual 74",
    "cat": "Line Design",
    "options": [
      "The phase conductor exerts net upward lift (uplift) on the suspension insulator string",
      "The horizontal tension drops to zero",
      "The tower footing resistance doubles",
      "The conductor ampacity decreases by 30%"
    ],
    "correctIndex": 0,
    "explanation": "Negative weight span means the low point of the catenary falls outside the tower, creating uplift that can invert suspension strings unless hold-down weights or dead-end clamps are installed."
  },
  {
    "id": "q_15",
    "question": "What is the Surge Impedance Loading (SIL) relationship for a lossless three-phase overhead transmission line?",
    "std": "EPRI Red Book",
    "cat": "Conductor and Hardware",
    "options": [
      "SIL = V_LL · Z_c",
      "SIL = Z_c / V_LL²",
      "SIL = √3 · V_LL / Z_c",
      "SIL = V_LL² / Z_c"
    ],
    "correctIndex": 3,
    "explanation": "Three-phase SIL (in MW) equals V_LL² (in kV²) divided by characteristic surge impedance Z_c (in Ω)."
  },
  {
    "id": "q_16",
    "question": "How does bundling phase conductors into 2, 3, or 4 subconductors affect EHV line electrical performance?",
    "std": "EPRI Red Book Chapter 3 & 6",
    "cat": "Conductor and Hardware",
    "options": [
      "Increases series inductive reactance and increases corona noise",
      "Lowers surface electric field gradient (reducing corona noise) and lowers inductive reactance (raising SIL)",
      "Doubles surge impedance Z_c and halves charging MVAR",
      "Eliminates the need for shield wires"
    ],
    "correctIndex": 1,
    "explanation": "Bundling expands the effective GMR, lowering X_L, decreasing Z_c (boosting SIL), and drastically cutting surface voltage gradient to suppress rain corona audible noise."
  },
  {
    "id": "q_17",
    "question": "Why is ACSR/TW (Trapezoidal Wire) selected over round-strand ACSR on wind-limited corridors?",
    "std": "ASTM B779",
    "cat": "Conductor and Hardware",
    "options": [
      "It eliminates the steel core completely",
      "It can run continuously at 250°C",
      "Its compact fill factor yields ~10% smaller diameter for the same kcmil, lowering wind & ice loads",
      "It requires zero tension stringing equipment"
    ],
    "correctIndex": 2,
    "explanation": "Trapezoidal strands eliminate interstitial air voids, achieving smaller outer diameter (reducing transverse wind/ice load) for equal aluminum cross-section."
  },
  {
    "id": "q_18",
    "question": "Which IEC 60815 specific creepage distance is typically specified for 'Heavy' industrial or coastal marine pollution zones?",
    "std": "IEC 60815-1",
    "cat": "Conductor and Hardware",
    "options": [
      "16 mm/kV (L-L)",
      "20 mm/kV (L-L)",
      "25 mm/kV (L-L)",
      "10 mm/kV (L-L)"
    ],
    "correctIndex": 2,
    "explanation": "IEC 60815 assigns 16 mm/kV (Light), 20 mm/kV (Medium), 25 mm/kV (Heavy), and 31 mm/kV (Very Heavy) based on maximum system L-L voltage."
  },
  {
    "id": "q_19",
    "question": "Per IEEE Std 524, what is the minimum recommended stringing block sheave root diameter for pulling/angle blocks or HTLS conductors?",
    "std": "IEEE Std 524-2016 Section 9",
    "cat": "Construction and Stringing",
    "options": [
      "20 × conductor outside diameter",
      "8 × conductor outside diameter",
      "10 × conductor outside diameter",
      "35 × conductor outside diameter"
    ],
    "correctIndex": 0,
    "explanation": "IEEE Std 524 recommends a minimum root diameter of 20×d for angle, end-pulling, and HTLS (ACSS/ACCC) blocks to avoid birdcaging and strand fatigue."
  },
  {
    "id": "q_20",
    "question": "Why is a guy wire lead-to-height ratio below 0.58 (guy angle > 60° from horizontal) discouraged on wood or steel dead-end poles?",
    "std": "NESC Table 253-1 / RUS 1724E-200",
    "cat": "Construction and Stringing",
    "options": [
      "It decreases guy tension below minimum preload",
      "It sharply increases guy tension and transfers severe axial down-thrust that can buckle the pole",
      "It increases lightning shielding angle",
      "It violates FAA Part 77 imaginary approach surfaces"
    ],
    "correctIndex": 1,
    "explanation": "Because guy tension scales as 1/cos(θ) and pole vertical thrust scales as tan(θ), steep guy angles (>60°) overload both the anchor strand and pole column buckling capacity."
  },
  {
    "id": "q_21",
    "question": "In Broms' analytical method for a rigid drilled pier in cohesive clay, how is the uppermost soil zone treated?",
    "std": "IEEE Std 691 / ASCE Manual 113",
    "cat": "Construction and Stringing",
    "options": [
      "Soil passive resistance is doubled in the top 3 feet",
      "Only skin friction is considered for overturning",
      "Lateral soil resistance in the top 1.5 × shaft diameter (1.5·B) is neglected",
      "Clay is modeled using a 35° friction angle"
    ],
    "correctIndex": 2,
    "explanation": "Broms' cohesive clay model neglects lateral resistance in the top 1.5·B depth to account for surface desiccation cracking, frost heave, and soil gap formation."
  },
  {
    "id": "q_22",
    "question": "What is the purpose of a 'running ground' (traveling ground) during overhead conductor tension stringing?",
    "std": "IEEE Std 524 / OSHA 1910.269",
    "cat": "Construction and Stringing",
    "options": [
      "To measure tower footing resistance while pulling",
      "To increase bullwheel back-tension automatically",
      "To lubricate aluminum strands passing through sheaves",
      "To safely drain induced AC voltages and static charge on moving wires near energized lines"
    ],
    "correctIndex": 3,
    "explanation": "Running grounds maintain continuous low-impedance bonding between the moving conductor/pulling line and earth to protect stringing crews from electromagnetic/electrostatic induction."
  },
  {
    "id": "q_23",
    "question": "Under ISO 9223 atmospheric corrosivity classification, which category corresponds to severe coastal marine surf or heavy chemical industrial exposure?",
    "std": "ISO 9223 / ASTM A123",
    "cat": "Corrosion",
    "options": [
      "C1 / C2",
      "C5 / CX",
      "C3",
      "Grade B"
    ],
    "correctIndex": 1,
    "explanation": "ISO 9223 classifies C5 (Very High) and CX (Extreme) as harsh coastal/offshore or chemical industrial environments where hot-dip zinc depletes >4.2 µm/yr."
  },
  {
    "id": "q_24",
    "question": "In AC interference corrosion on buried steel (ISO 18086 / NACE SP0106), above what AC current density (i_AC) at a coating holiday does severe accelerated pitting occur?",
    "std": "ISO 18086 / NACE SP0106",
    "cat": "Corrosion",
    "options": [
      "1 A/m²",
      "5 A/m²",
      "30 to 100 A/m²",
      "500 A/m²"
    ],
    "correctIndex": 2,
    "explanation": "ISO 18086 notes AC corrosion risk rises sharply above 30 A/m² and becomes severe above 100 A/m² even when DC cathodic protection meets -850 mV."
  },
  {
    "id": "q_25",
    "question": "During wood pole structural assessment, why does external shell decay reduce remaining bending strength much faster than internal heartwood hollowing of the same thickness?",
    "std": "NESC Rule 261 / ANSI O5.1",
    "cat": "Inspection and Assessment",
    "options": [
      "Section modulus scales with the cube of outer diameter (D³), so outer wood fibers carry the highest bending stress",
      "Heartwood carries 90% of pole bending load",
      "External decay lowers soil resistivity around the pole butt",
      "Internal decay strengthens the outer shell through case hardening"
    ],
    "correctIndex": 0,
    "explanation": "Bending stress is maximized at the outermost perimeter; losing outer diameter reduces section modulus as (D_eff / D_0)³, whereas an inner hollow core removes low-stress wood near the neutral axis."
  },
  {
    "id": "q_26",
    "question": "Which hardware mitigation is most effective for preventing mid-span phase-to-phase clash during severe asymmetric ice galloping?",
    "std": "EPRI Orange Book / CIGRE TB 322",
    "cat": "Inspection and Assessment",
    "options": [
      "Installing smaller Stockbridge vibration dampers",
      "Installing insulated Interphase Spacers (IPS) at 1/3 and 2/3 span points",
      "Painting the conductor matte black",
      "Lowering tower footing resistance below 5 Ω"
    ],
    "correctIndex": 1,
    "explanation": "Interphase spacers physically couple adjacent phases while maintaining electrical insulation, preventing phases from clashing out-of-phase during high-amplitude galloping."
  },
  {
    "id": "q_27",
    "question": "In a Wenner 4-point soil resistivity survey with equal probe spacing 'a' and measured resistance 'R', what is the apparent soil resistivity ρ?",
    "std": "IEEE Std 81",
    "cat": "Lightning and Grounding",
    "options": [
      "ρ = R / (2 · π · a)",
      "ρ = π · a² · R",
      "ρ = 2 · π · a · R",
      "ρ = 4 · π · R / a"
    ],
    "correctIndex": 2,
    "explanation": "IEEE Std 81 defines Wenner apparent soil resistivity as ρ = 2·π·a·R (Ω·m when 'a' is in meters), probing soil roughly to depth 'a'."
  },
  {
    "id": "q_28",
    "question": "Why do overhead transmission lines typically target a negative or low (<15°–20°) lightning shielding angle?",
    "std": "IEEE Std 1243 / Electrogeometric Model",
    "cat": "Lightning and Grounding",
    "options": [
      "To increase phase-to-phase capacitance",
      "To prevent high-current lightning strokes from bypassing the shield wire and striking phase conductors directly",
      "To reduce mechanical wind load on the crossarm",
      "To eliminate the need for tower grounding"
    ],
    "correctIndex": 1,
    "explanation": "Per the Armstrong-Whitehead Electrogeometric Model (EGM), smaller or negative shielding angles narrow the exposed arc on outer phase conductors, driving SFFOR near zero."
  },
  {
    "id": "q_29",
    "question": "Under NERC Reliability Standard FAC-003-4, what equation forms the engineering basis for Table 2 Minimum Vegetation Clearance Distances (MVCD)?",
    "std": "NERC FAC-003-4",
    "cat": "Right-of-Way and Environment",
    "options": [
      "Gallet switching-surge air gap flashover equation with altitude correction",
      "Stefan-Boltzmann blackbody radiation equation",
      "Romanoff underground soil pitting power law",
      "Euler column buckling equation"
    ],
    "correctIndex": 0,
    "explanation": "NERC FAC-003-4 derives its MVCD values from the Gallet air-gap flashover equation using switching surge factor T and IEEE 516 altitude air density correction."
  },
  {
    "id": "q_30",
    "question": "Why does FAA AC 70/7460-1M require 36-inch spherical marker balls on the highest wire of long river or canyon transmission crossings?",
    "std": "FAA AC 70/7460-1M Chapter 12",
    "cat": "Right-of-Way and Environment",
    "options": [
      "To damp aeolian vortex vibration across water spans",
      "To balance phase impedance on long spans",
      "To visually alert low-flying aircraft to thin overhead wires that blend into terrain/water backgrounds",
      "To melt glaze ice off the overhead ground wire"
    ],
    "correctIndex": 2,
    "explanation": "Thin shield wires and OPGW are nearly invisible to low-altitude pilots over waterways and canyons; alternating aviation orange/white/yellow 36\" spheres spaced ≤200 ft provide visual warning."
  }
];

// App State
let currentCategory = "line_design";
let currentTool = "catenary";
let unitSystem = "US"; // US or SI

document.addEventListener("DOMContentLoaded", () => {
  setupCategoryNavigation();
  setupUnitToggle();
  setupThemeToggle();
  setupGlobalSearch();
  renderCurrentView();
});

function setupUnitToggle() {
  const btn = document.getElementById("unitToggleBtn");
  btn.addEventListener("click", () => {
    unitSystem = unitSystem === "US" ? "SI" : "US";
    btn.textContent = `Units: ${unitSystem}`;
    renderCurrentView();
  });
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggleBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    btn.textContent = isLight ? "🌙 Dark" : "☀️ Daylight";
  });
}

window.copyFieldReport = function(title, body, btnEl) {
  const fullText = `=== OTT FIELD ENGINEERING SUMMARY ===\n${title}\n-------------------------------------\n${body}\n-------------------------------------\nGenerated by Overhead Transmission Toolbox`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fullText);
  }
  if (btnEl) {
    const prev = btnEl.textContent;
    btnEl.textContent = "✓ Summary Copied";
    setTimeout(() => { btnEl.textContent = prev; }, 1800);
  }
};

function setupCategoryNavigation() {
  const tabs = document.querySelectorAll(".category-nav .nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategory = tab.dataset.category;
      
      // Default tool for selected category
      const defaults = {
        line_design: "catenary",
        corrosion: "zinc_life",
        inspection: "defect_matrix",
        lightning: "footing_resistance",
        conductor: "conductor_db",
        row_env: "emf_profile",
        construction: "stringing_block",
        glossary: "all",
        study: "all"
      };
      currentTool = defaults[currentCategory] || "catenary";
      renderCurrentView();
    });
  });
}

function setupGlobalSearch() {
  const searchInput = document.getElementById("globalSearchInput");
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (query.length > 0) {
      renderSearchResults(query);
    } else {
      renderCurrentView();
    }
  });
}

const ALL_WEB_TOOLS = [
  { cat: "line_design", id: "catenary", label: "Catenary Sag & Tension", kw: "sag tension catenary clearance ieee 738" },
  { cat: "line_design", id: "nesc_loading", label: "NESC 250 Ice/Wind & Running Angle", kw: "nesc 250b heavy ice wind angle grade b" },
  { cat: "line_design", id: "ruling_span", label: "Ruling Span Calculator", kw: "ruling equivalent span dead end" },
  { cat: "line_design", id: "blowout", label: "Blowout & Sway Simulator", kw: "wind blowout sway swing horizontal displacement" },
  { cat: "line_design", id: "ampacity", label: "IEEE 738 Thermal Ampacity", kw: "ampacity ieee 738 thermal heat balance mva" },
  { cat: "line_design", id: "ferc_aar", label: "FERC Order 881 AAR", kw: "ferc 881 aar ambient adjusted rating hourly solar" },
  { cat: "line_design", id: "emissivity", label: "Emissivity & Solar Absorptivity", kw: "emissivity absorptivity surface weathering coated" },
  { cat: "line_design", id: "nesc_clearance", label: "NESC Rule 232 Ground Clearance", kw: "nesc 232 road highway railroad clearance altitude" },
  { cat: "corrosion", id: "zinc_life", label: "Zinc Galvanizing Life (ISO 9223)", kw: "zinc galvanizing iso 9223 corrosion" },
  { cat: "corrosion", id: "soil_anchor", label: "Soil Anchor Corrosion", kw: "soil anchor romanoff pitting" },
  { cat: "corrosion", id: "ac_corrosion", label: "AC Interference Corrosion", kw: "ac corrosion holiday nace iso 18086" },
  { cat: "corrosion", id: "cp_anode", label: "Cathodic Protection Anode", kw: "cathodic protection anode magnesium zinc" },
  { cat: "inspection", id: "defect_matrix", label: "Defect Priority Matrix", kw: "defect priority dsi inspection matrix" },
  { cat: "inspection", id: "wood_pole", label: "Wood Pole Remaining Strength", kw: "wood pole shell decay hollow ansi o5.1" },
  { cat: "inspection", id: "lattice_buckling", label: "Lattice Member Buckling", kw: "lattice steel tower buckling asce 10" },
  { cat: "inspection", id: "galloping", label: "Galloping Ellipse & Phase Clash", kw: "galloping ellipse ice phase clash spacer" },
  { cat: "inspection", id: "osha_mad", label: "OSHA 1910.269 Live-Line MAD", kw: "osha 1910.269 mad minimum approach distance ieee 516" },
  { cat: "lightning", id: "footing_resistance", label: "Tower Footing Grounding", kw: "footing resistance counterpoise ground rod" },
  { cat: "lightning", id: "shielding_angle", label: "Lightning Shielding Angle", kw: "shielding angle sffor egm rolling sphere" },
  { cat: "lightning", id: "backflashover", label: "Backflashover Rate (BFOR)", kw: "backflashover cfo lightning outage" },
  { cat: "lightning", id: "wenner_test", label: "Wenner 4-Pin Soil Resistivity", kw: "wenner soil resistivity ieee 81" },
  { cat: "conductor", id: "conductor_db", label: "Conductor Reference Database (67)", kw: "conductor database acsr acss accc accr aaac aac tw ohgw opgw drake hawk" },
  { cat: "conductor", id: "line_impedance", label: "3-Phase Line Impedance & SIL", kw: "impedance sil surge impedance loading reactance charging mvar" },
  { cat: "conductor", id: "aeolian_vibration", label: "Aeolian Damper Placement", kw: "aeolian vibration stockbridge damper strouhal" },
  { cat: "conductor", id: "insulator_string", label: "Insulator String Creepage", kw: "insulator creepage iec 60815 discs bells" },
  { cat: "row_env", id: "emf_profile", label: "EMF Ground-Level Profiler", kw: "emf electric magnetic field icnirp ieee 644" },
  { cat: "row_env", id: "row_width", label: "ROW Corridor Width (NESC 234)", kw: "row right of way corridor width nesc 234" },
  { cat: "row_env", id: "nerc_mvcd", label: "NERC FAC-003-4 MVCD Vegetation", kw: "nerc fac 003 mvcd vegetation gallet tree" },
  { cat: "row_env", id: "faa_obstruction", label: "FAA Part 77 Tower Marking & Lighting", kw: "faa part 77 obstruction aviation marking spheres balls beacon" },
  { cat: "row_env", id: "corona_noise", label: "Corona & Audible Noise", kw: "corona noise radio interference epri" },
  { cat: "construction", id: "stringing_block", label: "Stringing Block Load (IEEE 524)", kw: "stringing block sheave traveler pulling ieee 524 birdcaging" },
  { cat: "construction", id: "guy_anchor", label: "Guy Wire Tension & Anchor Sizing", kw: "guy wire anchor ehs strand pole compression lead height" },
  { cat: "construction", id: "drilled_pier", label: "Drilled Pier / Caisson (Broms)", kw: "drilled pier caisson foundation broms clay sand ieee 691" }
];

function renderCurrentView() {
  const contentArea = document.getElementById("contentArea");
  if (currentCategory === "glossary") {
    renderGlossaryView(contentArea);
    return;
  }
  if (currentCategory === "study") {
    renderStudyView(contentArea);
    return;
  }

  // Render Category Sub-tabs & Workspace
  const categoryConfig = {
    line_design: {
      title: "Line Design",
      desc: "Catenary sag, NESC 250/232, FERC Order 881 AAR, emissivity, ruling span, blowout & IEEE 738 ampacity",
      tools: [
        { id: "catenary", label: "Catenary Sag" },
        { id: "nesc_loading", label: "NESC 250 Ice/Wind" },
        { id: "ruling_span", label: "Ruling Span" },
        { id: "blowout", label: "Blowout & Sway" },
        { id: "ampacity", label: "IEEE 738 Ampacity" },
        { id: "ferc_aar", label: "FERC Order 881 AAR" },
        { id: "emissivity", label: "Emissivity" },
        { id: "nesc_clearance", label: "NESC 232 Clearance" }
      ]
    },
    corrosion: {
      title: "Corrosion Engineering",
      desc: "Atmospheric zinc loss, soil anchors & AC interference",
      tools: [
        { id: "zinc_life", label: "Zinc Galvanizing" },
        { id: "soil_anchor", label: "Soil Anchor Loss" },
        { id: "ac_corrosion", label: "AC Interference" },
        { id: "cp_anode", label: "Cathodic Protection" }
      ]
    },
    inspection: {
      title: "Inspection & Assessment",
      desc: "Defect priority matrix, pole sounding, lattice buckling, galloping ellipses & OSHA 1910.269 MAD",
      tools: [
        { id: "defect_matrix", label: "Defect Priority Matrix" },
        { id: "wood_pole", label: "Wood Pole Shell" },
        { id: "lattice_buckling", label: "Lattice Buckling" },
        { id: "galloping", label: "Galloping Ellipse" },
        { id: "osha_mad", label: "OSHA 1910.269 MAD" }
      ]
    },
    lightning: {
      title: "Lightning & Grounding",
      desc: "Footing impedance, shielding failure & backflashover",
      tools: [
        { id: "footing_resistance", label: "Footing Grounding" },
        { id: "shielding_angle", label: "Shielding Angle" },
        { id: "backflashover", label: "Backflashover Rate" },
        { id: "wenner_test", label: "Wenner 4-Pin Test" }
      ]
    },
    conductor: {
      title: "Conductor & Hardware",
      desc: `${CONDUCTORS.length}-conductor ACSR/TW/ACSS/AAAC/AAC/ACCC/OHGW/OPGW database, 3-phase SIL impedance, dampers & creepage`,
      tools: [
        { id: "conductor_db", label: `Conductor DB (${CONDUCTORS.length})` },
        { id: "line_impedance", label: "Impedance & SIL" },
        { id: "aeolian_vibration", label: "Aeolian Damper" },
        { id: "insulator_string", label: "Insulator Creepage" }
      ]
    },
    row_env: {
      title: "Right-of-Way & Environment",
      desc: "Ground EMF profiler, NESC 234 ROW width, NERC FAC-003 MVCD, FAA Part 77 marking & corona noise",
      tools: [
        { id: "emf_profile", label: "EMF Profiler" },
        { id: "row_width", label: "ROW Corridor Width" },
        { id: "nerc_mvcd", label: "NERC FAC-003 MVCD" },
        { id: "faa_obstruction", label: "FAA Tower Marking" },
        { id: "corona_noise", label: "Corona & Noise" }
      ]
    },
    construction: {
      title: "Construction & Stringing",
      desc: "IEEE 524 stringing block loads, NESC Grade B guy & anchor sizing, and Broms drilled pier foundations",
      tools: [
        { id: "stringing_block", label: "Stringing Block (IEEE 524)" },
        { id: "guy_anchor", label: "Guy & Anchor Sizing" },
        { id: "drilled_pier", label: "Drilled Pier (Broms)" }
      ]
    }
  }[currentCategory];

  let html = `
    <div class="category-hero">
      <div class="hero-info">
        <h2>${categoryConfig.title}</h2>
        <p>${categoryConfig.desc}</p>
      </div>
    </div>
    <div class="sub-nav">
      ${categoryConfig.tools.map(t => `
        <button class="sub-tab-btn ${currentTool === t.id ? 'active' : ''}" onclick="selectSubTool('${t.id}')">
          ${t.label}
        </button>
      `).join('')}
    </div>
    <div id="toolWorkspace"></div>
  `;

  contentArea.innerHTML = html;
  renderToolWorkspace(document.getElementById("toolWorkspace"));
}

window.selectSubTool = function(toolId) {
  currentTool = toolId;
  const subBtns = document.querySelectorAll(".sub-tab-btn");
  subBtns.forEach(btn => btn.classList.remove("active"));
  const activeBtn = Array.from(subBtns).find(b => b.getAttribute("onclick")?.includes(`'${toolId}'`));
  if (activeBtn) activeBtn.classList.add("active");
  renderToolWorkspace(document.getElementById("toolWorkspace"));
};

function renderToolWorkspace(container) {
  if (currentTool === "catenary") renderCatenaryTool(container);
  else if (currentTool === "nesc_loading") renderNescLoadingTool(container);
  else if (currentTool === "ruling_span") renderRulingSpanTool(container);
  else if (currentTool === "blowout") renderBlowoutTool(container);
  else if (currentTool === "ampacity") renderAmpacityTool(container);
  else if (currentTool === "ferc_aar") renderFercAarTool(container);
  else if (currentTool === "emissivity") renderEmissivityTool(container);
  else if (currentTool === "nesc_clearance") renderNescClearanceTool(container);
  else if (currentTool === "zinc_life") renderZincLifeTool(container);
  else if (currentTool === "soil_anchor") renderSoilAnchorTool(container);
  else if (currentTool === "ac_corrosion") renderAcCorrosionTool(container);
  else if (currentTool === "cp_anode") renderCpAnodeTool(container);
  else if (currentTool === "defect_matrix") renderDefectMatrixTool(container);
  else if (currentTool === "wood_pole") renderWoodPoleTool(container);
  else if (currentTool === "lattice_buckling") renderLatticeBucklingTool(container);
  else if (currentTool === "galloping") renderGallopingEllipseTool(container);
  else if (currentTool === "osha_mad") renderOshaMadTool(container);
  else if (currentTool === "footing_resistance") renderFootingTool(container);
  else if (currentTool === "shielding_angle") renderShieldingTool(container);
  else if (currentTool === "backflashover") renderBackflashoverTool(container);
  else if (currentTool === "wenner_test") renderWennerTool(container);
  else if (currentTool === "conductor_db") renderConductorDbTool(container);
  else if (currentTool === "line_impedance") renderLineImpedanceSilTool(container);
  else if (currentTool === "aeolian_vibration") renderAeolianTool(container);
  else if (currentTool === "insulator_string") renderInsulatorTool(container);
  else if (currentTool === "emf_profile") renderEmfTool(container);
  else if (currentTool === "row_width") renderRowWidthTool(container);
  else if (currentTool === "nerc_mvcd") renderNercMvcdTool(container);
  else if (currentTool === "faa_obstruction") renderFaaObstructionTool(container);
  else if (currentTool === "corona_noise") renderCoronaTool(container);
  else if (currentTool === "stringing_block") renderStringingBlockTool(container);
  else if (currentTool === "guy_anchor") renderGuyAnchorTool(container);
  else if (currentTool === "drilled_pier") renderDrilledPierTool(container);
}

// ======================== TOOL IMPLEMENTATIONS ========================

// 1. Catenary Sag Tool
function renderCatenaryTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Catenary Inputs</h3>
        <p class="panel-desc">Level span catenary equations per IEEE Std 738 & NESC</p>
        <div class="canvas-wrapper">
          <canvas id="catenaryCanvas"></canvas>
        </div>
        <div class="form-group">
          <label>Span Length</label>
          <div class="input-with-unit">
            <input type="number" id="catSpan" value="800">
            <span class="input-unit">ft</span>
          </div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('catSpan', 400)">400 ft</span>
            <span class="preset-chip" onclick="setVal('catSpan', 800)">800 ft</span>
            <span class="preset-chip" onclick="setVal('catSpan', 1200)">1200 ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Quick-Load Conductor Preset (${CONDUCTORS.length} types)</label>
          <select id="catCondPreset">${conductorSelectOptionsHtml("Drake", false)}</select>
        </div>
        <div class="form-group">
          <label>Conductor Weight (w)</label>
          <div class="input-with-unit">
            <input type="number" id="catWeight" value="1.094" step="0.001">
            <span class="input-unit">lb/ft</span>
          </div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('catWeight', 1.094)">Drake (1.094)</span>
            <span class="preset-chip" onclick="setVal('catWeight', 0.655)">Hawk (0.655)</span>
          </div>
        </div>
        <div class="form-group">
          <label>Horizontal Tension (H)</label>
          <div class="input-with-unit">
            <input type="number" id="catTension" value="6300">
            <span class="input-unit">lbf</span>
          </div>
        </div>
        <div class="form-group">
          <label>Attachment Height above Datum</label>
          <div class="input-with-unit">
            <input type="number" id="catHeight" value="65">
            <span class="input-unit">ft</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Analysis Results</h3>
        <p class="panel-desc">Calculated mid-span sag, clearance, and tension</p>
        <div class="metric-box">
          <div class="metric-header">
            <span>Mid-Span Sag (S)</span>
            <span class="metric-standard">S = C·[cosh(L/2C) - 1]</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="catResSag">--</span>
            <span class="metric-unit">ft</span>
          </div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Ground Clearance at Mid-Span</span>
            <span class="metric-standard">NESC Table 232-1</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="catResClearance">--</span>
            <span class="metric-unit">ft</span>
          </div>
          <div id="catClearanceBadge"></div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Max Tension at Support</span>
            <span class="metric-standard">T = H + w·S</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="catResMaxTension">--</span>
            <span class="metric-unit">lbf</span>
          </div>
          <div class="status-badge pass" id="catTensionPctBadge">Tension: 20% RBS</div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Catenary Constant (C = H / w)</span>
            <span class="metric-standard">Curvature</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="catResC">--</span>
            <span class="metric-unit">ft</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const calculate = () => {
    const span = parseFloat(document.getElementById("catSpan").value) || 800;
    const w = parseFloat(document.getElementById("catWeight").value) || 1.094;
    const h = parseFloat(document.getElementById("catTension").value) || 6300;
    const height = parseFloat(document.getElementById("catHeight").value) || 65;

    const c = h / w;
    const sag = c * (Math.cosh(span / (2 * c)) - 1);
    const maxT = h + (w * sag);
    const clearance = Math.max(0, height - sag);
    const pctRbs = (maxT / 31500) * 100;

    document.getElementById("catResSag").textContent = sag.toFixed(2);
    document.getElementById("catResClearance").textContent = clearance.toFixed(2);
    document.getElementById("catResMaxTension").textContent = Math.round(maxT);
    document.getElementById("catResC").textContent = c.toFixed(1);

    const clBadge = document.getElementById("catClearanceBadge");
    if (clearance >= 25) {
      clBadge.innerHTML = `<span class="status-badge pass">Passes NESC Grade B standard clearance (>25 ft)</span>`;
    } else {
      clBadge.innerHTML = `<span class="status-badge alert">Warning: Clearance below 25 ft threshold</span>`;
    }

    drawCatenaryCanvas(span, sag, clearance);
  };

  document.getElementById("catCondPreset").addEventListener("change", (e) => {
    const c = CONDUCTORS[parseInt(e.target.value)];
    if (c) {
      document.getElementById("catWeight").value = c.wtLbFt;
      document.getElementById("catTension").value = Math.round(c.rbsLbf * 0.20);
      calculate();
    }
  });
  ["catSpan", "catWeight", "catTension", "catHeight"].forEach(id => {
    document.getElementById(id).addEventListener("input", calculate);
  });
  calculate();
}

function drawCatenaryCanvas(span, sag, clearance) {
  const canvas = document.getElementById("catenaryCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width = canvas.parentElement.clientWidth;
  const h = canvas.height = 180;

  ctx.clearRect(0, 0, w, h);
  const groundY = h - 25;
  const tL = 35;
  const tR = w - 35;
  const tHeight = h - 60;
  const attachY = groundY - tHeight;

  // Ground line
  ctx.strokeStyle = "#415a77";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(w, groundY);
  ctx.stroke();

  // Towers
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(tL, groundY); ctx.lineTo(tL, attachY);
  ctx.moveTo(tR, groundY); ctx.lineTo(tR, attachY);
  ctx.stroke();

  // Catenary Curve
  const sagPx = Math.min(tHeight - 20, tHeight * 0.6);
  const midX = (tL + tR) / 2;
  const midY = attachY + sagPx;

  ctx.strokeStyle = "#009cde";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    const px = tL + (tR - tL) * t;
    const normX = (px - midX) / ((tR - tL) / 2);
    const py = midY - sagPx * (1 - normX * normX);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Labels
  ctx.fillStyle = "#38bdf8";
  ctx.font = "11px monospace";
  ctx.fillText(`Sag: ${sag.toFixed(1)} ft`, midX - 35, midY - 6);
  ctx.fillStyle = "#10b981";
  ctx.fillText(`Clearance: ${clearance.toFixed(1)} ft`, midX - 45, groundY - 6);
}

// 2. Ruling Span Tool
function renderRulingSpanTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Ruling Span Calculator</h3>
        <p class="panel-desc">Equivalent single span for dead-end section tension equilibrium</p>
        <div class="form-group">
          <label>Spans in Dead-End Section (ft, comma-separated)</label>
          <input type="text" id="rulingSpansInput" value="650, 800, 920, 750, 840, 1100">
          <div class="presets">
            <span class="preset-chip" onclick="setVal('rulingSpansInput', '500, 600, 750, 700, 550')">Suburban</span>
            <span class="preset-chip" onclick="setVal('rulingSpansInput', '800, 950, 1100, 1300, 900')">Mountain Section</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Results</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Ruling Span (S_r)</span>
            <span class="metric-standard">S_r = √[Σ(S³) / Σ(S)]</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="rulingResSpan">--</span>
            <span class="metric-unit">ft</span>
          </div>
          <div class="status-badge pass" id="rulingSectionInfo">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const raw = document.getElementById("rulingSpansInput").value;
    const spans = raw.split(",").map(s => parseFloat(s.trim())).filter(n => !isNaN(n) && n > 0);
    if (!spans.length) return;
    const sumCubes = spans.reduce((acc, s) => acc + Math.pow(s, 3), 0);
    const sumSpans = spans.reduce((acc, s) => acc + s, 0);
    const sr = Math.sqrt(sumCubes / sumSpans);

    document.getElementById("rulingResSpan").textContent = sr.toFixed(1);
    document.getElementById("rulingSectionInfo").textContent = `${spans.length} spans • Total length: ${Math.round(sumSpans)} ft`;
  };

  document.getElementById("rulingSpansInput").addEventListener("input", calc);
  calc();
}

// 3. Blowout Tool
function renderBlowoutTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Wind Blowout & Sway Simulator</h3>
        <p class="panel-desc">Calculates transverse conductor swing angle and lateral displacement</p>
        <div class="form-group">
          <label>Quick-Load Conductor Preset (${CONDUCTORS.length} types)</label>
          <select id="blowCondPreset">${conductorSelectOptionsHtml("Drake", false)}</select>
        </div>
        <div class="form-group">
          <label>Conductor Diameter (d)</label>
          <div class="input-with-unit">
            <input type="number" id="blowDiam" value="1.108" step="0.01">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>Linear Weight (w)</label>
          <div class="input-with-unit">
            <input type="number" id="blowWt" value="1.094" step="0.01">
            <span class="input-unit">lb/ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Transverse Wind Speed</label>
          <div class="input-with-unit">
            <input type="number" id="blowWind" value="60">
            <span class="input-unit">mph</span>
          </div>
        </div>
        <div class="form-group">
          <label>Mid-Span Sag at Wind Temp</label>
          <div class="input-with-unit">
            <input type="number" id="blowSag" value="22">
            <span class="input-unit">ft</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Blowout Results</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Blowout Angle (θ)</span>
            <span class="metric-standard">θ = arctan(F_wind / W_vert)</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="blowResAngle">--</span>
            <span class="metric-unit">deg</span>
          </div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Horizontal Displacement</span>
            <span class="metric-standard">Displacement = Sag · sin(θ)</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="blowResDisp">--</span>
            <span class="metric-unit">ft</span>
          </div>
          <div class="status-badge pass" id="blowRowBadge">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const d = parseFloat(document.getElementById("blowDiam").value) || 1.108;
    const w = parseFloat(document.getElementById("blowWt").value) || 1.094;
    const v = parseFloat(document.getElementById("blowWind").value) || 60;
    const sag = parseFloat(document.getElementById("blowSag").value) || 22;

    const windPressPsf = 0.00256 * Math.pow(v, 2);
    const windForce = windPressPsf * (d / 12.0);
    const angleRad = Math.atan2(windForce, w);
    const angleDeg = angleRad * (180 / Math.PI);
    const disp = sag * Math.sin(angleRad);

    document.getElementById("blowResAngle").textContent = angleDeg.toFixed(1);
    document.getElementById("blowResDisp").textContent = disp.toFixed(2);
    document.getElementById("blowRowBadge").textContent = `Recommended corridor margin: at least ${(disp + 10).toFixed(1)} ft`;
  };

  document.getElementById("blowCondPreset").addEventListener("change", (e) => {
    const c = CONDUCTORS[parseInt(e.target.value)];
    if (c) {
      document.getElementById("blowDiam").value = c.diamIn;
      document.getElementById("blowWt").value = c.wtLbFt;
      calc();
    }
  });
  ["blowDiam", "blowWt", "blowWind", "blowSag"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 4. IEEE 738 Ampacity Tool
function renderAmpacityTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>IEEE Std 738 Thermal Ampacity</h3>
        <p class="panel-desc">Steady-state heat balance across all ${CONDUCTORS.length} standard overhead conductors</p>
        <div class="form-group">
          <label>Conductor Selection</label>
          <select id="ampCond">${conductorSelectOptionsHtml("Drake", true)}</select>
        </div>
        <div class="form-group">
          <label>Max Conductor Operating Temp</label>
          <div class="input-with-unit">
            <input type="number" id="ampTc" value="75">
            <span class="input-unit">°C</span>
          </div>
        </div>
        <div class="form-group">
          <label>Ambient Temperature</label>
          <div class="input-with-unit">
            <input type="number" id="ampTa" value="35">
            <span class="input-unit">°C</span>
          </div>
        </div>
        <div class="form-group">
          <label>Perpendicular Wind Speed</label>
          <div class="input-with-unit">
            <input type="number" id="ampWind" value="0.61" step="0.1">
            <span class="input-unit">m/s</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Ampacity Ratings</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Allowable Current</span>
            <span class="metric-standard">IEEE 738 Heat Balance</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="ampResAmps">--</span>
            <span class="metric-unit">Amperes</span>
          </div>
          <div class="status-badge pass" id="ampResMva">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const c = CONDUCTORS[parseInt(document.getElementById("ampCond").value)] || CONDUCTORS[1];
    const tc = parseFloat(document.getElementById("ampTc").value) || 75;
    const ta = parseFloat(document.getElementById("ampTa").value) || 35;
    const v = parseFloat(document.getElementById("ampWind").value) || 0.61;
    const dMeters = (c.diamIn * 25.4) / 1000.0;
    const deltaT = Math.max(1, tc - ta);
    const r75OhmPerKm = c.r75 / 1.60934;
    const rPerMeter = (r75OhmPerKm * (1 + 0.00403 * (tc - 75))) / 1000.0;

    const reynolds = (dMeters * v * 1.2) / 1.81e-5;
    const qc = (1.01 + 0.371 * Math.pow(reynolds, 0.52)) * 0.0242 * deltaT;
    const qr = Math.PI * dMeters * 0.8 * 5.67e-8 * (Math.pow(tc + 273.15, 4) - Math.pow(ta + 273.15, 4));
    const qs = 0.8 * 1000 * dMeters;

    const net = Math.max(0, qc + qr - qs);
    const amps = Math.sqrt(net / Math.max(1e-6, rPerMeter));
    const mva230 = (Math.sqrt(3) * 230 * amps) / 1000;

    document.getElementById("ampResAmps").textContent = Math.round(amps);
    document.getElementById("ampResMva").textContent = `${c.codeWord} (${c.type}) • 230 kV 3-Phase: ${mva230.toFixed(1)} MVA`;
  };

  document.getElementById("ampCond").addEventListener("change", (e) => {
    const c = CONDUCTORS[parseInt(e.target.value)];
    if (c && c.maxTempC) document.getElementById("ampTc").value = c.maxTempC;
    calc();
  });
  ["ampTc", "ampTa", "ampWind"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 5. Corrosion: Zinc Life
function renderZincLifeTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Galvanizing Life Estimator</h3>
        <p class="panel-desc">Hot-dip zinc coating depletion per ISO 9223 / ASTM A123</p>
        <div class="form-group">
          <label>Zinc Coating Thickness</label>
          <div class="input-with-unit">
            <input type="number" id="zincThickness" value="85">
            <span class="input-unit">µm</span>
          </div>
        </div>
        <div class="form-group">
          <label>ISO 9223 Corrosivity Category</label>
          <select id="zincCategory">
            <option value="0.1">C1 - Very Low (0.1 µm/yr)</option>
            <option value="0.5">C2 - Low (0.5 µm/yr)</option>
            <option value="1.5" selected>C3 - Medium (1.5 µm/yr)</option>
            <option value="3.0">C4 - High (3.0 µm/yr)</option>
            <option value="6.0">C5 - Very High (6.0 µm/yr)</option>
            <option value="15.0">CX - Extreme Offshore (15.0 µm/yr)</option>
          </select>
        </div>
      </div>
      <div class="panel">
        <h3>Lifespan Projection</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Years to Steel Exposure</span>
            <span class="metric-standard">ISO 9223 Model</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="zincResYears">--</span>
            <span class="metric-unit">Years</span>
          </div>
          <div class="status-badge pass" id="zincResRec">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const thick = parseFloat(document.getElementById("zincThickness").value) || 85;
    const rate = parseFloat(document.getElementById("zincCategory").value) || 1.5;
    const years = thick / rate;

    document.getElementById("zincResYears").textContent = years.toFixed(1);
    const badge = document.getElementById("zincResRec");
    if (years > 30) {
      badge.className = "status-badge pass";
      badge.textContent = "Long-term coating integrity verified. Standard 10-year patrol.";
    } else if (years > 15) {
      badge.className = "status-badge warn";
      badge.textContent = "Moderate lifespan. Schedule dry film thickness (DFT) check at year 15.";
    } else {
      badge.className = "status-badge alert";
      badge.textContent = "Rapid depletion. Barrier paint overcoat or metallizing required.";
    }
  };

  document.getElementById("zincThickness").addEventListener("input", calc);
  document.getElementById("zincCategory").addEventListener("change", calc);
  calc();
}

// 6. Soil Anchor Loss
function renderSoilAnchorTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Soil Anchor Loss (Romanoff)</h3>
        <p class="panel-desc">Underground pitting model for buried guy anchor rods & grillages</p>
        <div class="form-group">
          <label>Anchor Rod Initial Diameter</label>
          <div class="input-with-unit">
            <input type="number" id="anchorDiam" value="1.0" step="0.1">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>Soil Resistivity</label>
          <div class="input-with-unit">
            <input type="number" id="anchorRes" value="35">
            <span class="input-unit">Ω·m</span>
          </div>
        </div>
        <div class="form-group">
          <label>Years in Service</label>
          <div class="input-with-unit">
            <input type="number" id="anchorYears" value="40">
            <span class="input-unit">years</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Degradation Analysis</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Remaining Diameter</span>
            <span class="metric-standard">P = k·t^0.55</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="anchorResRemDiam">--</span>
            <span class="metric-unit">in</span>
          </div>
          <div class="status-badge pass" id="anchorResAreaPct">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const diam = parseFloat(document.getElementById("anchorDiam").value) || 1.0;
    const res = parseFloat(document.getElementById("anchorRes").value) || 35;
    const yrs = parseFloat(document.getElementById("anchorYears").value) || 40;

    const baseK = res < 15 ? 8.0 : res < 30 ? 5.5 : res < 60 ? 3.5 : 1.5;
    const penMils = baseK * Math.pow(Math.max(0, yrs - 15), 0.55) * 12.0;
    const penIn = penMils / 1000.0;
    const rRem = Math.max(0.05, (diam / 2.0) - penIn);
    const remDiam = rRem * 2.0;
    const areaPct = Math.pow(remDiam / diam, 2) * 100;

    document.getElementById("anchorResRemDiam").textContent = remDiam.toFixed(2);
    const badge = document.getElementById("anchorResAreaPct");
    badge.textContent = `Remaining Steel Area: ${areaPct.toFixed(1)}%`;
    badge.className = areaPct > 65 ? "status-badge pass" : "status-badge alert";
  };

  ["anchorDiam", "anchorRes", "anchorYears"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 7. AC Corrosion Tool
function renderAcCorrosionTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>AC Interference & Corrosion Risk</h3>
        <p class="panel-desc">AC discharge current density per ISO 18086 / NACE SP0106</p>
        <div class="form-group">
          <label>Induced AC Voltage</label>
          <div class="input-with-unit">
            <input type="number" id="acVolt" value="18">
            <span class="input-unit">V_ac</span>
          </div>
        </div>
        <div class="form-group">
          <label>Soil Resistivity</label>
          <div class="input-with-unit">
            <input type="number" id="acSoil" value="40">
            <span class="input-unit">Ω·m</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Risk Classification</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>AC Current Density (J_ac)</span>
            <span class="metric-standard">J_ac = (8·V)/(π·ρ·d)</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="acResJac">--</span>
            <span class="metric-unit">A/m²</span>
          </div>
          <div class="status-badge warn" id="acResBadge">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const v = parseFloat(document.getElementById("acVolt").value) || 18;
    const rho = parseFloat(document.getElementById("acSoil").value) || 40;
    const d = 0.01128; // 1 cm2 holiday
    const jAc = (8 * v) / (Math.PI * rho * d);

    document.getElementById("acResJac").textContent = jAc.toFixed(1);
    const badge = document.getElementById("acResBadge");
    if (jAc < 30) {
      badge.className = "status-badge pass";
      badge.textContent = "Low Risk (<30 A/m²): Standard cathodic protection adequate.";
    } else if (jAc <= 100) {
      badge.className = "status-badge warn";
      badge.textContent = "Medium Risk (30-100 A/m²): AC mitigation recommended.";
    } else {
      badge.className = "status-badge alert";
      badge.textContent = "Severe Risk (>100 A/m²): Solid-state decoupler & zinc ribbon required.";
    }
  };

  ["acVolt", "acSoil"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 8. CP Anode Tool
function renderCpAnodeTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Cathodic Protection Anode Sizing</h3>
        <p class="panel-desc">Sacrificial magnesium or zinc anode sizing for tower foundations</p>
        <div class="form-group">
          <label>Buried Steel Surface Area</label>
          <div class="input-with-unit">
            <input type="number" id="cpArea" value="150">
            <span class="input-unit">sq ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Current Density Requirement</label>
          <div class="input-with-unit">
            <input type="number" id="cpDensity" value="2.0" step="0.5">
            <span class="input-unit">mA/sq ft</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Required Anodes</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Recommended Magnesium Anodes (30yr)</span>
            <span class="metric-standard">NACE SP0169</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="cpResCount">--</span>
            <span class="metric-unit">Anodes</span>
          </div>
          <div class="status-badge pass" id="cpResMass">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const area = parseFloat(document.getElementById("cpArea").value) || 150;
    const cd = parseFloat(document.getElementById("cpDensity").value) || 2.0;
    const totalCurrent = (area * cd) / 1000.0;
    const ampHours = totalCurrent * 8760 * 30; // 30 years
    const totalKg = ampHours / 550; // Magnesium ~550 A-h/kg net
    const count = Math.ceil(totalKg / 7.7);

    document.getElementById("cpResCount").textContent = count;
    document.getElementById("cpResMass").textContent = `Total Mass: ${totalKg.toFixed(1)} kg (${(totalKg * 2.2).toFixed(0)} lbs) H-1 Magnesium`;
  };

  ["cpArea", "cpDensity"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 9. Defect Matrix Tool
function renderDefectMatrixTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Transmission Defect Scoring (DSI)</h3>
        <p class="panel-desc">Multi-defect evaluation with priority action categorization</p>
        <div class="form-group">
          <label>Foundation Defect Level (0=Sound, 3=Severe Uplift/Crack)</label>
          <select id="defFound">
            <option value="0">Level 0: Sound / Normal</option>
            <option value="1">Level 1: Minor hairline cracking</option>
            <option value="2">Level 2: Concrete spalling / exposed rebar</option>
            <option value="3">Level 3: Severe displacement / anchor necking</option>
          </select>
        </div>
        <div class="form-group">
          <label>Structural Member Bent or Buckled?</label>
          <select id="defBent">
            <option value="0">No: All members straight</option>
            <option value="1">Yes: Angle leg or diagonal bent</option>
          </select>
        </div>
        <div class="form-group">
          <label>Steel Rust Grade (0=Zinc, 4=Flaking Rust)</label>
          <select id="defRust">
            <option value="0">Grade 0: Bright Zinc</option>
            <option value="1">Grade 1: Dull gray patina</option>
            <option value="2">Grade 2: Spot pinpoint rust < 5%</option>
            <option value="3">Grade 3: Generalized rust</option>
            <option value="4">Grade 4: Flaking laminar rust</option>
          </select>
        </div>
      </div>
      <div class="panel">
        <h3>Urgency & Action Tier</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Action Priority Tier</span>
            <span class="metric-standard">EPRI Guideline</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="defResTier">--</span>
          </div>
          <div class="status-badge alert" id="defResBadge">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const f = parseInt(document.getElementById("defFound").value);
    const b = parseInt(document.getElementById("defBent").value);
    const r = parseInt(document.getElementById("defRust").value);
    let score = f * 18 + b * 25 + r * 12;

    const tierElem = document.getElementById("defResTier");
    const badgeElem = document.getElementById("defResBadge");

    if (score >= 45) {
      tierElem.textContent = "P1: Emergency";
      badgeElem.className = "status-badge alert";
      badgeElem.textContent = "Immediate remediation required (<24-48 hrs). NESC Rule 260 violation.";
    } else if (score >= 25) {
      tierElem.textContent = "P2: High Priority";
      badgeElem.className = "status-badge warn";
      badgeElem.textContent = "Schedule repair in <30 days maintenance cycle.";
    } else {
      tierElem.textContent = "P4: Low / Monitored";
      badgeElem.className = "status-badge pass";
      badgeElem.textContent = "Acceptable. Continue routine patrol schedule.";
    }
  };

  ["defFound", "defBent", "defRust"].forEach(id => {
    document.getElementById(id).addEventListener("change", calc);
  });
  calc();
}

// 10. Wood Pole Tool
function renderWoodPoleTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Wood Pole Shell Soundness</h3>
        <p class="panel-desc">ASCE Manual 91 / ANSI O5.1 hollow cylinder capacity with external shell rot</p>
        <div class="form-group">
          <label>Original Circumference</label>
          <div class="input-with-unit">
            <input type="number" id="poleCirc" value="42">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>Measured Sound Wood Shell Thickness</label>
          <div class="input-with-unit">
            <input type="number" id="poleShell" value="3.5" step="0.5">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>External Groundline Decay Depth</label>
          <div class="input-with-unit">
            <input type="number" id="poleDecay" value="0.5" step="0.25" min="0">
            <span class="input-unit">in</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Remaining Bending Capacity</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Residual Moment Capacity</span>
            <span class="metric-standard">NESC Rule 261 (67% Limit)</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="poleResPct">--</span>
            <span class="metric-unit">%</span>
          </div>
          <div class="status-badge pass" id="poleResBadge">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const circ = parseFloat(document.getElementById("poleCirc").value) || 42;
    const shell = parseFloat(document.getElementById("poleShell").value) || 3.5;
    const extDecay = Math.max(0, parseFloat(document.getElementById("poleDecay").value) || 0);
    const origD = Math.max(1.0, circ / Math.PI);
    const outerD = Math.max(0.5, origD - 2.0 * extDecay);
    const innerD = Math.max(0, outerD - 2 * shell);

    const zOrig = (Math.PI * Math.pow(origD, 3)) / 32.0;
    const zRem = (Math.PI * (Math.pow(outerD, 4) - Math.pow(innerD, 4))) / (32.0 * outerD);
    const pct = Math.min(100, Math.max(0, (zRem / zOrig) * 100));

    document.getElementById("poleResPct").textContent = pct.toFixed(1);
    const badge = document.getElementById("poleResBadge");
    if (pct >= 75) {
      badge.className = "status-badge pass";
      badge.textContent = "PASS: Exceeds standard structural requirements.";
    } else if (pct >= 60) {
      badge.className = "status-badge warn";
      badge.textContent = "REINFORCE: Candidate for C-Truss splinting.";
    } else {
      badge.className = "status-badge alert";
      badge.textContent = "REJECT / RED TAG: Immediate replacement required.";
    }
  };

  ["poleCirc", "poleShell", "poleDecay"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 11. Lattice Buckling Tool
function renderLatticeBucklingTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Lattice Member Buckling (ASCE 10)</h3>
        <p class="panel-desc">Column compression slenderness ratio KL/r and capacity</p>
        <div class="form-group">
          <label>Unbraced Length (L)</label>
          <div class="input-with-unit">
            <input type="number" id="latL" value="60">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>Radius of Gyration (r_z min)</label>
          <div class="input-with-unit">
            <input type="number" id="latR" value="0.59" step="0.01">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>Cross-Section Area</label>
          <div class="input-with-unit">
            <input type="number" id="latArea" value="1.44" step="0.01">
            <span class="input-unit">sq in</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>ASCE 10 Capacity</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Slenderness Ratio (KL/r)</span>
            <span class="metric-standard">ASCE 10 (Limit <= 200)</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="latResKlR">--</span>
          </div>
          <div class="status-badge pass" id="latKlRBadge">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Allowable Axial Load</span>
            <span class="metric-standard">P = F_cr · Area</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="latResLoad">--</span>
            <span class="metric-unit">kips</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const l = parseFloat(document.getElementById("latL").value) || 60;
    const r = parseFloat(document.getElementById("latR").value) || 0.59;
    const area = parseFloat(document.getElementById("latArea").value) || 1.44;

    const klr = l / r;
    const cc = Math.sqrt((2 * Math.PI * Math.PI * 29000) / 36);
    let fcr = 0;
    if (klr <= cc) {
      fcr = (1 - (Math.pow(klr, 2) / (2 * Math.pow(cc, 2)))) * 36;
    } else {
      fcr = (Math.PI * Math.PI * 29000) / Math.pow(klr, 2);
    }
    const load = fcr * area;

    document.getElementById("latResKlR").textContent = klr.toFixed(1);
    document.getElementById("latResLoad").textContent = load.toFixed(1);
    const badge = document.getElementById("latKlRBadge");
    if (klr <= 200) {
      badge.className = "status-badge pass";
      badge.textContent = "Passes ASCE 10 slenderness limit (<= 200)";
    } else {
      badge.className = "status-badge alert";
      badge.textContent = "FAIL: Exceeds ASCE 10 maximum compression limit (> 200)";
    }
  };

  ["latL", "latR", "latArea"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 12. Footing Grounding Tool
function renderFootingTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Tower Footing Grounding</h3>
        <p class="panel-desc">IEEE Std 80 / 142 impedance with soil ionization</p>
        <div class="form-group">
          <label>Soil Resistivity</label>
          <div class="input-with-unit">
            <input type="number" id="ftSoil" value="250">
            <span class="input-unit">Ω·m</span>
          </div>
        </div>
        <div class="form-group">
          <label>Number of Driven Ground Rods</label>
          <input type="number" id="ftRods" value="4">
        </div>
        <div class="form-group">
          <label>Counterpoise Trench Wire</label>
          <div class="input-with-unit">
            <input type="number" id="ftCp" value="30">
            <span class="input-unit">m</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Impedance Results</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>60Hz Power Frequency Resistance</span>
            <span class="metric-standard">Target < 10-15 Ω</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="ftResLowFreq">--</span>
            <span class="metric-unit">Ω</span>
          </div>
          <div class="status-badge pass" id="ftBadge">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Surge Impulse Resistance (R_i)</span>
            <span class="metric-standard">40 kA Stroke Ionization</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="ftResImpulse">--</span>
            <span class="metric-unit">Ω</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const rho = parseFloat(document.getElementById("ftSoil").value) || 250;
    const rods = parseInt(document.getElementById("ftRods").value) || 4;
    const cp = parseFloat(document.getElementById("ftCp").value) || 30;

    const singleRodR = (rho / (2 * Math.PI * 3.05)) * (Math.log(4 * 3.05 / 0.008) - 1);
    const rodsR = singleRodR / (rods * 0.8);
    const cpR = (rho / (Math.PI * cp)) * (Math.log(2 * cp / Math.sqrt(2 * 0.8 * 0.005)) - 1);
    const rLow = Math.max(0.5, 1 / ((1 / rodsR) + (1 / cpR)));

    const ig = (rho * 400) / (2 * Math.PI * Math.pow(rLow, 2));
    const rImpulse = rLow / Math.sqrt(1 + (40 / Math.max(1, ig)));

    document.getElementById("ftResLowFreq").textContent = rLow.toFixed(1);
    document.getElementById("ftResImpulse").textContent = rImpulse.toFixed(1);

    const badge = document.getElementById("ftBadge");
    if (rLow <= 10) {
      badge.className = "status-badge pass";
      badge.textContent = "Optimal (< 10 Ω). Excellent lightning withstand.";
    } else if (rLow <= 20) {
      badge.className = "status-badge warn";
      badge.textContent = "Marginal (10-20 Ω). Consider extra counterpoise.";
    } else {
      badge.className = "status-badge alert";
      badge.textContent = "Elevated (> 20 Ω). High backflashover risk.";
    }
  };

  ["ftSoil", "ftRods", "ftCp"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 13. Shielding Angle Tool
function renderShieldingTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Shielding Angle Analysis</h3>
        <p class="panel-desc">Electrogeometric Model (EGM) protection cone for OHGW/OPGW</p>
        <div class="form-group">
          <label>Shield Wire Height (H_s)</label>
          <div class="input-with-unit">
            <input type="number" id="shH" value="35">
            <span class="input-unit">m</span>
          </div>
        </div>
        <div class="form-group">
          <label>Phase Conductor Height (H_p)</label>
          <div class="input-with-unit">
            <input type="number" id="shP" value="26">
            <span class="input-unit">m</span>
          </div>
        </div>
        <div class="form-group">
          <label>Horizontal Separation (X_s)</label>
          <div class="input-with-unit">
            <input type="number" id="shSep" value="4.5">
            <span class="input-unit">m</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Shielding Evaluation</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Shield Angle (θ)</span>
            <span class="metric-standard">Recommended <= 30°</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="shResAngle">--</span>
            <span class="metric-unit">degrees</span>
          </div>
          <div class="status-badge pass" id="shResBadge">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const hs = parseFloat(document.getElementById("shH").value) || 35;
    const hp = parseFloat(document.getElementById("shP").value) || 26;
    const xs = parseFloat(document.getElementById("shSep").value) || 4.5;
    const deltaH = Math.max(0.5, hs - hp);
    const thetaDeg = Math.atan2(xs, deltaH) * (180 / Math.PI);

    document.getElementById("shResAngle").textContent = thetaDeg.toFixed(1);
    const badge = document.getElementById("shResBadge");
    if (thetaDeg <= 30) {
      badge.className = "status-badge pass";
      badge.textContent = "Effective: Shield angle is within recommended <= 30° envelope.";
    } else {
      badge.className = "status-badge alert";
      badge.textContent = "Inadequate: Shield angle exceeds 30°. Vulnerable to direct flashover.";
    }
  };

  ["shH", "shP", "shSep"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 14. Backflashover Tool
function renderBackflashoverTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Critical Backflashover Current</h3>
        <p class="panel-desc">Insulator crossarm CFO and outage rate per IEEE Std 1243</p>
        <div class="form-group">
          <label>Insulator String CFO</label>
          <div class="input-with-unit">
            <input type="number" id="bfoCfo" value="1200">
            <span class="input-unit">kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Tower Footing Resistance</label>
          <div class="input-with-unit">
            <input type="number" id="bfoR" value="15">
            <span class="input-unit">Ω</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Outage Rate Projection</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Critical Current (I_c)</span>
            <span class="metric-standard">I_c = CFO / ((1-K)·R + Zt/6)</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="bfoResIc">--</span>
            <span class="metric-unit">kA</span>
          </div>
          <div class="status-badge pass" id="bfoResBfor">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const cfo = parseFloat(document.getElementById("bfoCfo").value) || 1200;
    const r = parseFloat(document.getElementById("bfoR").value) || 15;
    const ic = cfo / ((1 - 0.32) * r + 25);
    const prob = 1.0 / (1.0 + Math.pow(ic / 31.0, 2.6));
    const bfor = 4.0 * 100 * 0.08 * prob;

    document.getElementById("bfoResIc").textContent = ic.toFixed(1);
    const badge = document.getElementById("bfoResBfor");
    badge.textContent = `Predicted Outage Rate: ${bfor.toFixed(2)} trips / 100 km-yr`;
    badge.className = bfor < 1.0 ? "status-badge pass" : "status-badge warn";
  };

  ["bfoCfo", "bfoR"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 15. Wenner Test Tool
function renderWennerTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Wenner 4-Point Soil Resistivity</h3>
        <p class="panel-desc">IEEE Std 81 apparent soil resistivity measurement</p>
        <div class="form-group">
          <label>Pin Spacing (a)</label>
          <div class="input-with-unit">
            <input type="number" id="wennerA" value="5">
            <span class="input-unit">m</span>
          </div>
        </div>
        <div class="form-group">
          <label>Measured Resistance (R)</label>
          <div class="input-with-unit">
            <input type="number" id="wennerR" value="4.2" step="0.1">
            <span class="input-unit">Ω</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Apparent Resistivity</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Apparent Resistivity (ρ)</span>
            <span class="metric-standard">ρ = 2·π·a·R</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="wennerResRho">--</span>
            <span class="metric-unit">Ω·m</span>
          </div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const a = parseFloat(document.getElementById("wennerA").value) || 5;
    const r = parseFloat(document.getElementById("wennerR").value) || 4.2;
    const rho = 2 * Math.PI * a * r;
    document.getElementById("wennerResRho").textContent = rho.toFixed(1);
  };

  ["wennerA", "wennerR"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 16. Conductor Database Tool (67 Conductors Across 9 Families)
function renderConductorDbTool(container) {
  let activeType = "All";
  let searchText = "";

  container.innerHTML = `
    <div class="panel" style="margin-bottom: 20px;">
      <h3>Standard Conductor Database (${CONDUCTORS.length} Conductors)</h3>
      <p class="panel-desc">ASTM B232 / B779 / B856 / B399 / B231 / B987 specifications for ACSR, ACSR/TW, ACSS, AAAC, AAC, ACCC, ACCR, OHGW & OPGW</p>
      <div class="filter-chip-row" id="condTypeChips">
        ${CONDUCTOR_TYPES.map(t => `<button class="filter-chip ${t === "All" ? "active" : ""}" data-type="${t}">${t}</button>`).join("")}
      </div>
      <div class="form-group">
        <label>Search by Codeword, Type, or kcmil</label>
        <input type="text" id="condSearchInput" class="search-input" placeholder="e.g., Drake, Cardinal, ACSS, TW, 1272, OPGW..." style="margin-bottom: 10px;">
      </div>
      <div class="form-group">
        <label id="condSelectLabel">Select Conductor (${CONDUCTORS.length} matches)</label>
        <select id="condSelector"></select>
      </div>
    </div>
    <div id="conductorDetailCard"></div>
  `;

  const select = document.getElementById("condSelector");
  const searchInput = document.getElementById("condSearchInput");
  const labelEl = document.getElementById("condSelectLabel");

  const renderDetail = () => {
    const idx = parseInt(select.value);
    const c = CONDUCTORS[idx];
    if (!c) {
      document.getElementById("conductorDetailCard").innerHTML = `<div class="panel"><p>No matching conductors.</p></div>`;
      return;
    }
    document.getElementById("conductorDetailCard").innerHTML = `
      <div class="panel">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 14px;">
          <div>
            <h2 style="color: var(--epri-amber); font-size: 1.45rem;">${c.codeWord} (${c.type})</h2>
            <p style="color: var(--text-muted); font-size: 0.9rem;">${c.kcmil > 0 ? `${c.kcmil} kcmil • ` : ""}Stranding ${c.stranding} • Max Op Temp ${c.maxTempC || 75}°C</p>
          </div>
          <div class="status-badge pass" style="font-size: 0.95rem; margin-top: 0;">${c.amp} A @ ${c.maxTempC || 75}°C</div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px;">
          <div class="metric-box">
            <div class="metric-header"><span>Overall Diameter</span></div>
            <div class="metric-value-row">
              <span class="metric-value" style="font-size: 1.3rem;">${c.diamIn}"</span>
              <span class="metric-unit">(${(c.diamIn * 25.4).toFixed(1)} mm)</span>
            </div>
          </div>
          <div class="metric-box">
            <div class="metric-header"><span>Linear Weight</span></div>
            <div class="metric-value-row">
              <span class="metric-value" style="font-size: 1.3rem;">${c.wtLbFt}</span>
              <span class="metric-unit">lb/ft (${(c.wtLbFt * 1.48816).toFixed(2)} kg/m)</span>
            </div>
          </div>
          <div class="metric-box">
            <div class="metric-header"><span>Rated Breaking Strength</span></div>
            <div class="metric-value-row">
              <span class="metric-value" style="font-size: 1.3rem;">${c.rbsLbf.toLocaleString()}</span>
              <span class="metric-unit">lbf (${(c.rbsLbf * 0.00444822).toFixed(1)} kN)</span>
            </div>
          </div>
          <div class="metric-box">
            <div class="metric-header"><span>AC Resistance @ 75°C</span></div>
            <div class="metric-value-row">
              <span class="metric-value" style="font-size: 1.3rem;">${c.r75}</span>
              <span class="metric-unit">Ω/mi (${(c.r75 / 1.60934).toFixed(3)} Ω/km)</span>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const refreshOptions = (preserveCodeWord = "Drake") => {
    const q = searchText.trim().toLowerCase();
    const matches = CONDUCTORS.map((c, idx) => ({ c, idx })).filter(({ c }) => {
      const typeOk = activeType === "All" || c.type === activeType;
      const queryOk = !q || c.codeWord.toLowerCase().includes(q) || c.type.toLowerCase().includes(q) || String(c.kcmil).includes(q) || c.stranding.toLowerCase().includes(q);
      return typeOk && queryOk;
    });
    labelEl.textContent = `Select Conductor (${matches.length} of ${CONDUCTORS.length} shown)`;
    select.innerHTML = matches.map(({ c, idx }) => {
      const sel = c.codeWord === preserveCodeWord ? "selected" : "";
      return `<option value="${idx}" ${sel}>${c.codeWord} — ${c.type} (${c.kcmil > 0 ? `${c.kcmil} kcmil, ` : ""}${c.stranding})</option>`;
    }).join("");
    renderDetail();
  };

  document.querySelectorAll("#condTypeChips .filter-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#condTypeChips .filter-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeType = btn.dataset.type;
      refreshOptions("");
    });
  });

  searchInput.addEventListener("input", () => {
    searchText = searchInput.value;
    refreshOptions("");
  });
  select.addEventListener("change", renderDetail);
  refreshOptions("Drake");
}

// 17. Aeolian Vibration Tool
function renderAeolianTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Aeolian Vibration Damper Positioning</h3>
        <p class="panel-desc">Stockbridge damper distance x = 0.8·(λ/2) from suspension clamp</p>
        <div class="form-group">
          <label>Quick-Load Conductor Preset</label>
          <select id="aeoCondPreset">${conductorSelectOptionsHtml("Drake", false)}</select>
        </div>
        <div class="form-group">
          <label>Conductor Diameter</label>
          <div class="input-with-unit">
            <input type="number" id="aeoDiam" value="28.14" step="0.1">
            <span class="input-unit">mm</span>
          </div>
        </div>
        <div class="form-group">
          <label>Conductor Unit Mass</label>
          <div class="input-with-unit">
            <input type="number" id="aeoMass" value="1.628" step="0.01">
            <span class="input-unit">kg/m</span>
          </div>
        </div>
        <div class="form-group">
          <label>Everyday Tension (T_0)</label>
          <div class="input-with-unit">
            <input type="number" id="aeoTension" value="28.0" step="0.5">
            <span class="input-unit">kN</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Damper Position</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Damper Distance from Clamp</span>
            <span class="metric-standard">IEEE Std 664 / CIGRE</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="aeoResDist">--</span>
            <span class="metric-unit">inches</span>
          </div>
          <div class="status-badge pass" id="aeoResFreq">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const dMm = parseFloat(document.getElementById("aeoDiam").value) || 28.14;
    const mass = parseFloat(document.getElementById("aeoMass").value) || 1.628;
    const tKn = parseFloat(document.getElementById("aeoTension").value) || 28.0;

    const dM = dMm / 1000.0;
    const freq = (0.185 * 3.5) / dM;
    const waveVel = Math.sqrt((tKn * 1000) / Math.max(0.1, mass));
    const halfLoop = (waveVel / freq) / 2.0;
    const damperM = 0.8 * halfLoop;
    const damperIn = damperM * 39.3701;

    document.getElementById("aeoResDist").textContent = damperIn.toFixed(1);
    document.getElementById("aeoResFreq").textContent = `Strouhal Frequency: ${freq.toFixed(1)} Hz (${damperM.toFixed(2)} m)`;
  };

  document.getElementById("aeoCondPreset").addEventListener("change", (e) => {
    const c = CONDUCTORS[parseInt(e.target.value)];
    if (c) {
      document.getElementById("aeoDiam").value = (c.diamIn * 25.4).toFixed(2);
      document.getElementById("aeoMass").value = (c.wtLbFt * 1.48816).toFixed(3);
      document.getElementById("aeoTension").value = (c.rbsLbf * 0.00444822 * 0.20).toFixed(1);
      calc();
    }
  });
  ["aeoDiam", "aeoMass", "aeoTension"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 18. Insulator Creepage Tool
function renderInsulatorTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Insulator Creepage & Rating</h3>
        <p class="panel-desc">IEC 60815 pollution severity creepage and ANSI C29.2 safety factor</p>
        <div class="form-group">
          <label>System Operating Voltage</label>
          <div class="input-with-unit">
            <input type="number" id="insVolt" value="230">
            <span class="input-unit">kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Pollution Severity (IEC 60815)</label>
          <select id="insPoll">
            <option value="16">Light (16 mm/kV)</option>
            <option value="20">Medium (20 mm/kV)</option>
            <option value="25" selected>Heavy (25 mm/kV)</option>
            <option value="31">Very Heavy (31 mm/kV)</option>
          </select>
        </div>
      </div>
      <div class="panel">
        <h3>String Sizing</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Required Standard 10" Discs</span>
            <span class="metric-standard">IEC 60815</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="insResDiscs">--</span>
            <span class="metric-unit">Bells</span>
          </div>
          <div class="status-badge pass" id="insResCreepage">--</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const v = parseFloat(document.getElementById("insVolt").value) || 230;
    const poll = parseFloat(document.getElementById("insPoll").value) || 25;
    const requiredTotalMm = poll * (v * 1.05);
    const discs = Math.ceil(requiredTotalMm / 292.0);

    document.getElementById("insResDiscs").textContent = discs;
    document.getElementById("insResCreepage").textContent = `Total Creepage: ${Math.round(requiredTotalMm)} mm (${((discs * 146) / 1000).toFixed(2)} m string length)`;
  };

  ["insVolt", "insPoll"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 19. EMF Profile Tool
function renderEmfTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>EMF Ground-Level Profiler</h3>
        <p class="panel-desc">IEEE Std 644 lateral field calculation against ICNIRP public limits</p>
        <div class="form-group">
          <label>Line Operating Voltage</label>
          <div class="input-with-unit">
            <input type="number" id="emfVolt" value="230">
            <span class="input-unit">kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Balanced Line Current</label>
          <div class="input-with-unit">
            <input type="number" id="emfCurr" value="800">
            <span class="input-unit">Amperes</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Field Levels</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Peak Electric Field (E)</span>
            <span class="metric-standard">ICNIRP Limit 5.0 kV/m</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="emfResE">--</span>
            <span class="metric-unit">kV / m</span>
          </div>
          <div class="status-badge pass" id="emfBadgeE">Passes ICNIRP public threshold</div>
        </div>
        <div class="metric-box">
          <div class="metric-header">
            <span>Peak Magnetic Field (B)</span>
            <span class="metric-standard">ICNIRP Limit 2000 mG</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="emfResB">--</span>
            <span class="metric-unit">mG</span>
          </div>
          <div class="status-badge pass" id="emfBadgeB">Well within international limits</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const v = parseFloat(document.getElementById("emfVolt").value) || 230;
    const i = parseFloat(document.getElementById("emfCurr").value) || 800;

    const ePeak = (v / 230.0) * 1.85;
    const bPeak = (i / 800.0) * 42.5;

    document.getElementById("emfResE").textContent = ePeak.toFixed(2);
    document.getElementById("emfResB").textContent = bPeak.toFixed(1);
  };

  ["emfVolt", "emfCurr"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// 20. ROW Width Tool (Cleaned Up — Dynamic Wind Pressure + Breakdown Card)
function renderRowWidthTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Right-of-Way Minimum Width</h3>
        <p class="panel-desc">NESC Rule 234 Table 234-1 corridor sizing with dynamic wind blowout & danger tree buffer</p>
        <div class="form-group">
          <label>Line Operating Voltage</label>
          <div class="input-with-unit">
            <input type="number" id="rowVolt" value="230">
            <span class="input-unit">kV</span>
          </div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('rowVolt', 115)">115 kV</span>
            <span class="preset-chip" onclick="setVal('rowVolt', 230)">230 kV</span>
            <span class="preset-chip" onclick="setVal('rowVolt', 345)">345 kV</span>
            <span class="preset-chip" onclick="setVal('rowVolt', 500)">500 kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Outer Phase Crossarm Width</label>
          <div class="input-with-unit">
            <input type="number" id="rowBase" value="25">
            <span class="input-unit">ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Mid-Span Conductor Sag</label>
          <div class="input-with-unit">
            <input type="number" id="rowSag" value="22">
            <span class="input-unit">ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Design Wind Pressure</label>
          <div class="input-with-unit">
            <input type="number" id="rowWind" value="6.0" step="0.5">
            <span class="input-unit">psf</span>
          </div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('rowWind', 4)">4 psf</span>
            <span class="preset-chip" onclick="setVal('rowWind', 6)">6 psf (NESC)</span>
            <span class="preset-chip" onclick="setVal('rowWind', 9)">9 psf</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Required ROW Corridor</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Total Recommended Corridor Width</span>
            <span class="metric-standard">NESC Rule 234</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="rowResTotal">--</span>
            <span class="metric-unit">${isSI ? "m" : "ft"}</span>
          </div>
          <div class="status-badge pass" id="rowResHalf">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Corridor Width Component Breakdown</div>
          <div class="breakdown-row"><span>Structure Crossarm Base</span><strong id="rowBkBase">--</strong></div>
          <div class="breakdown-row"><span>Conductor Wind Blowout (Both Sides)</span><strong id="rowBkBlow">--</strong></div>
          <div class="breakdown-row"><span>NESC 234 Electrical Clearance (Both Sides)</span><strong id="rowBkElec">--</strong></div>
          <div class="breakdown-row"><span>Danger Tree & Maintenance Buffer (Both Sides)</span><strong id="rowBkTree">--</strong></div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="rowCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const kv = parseFloat(document.getElementById("rowVolt").value) || 230;
    const base = parseFloat(document.getElementById("rowBase").value) || 25;
    const sag = parseFloat(document.getElementById("rowSag").value) || 22;
    const windPsf = Math.max(0.5, parseFloat(document.getElementById("rowWind").value) || 6.0);

    const blowAngleRad = Math.atan((windPsf * (1.108 / 12.0)) / 1.094);
    const blowoutOneSide = sag * Math.sin(blowAngleRad);
    const elecOneSide = 7.5 + (Math.max(0, kv - 22.0) * 0.4 / 12.0);
    const treeOneSide = 10.0;
    const totalFt = base + 2.0 * (blowoutOneSide + elecOneSide + treeOneSide);

    const mult = isSI ? 0.3048 : 1.0;
    const u = isSI ? "m" : "ft";
    document.getElementById("rowResTotal").textContent = (totalFt * mult).toFixed(1);
    document.getElementById("rowResHalf").textContent = `Half-Width from Centerline: ${(totalFt * 0.5 * mult).toFixed(1)} ${u} • Blowout Angle: ${(blowAngleRad * 180 / Math.PI).toFixed(1)}°`;
    document.getElementById("rowBkBase").textContent = `${(base * mult).toFixed(1)} ${u}`;
    document.getElementById("rowBkBlow").textContent = `2 × ${(blowoutOneSide * mult).toFixed(1)} ${u} = ${(2 * blowoutOneSide * mult).toFixed(1)} ${u}`;
    document.getElementById("rowBkElec").textContent = `2 × ${(elecOneSide * mult).toFixed(1)} ${u} = ${(2 * elecOneSide * mult).toFixed(1)} ${u}`;
    document.getElementById("rowBkTree").textContent = `2 × ${(treeOneSide * mult).toFixed(1)} ${u} = ${(2 * treeOneSide * mult).toFixed(1)} ${u}`;

    lastSummary = `Voltage: ${kv} kV | Crossarm: ${base} ft | Sag: ${sag} ft | Wind: ${windPsf} psf\nTotal ROW Width: ${(totalFt * mult).toFixed(1)} ${u} (Half-Width: ${(totalFt * 0.5 * mult).toFixed(1)} ${u})\nBlowout: ${(blowoutOneSide * mult).toFixed(1)} ${u}/side | NESC Clearance: ${(elecOneSide * mult).toFixed(1)} ${u}/side | Buffer: ${(treeOneSide * mult).toFixed(1)} ${u}/side`;
  };

  ["rowVolt", "rowBase", "rowSag", "rowWind"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  document.getElementById("rowCopyBtn").addEventListener("click", (e) => copyFieldReport("ROW Corridor Width (NESC 234)", lastSummary, e.target));
  calc();
}

// 21. Corona Noise Tool
function renderCoronaTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Corona Loss & Rain Audible Noise</h3>
        <p class="panel-desc">EPRI Transmission Line Reference Book formulation</p>
        <div class="form-group">
          <label>System Operating Voltage</label>
          <div class="input-with-unit">
            <input type="number" id="corVolt" value="500">
            <span class="input-unit">kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Subconductors in Phase Bundle</label>
          <input type="number" id="corBundle" value="3">
        </div>
      </div>
      <div class="panel">
        <h3>Environmental Acoustics</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Wet Rain Audible Noise</span>
            <span class="metric-standard">Target <= 53-58 dBA</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="corResDba">--</span>
            <span class="metric-unit">dBA @ ROW</span>
          </div>
          <div class="status-badge pass" id="corResBadge">Complies with EPRI residential threshold</div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const v = parseFloat(document.getElementById("corVolt").value) || 500;
    const b = parseInt(document.getElementById("corBundle").value) || 3;
    const grad = ((v / Math.sqrt(3)) / (1.4 * Math.log(1000 / 1.4))) * 0.75;
    const wetNoise = 52.0 + 12.0 * Math.log10(b) + 2.5 * (grad - 16.0);

    document.getElementById("corResDba").textContent = wetNoise.toFixed(1);
  };

  ["corVolt", "corBundle"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
  });
  calc();
}

// ======================== GLOSSARY & SEARCH ========================

let glossarySelectedCategory = "All";

function normalizeCatName(cat) {
  return (cat || "").toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();
}

function renderGlossaryView(container) {
  const glossaryCategories = [
    "All",
    "Line Design",
    "Corrosion",
    "Inspection and Assessment",
    "Lightning and Grounding",
    "Conductor and Hardware",
    "Right-of-Way and Environment",
    "Construction and Stringing"
  ];
  const filtered = glossarySelectedCategory === "All"
    ? GLOSSARY_TERMS
    : GLOSSARY_TERMS.filter(t => normalizeCatName(t.cat) === normalizeCatName(glossarySelectedCategory));

  container.innerHTML = `
    <div class="category-hero">
      <div class="hero-info">
        <h2>Transmission Engineering Glossary (${filtered.length} Terms)</h2>
        <p>Key terms, mathematical formulas, and standards references (IEEE, NESC, ASCE, CIGRE, NERC, FERC, OSHA, FAA, ISO)</p>
      </div>
    </div>
    <div class="filter-chip-row">
      ${glossaryCategories.map(cat => `
        <button class="filter-chip ${glossarySelectedCategory === cat ? "active" : ""}" onclick="setGlossaryCategory('${cat.replace(/'/g, "\\'")}')">${cat}</button>
      `).join("")}
    </div>
    <div class="glossary-grid">
      ${filtered.map(t => `
        <div class="glossary-card">
          <div class="glossary-header">
            <span class="glossary-title">${t.term}</span>
            <span class="glossary-std">${t.std}</span>
          </div>
          <p class="glossary-def">${t.def}</p>
          <p class="glossary-context"><strong>Category:</strong> ${t.cat} | <strong>Engineering Context:</strong> ${t.ctx}</p>
        </div>
      `).join('')}
    </div>
  `;
}

window.setGlossaryCategory = function(cat) {
  glossarySelectedCategory = cat;
  const container = document.getElementById("contentArea");
  if (container) renderGlossaryView(container);
};

window.openToolFromSearch = function(cat, toolId) {
  const searchInput = document.getElementById("globalSearch");
  if (searchInput) searchInput.value = "";
  currentCategory = cat;
  currentTool = toolId;
  document.querySelectorAll(".category-nav .nav-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.category === cat);
  });
  renderCurrentView();
};

function renderSearchResults(query) {
  const container = document.getElementById("contentArea");
  const q = query.trim().toLowerCase();
  const matchedTools = ALL_WEB_TOOLS.filter(t =>
    t.label.toLowerCase().includes(q) || t.kw.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)
  );
  const matchedConductors = CONDUCTORS.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.type.toLowerCase().includes(q) ||
    (c.stranding && c.stranding.toLowerCase().includes(q)) ||
    String(c.kcmil).includes(q)
  ).slice(0, 12);
  const filteredTerms = GLOSSARY_TERMS.filter(t =>
    t.term.toLowerCase().includes(q) ||
    t.def.toLowerCase().includes(q) ||
    t.std.toLowerCase().includes(q) ||
    t.cat.toLowerCase().includes(q)
  );

  const totalMatches = matchedTools.length + matchedConductors.length + filteredTerms.length;

  container.innerHTML = `
    <div class="category-hero">
      <div class="hero-info">
        <h2>Search Results for "${query}"</h2>
        <p>Found ${totalMatches} matches (${matchedTools.length} calculators, ${matchedConductors.length} conductors, ${filteredTerms.length} glossary terms)</p>
      </div>
    </div>

    ${matchedTools.length > 0 ? `
      <h3 style="margin: 16px 0 10px; color: var(--accent-blue);">🧮 Matching Calculators (${matchedTools.length})</h3>
      <div class="filter-chip-row" style="margin-bottom: 16px;">
        ${matchedTools.map(t => `
          <button class="filter-chip active" onclick="openToolFromSearch('${t.cat}', '${t.id}')">${t.label} →</button>
        `).join("")}
      </div>
    ` : ""}

    ${matchedConductors.length > 0 ? `
      <h3 style="margin: 16px 0 10px; color: var(--accent-teal);">🔌 Matching Conductors (${matchedConductors.length})</h3>
      <div class="glossary-grid" style="margin-bottom: 18px;">
        ${matchedConductors.map(c => `
          <div class="glossary-card" style="cursor:pointer;" onclick="openToolFromSearch('conductor', 'conductor_db')">
            <div class="glossary-header">
              <span class="glossary-title">${c.name}</span>
              <span class="glossary-std">${c.type}</span>
            </div>
            <p class="glossary-def">${c.kcmil > 0 ? c.kcmil + ' kcmil' : 'Shield / Fiber'} • ${c.stranding} • Ø ${c.dia.toFixed(3)} in • ${c.wt.toFixed(3)} lb/ft</p>
            <p class="glossary-context"><strong>RBS:</strong> ${c.rbs.toLocaleString()} lb | <strong>Max Temp:</strong> ${c.maxTempC || 100}°C | <strong>R75:</strong> ${c.r75} Ω/mi</p>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${filteredTerms.length > 0 ? `
      <h3 style="margin: 16px 0 10px; color: var(--accent-amber);">📖 Matching Glossary Terms (${filteredTerms.length})</h3>
      <div class="glossary-grid">
        ${filteredTerms.map(t => `
          <div class="glossary-card">
            <div class="glossary-header">
              <span class="glossary-title">${t.term}</span>
              <span class="glossary-std">${t.std}</span>
            </div>
            <p class="glossary-def">${t.def}</p>
            <p class="glossary-context"><strong>Category:</strong> ${t.cat} | <strong>Context:</strong> ${t.ctx}</p>
          </div>
        `).join('')}
      </div>
    ` : ""}

    ${totalMatches === 0 ? `<div class="empty-state">No calculators, conductors, or glossary terms matched "${query}".</div>` : ""}
  `;
}

window.setVal = function(id, val) {
  const el = document.getElementById(id);
  if (el) {
    el.value = val;
    el.dispatchEvent(new Event("input"));
  }
};


// ==================== FLASHCARDS & STUDY SUITE ====================
let studyActiveTab = "flashcards"; // flashcards, quiz, sheet
let currentCardIndex = 0;
let cardFlipped = false;
let studySelectedCategory = "All";

let quizCurrentIndex = 0;
let quizScore = 0;
let quizSelectedOption = null;
let quizAnswerSubmitted = false;
let quizFullBankMode = false;
let quizSessionQuestions = [];

function shuffleArrayCopy(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildRandomizedWebQuiz(pool, fullBank) {
  const shuffledPool = shuffleArrayCopy(pool);
  const selected = fullBank ? shuffledPool : shuffledPool.slice(0, Math.min(10, shuffledPool.length));
  return selected.map(q => {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
    const shuffledOpts = shuffleArrayCopy(indexed);
    return {
      ...q,
      options: shuffledOpts.map(o => o.text),
      correctIndex: shuffledOpts.findIndex(o => o.isCorrect)
    };
  });
}

function startFreshQuizSession() {
  const pool = getFilteredQuizzes();
  quizSessionQuestions = buildRandomizedWebQuiz(pool, quizFullBankMode);
  quizCurrentIndex = 0;
  quizScore = 0;
  quizSelectedOption = null;
  quizAnswerSubmitted = false;
}

function renderStudyView(container) {
  const categories = [
    "All",
    "Line Design",
    "Corrosion",
    "Inspection and Assessment",
    "Lightning and Grounding",
    "Conductor and Hardware",
    "Right-of-Way and Environment",
    "Construction and Stringing"
  ];
  
  container.innerHTML = `
    <div class="category-hero">
      <div class="hero-info">
        <h2>Transmission Engineering Study Suite</h2>
        <p>Interactive flashcards, concise study sheets, and randomized exam assessments (${QUIZ_QUESTIONS.length}-question bank)</p>
      </div>
    </div>
    
    <div class="study-sub-tabs">
      <button class="study-tab-btn ${studyActiveTab === "flashcards" ? "active" : ""}" onclick="switchStudyTab('flashcards')">
        ⚡ Flashcards (${FLASHCARDS.length})
      </button>
      <button class="study-tab-btn ${studyActiveTab === "quiz" ? "active" : ""}" onclick="switchStudyTab('quiz')">
        📝 Exam Quiz (${QUIZ_QUESTIONS.length}-Q Bank)
      </button>
      <button class="study-tab-btn ${studyActiveTab === "sheet" ? "active" : ""}" onclick="switchStudyTab('sheet')">
        📖 Study Sheet (${FLASHCARDS.length})
      </button>
    </div>

    <div class="study-filter-bar">
      <span>Filter Category:</span>
      <select id="studyCategorySelect" onchange="onStudyCategoryChange(this.value)">
        ${categories.map(c => `<option value="${c}" ${c === studySelectedCategory ? "selected" : ""}>${c}</option>`).join("")}
      </select>
    </div>

    <div id="studyContentArea"></div>
  `;

  if (studyActiveTab === "quiz" && quizSessionQuestions.length === 0) {
    startFreshQuizSession();
  }
  renderCurrentStudyTab();
}

window.switchStudyTab = function(tab) {
  studyActiveTab = tab;
  currentCardIndex = 0;
  cardFlipped = false;
  if (tab === "quiz") {
    startFreshQuizSession();
  }
  const container = document.getElementById("contentArea");
  if (container) renderStudyView(container);
};

window.onStudyCategoryChange = function(cat) {
  studySelectedCategory = cat;
  currentCardIndex = 0;
  cardFlipped = false;
  startFreshQuizSession();
  renderCurrentStudyTab();
};

function getFilteredCards() {
  if (studySelectedCategory === "All") return FLASHCARDS;
  return FLASHCARDS.filter(c => normalizeCatName(c.cat) === normalizeCatName(studySelectedCategory));
}

function getFilteredQuizzes() {
  if (studySelectedCategory === "All") return QUIZ_QUESTIONS;
  return QUIZ_QUESTIONS.filter(q => normalizeCatName(q.cat) === normalizeCatName(studySelectedCategory));
}

function renderCurrentStudyTab() {
  const container = document.getElementById("studyContentArea");
  if (!container) return;

  if (studyActiveTab === "flashcards") {
    renderFlashcardsTab(container);
  } else if (studyActiveTab === "quiz") {
    renderQuizTab(container);
  } else if (studyActiveTab === "sheet") {
    renderStudySheetTab(container);
  }
}

function renderFlashcardsTab(container) {
  const cards = getFilteredCards();
  if (cards.length === 0) {
    container.innerHTML = `<div class="empty-state">No flashcards found for category "${studySelectedCategory}".</div>`;
    return;
  }

  if (currentCardIndex >= cards.length) currentCardIndex = 0;
  const card = cards[currentCardIndex];

  container.innerHTML = `
    <div class="flashcard-workspace">
      <div class="flashcard-progress-bar">
        <span>Card ${currentCardIndex + 1} of ${cards.length}</span>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${((currentCardIndex + 1) / cards.length) * 100}%"></div>
        </div>
      </div>

      <div class="flashcard-container ${cardFlipped ? "flipped" : ""}" onclick="toggleCardFlip()">
        <div class="flashcard-inner">
          <div class="flashcard-front">
            <div class="card-badge-row">
              <span class="card-badge cat">${card.cat}</span>
              <span class="card-badge std">${card.std}</span>
            </div>
            <h3 class="card-term">${card.term}</h3>
            <p class="card-prompt">What is the standard engineering definition and regulatory application?</p>
            <div class="card-flip-hint">👆 Tap to flip card</div>
          </div>
          <div class="flashcard-back">
            <div class="card-badge-row">
              <span class="card-badge std">${card.std}</span>
            </div>
            <div class="card-back-body">
              <h4 class="card-def-label">Definition:</h4>
              <p class="card-def">${card.shortDef}</p>
              
              <div class="card-formula-box">
                <span class="formula-label">Key Rule / Formula:</span>
                <code>${card.formula}</code>
              </div>

              <div class="card-context-box">
                <span class="context-label">Engineering Application:</span>
                <p>${card.context}</p>
              </div>
            </div>
            <div class="card-flip-hint">👆 Tap to flip back</div>
          </div>
        </div>
      </div>

      <div class="flashcard-controls">
        <button class="study-ctrl-btn" onclick="prevCard()" ${currentCardIndex === 0 ? "disabled" : ""}>◀ Previous</button>
        <button class="study-ctrl-btn primary" onclick="toggleCardFlip()">🔄 Flip</button>
        <button class="study-ctrl-btn" onclick="nextCard()" ${currentCardIndex === cards.length - 1 ? "disabled" : ""}>Next ▶</button>
      </div>
    </div>
  `;
}

window.toggleCardFlip = function() {
  cardFlipped = !cardFlipped;
  const cardEl = document.querySelector(".flashcard-container");
  if (cardEl) {
    if (cardFlipped) cardEl.classList.add("flipped");
    else cardEl.classList.remove("flipped");
  }
};

window.prevCard = function() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    cardFlipped = false;
    renderCurrentStudyTab();
  }
};

window.nextCard = function() {
  const cards = getFilteredCards();
  if (currentCardIndex < cards.length - 1) {
    currentCardIndex++;
    cardFlipped = false;
    renderCurrentStudyTab();
  }
};

window.setQuizMode = function(fullBank) {
  quizFullBankMode = !!fullBank;
  startFreshQuizSession();
  renderCurrentStudyTab();
};

function renderQuizTab(container) {
  const pool = getFilteredQuizzes();
  if (pool.length === 0) {
    container.innerHTML = `<div class="empty-state">No quiz questions available for category "${studySelectedCategory}".</div>`;
    return;
  }

  if (quizSessionQuestions.length === 0) {
    startFreshQuizSession();
  }
  const quizzes = quizSessionQuestions;

  const modeBarHtml = `
    <div class="quiz-mode-bar">
      <div class="filter-chip-row" style="margin:0;">
        <button class="filter-chip ${!quizFullBankMode ? "active" : ""}" onclick="setQuizMode(false)">10-Q Random Draw</button>
        <button class="filter-chip ${quizFullBankMode ? "active" : ""}" onclick="setQuizMode(true)">Full Bank (${pool.length})</button>
      </div>
      <button class="study-ctrl-btn" onclick="resetQuiz()">🔀 Reshuffle Questions &amp; Answers</button>
    </div>
  `;

  if (quizCurrentIndex >= quizzes.length) {
    // Quiz Completed Screen
    const pct = Math.round((quizScore / quizzes.length) * 100);
    container.innerHTML = `
      <div class="quiz-workspace">
        ${modeBarHtml}
        <div class="quiz-results-card">
          <h3>🎉 Assessment Completed!</h3>
          <div class="score-circle">
            <span class="score-number">${quizScore}/${quizzes.length}</span>
            <span class="score-pct">${pct}% Correct</span>
          </div>
          <p class="score-msg">${pct >= 80 ? "Excellent mastery of high-voltage transmission standards!" : "Good practice! Review the Study Sheet to solidify tricky formulas and clearance rules."}</p>
          <button class="study-ctrl-btn primary" onclick="resetQuiz()">🔀 New Randomized Exam</button>
        </div>
      </div>
    `;
    return;
  }

  const q = quizzes[quizCurrentIndex];

  container.innerHTML = `
    <div class="quiz-workspace">
      ${modeBarHtml}
      <div class="quiz-header-bar">
        <span>Question ${quizCurrentIndex + 1} of ${quizzes.length} (Randomized)</span>
        <span class="quiz-score-badge">Score: ${quizScore}</span>
      </div>
      <div class="quiz-card">
        <div class="card-badge-row">
          <span class="card-badge cat">${q.cat}</span>
          <span class="card-badge std">${q.std}</span>
        </div>
        <h3 class="quiz-question-text">${q.question}</h3>

        <div class="quiz-options-list">
          ${q.options.map((opt, idx) => {
            let stateClass = "";
            if (quizAnswerSubmitted) {
              if (idx === q.correctIndex) stateClass = "correct";
              else if (idx === quizSelectedOption) stateClass = "wrong";
            } else if (idx === quizSelectedOption) {
              stateClass = "selected";
            }
            return `
              <button class="quiz-opt-btn ${stateClass}" onclick="selectQuizOption(${idx})" ${quizAnswerSubmitted ? "disabled" : ""}>
                <span class="opt-index">${String.fromCharCode(65 + idx)}</span>
                <span class="opt-text">${opt}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${quizAnswerSubmitted ? `
          <div class="quiz-explanation-box ${quizSelectedOption === q.correctIndex ? "pass" : "fail"}">
            <strong>${quizSelectedOption === q.correctIndex ? "✅ Correct!" : "❌ Incorrect"}</strong>
            <p>${q.explanation}</p>
          </div>
          <div class="quiz-next-bar">
            <button class="study-ctrl-btn primary" onclick="nextQuizQuestion()">
              ${quizCurrentIndex === quizzes.length - 1 ? "Finish Assessment 🏁" : "Next Question ▶"}
            </button>
          </div>
        ` : `
          <div class="quiz-submit-bar">
            <button class="study-ctrl-btn primary" onclick="submitQuizAnswer()" ${quizSelectedOption === null ? "disabled" : ""}>
              Submit Answer
            </button>
          </div>
        `}
      </div>
    </div>
  `;
}

window.selectQuizOption = function(idx) {
  if (quizAnswerSubmitted) return;
  quizSelectedOption = idx;
  renderCurrentStudyTab();
};

window.submitQuizAnswer = function() {
  if (quizSelectedOption === null || quizAnswerSubmitted) return;
  const q = quizSessionQuestions[quizCurrentIndex];
  if (!q) return;
  quizAnswerSubmitted = true;
  if (quizSelectedOption === q.correctIndex) {
    quizScore++;
  }
  renderCurrentStudyTab();
};

window.nextQuizQuestion = function() {
  quizCurrentIndex++;
  quizSelectedOption = null;
  quizAnswerSubmitted = false;
  renderCurrentStudyTab();
};

window.resetQuiz = function() {
  startFreshQuizSession();
  renderCurrentStudyTab();
};

function renderStudySheetTab(container) {
  const cards = getFilteredCards();

  container.innerHTML = `
    <div class="study-sheet-container">
      <div class="study-sheet-header">
        <h3>Overhead Transmission Engineering Reference Sheet</h3>
        <p>Curated technical summaries, governing standards citations, and mathematical design formulas (${cards.length} items)</p>
      </div>
      
      <div class="study-sheet-grid">
        ${cards.map(c => `
          <div class="study-sheet-card">
            <div class="study-sheet-top">
              <span class="sheet-term">${c.term}</span>
              <span class="card-badge std">${c.std}</span>
            </div>
            <div class="sheet-cat">${c.cat}</div>
            <p class="sheet-def">${c.shortDef}</p>
            <div class="sheet-formula">
              <strong>Formula / Rule:</strong>
              <code>${c.formula}</code>
            </div>
            <div class="sheet-context">
              <strong>Application:</strong> ${c.context}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ==================== TRANSMISSION AI CHATBOT ====================
let chatMessages = [
  {
    sender: "assistant",
    text: "Hello! I am your **Transmission Engineering Assistant**.\n\nAsk me anything about line design, NESC clearances, conductor ratings, corrosion mitigation, or OSHA MAD calculations, and I will provide the formula or direct you to the right calculator!",
    nav: null
  }
];
let chatIsOpen = false;

const QUICK_QUESTIONS = [
  { title: "Emissivity & Ampacity", q: "How does conductor surface emissivity affect ampacity?" },
  { title: "NESC 232 Road Clearance", q: "What is the minimum ground clearance for a 138 kV line over roads?" },
  { title: "OSHA MAD Live-Line", q: "How is live-line Minimum Approach Distance calculated?" },
  { title: "Catenary Sag Formula", q: "What is the formula for conductor catenary sag?" },
  { title: "Galvanized Zinc Life", q: "How long does zinc galvanizing last in industrial C4 environments?" },
  { title: "FERC 881 AAR", q: "What are the core requirements of FERC Order 881 for AAR?" }
];

function toggleChatModal() {
  chatIsOpen = !chatIsOpen;
  const modal = document.getElementById("chatModal");
  if (modal) {
    if (chatIsOpen) {
      modal.classList.add("open");
      renderChatMessages();
      const input = document.getElementById("chatUserInput");
      if (input) input.focus();
    } else {
      modal.classList.remove("open");
    }
  }
}
window.toggleChatModal = toggleChatModal;

function renderChatMessages() {
  const container = document.getElementById("chatMessagesArea");
  if (!container) return;

  container.innerHTML = chatMessages.map((m, idx) => `
    <div class="chat-msg-row ${m.sender}">
      <div class="chat-bubble ${m.sender}">
        <div class="chat-msg-text">${formatMarkdownText(m.text)}</div>
        ${m.nav ? `
          <div class="chat-nav-actions">
            ${m.nav.toolId ? `
              <button class="chat-nav-btn" onclick="navigateToTool('${m.nav.toolCategory}', '${m.nav.toolId}')">
                🛠️ Open ${m.nav.toolTitle}
              </button>
            ` : ""}
            ${m.nav.glossaryTerm ? `
              <button class="chat-nav-btn secondary" onclick="navigateToGlossary('${m.nav.glossaryTerm}')">
                📚 View in Glossary
              </button>
            ` : ""}
          </div>
        ` : ""}
      </div>
    </div>
  `).join("");

  container.scrollTop = container.scrollHeight;
}

function formatMarkdownText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

window.askQuickQuestion = function(q) {
  const input = document.getElementById("chatUserInput");
  if (input) {
    input.value = q;
    sendChatMessage();
  }
};

window.sendChatMessage = function() {
  const input = document.getElementById("chatUserInput");
  if (!input) return;
  const userText = input.value.trim();
  if (!userText) return;

  chatMessages.push({ sender: "user", text: userText, nav: null });
  input.value = "";
  renderChatMessages();

  setTimeout(() => {
    const response = computeChatbotResponse(userText);
    chatMessages.push({
      sender: "assistant",
      text: response.answer,
      nav: response.nav
    });
    renderChatMessages();
  }, 250);
};

function computeChatbotResponse(query) {
  const q = query.toLowerCase();

  if (q.includes("stringing") || q.includes("sheave") || q.includes("traveler") || q.includes("524") || q.includes("birdcag")) {
    return {
      answer: "**Pulling & Stringing Block Loads (IEEE Std 524-2016)**\n\n• **Min Sheave Root Diameter:** `≥ 20 × d` for angle, pulling, and HTLS (ACSS/ACCC) blocks; `≥ 14 × d` for minor tangent travelers.\n• **Horizontal Angle Load:** `H_angle = 2 · T · sin(θ / 2)`\n• **Dynamic Impact Factor:** Multiply resultant vector block load by **1.5×** when verifying traveler SWL.",
      nav: {
        toolCategory: "construction",
        toolId: "stringing_block",
        toolTitle: "Stringing Block Load (IEEE 524)",
        glossaryTerm: "Stringing Block Sheave-to-Conductor Diameter Ratio"
      }
    };
  }

  if (q.includes("guy") || q.includes("anchor") || q.includes("lead-to-height") || q.includes("down-thrust")) {
    return {
      answer: "**Guy Wire Tension & Anchor Sizing (NESC Grade B / RUS 1724E-200)**\n\n• **Guy Tension:** `T_guy = (H / N) / cos(θ)`\n• **Factored Grade B Tension:** Multiply by **1.65×** transverse tension overload factor and check against **0.90 × RBS** EHS strand capacity.\n• **Lead-to-Height Ratio:** Keep ≥ 1.0 (θ ≤ 45°) where feasible; angles > 60° create severe axial pole buckling compression (`H · tan(θ)`).",
      nav: {
        toolCategory: "construction",
        toolId: "guy_anchor",
        toolTitle: "Guy Wire & Anchor Sizing",
        glossaryTerm: "Guy Wire Lead-to-Height Ratio"
      }
    };
  }

  if (q.includes("pier") || q.includes("caisson") || q.includes("broms") || q.includes("foundation")) {
    return {
      answer: "**Drilled Pier / Caisson Lateral Capacity (Broms Method — IEEE Std 691)**\n\n• **Cohesive Clay:** Neglects top `1.5 · B` soil crust and evaluates ultimate lateral resistance from undrained shear strength `s_u`.\n• **Granular Sand:** Scales with passive earth pressure `K_p = tan²(45° + φ/2)` and embedment `L³`.\n• **Design Target:** Maintain overturning Safety Factor **≥ 2.0** (DCR ≤ 0.50).",
      nav: {
        toolCategory: "construction",
        toolId: "drilled_pier",
        toolTitle: "Drilled Pier / Caisson (Broms)",
        glossaryTerm: "Broms Drilled Pier Lateral Capacity Method"
      }
    };
  }

  if (q.includes("mvcd") || q.includes("fac-003") || q.includes("fac 003") || q.includes("vegetation")) {
    return {
      answer: "**NERC FAC-003-4 Minimum Vegetation Clearance Distance (MVCD)**\n\n• Based on the **Gallet switching-surge air gap equation** with IEEE 516 altitude air-density factor `A`.\n• Add a conductor wind-sway & tree-growth buffer to ensure zero R1/R2 vegetation encroachments.",
      nav: {
        toolCategory: "row_env",
        toolId: "nerc_mvcd",
        toolTitle: "NERC FAC-003-4 MVCD",
        glossaryTerm: "Minimum Vegetation Clearance Distance (MVCD)"
      }
    };
  }

  if (q.includes("faa") || q.includes("part 77") || q.includes("marker ball") || q.includes("marking") || q.includes("obstruction")) {
    return {
      answer: "**FAA 14 CFR Part 77 & AC 70/7460-1M Obstruction Marking**\n\n• Structures **≥ 200 ft AGL** or penetrating airport **100:1 / 50:1** imaginary surfaces require FAA Form 7460-1 notice.\n• Mandates **7 alternating aviation orange/white paint bands**, L-864/L-865 beacons, and **36\" aerial marker spheres** spaced ≤ 200 ft on long river/canyon crossings.",
      nav: {
        toolCategory: "row_env",
        toolId: "faa_obstruction",
        toolTitle: "FAA Part 77 Tower Marking",
        glossaryTerm: "Catenary Aerial Marker Spheres (Warning Balls)"
      }
    };
  }

  if (q.includes("emissiv") || q.includes("absorptiv") || (q.includes("emissivity") && q.includes("ampacity"))) {
    return {
      answer: "**Conductor Emissivity (ε) & Solar Absorptivity (α)**\n\nPer **IEEE Std 738 Clause 6**:\n• **New Bright Conductor:** Emissivity ε ≈ 0.23 to 0.30, Absorptivity α ≈ 0.23 to 0.30\n• **Aged Weathered Conductor:** Emissivity ε ≈ 0.70 to 0.90, Absorptivity α ≈ 0.80 to 0.90\n\n**Key Engineering Impact:**\nWeathered conductors radiate heat up to **3× more efficiently**, which can safely increase steady-state current carrying ampacity by **12% to 20%** compared to shiny new aluminum cables!",
      nav: {
        toolCategory: "line_design",
        toolId: "emissivity",
        toolTitle: "Emissivity & Solar Absorptivity",
        glossaryTerm: "Conductor Emissivity"
      }
    };
  }

  if (q.includes("250") || q.includes("ice load") || q.includes("angle load") || q.includes("running angle") || q.includes("weight span")) {
    return {
      answer: "**NESC Rule 250B Ice/Wind Loading & Running Angle Loads**\n\nPer **NESC C2-2023 Section 25 & ASCE Manual 74**:\n• **Glaze Ice Weight:** `W_ice = 1.2435 · t · (d + t)` lb/ft (57 lb/ft³)\n• **NESC Heavy District:** 0.50 in radial ice, 4.0 psf wind, K = 0.30 lb/ft at 0°F\n• **Running Angle Pull:** `T_angle = 2 · H · sin(θ / 2)`\n• **Grade B Factors (Table 253-1):** Vertical = 1.50×, Wind = 2.50×, Angle Tension = 1.65×",
      nav: {
        toolCategory: "line_design",
        toolId: "nesc_loading",
        toolTitle: "NESC 250 Ice/Wind & Angle Calculator",
        glossaryTerm: "NESC Loading Districts (Heavy, Medium, Light)"
      }
    };
  }

  if (q.includes("sil") || q.includes("surge impedance") || q.includes("line impedance") || q.includes("charging mvar") || q.includes("reactance")) {
    return {
      answer: "**3-Phase Line Impedance & Surge Impedance Loading (SIL)**\n\nPer **EPRI Transmission Line Reference Book**:\n• **Inductive Reactance (60 Hz):** `X_L = 0.12134 · ln(GMD / D_sL)` Ω/mi\n• **Capacitive Susceptance (60 Hz):** `B_C = 33.753 / ln(GMD / D_sC)` µS/mi\n• **Surge Impedance:** `Z_c = √(L / C)` (~370–400 Ω single, ~260–320 Ω bundled)\n• **SIL (MW):** `SIL = V_LL² / Z_c` (flat voltage profile where reactive absorption equals line charging)",
      nav: {
        toolCategory: "conductor",
        toolId: "line_impedance",
        toolTitle: "3-Phase Line Impedance & SIL",
        glossaryTerm: "Surge Impedance Loading (SIL)"
      }
    };
  }

  if (q.includes("galloping") || q.includes("ellipse") || q.includes("phase clash") || q.includes("interphase spacer")) {
    return {
      answer: "**Conductor Ice Galloping Ellipses & Phase Clash**\n\nPer **EPRI Orange Book & CIGRE TB 322**:\n• **Single-Loop (1st Mode):** Major axis ≈ `1.0 × S_ice + 1.0 ft`\n• **Double-Loop (2nd Mode):** Major axis ≈ `0.40 × S_ice + 1.0 ft`\n• **Mitigation:** Install **Interphase Spacers (IPS)** at 1/3 and 2/3 span points or increase horizontal phase offset.",
      nav: {
        toolCategory: "inspection",
        toolId: "galloping",
        toolTitle: "Galloping Ellipse & Phase Clash",
        glossaryTerm: "Conductor Galloping"
      }
    };
  }

  if (q.includes("nesc") && (q.includes("232") || q.includes("road") || q.includes("clearance") || q.includes("ground"))) {
    return {
      answer: "**NESC Rule 232: Vertical Ground Clearances**\n\nPer **NESC C2-2023 Table 232-1**:\n• **Public Roads & Highways:** Base clearance is **18.5 ft** for voltages up to 22 kV.\n• **Voltage Adder:** Add **0.4 in (0.033 ft) per kV** exceeding 22 kV.\n• **For 138 kV Ph-Ph Line:**\n  Adder = (138 - 22) × 0.4 in = 46.4 in = **3.87 ft**\n  Minimum Ground Clearance = 18.5 ft + 3.87 ft = **22.37 ft (6.82 m)**\n• **Altitude Adder:** 3% per 1,000 ft elevation exceeding 3,300 ft.",
      nav: {
        toolCategory: "line_design",
        toolId: "nesc_clearance",
        toolTitle: "NESC Rule 232 Ground Clearance",
        glossaryTerm: "NESC Rule 232 (Vertical Ground Clearances)"
      }
    };
  }

  if (q.includes("osha") || q.includes("mad") || q.includes("minimum approach")) {
    return {
      answer: "**OSHA Minimum Approach Distance (Live-Line Working)**\n\nPer **OSHA 29 CFR 1910.269 Table R-6 / IEEE Std 516**:\nMAD = D_electrical + D_ergonomic (where D_ergonomic = 2.0 ft / 0.61 m inadvertent worker movement allowance):\n• **69 kV:** Ph-to-Ground MAD = **3.0 ft (0.95 m)**\n• **138 kV:** Ph-to-Ground MAD = **3.6 ft (1.09 m)**\n• **230 kV:** Ph-to-Ground MAD = **5.3 ft (1.60 m)**\n• **500 kV:** Ph-to-Ground MAD = **11.3 ft (3.44 m)**\n\n*Note:* Above 3,000 ft elevation, apply air density altitude derating factor A.",
      nav: {
        toolCategory: "inspection",
        toolId: "osha_mad",
        toolTitle: "OSHA 1910.269 Live-Line MAD",
        glossaryTerm: "Minimum Approach Distance (MAD)"
      }
    };
  }

  if (q.includes("catenary") || (q.includes("sag") && !q.includes("blowout"))) {
    return {
      answer: "**Catenary Sag & Tension Formulation**\n\nPer **IEEE Std 738 & ASCE Manual 74**:\n**Sag S = (w · L²) / (8 · H)**\n• **S:** Mid-span sag (ft or m)\n• **w:** Resultant unit weight including radial ice & wind (lb/ft or N/m)\n• **L:** Horizontal span length (ft or m)\n• **H:** Horizontal cable tension component (lb or N)\n\n*Takeaway:* Sag scales quadratically with span length (L²) and inversely with tension (H). Maximum sag occurs under max thermal temperature or heavy ice.",
      nav: {
        toolCategory: "line_design",
        toolId: "catenary",
        toolTitle: "Catenary Sag & Tension",
        glossaryTerm: "Catenary Curve"
      }
    };
  }

  if (q.includes("zinc") || q.includes("galvaniz") || q.includes("iso 9223")) {
    return {
      answer: "**Hot-Dip Galvanizing (Zinc) Coating Life**\n\nPer **ISO 9223 & ASTM A123**:\nTypical transmission tower zinc thickness is **85 µm to 100 µm** (≈ 610 g/m²):\n• **C1 (Desert/Dry):** < 0.1 µm/yr (Life > 100 yrs)\n• **C2 (Rural):** 0.1 - 0.7 µm/yr (Life 80 - 100 yrs)\n• **C3 (Urban/Inland):** 0.7 - 2.1 µm/yr (Life 40 - 70 yrs)\n• **C4 (Industrial):** 2.1 - 4.2 µm/yr (Life 20 - 40 yrs)\n• **C5/CX (Coastal Marine):** 4.2 - 25 µm/yr (Life < 15 yrs)",
      nav: {
        toolCategory: "corrosion",
        toolId: "zinc_life",
        toolTitle: "Galvanizing Coating Life",
        glossaryTerm: "Atmospheric Corrosivity (C1-CX)"
      }
    };
  }

  if (q.includes("ferc") || q.includes("881") || q.includes("aar")) {
    return {
      answer: "**FERC Order 881 (Ambient-Adjusted Ratings)**\n\nMandates transmission operators to calculate hourly ratings reflecting forecast temperatures:\n• Unlocks **15% to 35% additional transfer capacity** during cooler periods compared to static seasonal ratings.\n• Requires temperature intervals of ≤ 5°F (≤ 2.8°C) for at least 10 days ahead.\n• Accounts for solar heating during day vs nocturnal cooling.",
      nav: {
        toolCategory: "line_design",
        toolId: "ferc_aar",
        toolTitle: "FERC Order 881 AAR",
        glossaryTerm: "Ambient-Adjusted Ratings (FERC 881)"
      }
    };
  }

  // Check matching glossary term
  const match = GLOSSARY_TERMS.find(t =>
    q.includes(t.term.toLowerCase()) ||
    t.term.toLowerCase().includes(q)
  );

  if (match) {
    return {
      answer: `**${match.term}**\n*Standard Reference:* ${match.std} (${match.cat})\n\n**Engineering Definition:**\n${match.def}\n\n**Practical Application:**\n${match.ctx}`,
      nav: {
        toolCategory: null,
        toolId: null,
        toolTitle: null,
        glossaryTerm: match.term
      }
    };
  }

  return {
    answer: "I am your **Transmission Engineering Assistant**.\n\nI can provide direct answers and jump links for:\n1. **Line Design:** Catenary sag, NESC 250/232, FERC Order 881 AAR, emissivity, blowout, and IEEE 738 ampacity.\n2. **Corrosion:** Zinc life (ISO 9223), soil anchor pitting, AC interference, and cathodic protection.\n3. **Inspection:** Defect Priority Matrix (DSI), ASCE 10 buckling, wood pole shell, galloping, and OSHA MAD.\n4. **Lightning & Grounding:** Footing resistance, Wenner 4-point method, and shielding angles.\n5. **Hardware & ROW:** 67-conductor database, SIL impedance, Aeolian dampers, ROW width, NERC FAC-003 MVCD, and FAA Part 77.\n6. **Construction & Stringing:** IEEE 524 stringing blocks, guy/anchor sizing, and Broms drilled piers.\n\n*Try asking a question or click one of the quick question chips above!*",
    nav: null
  };
}

window.navigateToTool = function(cat, toolId) {
  chatIsOpen = false;
  const modal = document.getElementById("chatModal");
  if (modal) modal.classList.remove("open");

  const tab = document.querySelector(`.category-nav .nav-tab[data-category="${cat}"]`);
  if (tab) {
    tab.click();
    setTimeout(() => {
      selectSubTool(toolId);
    }, 50);
  }
};

window.navigateToGlossary = function(term) {
  chatIsOpen = false;
  const modal = document.getElementById("chatModal");
  if (modal) modal.classList.remove("open");

  const tab = document.querySelector(`.category-nav .nav-tab[data-category="glossary"]`);
  if (tab) {
    tab.click();
    setTimeout(() => {
      const searchInput = document.getElementById("globalSearchInput");
      if (searchInput) {
        searchInput.value = term;
        renderSearchResults(term.toLowerCase());
      }
    }, 50);
  }
};

// ======================== NEW FIELD ENGINEERING CALCULATORS ========================

// NESC 250B/250C Combined Ice/Wind & Running Angle Structure Load Calculator
function renderNescLoadingTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>NESC 250 Ice/Wind & Running Angle Loads</h3>
        <p class="panel-desc">Combined glaze ice, transverse wind, running angle pull 2H·sin(θ/2), and Grade B Table 253-1 factored loads.</p>
        <div class="form-group">
          <label>NESC Loading District (Rule 250B)</label>
          <select id="nescDist">
            <option value="heavy" selected>Heavy (0.50" ice, 4 psf wind, K=0.30)</option>
            <option value="medium">Medium (0.25" ice, 4 psf wind, K=0.20)</option>
            <option value="light">Light (0.00" ice, 9 psf wind, K=0.05)</option>
            <option value="extreme">Extreme Wind 250C (0" ice, 25 psf, K=0)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Quick-Load Conductor Preset (${CONDUCTORS.length} types)</label>
          <select id="nescCondPreset">${conductorSelectOptionsHtml("Drake", false)}</select>
        </div>
        <div class="form-group">
          <label>Conductor Diameter</label>
          <div class="input-with-unit">
            <input type="number" id="nescDiam" value="1.108" step="0.01">
            <span class="input-unit">in</span>
          </div>
        </div>
        <div class="form-group">
          <label>Bare Conductor Weight</label>
          <div class="input-with-unit">
            <input type="number" id="nescWt" value="1.094" step="0.01">
            <span class="input-unit">lb/ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Wind Span / Weight Span</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit">
              <input type="number" id="nescWindSpan" value="800">
              <span class="input-unit">ft wind</span>
            </div>
            <div class="input-with-unit">
              <input type="number" id="nescWtSpan" value="850">
              <span class="input-unit">ft wt</span>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label>Line Deflection Angle (θ) & Tension (H)</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit">
              <input type="number" id="nescAngle" value="12" step="1">
              <span class="input-unit">deg</span>
            </div>
            <div class="input-with-unit">
              <input type="number" id="nescTens" value="10000" step="250">
              <span class="input-unit">lbf</span>
            </div>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Per-Phase Structure Loading Results</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Resultant Conductor Unit Load</span><span class="metric-standard">NESC Rule 250B</span></div>
          <div class="metric-value-row"><span class="metric-value" id="nescResUnit">--</span><span class="metric-unit">${isSI ? "N/m" : "lb/ft"}</span></div>
          <div class="status-badge pass" id="nescUnitDetail">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Factored Vertical Load (Grade B 1.50×)</span><span class="metric-standard">Table 253-1</span></div>
          <div class="metric-value-row"><span class="metric-value" id="nescFactVert">--</span><span class="metric-unit">${isSI ? "kN" : "lbf"}</span></div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Factored Transverse Load (2.50W + 1.65T)</span><span class="metric-standard">Table 253-1</span></div>
          <div class="metric-value-row"><span class="metric-value" id="nescFactTrans">--</span><span class="metric-unit">${isSI ? "kN" : "lbf"}</span></div>
          <div class="status-badge pass" id="nescSwingBadge">--</div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="nescCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const distMap = {
      heavy: { ice: 0.50, wind: 4.0, k: 0.30, label: "NESC Heavy" },
      medium: { ice: 0.25, wind: 4.0, k: 0.20, label: "NESC Medium" },
      light: { ice: 0.0, wind: 9.0, k: 0.05, label: "NESC Light" },
      extreme: { ice: 0.0, wind: 25.0, k: 0.0, label: "NESC 250C Extreme Wind" }
    };
    const dCfg = distMap[document.getElementById("nescDist").value] || distMap.heavy;
    const diam = parseFloat(document.getElementById("nescDiam").value) || 1.108;
    const bareWt = parseFloat(document.getElementById("nescWt").value) || 1.094;
    const windSpan = parseFloat(document.getElementById("nescWindSpan").value) || 800;
    const wtSpan = parseFloat(document.getElementById("nescWtSpan").value) || 850;
    const angle = parseFloat(document.getElementById("nescAngle").value) || 0;
    const tens = parseFloat(document.getElementById("nescTens").value) || 10000;

    const iceWt = 1.2435 * dCfg.ice * (diam + dCfg.ice);
    const vUnit = bareWt + iceWt;
    const hUnit = dCfg.wind * ((diam + 2 * dCfg.ice) / 12.0);
    const resUnit = Math.sqrt(vUnit * vUnit + hUnit * hUnit) + dCfg.k;

    const vLoad = vUnit * wtSpan;
    const tWind = hUnit * Math.max(0, windSpan);
    const tAngle = 2.0 * Math.max(0, tens) * Math.sin((Math.abs(angle) * Math.PI) / 360.0);
    const tTotal = tWind + tAngle;
    const factV = vLoad * 1.50;
    const factT = tWind * 2.50 + tAngle * 1.65;
    const swing = vLoad > 0 ? (Math.atan2(tTotal, vLoad) * 180) / Math.PI : 90;

    const fMult = isSI ? 0.00444822 : 1.0;
    const uMult = isSI ? 14.5939 : 1.0;

    document.getElementById("nescResUnit").textContent = (resUnit * uMult).toFixed(2);
    document.getElementById("nescUnitDetail").textContent = `Ice: ${(iceWt * uMult).toFixed(2)} | Vertical: ${(vUnit * uMult).toFixed(2)} | Wind: ${(hUnit * uMult).toFixed(2)} ${isSI ? "N/m" : "lb/ft"}`;
    document.getElementById("nescFactVert").textContent = isSI ? (factV * fMult).toFixed(2) : Math.round(factV).toLocaleString();
    document.getElementById("nescFactTrans").textContent = isSI ? (factT * fMult).toFixed(2) : Math.round(factT).toLocaleString();

    const badge = document.getElementById("nescSwingBadge");
    if (wtSpan <= 0 || swing > 45) {
      badge.className = "status-badge alert";
      badge.textContent = `Swing: ${swing.toFixed(1)}° — High swing / uplift; check V-string or hold-down weight`;
    } else {
      badge.className = "status-badge pass";
      badge.textContent = `Insulator Swing: ${swing.toFixed(1)}° | Angle Pull: ${isSI ? (tAngle * fMult).toFixed(1) + " kN" : Math.round(tAngle) + " lbf"}`;
    }
    lastSummary = `District: ${dCfg.label}\nResultant Unit Load: ${(resUnit * uMult).toFixed(2)} ${isSI ? "N/m" : "lb/ft"}\nFactored Vertical (Grade B): ${isSI ? (factV * fMult).toFixed(2) + " kN" : Math.round(factV) + " lbf"}\nFactored Transverse (Grade B): ${isSI ? (factT * fMult).toFixed(2) + " kN" : Math.round(factT) + " lbf"}\nInsulator Swing Angle: ${swing.toFixed(1)} deg`;
  };

  document.getElementById("nescCondPreset").addEventListener("change", (e) => {
    const c = CONDUCTORS[parseInt(e.target.value)];
    if (c) {
      document.getElementById("nescDiam").value = c.diamIn;
      document.getElementById("nescWt").value = c.wtLbFt;
      calc();
    }
  });
  ["nescDist", "nescDiam", "nescWt", "nescWindSpan", "nescWtSpan", "nescAngle", "nescTens"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  document.getElementById("nescCopyBtn").addEventListener("click", (e) => copyFieldReport("NESC 250 Structure Loading", lastSummary, e.target));
  calc();
}

// 3-Phase Line Impedance & Surge Impedance Loading (SIL) Calculator
function renderLineImpedanceSilTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>3-Phase Line Impedance & SIL</h3>
        <p class="panel-desc">60 Hz positive-sequence X_L, B_C, Z_c, SIL (MW), charging MVAR, voltage drop % & losses per EPRI Red Book.</p>
        <div class="form-group">
          <label>Conductor Preset</label>
          <select id="silCond">
            ${CONDUCTORS.filter(c => c.type !== "OHGW" && c.type !== "OPGW").map((c, idx) => `<option value="${idx}" ${c.codeWord === "Drake" ? "selected" : ""}>${c.codeWord} (${c.kcmil} kcmil ${c.type})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>System Voltage (kV) & Bundle Count</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit"><input type="number" id="silKv" value="230"><span class="input-unit">kV</span></div>
            <select id="silBundle">
              <option value="1" selected>1 (Single)</option>
              <option value="2">2 (Twin)</option>
              <option value="3">3 (Tri)</option>
              <option value="4">4 (Quad)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Phase GMD & Bundle Spacing</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit"><input type="number" id="silGmd" value="22"><span class="input-unit">ft GMD</span></div>
            <div class="input-with-unit"><input type="number" id="silBsp" value="18"><span class="input-unit">in spc</span></div>
          </div>
        </div>
        <div class="form-group">
          <label>Line Length (mi) & Load Transfer (MVA)</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit"><input type="number" id="silLen" value="40"><span class="input-unit">mi</span></div>
            <div class="input-with-unit"><input type="number" id="silMva" value="200"><span class="input-unit">MVA</span></div>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Electrical Parameters & Loading Profile</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Surge Impedance Loading (SIL)</span><span class="metric-standard">V² / Z_c</span></div>
          <div class="metric-value-row"><span class="metric-value" id="silMw">--</span><span class="metric-unit">MW</span></div>
          <div class="status-badge pass" id="silStatus">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Series Impedance (R + jX_L @ 60 Hz)</span><span class="metric-standard">Positive Seq</span></div>
          <div class="metric-value-row"><span class="metric-value" id="silXl">--</span><span class="metric-unit">Ω/mi</span></div>
          <div class="status-badge pass" id="silZcDetail">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Voltage Drop & Line Charging</span><span class="metric-standard">PF 0.95 Lagging</span></div>
          <div class="metric-value-row"><span class="metric-value" id="silVdrop">--</span><span class="metric-unit">% ΔV</span></div>
          <div class="status-badge pass" id="silLossDetail">--</div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="silCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  const phaseConds = CONDUCTORS.filter(c => c.type !== "OHGW" && c.type !== "OPGW");
  let lastSummary = "";
  const calc = () => {
    const cond = phaseConds[parseInt(document.getElementById("silCond").value, 10)] || phaseConds[4];
    const kv = parseFloat(document.getElementById("silKv").value) || 230;
    const n = parseInt(document.getElementById("silBundle").value, 10) || 1;
    const gmd = parseFloat(document.getElementById("silGmd").value) || 22;
    const bspIn = parseFloat(document.getElementById("silBsp").value) || 18;
    const len = parseFloat(document.getElementById("silLen").value) || 40;
    const mva = parseFloat(document.getElementById("silMva").value) || 200;

    const rFt = Math.max(0.005, cond.diamIn / 24.0);
    const gmrFt = 0.809 * rFt;
    const sFt = Math.max(0.5, bspIn / 12.0);
    const dSl = n === 1 ? gmrFt : n === 2 ? Math.sqrt(gmrFt * sFt) : n === 3 ? Math.cbrt(gmrFt * sFt * sFt) : 1.091 * Math.pow(gmrFt * Math.pow(sFt, 3), 0.25);
    const dSc = n === 1 ? rFt : n === 2 ? Math.sqrt(rFt * sFt) : n === 3 ? Math.cbrt(rFt * sFt * sFt) : 1.091 * Math.pow(rFt * Math.pow(sFt, 3), 0.25);
    const safeGmd = Math.max(gmd, Math.max(dSl, dSc) * 2.0);
    const lnL = Math.log(safeGmd / dSl);
    const lnC = Math.log(safeGmd / dSc);

    const rEq = cond.r75 / n;
    const xL = 0.12134 * lnL;
    const bC = 33.753 / lnC;
    const zc = 59.958 * Math.sqrt(lnL * lnC);
    const sil = (kv * kv) / zc;
    const chgMvar = kv * kv * (bC * 1e-6) * len;

    const pf = 0.95;
    const sinP = Math.sqrt(1 - pf * pf);
    const amps = (mva * 1000) / (Math.sqrt(3) * kv);
    const vDropPct = ((amps * (rEq * len * pf + xL * len * sinP)) / ((kv * 1000) / Math.sqrt(3))) * 100;
    const lossMw = (3 * amps * amps * rEq * len) / 1e6;

    document.getElementById("silMw").textContent = sil.toFixed(1);
    document.getElementById("silXl").textContent = `${rEq.toFixed(3)} + j${xL.toFixed(3)}`;
    document.getElementById("silZcDetail").textContent = `Z_c = ${zc.toFixed(1)} Ω | B_C = ${bC.toFixed(2)} µS/mi | Charging = ${chgMvar.toFixed(1)} MVAR`;
    document.getElementById("silVdrop").textContent = vDropPct.toFixed(2);
    document.getElementById("silLossDetail").textContent = `Active I²R Losses: ${lossMw.toFixed(2)} MW (${amps.toFixed(0)} A)`;

    const st = document.getElementById("silStatus");
    const ratio = (mva * pf) / sil;
    if (vDropPct > 5.0) {
      st.className = "status-badge alert";
      st.textContent = `HIGH DROP (${vDropPct.toFixed(1)}%) — Consider bundling or reactive compensation`;
    } else if (ratio > 1.5) {
      st.className = "status-badge warn";
      st.textContent = `HEAVY INDUCTIVE (${ratio.toFixed(2)}× SIL) — Net MVAR absorption`;
    } else if (ratio < 0.7) {
      st.className = "status-badge warn";
      st.textContent = `LIGHT CAPACITIVE (${ratio.toFixed(2)}× SIL) — Net charging MVAR / Ferranti rise`;
    } else {
      st.className = "status-badge pass";
      st.textContent = `BALANCED (${ratio.toFixed(2)}× SIL) — Near flat voltage profile`;
    }
    lastSummary = `Conductor: ${n}x ${cond.codeWord} @ ${kv} kV (${len} mi)\nZ1: ${rEq.toFixed(3)} + j${xL.toFixed(3)} ohm/mi | Z_c: ${zc.toFixed(1)} ohm\nSIL: ${sil.toFixed(1)} MW | Charging: ${chgMvar.toFixed(1)} MVAR\nLoad: ${mva} MVA => ΔV: ${vDropPct.toFixed(2)}% | Losses: ${lossMw.toFixed(2)} MW`;
  };

  ["silCond", "silKv", "silBundle", "silGmd", "silBsp", "silLen", "silMva"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  document.getElementById("silCopyBtn").addEventListener("click", (e) => copyFieldReport("3-Phase Line Impedance & SIL", lastSummary, e.target));
  calc();
}

// Conductor Galloping Ellipse & Phase Clash Check (EPRI Orange Book / CIGRE TB 322)
function renderGallopingEllipseTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Galloping Ellipse & Phase Clash</h3>
        <p class="panel-desc">Evaluates single-loop vs double-loop ice galloping clearance envelopes per EPRI Orange Book & CIGRE TB 322.</p>
        <div class="canvas-wrapper">
          <canvas id="gallopCanvas"></canvas>
        </div>
        <div class="form-group">
          <label>Galloping Oscillation Mode</label>
          <select id="galMode">
            <option value="double" selected>Double-Loop / 2nd Mode (0.4·Sag + 1 ft)</option>
            <option value="single">Single-Loop / 1st Mode (1.0·Sag + 1 ft)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Iced Mid-Span Sag & Line Voltage</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit"><input type="number" id="galSag" value="18"><span class="input-unit">ft sag</span></div>
            <div class="input-with-unit"><input type="number" id="galKv" value="230"><span class="input-unit">kV</span></div>
          </div>
        </div>
        <div class="form-group">
          <label>Vertical Phase Spacing & Horizontal Offset</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit"><input type="number" id="galVert" value="16"><span class="input-unit">ft vert</span></div>
            <div class="input-with-unit"><input type="number" id="galHoriz" value="4"><span class="input-unit">ft horiz</span></div>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Phase-to-Phase Clearance Margin</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Minimum Air Gap Between Ellipses</span><span class="metric-standard">EPRI Davison Ellipse</span></div>
          <div class="metric-value-row"><span class="metric-value" id="galGap">--</span><span class="metric-unit">ft</span></div>
          <div class="status-badge pass" id="galBadge">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Ellipse Envelope (Major × Minor)</span><span class="metric-standard">CIGRE TB 322</span></div>
          <div class="metric-value-row"><span class="metric-value" id="galAxes">--</span><span class="metric-unit">ft</span></div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="galCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const isSingle = document.getElementById("galMode").value === "single";
    const sag = Math.max(2, parseFloat(document.getElementById("galSag").value) || 18);
    const kv = parseFloat(document.getElementById("galKv").value) || 230;
    const vert = parseFloat(document.getElementById("galVert").value) || 16;
    const horiz = parseFloat(document.getElementById("galHoriz").value) || 4;

    const major = isSingle ? sag + 1.0 : 0.4 * sag + 1.0;
    const minor = 0.4 * major;
    const a = major / 2.0;
    const b = minor / 2.0;
    const dist = Math.hypot(vert, horiz);
    const ang = Math.atan2(vert, horiz);
    const dirR = (a * b) / Math.hypot(a * Math.cos(ang), b * Math.sin(ang));
    const gap = dist - 2 * dirR;
    const reqGap = kv * 0.015 + 1.0;
    const pass = gap >= reqGap;

    document.getElementById("galGap").textContent = gap.toFixed(2);
    document.getElementById("galAxes").textContent = `${major.toFixed(1)} × ${minor.toFixed(1)}`;
    const badge = document.getElementById("galBadge");
    if (gap < 0) {
      badge.className = "status-badge alert";
      badge.textContent = `CLASH RISK (${Math.abs(gap).toFixed(1)} ft overlap) — Install Interphase Spacers (IPS)`;
    } else if (!pass) {
      badge.className = "status-badge warn";
      badge.textContent = `LOW MARGIN (< ${reqGap.toFixed(1)} ft required) — Add offset or interphase spacers`;
    } else {
      badge.className = "status-badge pass";
      badge.textContent = `PASS — Meets ${reqGap.toFixed(1)} ft momentary air gap requirement`;
    }

    // Draw ellipses on canvas
    const canvas = document.getElementById("gallopCanvas");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      canvas.width = canvas.clientWidth || 360;
      canvas.height = 180;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scale = Math.min(canvas.height / Math.max(vert + major + 8, 22), canvas.width / Math.max(horiz + minor + 14, 24));
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const dx = (horiz * scale) / 2;
      const dy = (vert * scale) / 2;
      const rx = (minor * scale) / 2;
      const ry = (major * scale) / 2;
      const color = pass ? "#10b981" : "#ef4444";

      [[-dx, -dy, "Phase A"], [dx, dy, "Phase B"]].forEach(([ox, oy, lbl]) => {
        ctx.beginPath();
        ctx.ellipse(cx + ox, cy + oy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = pass ? "rgba(16,185,129,0.16)" : "rgba(239,68,68,0.18)";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + ox, cy + oy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });
    }

    lastSummary = `Mode: ${isSingle ? "Single-Loop" : "Double-Loop"} | Sag: ${sag} ft | ${kv} kV\nSpacing: ${vert} ft Vert / ${horiz} ft Horiz\nEllipse: ${major.toFixed(1)} x ${minor.toFixed(1)} ft\nMin Air Gap: ${gap.toFixed(2)} ft (Req: ${reqGap.toFixed(2)} ft) => ${pass ? "PASS" : "FAIL"}`;
  };

  ["galMode", "galSag", "galKv", "galVert", "galHoriz"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  document.getElementById("galCopyBtn").addEventListener("click", (e) => copyFieldReport("Galloping Ellipse Clearance Check", lastSummary, e.target));
  calc();
}

// ======================== FERC 881, REGULATORY & CONSTRUCTION CALCULATORS ========================

// FERC Order 881 Ambient-Adjusted Rating (AAR) Calculator
function renderFercAarTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>FERC Order 881 Ambient-Adjusted Rating (AAR)</h3>
        <p class="panel-desc">Hourly IEEE Std 738 thermal rating vs. conservative 40°C daytime static design basis (18 CFR § 35.28)</p>
        <div class="form-group">
          <label>Conductor Selection (${CONDUCTORS.length} database presets)</label>
          <select id="fercCond">${conductorSelectOptionsHtml("Drake", true)}</select>
        </div>
        <div class="form-group">
          <label>Forecast Ambient Air Temperature</label>
          <div class="input-with-unit">
            <input type="number" id="fercAmb" value="20" step="1">
            <span class="input-unit">°C</span>
          </div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('fercAmb', 0)">0°C (Winter)</span>
            <span class="preset-chip" onclick="setVal('fercAmb', 15)">15°C (Cool)</span>
            <span class="preset-chip" onclick="setVal('fercAmb', 25)">25°C (Mild)</span>
            <span class="preset-chip" onclick="setVal('fercAmb', 45)">45°C (Heatwave)</span>
          </div>
        </div>
        <div class="switch-card">
          <div class="switch-card-text">
            <strong>Daytime Solar Heating</strong>
            <span id="fercDayDesc">Daytime (1,000 W/m² full solar irradiance)</span>
          </div>
          <input type="checkbox" id="fercDaytime" checked>
        </div>
        <div class="form-group">
          <label>Max Conductor Operating Temperature</label>
          <div class="input-with-unit">
            <input type="number" id="fercMaxT" value="75" step="5">
            <span class="input-unit">°C</span>
          </div>
        </div>
        <div class="form-group">
          <label>System Operating Voltage</label>
          <div class="input-with-unit">
            <input type="number" id="fercVolt" value="230">
            <span class="input-unit">kV</span>
          </div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('fercVolt', 115)">115 kV</span>
            <span class="preset-chip" onclick="setVal('fercVolt', 230)">230 kV</span>
            <span class="preset-chip" onclick="setVal('fercVolt', 345)">345 kV</span>
            <span class="preset-chip" onclick="setVal('fercVolt', 500)">500 kV</span>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>AAR Capacity Comparison</h3>
        <div class="metric-box">
          <div class="metric-header">
            <span>Hourly AAR Rating</span>
            <span class="metric-standard">FERC Order 881</span>
          </div>
          <div class="metric-value-row">
            <span class="metric-value" id="fercResAar">--</span>
            <span class="metric-unit">Amperes</span>
          </div>
          <div class="status-badge pass" id="fercResBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Static vs. Ambient-Adjusted Breakdown</div>
          <div class="breakdown-row"><span>Static Design Basis (40°C Day)</span><strong id="fercBkStatic">--</strong></div>
          <div class="breakdown-row"><span>Hourly AAR Rating</span><strong id="fercBkAar">--</strong></div>
          <div class="breakdown-row"><span>Capacity Delta (%)</span><strong id="fercBkPct">--</strong></div>
          <div class="breakdown-row"><span>3-Phase Transfer Delta</span><strong id="fercBkMva">--</strong></div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Engineering Assessment</span><span class="metric-standard">18 CFR § 35.28</span></div>
          <p id="fercResNote" style="font-size: 0.85rem; color: var(--text-main); line-height: 1.45;"></p>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="fercCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const c = CONDUCTORS[parseInt(document.getElementById("fercCond").value)] || CONDUCTORS[1];
    const amb = parseFloat(document.getElementById("fercAmb").value);
    const ambC = Number.isFinite(amb) ? amb : 20;
    const isDay = document.getElementById("fercDaytime").checked;
    const maxT = parseFloat(document.getElementById("fercMaxT").value) || 75;
    const kv = parseFloat(document.getElementById("fercVolt").value) || 230;

    document.getElementById("fercDayDesc").textContent = isDay
      ? "Daytime (1,000 W/m² full solar irradiance)"
      : "Nighttime (0 W/m² solar heat gain — nocturnal cooling)";

    const dM = (c.diamIn * 25.4) / 1000.0;
    const rPerM = (c.r75 / 1.60934) / 1000.0;
    const sigma = 5.670374e-8;
    const wind = 0.61;

    const computeAmp = (tAmb, solarW) => {
      const dt = Math.max(1.0, maxT - tAmb);
      const rhoAir = 1.293 - 0.00152 * ((maxT + tAmb) / 2.0);
      const re = (dM * wind * rhoAir) / 1.81e-5;
      const qc = (1.01 + 0.371 * Math.pow(re, 0.52)) * 0.0242 * dt;
      const qr = Math.PI * dM * 0.8 * sigma * (Math.pow(maxT + 273.15, 4) - Math.pow(tAmb + 273.15, 4));
      const qs = 0.8 * solarW * dM;
      return Math.sqrt(Math.max(10.0, qc + qr - qs) / Math.max(1e-6, rPerM));
    };

    const staticAmp = computeAmp(40.0, 1000.0);
    const aarAmp = computeAmp(ambC, isDay ? 1000.0 : 0.0);
    const gainPct = ((aarAmp - staticAmp) / staticAmp) * 100.0;
    const gainMva = (Math.sqrt(3) * kv * (aarAmp - staticAmp)) / 1000.0;

    document.getElementById("fercResAar").textContent = Math.round(aarAmp).toLocaleString();
    const badge = document.getElementById("fercResBadge");
    badge.className = `status-badge ${gainPct >= 5 ? "pass" : (gainPct < -5 ? "alert" : "warn")}`;
    badge.textContent = `${gainPct >= 0 ? "+" : ""}${gainPct.toFixed(1)}% vs Static (${gainMva >= 0 ? "+" : ""}${gainMva.toFixed(1)} MVA @ ${kv} kV)`;

    document.getElementById("fercBkStatic").textContent = `${Math.round(staticAmp)} A`;
    document.getElementById("fercBkAar").textContent = `${Math.round(aarAmp)} A`;
    document.getElementById("fercBkPct").textContent = `${gainPct >= 0 ? "+" : ""}${gainPct.toFixed(1)}%`;
    document.getElementById("fercBkMva").textContent = `${gainMva >= 0 ? "+" : ""}${gainMva.toFixed(1)} MVA`;

    let note = "";
    if (gainPct >= 20) note = `MAJOR CAPACITY UNLOCKED (+${gainPct.toFixed(1)}%): Cool temperatures / reduced solar heating unlock +${gainMva.toFixed(1)} MVA of transmission headroom.`;
    else if (gainPct >= 5) note = `MODERATE CAPACITY GAIN (+${gainPct.toFixed(1)}%): Favorable ambient conditions yield +${gainMva.toFixed(1)} MVA per FERC 881 hourly lookup.`;
    else if (gainPct >= -5) note = `NOMINAL RATING: Real-time ambient conditions are close to the 40°C static planning basis.`;
    else note = `MANDATORY DERATING (${gainPct.toFixed(1)}%): High ambient heat exceeds 40°C static basis; FERC 881 mandates derating to protect sag clearances.`;
    document.getElementById("fercResNote").textContent = note;

    lastSummary = `Conductor: ${c.codeWord} (${c.type}) | Max Temp: ${maxT}°C | Voltage: ${kv} kV\nAmbient: ${ambC}°C (${isDay ? "Daytime" : "Nighttime"})\nStatic (40°C Day): ${Math.round(staticAmp)} A | Hourly AAR: ${Math.round(aarAmp)} A\nCapacity Gain: ${gainPct >= 0 ? "+" : ""}${gainPct.toFixed(1)}% (${gainMva >= 0 ? "+" : ""}${gainMva.toFixed(1)} MVA)`;
  };

  document.getElementById("fercCond").addEventListener("change", (e) => {
    const c = CONDUCTORS[parseInt(e.target.value)];
    if (c && c.maxTempC) document.getElementById("fercMaxT").value = c.maxTempC;
    calc();
  });
  ["fercAmb", "fercMaxT", "fercVolt"].forEach(id => document.getElementById(id).addEventListener("input", calc));
  document.getElementById("fercDaytime").addEventListener("change", calc);
  document.getElementById("fercCopyBtn").addEventListener("click", (e) => copyFieldReport("FERC Order 881 AAR", lastSummary, e.target));
  calc();
}

// Conductor Emissivity & Solar Absorptivity Tool
function renderEmissivityTool(container) {
  const presets = [
    { key: "new", label: "New / Bright Unweathered Aluminum", eps: 0.23, alpha: 0.23, years: "0–1 yrs" },
    { key: "mild", label: "Slightly Weathered (Rural / Inland)", eps: 0.50, alpha: 0.50, years: "1–5 yrs" },
    { key: "aged", label: "Aged Weathered (IEEE 738 Default)", eps: 0.80, alpha: 0.80, years: "5–20 yrs" },
    { key: "ind", label: "Heavily Oxidized / Industrial Soot", eps: 0.90, alpha: 0.90, years: "15+ yrs" },
    { key: "coat", label: "High-Emissivity Spectrally Selective Coating", eps: 0.92, alpha: 0.35, years: "Factory Coated" }
  ];

  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Conductor Emissivity & Solar Absorptivity</h3>
        <p class="panel-desc">IEEE Std 738 radiative cooling vs. solar heat gain impact on steady-state ampacity</p>
        <div class="form-group">
          <label>Surface Condition Preset</label>
          <select id="emPreset">
            ${presets.map(p => `<option value="${p.key}" ${p.key === "aged" ? "selected" : ""}>${p.label} (ε=${p.eps}, α=${p.alpha})</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Conductor Operating Temp (T_c)</label>
          <div class="input-with-unit"><input type="number" id="emTc" value="75"><span class="input-unit">°C</span></div>
        </div>
        <div class="form-group">
          <label>Ambient Air Temp (T_a)</label>
          <div class="input-with-unit"><input type="number" id="emTa" value="35"><span class="input-unit">°C</span></div>
        </div>
        <div class="form-group">
          <label>Solar Irradiance</label>
          <div class="input-with-unit"><input type="number" id="emSolar" value="1000" step="50"><span class="input-unit">W/m²</span></div>
        </div>
      </div>
      <div class="panel">
        <h3>Radiative Impact Results</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Ampacity Impact vs. Standard (ε=0.5/α=0.5)</span><span class="metric-standard">IEEE Std 738 Clause 6</span></div>
          <div class="metric-value-row"><span class="metric-value" id="emResVar">--</span><span class="metric-unit">%</span></div>
          <div class="status-badge pass" id="emResBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Surface Optical Properties & Heat Flux</div>
          <div class="breakdown-row"><span>Thermal Emissivity (ε)</span><strong id="emBkEps">--</strong></div>
          <div class="breakdown-row"><span>Solar Absorptivity (α)</span><strong id="emBkAlpha">--</strong></div>
          <div class="breakdown-row"><span>Radiative Heat Loss (q_r)</span><strong id="emBkQr">--</strong></div>
          <div class="breakdown-row"><span>Solar Heat Gain (q_s)</span><strong id="emBkQs">--</strong></div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const p = presets.find(x => x.key === document.getElementById("emPreset").value) || presets[2];
    const tc = parseFloat(document.getElementById("emTc").value) || 75;
    const ta = parseFloat(document.getElementById("emTa").value) || 35;
    const solar = parseFloat(document.getElementById("emSolar").value) || 1000;
    const dM = 0.02814;
    const sigma = 5.670374e-8;
    const qc = 24.5 * Math.max(1, tc - ta) / 40.0;

    const qrBase = Math.PI * dM * 0.5 * sigma * (Math.pow(tc + 273.15, 4) - Math.pow(ta + 273.15, 4));
    const qsBase = 0.5 * solar * dM;
    const netBase = Math.max(1, qc + qrBase - qsBase);

    const qr = Math.PI * dM * p.eps * sigma * (Math.pow(tc + 273.15, 4) - Math.pow(ta + 273.15, 4));
    const qs = p.alpha * solar * dM;
    const net = Math.max(1, qc + qr - qs);
    const variancePct = (Math.sqrt(net / netBase) - 1.0) * 100.0;

    document.getElementById("emResVar").textContent = `${variancePct >= 0 ? "+" : ""}${variancePct.toFixed(1)}`;
    const badge = document.getElementById("emResBadge");
    badge.className = `status-badge ${variancePct >= 0 ? "pass" : "warn"}`;
    badge.textContent = `${p.label} (${p.years})`;
    document.getElementById("emBkEps").textContent = p.eps.toFixed(2);
    document.getElementById("emBkAlpha").textContent = p.alpha.toFixed(2);
    document.getElementById("emBkQr").textContent = `${qr.toFixed(2)} W/m`;
    document.getElementById("emBkQs").textContent = `${qs.toFixed(2)} W/m`;
  };

  ["emPreset", "emTc", "emTa", "emSolar"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  calc();
}

// NESC Rule 232 Ground Clearance Calculator
function renderNescClearanceTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>NESC Rule 232 Ground Clearance</h3>
        <p class="panel-desc">NESC C2-2023 Table 232-1 base clearance + 0.4 in/kV over 22 kV + altitude adder above 3,300 ft</p>
        <div class="form-group">
          <label>Terrain / Crossing Category</label>
          <select id="n232Terrain">
            <option value="18.5" selected>Roads, Streets & Highways (18.5 ft base)</option>
            <option value="26.5">Railroad Tracks (26.5 ft base)</option>
            <option value="18.5">Driveways, Parking & Cultivated Fields (18.5 ft base)</option>
            <option value="14.5">Pedestrian-Only Spaces (14.5 ft base)</option>
            <option value="29.5">Waterways / Sailboat Lakes 20–200 acres (29.5 ft base)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Phase-to-Phase Line Voltage</label>
          <div class="input-with-unit"><input type="number" id="n232Volt" value="230"><span class="input-unit">kV</span></div>
        </div>
        <div class="form-group">
          <label>Site Elevation (Altitude)</label>
          <div class="input-with-unit"><input type="number" id="n232Alt" value="1000"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Actual / Design Mid-Span Clearance</label>
          <div class="input-with-unit"><input type="number" id="n232Actual" value="30"><span class="input-unit">ft</span></div>
        </div>
      </div>
      <div class="panel">
        <h3>Compliance Verification</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Total Required Minimum Clearance</span><span class="metric-standard">NESC Table 232-1</span></div>
          <div class="metric-value-row"><span class="metric-value" id="n232Req">--</span><span class="metric-unit">${isSI ? "m" : "ft"}</span></div>
          <div class="status-badge pass" id="n232Badge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Clearance Adder Breakdown</div>
          <div class="breakdown-row"><span>Base Clearance (≤ 22 kV)</span><strong id="n232BkBase">--</strong></div>
          <div class="breakdown-row"><span>Voltage Adder (0.4 in/kV > 22 kV)</span><strong id="n232BkVolt">--</strong></div>
          <div class="breakdown-row"><span>Altitude Adder (3%/1000 ft > 3300 ft)</span><strong id="n232BkAlt">--</strong></div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const baseFt = parseFloat(document.getElementById("n232Terrain").value) || 18.5;
    const kv = parseFloat(document.getElementById("n232Volt").value) || 230;
    const altFt = parseFloat(document.getElementById("n232Alt").value) || 1000;
    const actualFt = parseFloat(document.getElementById("n232Actual").value) || 30;

    const vAdderFt = (Math.max(0, kv - 22.0) * 0.4) / 12.0;
    const subFt = baseFt + vAdderFt;
    const altAdderFt = subFt * (Math.max(0, altFt - 3300.0) / 1000.0) * 0.03;
    const reqFt = subFt + altAdderFt;
    const marginFt = actualFt - reqFt;

    const mult = isSI ? 0.3048 : 1.0;
    const u = isSI ? "m" : "ft";
    document.getElementById("n232Req").textContent = (reqFt * mult).toFixed(2);
    const badge = document.getElementById("n232Badge");
    badge.className = `status-badge ${marginFt >= 0 ? "pass" : "alert"}`;
    badge.textContent = marginFt >= 0
      ? `COMPLIANT — Margin: +${(marginFt * mult).toFixed(2)} ${u}`
      : `CLEARANCE VIOLATION — Deficit: ${(marginFt * mult).toFixed(2)} ${u}`;
    document.getElementById("n232BkBase").textContent = `${(baseFt * mult).toFixed(2)} ${u}`;
    document.getElementById("n232BkVolt").textContent = `+${(vAdderFt * mult).toFixed(2)} ${u}`;
    document.getElementById("n232BkAlt").textContent = `+${(altAdderFt * mult).toFixed(2)} ${u}`;
  };

  ["n232Terrain", "n232Volt", "n232Alt", "n232Actual"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  calc();
}

// OSHA 1910.269 Live-Line Minimum Approach Distance (MAD) Calculator
function renderOshaMadTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>OSHA 1910.269 Live-Line MAD</h3>
        <p class="panel-desc">IEEE Std 516 / OSHA 29 CFR 1910.269(l)(3) Phase-to-Ground & Phase-to-Phase Minimum Approach Distance</p>
        <div class="form-group">
          <label>Line-to-Line Voltage</label>
          <div class="input-with-unit"><input type="number" id="madVolt" value="230"><span class="input-unit">kV</span></div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('madVolt', 69)">69 kV</span>
            <span class="preset-chip" onclick="setVal('madVolt', 138)">138 kV</span>
            <span class="preset-chip" onclick="setVal('madVolt', 230)">230 kV</span>
            <span class="preset-chip" onclick="setVal('madVolt', 500)">500 kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Work Site Elevation</label>
          <div class="input-with-unit"><input type="number" id="madAlt" value="1000"><span class="input-unit">ft</span></div>
        </div>
      </div>
      <div class="panel">
        <h3>Required Live-Line MAD</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Phase-to-Ground MAD</span><span class="metric-standard">OSHA 1910.269</span></div>
          <div class="metric-value-row"><span class="metric-value" id="madPhG">--</span><span class="metric-unit">${isSI ? "m" : "ft"}</span></div>
          <div class="status-badge pass" id="madDetail">--</div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Phase-to-Phase MAD</span><span class="metric-standard">IEEE Std 516</span></div>
          <div class="metric-value-row"><span class="metric-value" id="madPhPh">--</span><span class="metric-unit">${isSI ? "m" : "ft"}</span></div>
        </div>
      </div>
    </div>
  `;

  const calc = () => {
    const kv = parseFloat(document.getElementById("madVolt").value) || 230;
    const alt = parseFloat(document.getElementById("madAlt").value) || 1000;
    const t = kv <= 242 ? 3.0 : kv <= 362 ? 2.4 : kv <= 550 ? 2.0 : 1.8;
    const a = alt <= 2950 ? 1.00 : alt <= 3940 ? 1.04 : alt <= 4920 ? 1.07 : alt <= 5900 ? 1.11 : alt <= 6890 ? 1.15 : alt <= 7870 ? 1.19 : alt <= 9840 ? 1.28 : 1.35;

    const vPeakG = (kv * Math.SQRT2 / Math.sqrt(3)) * t;
    const vPeakP = (kv * Math.SQRT2) * t;
    const deG = Math.pow(vPeakG / 520.0, 1.35) * a * 0.45;
    const deP = Math.pow(vPeakP / 520.0, 1.35) * a * 0.45;
    const madGM = Math.max(0.9, deG + 0.61);
    const madPM = Math.max(1.2, deP * 1.35 + 0.61);

    const mult = isSI ? 1.0 : 3.28084;
    document.getElementById("madPhG").textContent = (madGM * mult).toFixed(2);
    document.getElementById("madPhPh").textContent = (madPM * mult).toFixed(2);
    document.getElementById("madDetail").textContent = `Transient Factor T = ${t.toFixed(1)} p.u. • Altitude Factor A = ${a.toFixed(2)} • Ergonomic D_M = 2.0 ft (0.61 m)`;
  };

  ["madVolt", "madAlt"].forEach(id => document.getElementById(id).addEventListener("input", calc));
  calc();
}

// NERC FAC-003-4 Minimum Vegetation Clearance Distance (MVCD) Calculator
function renderNercMvcdTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>NERC FAC-003-4 Vegetation MVCD</h3>
        <p class="panel-desc">Gallet switching-surge air gap flashover clearance with altitude & wind sway buffer</p>
        <div class="form-group">
          <label>Line Operating Voltage</label>
          <div class="input-with-unit"><input type="number" id="mvcdVolt" value="230"><span class="input-unit">kV</span></div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('mvcdVolt', 115)">115 kV</span>
            <span class="preset-chip" onclick="setVal('mvcdVolt', 230)">230 kV</span>
            <span class="preset-chip" onclick="setVal('mvcdVolt', 345)">345 kV</span>
            <span class="preset-chip" onclick="setVal('mvcdVolt', 500)">500 kV</span>
          </div>
        </div>
        <div class="form-group">
          <label>Switching Surge Factor (T)</label>
          <div class="input-with-unit"><input type="number" id="mvcdT" value="2.4" step="0.1"><span class="input-unit">p.u.</span></div>
        </div>
        <div class="form-group">
          <label>Site Elevation (Altitude)</label>
          <div class="input-with-unit"><input type="number" id="mvcdAlt" value="1500"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Observed Tree-to-Conductor Distance</label>
          <div class="input-with-unit"><input type="number" id="mvcdObs" value="12.0" step="0.5"><span class="input-unit">ft</span></div>
        </div>
      </div>
      <div class="panel">
        <h3>FAC-003-4 Compliance Results</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Total Required MVCD (incl. 3 ft Wind Buffer)</span><span class="metric-standard">NERC FAC-003-4</span></div>
          <div class="metric-value-row"><span class="metric-value" id="mvcdReq">--</span><span class="metric-unit">${isSI ? "m" : "ft"}</span></div>
          <div class="status-badge pass" id="mvcdBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Gallet Air Gap & Compliance Breakdown</div>
          <div class="breakdown-row"><span>Electrical MVCD Air Gap</span><strong id="mvcdBkElec">--</strong></div>
          <div class="breakdown-row"><span>Wind Sway & Growth Buffer</span><strong id="mvcdBkWind">--</strong></div>
          <div class="breakdown-row"><span>Altitude Correction Factor (A)</span><strong id="mvcdBkAlt">--</strong></div>
          <div class="breakdown-row"><span>Observed Vegetation Margin</span><strong id="mvcdBkMargin">--</strong></div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="mvcdCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const kv = parseFloat(document.getElementById("mvcdVolt").value) || 230;
    const t = parseFloat(document.getElementById("mvcdT").value) || 2.4;
    const alt = parseFloat(document.getElementById("mvcdAlt").value) || 1500;
    const obsFt = parseFloat(document.getElementById("mvcdObs").value) || 12.0;

    const a = alt <= 1000 ? 1.00 : alt <= 3000 ? 1.04 : alt <= 5000 ? 1.09 : alt <= 7000 ? 1.15 : alt <= 9000 ? 1.22 : 1.30;
    const vPeak = (kv * Math.SQRT2 / Math.sqrt(3)) * t;
    const ratio = (3400.0 * a) / Math.max(10.0, vPeak);
    const dM = ratio > 1.05 ? 8.0 / (ratio - 1.0) : 5.0;
    const elecFt = Math.max(1.5, dM * 3.28084);
    const windFt = 3.0;
    const totalFt = elecFt + windFt;
    const marginFt = obsFt - totalFt;

    const mult = isSI ? 0.3048 : 1.0;
    const u = isSI ? "m" : "ft";
    document.getElementById("mvcdReq").textContent = (totalFt * mult).toFixed(2);
    const badge = document.getElementById("mvcdBadge");
    badge.className = `status-badge ${marginFt >= 0 ? "pass" : "alert"}`;
    badge.textContent = marginFt >= 0
      ? `COMPLIANT — Margin +${(marginFt * mult).toFixed(2)} ${u}`
      : `FAC-003 VIOLATION ALERT — Immediate trim required (${(marginFt * mult).toFixed(2)} ${u})`;
    document.getElementById("mvcdBkElec").textContent = `${(elecFt * mult).toFixed(2)} ${u}`;
    document.getElementById("mvcdBkWind").textContent = `${(windFt * mult).toFixed(2)} ${u}`;
    document.getElementById("mvcdBkAlt").textContent = `${a.toFixed(2)}×`;
    document.getElementById("mvcdBkMargin").textContent = `${marginFt >= 0 ? "+" : ""}${(marginFt * mult).toFixed(2)} ${u}`;

    lastSummary = `Line: ${kv} kV | T = ${t} p.u. | Elevation: ${alt} ft (A=${a.toFixed(2)})\nElectrical MVCD: ${(elecFt * mult).toFixed(2)} ${u} | Total MVCD (w/ wind buffer): ${(totalFt * mult).toFixed(2)} ${u}\nObserved Tree Distance: ${(obsFt * mult).toFixed(2)} ${u} => ${marginFt >= 0 ? "COMPLIANT" : "VIOLATION"}`;
  };

  ["mvcdVolt", "mvcdT", "mvcdAlt", "mvcdObs"].forEach(id => document.getElementById(id).addEventListener("input", calc));
  document.getElementById("mvcdCopyBtn").addEventListener("click", (e) => copyFieldReport("NERC FAC-003-4 MVCD", lastSummary, e.target));
  calc();
}

// FAA 14 CFR Part 77 Tower Marking & Lighting Calculator
function renderFaaObstructionTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>FAA Part 77 Tower Marking & Lighting</h3>
        <p class="panel-desc">14 CFR Part 77.9 & AC 70/7460-1M obstruction notice, aviation paint bands, beacons & marker spheres</p>
        <div class="form-group">
          <label>Structure Height Above Ground Level (AGL)</label>
          <div class="input-with-unit"><input type="number" id="faaHt" value="160"><span class="input-unit">ft</span></div>
          <div class="presets">
            <span class="preset-chip" onclick="setVal('faaHt', 120)">120 ft</span>
            <span class="preset-chip" onclick="setVal('faaHt', 180)">180 ft</span>
            <span class="preset-chip" onclick="setVal('faaHt', 220)">220 ft</span>
            <span class="preset-chip" onclick="setVal('faaHt', 350)">350 ft</span>
          </div>
        </div>
        <div class="form-group">
          <label>Distance to Nearest Runway</label>
          <div class="input-with-unit"><input type="number" id="faaDist" value="15000"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Crossing Span Length</label>
          <div class="input-with-unit"><input type="number" id="faaSpan" value="1200"><span class="input-unit">ft</span></div>
        </div>
        <div class="switch-card">
          <div class="switch-card-text">
            <strong>Major Runway (&gt;3,200 ft)</strong>
            <span>Applies stricter 100:1 imaginary approach slope (vs. 50:1)</span>
          </div>
          <input type="checkbox" id="faaRunway" checked>
        </div>
        <div class="switch-card">
          <div class="switch-card-text">
            <strong>Waterway or Canyon Crossing</strong>
            <span>Triggers mandatory 36" catenary aerial marker spheres</span>
          </div>
          <input type="checkbox" id="faaWater">
        </div>
      </div>
      <div class="panel">
        <h3>FAA Obstruction Assessment</h3>
        <div class="metric-box">
          <div class="metric-header"><span>FAA Form 7460-1 Notice Status</span><span class="metric-standard">14 CFR Part 77</span></div>
          <div class="metric-value-row"><span class="metric-value" id="faaStatus">--</span></div>
          <div class="status-badge pass" id="faaSlopeBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Marking, Spheres & Lighting Specification</div>
          <div class="breakdown-row"><span>Tower Aviation Paint</span><strong id="faaBkPaint">--</strong></div>
          <div class="breakdown-row"><span>Catenary Marker Balls</span><strong id="faaBkBalls">--</strong></div>
          <div class="breakdown-row"><span>Runway Slope Ceiling</span><strong id="faaBkCeiling">--</strong></div>
        </div>
        <div class="metric-box">
          <div class="metric-header"><span>Obstruction Lighting Mandate</span><span class="metric-standard">AC 70/7460-1M</span></div>
          <p id="faaLighting" style="font-size: 0.86rem; color: var(--text-main); line-height: 1.45;"></p>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="faaCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const ht = parseFloat(document.getElementById("faaHt").value) || 160;
    const dist = parseFloat(document.getElementById("faaDist").value) || 15000;
    const span = parseFloat(document.getElementById("faaSpan").value) || 1200;
    const isMajor = document.getElementById("faaRunway").checked;
    const isWater = document.getElementById("faaWater").checked;

    const slope = isMajor ? 100.0 : 50.0;
    const ceiling = dist <= 20000 ? dist / slope : 200.0;
    const exceedsSlope = ht > ceiling;
    const isObs = exceedsSlope || ht >= 200.0;
    const paint = ht >= 200.0 || (isObs && dist <= 10000.0);
    const balls = isWater || (isObs && span >= 800.0);
    const lighting = ht >= 500
      ? "L-856 High-Intensity White Flashing Lights (Day & Night)"
      : isObs
        ? "L-864 Medium-Intensity Red Flashing Beacons (Night) + L-865 White Flashing (Day)"
        : "No FAA lighting mandated (below 200 ft AGL and clear of runway slope)";

    document.getElementById("faaStatus").textContent = isObs ? "NOTICE REQUIRED" : "CLEAR";
    const badge = document.getElementById("faaSlopeBadge");
    badge.className = `status-badge ${isObs ? "alert" : "pass"}`;
    badge.textContent = isObs
      ? `File FAA Form 7460-1 (${ht} ft AGL vs ${ceiling.toFixed(0)} ft ${slope}:1 ceiling)`
      : `Clear of 200 ft AGL & ${slope}:1 runway surface (${ceiling.toFixed(0)} ft ceiling)`;

    document.getElementById("faaBkPaint").textContent = paint ? `7 Bands (${(ht / 7).toFixed(1)} ft each)` : "Galvanized";
    document.getElementById("faaBkBalls").textContent = balls ? `36" Spheres @ ≤200 ft` : "Not Required";
    document.getElementById("faaBkCeiling").textContent = `${ceiling.toFixed(0)} ft (${slope}:1)`;
    document.getElementById("faaLighting").textContent = lighting;

    lastSummary = `Structure: ${ht} ft AGL | Runway Distance: ${dist} ft (${slope}:1 ceiling = ${ceiling.toFixed(0)} ft) | Span: ${span} ft\nFAA Notice: ${isObs ? "REQUIRED (Form 7460-1)" : "CLEAR"}\nPaint: ${paint ? "7 Aviation Orange/White Bands" : "Standard Galvanized"}\nMarker Spheres: ${balls ? "36 in @ <=200 ft" : "Not Required"}\nLighting: ${lighting}`;
  };

  ["faaHt", "faaDist", "faaSpan"].forEach(id => document.getElementById(id).addEventListener("input", calc));
  ["faaRunway", "faaWater"].forEach(id => document.getElementById(id).addEventListener("change", calc));
  document.getElementById("faaCopyBtn").addEventListener("click", (e) => copyFieldReport("FAA Part 77 Tower Marking", lastSummary, e.target));
  calc();
}

// Construction & Stringing 1: Pulling & Stringing Block Load (IEEE Std 524-2016)
function renderStringingBlockTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Stringing Block & Sheave Load (IEEE 524)</h3>
        <p class="panel-desc">Minimum traveler root sheave diameter (20d / 14d), vector resultant load, 1.5× impact factor & SWL verification</p>
        <div class="form-group">
          <label>Conductor Selection (${CONDUCTORS.length} database presets)</label>
          <select id="sbCond">${conductorSelectOptionsHtml("Drake", false)}</select>
        </div>
        <div class="form-group">
          <label>Stringing Tension (T)</label>
          <div class="input-with-unit"><input type="number" id="sbTens" value="6000" step="250"><span class="input-unit">lbf</span></div>
        </div>
        <div class="form-group">
          <label>Horizontal Line Deflection Angle (θ)</label>
          <div class="input-with-unit"><input type="number" id="sbAngle" value="15"><span class="input-unit">deg</span></div>
        </div>
        <div class="form-group">
          <label>Vertical Breakover Angle (negative = uplift)</label>
          <div class="input-with-unit"><input type="number" id="sbVert" value="10"><span class="input-unit">deg</span></div>
        </div>
        <div class="form-group">
          <label>Weight Span</label>
          <div class="input-with-unit"><input type="number" id="sbSpan" value="800"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Stringing Block Safe Working Load (SWL)</label>
          <div class="input-with-unit"><input type="number" id="sbSwl" value="15000" step="500"><span class="input-unit">lbf</span></div>
        </div>
        <div class="switch-card">
          <div class="switch-card-text">
            <strong>Angle / Pulling / HTLS Block (20×d Rule)</strong>
            <span>Applies 20× conductor OD minimum root groove diameter</span>
          </div>
          <input type="checkbox" id="sbHeavy" checked>
        </div>
      </div>
      <div class="panel">
        <h3>Traveler Load & Sheave Spec</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Factored Block Load (1.5× Dynamic Impact)</span><span class="metric-standard">IEEE Std 524</span></div>
          <div class="metric-value-row"><span class="metric-value" id="sbResFact">--</span><span class="metric-unit">${isSI ? "kN" : "lbf"}</span></div>
          <div class="status-badge pass" id="sbBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Vector Load & Sheave Breakdown</div>
          <div class="breakdown-row"><span>Min Sheave Root Diameter</span><strong id="sbBkSheave">--</strong></div>
          <div class="breakdown-row"><span>Horizontal Angle Load</span><strong id="sbBkHoriz">--</strong></div>
          <div class="breakdown-row"><span>Vertical Load (Weight + Breakover)</span><strong id="sbBkVert">--</strong></div>
          <div class="breakdown-row"><span>Unfactored Resultant Load</span><strong id="sbBkRes">--</strong></div>
          <div class="breakdown-row"><span>Block SWL Safety Factor</span><strong id="sbBkSf">--</strong></div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="sbCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const c = CONDUCTORS[parseInt(document.getElementById("sbCond").value)] || CONDUCTORS[1];
    const tens = parseFloat(document.getElementById("sbTens").value) || 6000;
    const hAngle = parseFloat(document.getElementById("sbAngle").value) || 0;
    const vAngle = parseFloat(document.getElementById("sbVert").value) || 0;
    const wSpan = parseFloat(document.getElementById("sbSpan").value) || 800;
    const swl = parseFloat(document.getElementById("sbSwl").value) || 15000;
    const isHeavy = document.getElementById("sbHeavy").checked;

    const minSheaveIn = (isHeavy || Math.abs(hAngle) > 10) ? 20.0 * c.diamIn : 14.0 * c.diamIn;
    const horizLbf = 2.0 * tens * Math.sin((Math.abs(hAngle) * Math.PI) / 360.0);
    const vertLbf = c.wtLbFt * wSpan + 2.0 * tens * Math.sin((vAngle * Math.PI) / 360.0);
    const resultant = Math.sqrt(horizLbf * horizLbf + vertLbf * vertLbf);
    const factored = resultant * 1.5;
    const sf = resultant > 0 ? swl / resultant : 10.0;
    const isUplift = vertLbf < 0;
    const pass = !isUplift && swl >= factored;

    const fMult = isSI ? 0.00444822 : 1.0;
    const fUnit = isSI ? "kN" : "lbf";
    document.getElementById("sbResFact").textContent = isSI ? (factored * fMult).toFixed(2) : Math.round(factored).toLocaleString();
    const badge = document.getElementById("sbBadge");
    badge.className = `status-badge ${pass ? "pass" : "alert"}`;
    badge.textContent = isUplift
      ? "UPLIFT HAZARD — Install hold-down rigging"
      : swl < factored
        ? `EXCEEDS BLOCK SWL — Upgrade traveler above ${Math.round(factored)} lbf`
        : `PASS — SWL Adequate (SF = ${sf.toFixed(2)}:1)`;

    document.getElementById("sbBkSheave").textContent = `${minSheaveIn.toFixed(1)}" (${(minSheaveIn * 25.4).toFixed(0)} mm)`;
    document.getElementById("sbBkHoriz").textContent = isSI ? `${(horizLbf * fMult).toFixed(2)} kN` : `${Math.round(horizLbf).toLocaleString()} lbf`;
    document.getElementById("sbBkVert").textContent = isSI ? `${(vertLbf * fMult).toFixed(2)} kN` : `${Math.round(vertLbf).toLocaleString()} lbf`;
    document.getElementById("sbBkRes").textContent = isSI ? `${(resultant * fMult).toFixed(2)} kN` : `${Math.round(resultant).toLocaleString()} lbf`;
    document.getElementById("sbBkSf").textContent = `${sf.toFixed(2)} : 1`;

    lastSummary = `Conductor: ${c.codeWord} (${c.diamIn}") | Tension: ${tens} lbf | Angle: ${hAngle}° H / ${vAngle}° V\nMin Root Sheave: ${minSheaveIn.toFixed(1)}"\nResultant: ${Math.round(resultant)} lbf | Factored (1.5×): ${Math.round(factored)} lbf | SWL: ${swl} lbf (SF ${sf.toFixed(2)}:1)`;
  };

  ["sbCond", "sbTens", "sbAngle", "sbVert", "sbSpan", "sbSwl"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  document.getElementById("sbHeavy").addEventListener("change", calc);
  document.getElementById("sbCopyBtn").addEventListener("click", (e) => copyFieldReport("IEEE 524 Stringing Block Load", lastSummary, e.target));
  calc();
}

// Construction & Stringing 2: Guy Wire Tension & Anchor Sizing (NESC Grade B)
function renderGuyAnchorTool(container) {
  const isSI = unitSystem === "SI";
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Guy Wire Tension & Anchor Sizing</h3>
        <p class="panel-desc">NESC Grade B Table 253-1 (1.65× overload, 0.90φ EHS strand strength) & pole axial buckling thrust</p>
        <div class="form-group">
          <label>Unfactored Horizontal Wire Pull</label>
          <div class="input-with-unit"><input type="number" id="guyLoad" value="12000" step="500"><span class="input-unit">lbf</span></div>
        </div>
        <div class="form-group">
          <label>Guy Attachment Height (H)</label>
          <div class="input-with-unit"><input type="number" id="guyHt" value="55"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Horizontal Anchor Lead Distance</label>
          <div class="input-with-unit"><input type="number" id="guyLead" value="35"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Number of Parallel Down Guys</label>
          <select id="guyCount">
            <option value="1" selected>1 Guy Strand</option>
            <option value="2">2 Parallel Guys</option>
            <option value="3">3 Parallel Guys</option>
            <option value="4">4 Parallel Guys</option>
          </select>
        </div>
      </div>
      <div class="panel">
        <h3>Guy Strand & Anchor Sizing</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Factored Guy Tension (Grade B 1.65×)</span><span class="metric-standard">NESC Table 253-1</span></div>
          <div class="metric-value-row"><span class="metric-value" id="guyResTens">--</span><span class="metric-unit">${isSI ? "kN/guy" : "lbf/guy"}</span></div>
          <div class="status-badge pass" id="guyBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Geometry, Strand Selection & Pole Thrust</div>
          <div class="breakdown-row"><span>Recommended EHS Strand</span><strong id="guyBkStrand">--</strong></div>
          <div class="breakdown-row"><span>Strand Utilization (0.90φ RBS)</span><strong id="guyBkUtil">--</strong></div>
          <div class="breakdown-row"><span>Guy Angle / Lead-to-Height</span><strong id="guyBkAngle">--</strong></div>
          <div class="breakdown-row"><span>Guy Wire Slope Length</span><strong id="guyBkLen">--</strong></div>
          <div class="breakdown-row"><span>Pole Axial Down-Thrust</span><strong id="guyBkThrust">--</strong></div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="guyCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const load = parseFloat(document.getElementById("guyLoad").value) || 12000;
    const ht = Math.max(5, parseFloat(document.getElementById("guyHt").value) || 55);
    const lead = Math.max(5, parseFloat(document.getElementById("guyLead").value) || 35);
    const count = parseInt(document.getElementById("guyCount").value) || 1;

    const angleRad = Math.atan2(ht, lead);
    const angleDeg = (angleRad * 180) / Math.PI;
    const lenFt = Math.sqrt(ht * ht + lead * lead);
    const unfact = (load / count) / Math.max(0.1, Math.cos(angleRad));
    const fact = unfact * 1.65;
    const thrust = unfact * count * Math.sin(angleRad);

    const catalog = [
      { name: "3/8\" 7-Strand EHS Steel", rbs: 15400, phi: 13860 },
      { name: "7/16\" 7-Strand EHS Steel", rbs: 20800, phi: 18720 },
      { name: "1/2\" 7-Strand EHS Steel", rbs: 26900, phi: 24210 },
      { name: "9/16\" 7-Strand EHS Steel", rbs: 35000, phi: 31500 },
      { name: "5/8\" 19-Strand EHS Steel", rbs: 42400, phi: 38160 }
    ];
    const chosen = catalog.find(s => s.phi >= fact) || catalog[catalog.length - 1];
    const util = (fact / chosen.phi) * 100.0;
    const pass = util <= 100.0 && angleDeg <= 60.0;

    const fMult = isSI ? 0.00444822 : 1.0;
    const lMult = isSI ? 0.3048 : 1.0;
    document.getElementById("guyResTens").textContent = isSI ? (fact * fMult).toFixed(2) : Math.round(fact).toLocaleString();
    const badge = document.getElementById("guyBadge");
    badge.className = `status-badge ${pass ? "pass" : (util > 100 ? "alert" : "warn")}`;
    badge.textContent = util > 100
      ? "OVERLOADED STRAND — Add parallel guys or lengthen anchor lead"
      : angleDeg > 60
        ? `STEEP GUY ANGLE (${angleDeg.toFixed(1)}°) — High pole buckling risk`
        : `PASS — Use ${count} × ${chosen.name}`;

    document.getElementById("guyBkStrand").textContent = `${count} × ${chosen.name}`;
    document.getElementById("guyBkUtil").textContent = `${util.toFixed(1)}%`;
    document.getElementById("guyBkAngle").textContent = `${angleDeg.toFixed(1)}° (L/H = ${(lead / ht).toFixed(2)})`;
    document.getElementById("guyBkLen").textContent = `${(lenFt * lMult).toFixed(1)} ${isSI ? "m" : "ft"}`;
    document.getElementById("guyBkThrust").textContent = isSI ? `${(thrust * fMult).toFixed(1)} kN` : `${Math.round(thrust).toLocaleString()} lbf`;

    lastSummary = `Horizontal Pull: ${load} lbf | Attachment: ${ht} ft | Lead: ${lead} ft (${angleDeg.toFixed(1)}°)\nFactored Tension (1.65×): ${Math.round(fact)} lbf/guy | Pole Thrust: ${Math.round(thrust)} lbf\nRecommended: ${count} × ${chosen.name} (${util.toFixed(1)}% utilization)`;
  };

  ["guyLoad", "guyHt", "guyLead", "guyCount"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  document.getElementById("guyCopyBtn").addEventListener("click", (e) => copyFieldReport("Guy Wire & Anchor Sizing", lastSummary, e.target));
  calc();
}

// Construction & Stringing 3: Drilled Pier / Caisson Foundation (Broms Method)
function renderDrilledPierTool(container) {
  container.innerHTML = `
    <div class="tool-workspace">
      <div class="panel">
        <h3>Drilled Pier / Caisson (Broms Method)</h3>
        <p class="panel-desc">IEEE Std 691 / ASCE Manual 113 rigid concrete shaft lateral shear & overturning capacity</p>
        <div class="form-group">
          <label>Subsurface Soil Model</label>
          <select id="pierSoil">
            <option value="clay" selected>Cohesive Clay (Undrained Shear s_u)</option>
            <option value="sand">Cohesionless Sand (Friction Angle φ)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Shaft Diameter (B)</label>
          <div class="input-with-unit"><input type="number" id="pierDiam" value="5.0" step="0.5"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Embedment Depth (L)</label>
          <div class="input-with-unit"><input type="number" id="pierDepth" value="18.0" step="1"><span class="input-unit">ft</span></div>
        </div>
        <div class="form-group">
          <label>Applied Ground-Line Moment (M)</label>
          <div class="input-with-unit"><input type="number" id="pierMom" value="900" step="50"><span class="input-unit">ft-kips</span></div>
        </div>
        <div class="form-group">
          <label>Applied Ground-Line Shear (V)</label>
          <div class="input-with-unit"><input type="number" id="pierShear" value="25" step="2"><span class="input-unit">kips</span></div>
        </div>
        <div class="form-group" id="pierClayGroup">
          <label>Clay Undrained Shear Strength (s_u)</label>
          <div class="input-with-unit"><input type="number" id="pierSu" value="1500" step="100"><span class="input-unit">psf</span></div>
        </div>
        <div class="form-group" id="pierSandGroup" style="display:none;">
          <label>Sand Friction Angle (φ) & Unit Weight (γ)</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="input-with-unit"><input type="number" id="pierPhi" value="34"><span class="input-unit">deg</span></div>
            <div class="input-with-unit"><input type="number" id="pierGamma" value="115"><span class="input-unit">pcf</span></div>
          </div>
        </div>
      </div>
      <div class="panel">
        <h3>Lateral Overturning Capacity</h3>
        <div class="metric-box">
          <div class="metric-header"><span>Overturning Safety Factor (Target ≥ 2.0)</span><span class="metric-standard">IEEE Std 691</span></div>
          <div class="metric-value-row"><span class="metric-value" id="pierResSf">--</span><span class="metric-unit">: 1</span></div>
          <div class="status-badge pass" id="pierBadge">--</div>
        </div>
        <div class="breakdown-card">
          <div class="breakdown-title">Broms Geotechnical Summary</div>
          <div class="breakdown-row"><span>Ultimate Lateral Shear (H_u)</span><strong id="pierBkHu">--</strong></div>
          <div class="breakdown-row"><span>Ultimate Moment Capacity (M_u)</span><strong id="pierBkMu">--</strong></div>
          <div class="breakdown-row"><span>Demand / Capacity Ratio (DCR)</span><strong id="pierBkDcr">--</strong></div>
          <div class="breakdown-row"><span>Min Depth for SF ≥ 2.0</span><strong id="pierBkMinL">--</strong></div>
        </div>
        <div class="field-report-bar">
          <button class="field-report-btn" id="pierCopyBtn">📋 Copy Field Summary</button>
        </div>
      </div>
    </div>
  `;

  let lastSummary = "";
  const calc = () => {
    const soil = document.getElementById("pierSoil").value;
    document.getElementById("pierClayGroup").style.display = soil === "clay" ? "block" : "none";
    document.getElementById("pierSandGroup").style.display = soil === "sand" ? "block" : "none";

    const b = Math.max(1.5, parseFloat(document.getElementById("pierDiam").value) || 5.0);
    const l = Math.max(4.0, parseFloat(document.getElementById("pierDepth").value) || 18.0);
    const mApp = Math.max(0, parseFloat(document.getElementById("pierMom").value) || 900);
    const vApp = Math.max(0.1, parseFloat(document.getElementById("pierShear").value) || 25);
    const e = mApp / vApp;

    let hu = 0;
    if (soil === "clay") {
      const cuKsf = Math.max(0.2, (parseFloat(document.getElementById("pierSu").value) || 1500) / 1000.0);
      const z0 = 1.5 * b;
      const effL = Math.max(1.0, l - z0);
      let low = 0.0, high = effL;
      for (let i = 0; i < 30; i++) {
        const mid = (low + high) / 2.0;
        const g = effL - mid;
        if (mid * (e + z0 + 0.5 * mid) < 0.25 * g * g) low = mid;
        else high = mid;
      }
      const f = (low + high) / 2.0;
      hu = 9.0 * cuKsf * b * f;
    } else {
      const phiDeg = Math.min(45, Math.max(22, parseFloat(document.getElementById("pierPhi").value) || 34));
      const gammaKcf = Math.max(0.06, (parseFloat(document.getElementById("pierGamma").value) || 115) / 1000.0);
      const kp = Math.pow(Math.tan(Math.PI / 4.0 + (phiDeg * Math.PI) / 360.0), 2);
      hu = (0.5 * gammaKcf * b * Math.pow(l, 3) * kp) / (e + l);
    }

    const mu = hu * e;
    const sf = hu / vApp;
    const dcr = hu > 0 ? vApp / hu : 99;
    const minL = sf >= 2.0 ? l : Math.ceil(l * Math.pow(2.0 / Math.max(0.2, sf), 0.45));

    document.getElementById("pierResSf").textContent = sf.toFixed(2);
    const badge = document.getElementById("pierBadge");
    badge.className = `status-badge ${sf >= 2.0 ? "pass" : (sf >= 1.5 ? "warn" : "alert")}`;
    badge.textContent = sf >= 2.0
      ? `PASS — Meets IEEE 691 Broms Criteria (DCR ${dcr.toFixed(2)})`
      : `INCREASE DEPTH — Recommend ≥ ${minL} ft embedment for SF ≥ 2.0`;

    document.getElementById("pierBkHu").textContent = `${hu.toFixed(1)} kips`;
    document.getElementById("pierBkMu").textContent = `${Math.round(mu).toLocaleString()} ft-kips`;
    document.getElementById("pierBkDcr").textContent = dcr.toFixed(2);
    document.getElementById("pierBkMinL").textContent = `${minL} ft`;

    lastSummary = `Soil: ${soil.toUpperCase()} | Pier: ${b} ft dia × ${l} ft deep\nApplied: M = ${mApp} ft-kips, V = ${vApp} kips\nUltimate: H_u = ${hu.toFixed(1)} kips, M_u = ${Math.round(mu)} ft-kips\nSafety Factor: ${sf.toFixed(2)}:1 (DCR ${dcr.toFixed(2)}) | Min Depth (SF>=2): ${minL} ft`;
  };

  ["pierSoil", "pierDiam", "pierDepth", "pierMom", "pierShear", "pierSu", "pierPhi", "pierGamma"].forEach(id => {
    document.getElementById(id).addEventListener("input", calc);
    document.getElementById(id).addEventListener("change", calc);
  });
  document.getElementById("pierCopyBtn").addEventListener("click", (e) => copyFieldReport("Broms Drilled Pier Foundation", lastSummary, e.target));
  calc();
}
