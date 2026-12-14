package com.example.model

/**
 * Represents a study/flashcard item derived from key transmission glossary terms and standards.
 */
data class FlashcardItem(
    val id: String,
    val term: String,
    val standardRef: String,
    val category: String,
    val shortDefinition: String, // Concise, high-impact definition tailored for flashcards
    val keyTakeawayOrFormula: String, // Formula, rule of thumb, or key regulatory citation
    val fullContext: String,
    val questionPrompt: String = "What is the standard engineering definition and regulatory application of $term?"
)

data class QuizQuestion(
    val id: String,
    val question: String,
    val standardRef: String,
    val category: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanation: String
)

data class AssessmentStats(
    val totalAnswered: Int = 0,
    val totalCorrect: Int = 0,
    val streak: Int = 0,
    val masteredTermIds: Set<String> = emptySet(),
    val reviewTermIds: Set<String> = emptySet()
)

object FlashcardRepository {

    /**
     * Curated list of flashcard cards with concise summaries, regulatory citations, and formulas.
     */
    val cards: List<FlashcardItem> = listOf(
        FlashcardItem(
            id = "fc_01",
            term = "Catenary Sag",
            standardRef = "IEEE Std 738 / ASCE 74",
            category = "Line Design",
            shortDefinition = "Hyperbolic cosine curve assumed by a flexible overhead cable hanging under distributed weight.",
            keyTakeawayOrFormula = "Sag S = (w · L²) / (8 · H) where H is horizontal tension.",
            fullContext = "Governs line clearance above ground datum under max operating temperature or heavy ice/wind load cases."
        ),
        FlashcardItem(
            id = "fc_02",
            term = "Ruling Span (Equivalent Span)",
            standardRef = "NESC Section 25 / CIGRE SC22",
            category = "Line Design",
            shortDefinition = "Hypothetical uniform level span whose tension changes identically to the average span in a dead-end section.",
            keyTakeawayOrFormula = "S_r = √(∑S_i³ / ∑S_i). Equalizes horizontal tension via suspension insulator swing.",
            fullContext = "Simplifies line design and sag-tension calculations across varied span lengths between strain towers."
        ),
        FlashcardItem(
            id = "fc_03",
            term = "NESC Rule 232 Ground Clearance",
            standardRef = "NESC C2-2023 Table 232-1",
            category = "Line Design",
            shortDefinition = "Mandatory legal vertical clearance of energized phase conductors above ground, roadways, rails, and water.",
            keyTakeawayOrFormula = "Base clearance up to 22 kV + 0.4 in/kV over 22 kV + 3% per 1,000 ft altitude above 3,300 ft.",
            fullContext = "Ensures safe clearance under maximum operating conductor temperature or extreme ice without wind."
        ),
        FlashcardItem(
            id = "fc_04",
            term = "Blowout Angle & Sway",
            standardRef = "NESC Rule 234 / ASCE 74",
            category = "Line Design",
            shortDefinition = "Angular deflection of overhead conductors from vertical under transverse wind pressure.",
            keyTakeawayOrFormula = "θ = arctan(F_wind / W_vertical). Dictates Right-of-Way boundary clearance.",
            fullContext = "Evaluated at rest and under blowout sway (typically 6 psf wind) to prevent air flashover to trees or structures."
        ),
        FlashcardItem(
            id = "fc_05",
            term = "FERC Order 881 Ambient-Adjusted Ratings (AAR)",
            standardRef = "FERC Order 881 / 18 CFR § 35.28",
            category = "Line Design",
            shortDefinition = "Federal rule requiring transmission providers to implement hourly ambient-adjusted thermal line ratings.",
            keyTakeawayOrFormula = "Requires hourly AARs evaluated at ≤5°F (≤2.8°C) temperature bins for at least 10 days ahead.",
            fullContext = "Replaces conservative seasonal static ratings with weather-responsive capacities, unlocking transmission transfer."
        ),
        FlashcardItem(
            id = "fc_06",
            term = "Conductor Emissivity & Solar Absorptivity",
            standardRef = "IEEE Std 738 Clause 6 / CIGRE TB 601",
            category = "Line Design",
            shortDefinition = "Radiative heat emission (ε) and solar absorption (α) coefficients governing steady-state conductor ampacity.",
            keyTakeawayOrFormula = "New shiny aluminum: ε=0.23, α=0.23. Weathered dark conductor: ε=0.70 to 0.90, α=0.90.",
            fullContext = "Weathered conductors emit far more thermal radiation, significantly boosting summer thermal current carrying capacity."
        ),
        FlashcardItem(
            id = "fc_07",
            term = "ISO 9223 Corrosivity Category",
            standardRef = "ISO 9223 / ISO 9224",
            category = "Corrosion",
            shortDefinition = "International standard classifying atmospheric corrosivity from C1 (Very Low) to CX (Extreme Offshore).",
            keyTakeawayOrFormula = "Zinc loss ranges from <0.1 µm/yr (C1) up to >8.4 µm/yr (CX) in marine/industrial zones.",
            fullContext = "Directly predicts galvanization life on steel lattice towers, guy anchors, and hardware."
        ),
        FlashcardItem(
            id = "fc_08",
            term = "Zinc Galvanization Consumption",
            standardRef = "ASTM A123 / ASTM A153",
            category = "Corrosion",
            shortDefinition = "Sacrificial anodic protection of structural steel by hot-dip zinc coating.",
            keyTakeawayOrFormula = "Typical coating ~85 µm (~610 g/m²). Useful life = Coating Thickness ÷ ISO Corrosion Rate.",
            fullContext = "Once sacrificial zinc is consumed, base carbon steel rusts at 10x-50x faster rate, threatening structural collapse."
        ),
        FlashcardItem(
            id = "fc_09",
            term = "Cathodic Protection 850 mV Criterion",
            standardRef = "NACE SP0169 / ISO 15589",
            category = "Corrosion",
            shortDefinition = "Electrochemical threshold for full corrosion mitigation of buried steel structures.",
            keyTakeawayOrFormula = "-0.850 V (or -850 mV) DC relative to a saturated copper-copper sulfate (CSE) reference electrode.",
            fullContext = "Applied to transmission tower grillage footings, guy anchor rods, and buried counterpoise wires."
        ),
        FlashcardItem(
            id = "fc_10",
            term = "Solar-Blind UV Corona Camera",
            standardRef = "EPRI Assessment Guide / IEEE Std 1829",
            category = "Inspection and Assessment",
            shortDefinition = "Optical inspection instrument detecting UV-C photon emissions (240-280 nm) from high-voltage electrical corona.",
            keyTakeawayOrFormula = "Detects micro-arcs, broken insulator bells, loose hardware, and contamination in broad daylight.",
            fullContext = "Solar radiation in the 240-280 nm band is fully absorbed by atmospheric ozone, enabling high-contrast daytime imaging."
        ),
        FlashcardItem(
            id = "fc_11",
            term = "Airborne LiDAR Inspection",
            standardRef = "NERC FAC-003 / EPRI LiDAR Guide",
            category = "Inspection and Assessment",
            shortDefinition = "Helicopter or drone laser scanning yielding high-density 3D georeferenced point clouds of transmission corridors.",
            keyTakeawayOrFormula = "Calibrates PLS-CADD wire sag models to within 1-2 cm under actual operating temperatures.",
            fullContext = "Validates NERC vegetation encroachments, conductor blowouts, and terrain clearance clearances across thousands of miles."
        ),
        FlashcardItem(
            id = "fc_12",
            term = "OSHA 1910.269 Minimum Approach Distance (MAD)",
            standardRef = "29 CFR § 1910.269 Table R-6",
            category = "Inspection and Assessment",
            shortDefinition = "Legally mandated minimum separation distance unqualified or live-line electrical workers must maintain from conductors.",
            keyTakeawayOrFormula = "MAD = Electrical Component (air breakdown) + Ergonomic Inadvertent Movement Buffer (0.61 m / 2 ft).",
            fullContext = "Adjusted for altitude (>900 m) and max transient overvoltage (T) to protect live-line maintenance crews from flashover."
        ),
        FlashcardItem(
            id = "fc_13",
            term = "Lightning Backflashover",
            standardRef = "IEEE Std 1243 / CIGRE TB 63",
            category = "Lightning and Grounding",
            shortDefinition = "Insulation flashover from a grounded steel tower structure back across the insulator string to a phase conductor.",
            keyTakeawayOrFormula = "V_cross = I_stroke · R_footing + L · (di/dt) - e_coupling · V_phase. Triggered when V_cross > CFO.",
            fullContext = "Occurs when lightning strikes the shield wire or tower top and high footing resistance drives tower potential above string withstand."
        ),
        FlashcardItem(
            id = "fc_14",
            term = "Tower Footing Resistance Target",
            standardRef = "IEEE Std 80 / IEEE Std 1243",
            category = "Lightning and Grounding",
            shortDefinition = "Grounding resistance from tower steel foundation to deep remote earth.",
            keyTakeawayOrFormula = "Target < 10 Ω (preferred) or < 15 Ω to prevent lightning backflashovers on EHV transmission lines.",
            fullContext = "Mitigated by installing buried radial counterpoise copper wires, chemical ground rods, or bentonite slurry."
        ),
        FlashcardItem(
            id = "fc_15",
            term = "Critical Flashover Voltage (CFO / U50)",
            standardRef = "IEEE Std 1313.1 / IEC 60071-1",
            category = "Lightning and Grounding",
            shortDefinition = "Peak impulse crest voltage (1.2/50 µs) at which an insulator string or air gap has a 50% probability of flashover.",
            keyTakeawayOrFormula = "Rule of thumb for standard porcelain bells: ~75-80 kV lightning impulse withstand per 5-3/4\" x 10\" bell.",
            fullContext = "Fundamental metric for insulation coordination against lightning strokes and switching surges."
        ),
        FlashcardItem(
            id = "fc_16",
            term = "Dalziel Human Body Tolerance Equation",
            standardRef = "IEEE Std 80-2013 / Dalziel",
            category = "Lightning and Grounding",
            shortDefinition = "Empirical physiological formula defining non-fibrillating AC shock current threshold for 99.5% of humans.",
            keyTakeawayOrFormula = "I_b = k / √t_s, where k = 0.116 for 50 kg body weight and t_s is shock duration in seconds.",
            fullContext = "Determines tolerable Step and Touch voltages around energized transmission towers and substation switchyards."
        ),
        FlashcardItem(
            id = "fc_17",
            term = "Aeolian Vibration & Strouhal Frequency",
            standardRef = "IEEE Std 563 / CIGRE SC22 WG01",
            category = "Conductor and Hardware",
            shortDefinition = "High-frequency (3 to 120 Hz) low-amplitude vortex shedding standing wave vibration on taut overhead conductors.",
            keyTakeawayOrFormula = "f = (St · V) / D, where St ≈ 0.185 (Strouhal number), V is transverse wind velocity, D is diameter.",
            fullContext = "Causes fatigue strand breakage under suspension clamp mouths; prevented using Stockbridge resonant dampers."
        ),
        FlashcardItem(
            id = "fc_18",
            term = "Conductor Galloping",
            standardRef = "CIGRE TB 322 / EPRI Galloping Guide",
            category = "Conductor and Hardware",
            shortDefinition = "Low-frequency (0.1 to 1.0 Hz) high-amplitude aerodynamic instability caused by moderate wind on asymmetric ice-coated conductors.",
            keyTakeawayOrFormula = "Vertical oscillations can span entire sag height, creating Den Hartog torsional instability.",
            fullContext = "Causes destructive phase-to-phase mid-span faults and crossarm structural failures; mitigated by interphase spacers."
        ),
        FlashcardItem(
            id = "fc_19",
            term = "ACCC & HTLS Conductors",
            standardRef = "ASTM B987 / CIGRE TB 498",
            category = "Conductor and Hardware",
            shortDefinition = "High-Temperature Low-Sag conductors using carbon composite or Invar cores with annealed trapezoidal aluminum.",
            keyTakeawayOrFormula = "Continuous operation up to 180°C (vs 75-90°C for ACSR) with near-zero thermal sag knee point.",
            fullContext = "Enables doubling line ampacity on existing towers without costly structure replacements or clearance violations."
        ),
        FlashcardItem(
            id = "fc_20",
            term = "Non-Ceramic Composite Insulator (NCI)",
            standardRef = "IEC 61109 / IEEE Std 1024",
            category = "Conductor and Hardware",
            shortDefinition = "Insulator featuring a high-strength fiberglass rod housed in hydrophobic silicone rubber weather sheds.",
            keyTakeawayOrFormula = "Hydrophobic surface transfer prevents continuous moisture film, preventing pollution flashovers.",
            fullContext = "Weighs ~90% less than porcelain disc strings and resists gunshot vandalism and seismic stresses."
        ),
        FlashcardItem(
            id = "fc_21",
            term = "NERC FAC-003 Minimum Vegetation Clearance Distance (MVCD)",
            standardRef = "NERC FAC-003-4 Reliability Standard",
            category = "Right-of-Way and Environment",
            shortDefinition = "Federal reliability clearance between energized overhead line conductors and unpruned vegetation.",
            keyTakeawayOrFormula = "MVCD = Gallet Air Breakdown Distance (cd) + Overvoltage Switching Surge Factor + Wind Sway Allowance.",
            fullContext = "Zero-tolerance compliance standard; violations causing vegetation-induced flashovers incur fines up to $1M/day."
        ),
        FlashcardItem(
            id = "fc_22",
            term = "FAA 14 CFR Part 77 Obstruction Marking & Lighting",
            standardRef = "FAA AC 70/7460-1 / 14 CFR Part 77",
            category = "Right-of-Way and Environment",
            shortDefinition = "Federal aviation rules for structures exceeding 200 ft AGL or intersecting airport imaginary approach slopes.",
            keyTakeawayOrFormula = "Requires alternating aviation orange/white bands (7 equal bands) and red/white beacon lighting.",
            fullContext = "Requires spherical aerial marker balls (≥36\" dia) on top shield wires at 200 ft intervals for waterway/highway crossings."
        ),
        FlashcardItem(
            id = "fc_23",
            term = "Corona Audible Noise & Radio Interference",
            standardRef = "EPRI Red Book / IEEE Std 430",
            category = "Right-of-Way and Environment",
            shortDefinition = "Acoustic hiss/crackle and RF interference caused by high surface electric field gradient exceeding air breakdown (30 kV/cm).",
            keyTakeawayOrFormula = "EPRI Heavy Rain Noise: L_50 ≈ 52 to 58 dBA at ROW boundary for 500 kV AC lines.",
            fullContext = "Mitigated by bundling phase conductors (2, 3, 4+ subconductors) and installing corona grading rings at hardware fittings."
        ),
        FlashcardItem(
            id = "fc_24",
            term = "AC Interference on Collocated Pipelines",
            standardRef = "NACE SP0177 / IEEE Std 80",
            category = "Right-of-Way and Environment",
            shortDefinition = "Inductive and conductive voltage coupling from high-voltage AC lines into parallel buried steel pipelines.",
            keyTakeawayOrFormula = "Max touch voltage on above-ground appurtenances ≤ 15 V AC steady state (NACE SP0177).",
            fullContext = "Mitigated by zinc ribbon counterpoise, solid-state DC decouplers, and deep grounding beds."
        ),
        FlashcardItem(
            id = "fc_25",
            term = "NESC Rule 250B Heavy Loading",
            standardRef = "NESC C2-2023 Table 250-1",
            category = "Line Design",
            shortDefinition = "Prescribed North American Heavy weather loading district for combined glaze ice and wind on overhead lines.",
            keyTakeawayOrFormula = "0.50 in radial glaze ice + 4.0 psf wind at 0°F + K = 0.30 lb/ft; Grade B overload factors: 1.50 V / 2.50 W / 1.65 Angle.",
            fullContext = "Establishes baseline structural strength for towers, poles, crossarms, and conductor tensions alongside Extreme Wind (250C)."
        ),
        FlashcardItem(
            id = "fc_26",
            term = "Surge Impedance Loading (SIL)",
            standardRef = "EPRI Red Book",
            category = "Conductor and Hardware",
            shortDefinition = "Power loading level where a line's inductive MVAR consumption exactly balances its capacitive MVAR generation.",
            keyTakeawayOrFormula = "SIL = V_LL² / Z_c. Typical 230 kV ≈ 135 MW; 345 kV ≈ 380 MW; 500 kV ≈ 900–1,000 MW.",
            fullContext = "Operating near SIL yields a flat voltage profile along the corridor without excessive Ferranti voltage rise or droop."
        ),
        FlashcardItem(
            id = "fc_27",
            term = "ACSR/TW (Trapezoidal Wire)",
            standardRef = "ASTM B779",
            category = "Conductor and Hardware",
            shortDefinition = "ACSR wound with shaped trapezoidal aluminum strands eliminating inter-strand air gaps for a compact cross-section.",
            keyTakeawayOrFormula = "~10% smaller diameter for equal kcmil (less ice/wind load) OR up to 25% more aluminum in equal diameter.",
            fullContext = "Widely used on wind-dominated corridors and uprating projects where structure transverse capacity is constrained."
        ),
        FlashcardItem(
            id = "fc_28",
            term = "V-String Insulator Assembly",
            standardRef = "IEEE Std 951 / ANSI C29",
            category = "Conductor and Hardware",
            shortDefinition = "Dual-string suspension assembly angled in a V to physically lock conductor position against transverse wind blowout.",
            keyTakeawayOrFormula = "Eliminates lateral insulator swing, reducing required tower window width and ROW corridor easement.",
            fullContext = "Essential on compact EHV lattice towers, center phases of 500 kV portals, and narrow urban corridors."
        ),
        FlashcardItem(
            id = "fc_29",
            term = "IEEE 524 Stringing Block Sheave Ratio",
            standardRef = "IEEE Std 524-2016 Section 9",
            category = "Construction and Stringing",
            shortDefinition = "Minimum root groove diameter of conductor stringing blocks relative to conductor outside diameter.",
            keyTakeawayOrFormula = "Min root dia ≥ 20×d for pulling/angle blocks and HTLS (ACSS/ACCC); ≥ 14×d for minor tangent travelers.",
            fullContext = "Prevents conductor birdcaging, core kinking, and aluminum strand damage during high-tension bullwheel pulling."
        ),
        FlashcardItem(
            id = "fc_30",
            term = "Guy Wire Lead-to-Height Ratio",
            standardRef = "NESC Table 253-1 / RUS 1724E-200",
            category = "Construction and Stringing",
            shortDefinition = "Horizontal anchor distance divided by vertical guy attachment height governing guy tension and pole axial load.",
            keyTakeawayOrFormula = "T_guy = H / cos(θ); Axial Thrust = H · tan(θ). Target lead/height ≥ 1.0 (θ ≤ 45°) to avoid excessive buckling load.",
            fullContext = "NESC Grade B applies a 1.65 overload factor on transverse angle tension and 0.90 strength factor on EHS guy strand."
        ),
        FlashcardItem(
            id = "fc_31",
            term = "Broms Drilled Pier Foundation Method",
            standardRef = "IEEE Std 691 / ASCE Manual 113",
            category = "Construction and Stringing",
            shortDefinition = "Geotechnical method calculating ultimate lateral shear and overturning resistance of rigid drilled concrete piers.",
            keyTakeawayOrFormula = "Cohesive clay neglects top 1.5·B soil crust; Granular sand scales with K_p = tan²(45° + φ/2) and L³.",
            fullContext = "Provides quick lateral overturning safety factor checks (target SF ≥ 2.0) for steel monopole and dead-end caissons."
        ),
        FlashcardItem(
            id = "fc_32",
            term = "Differential Ice & Anti-Cascading Structures",
            standardRef = "ASCE Manual 74 / NESC Rule 252",
            category = "Line Design",
            shortDefinition = "Unbalanced longitudinal wire pull created when ice sheds from one span while remaining intact on the adjacent span.",
            keyTakeawayOrFormula = "Install full-tension dead-end anti-cascading towers every 5–10 miles to arrest progressive domino failures.",
            fullContext = "Tangent steel poles and H-frames have limited longitudinal bending capacity compared to transverse wind capacity."
        )
    )

    /**
     * Expanded 30-question Overhead Transmission Engineering Exam Bank.
     * Options are also dynamically shuffled on every attempt via buildRandomizedExam().
     */
    val quizQuestions: List<QuizQuestion> = listOf(
        QuizQuestion(
            id = "q_01",
            question = "Under NESC Rule 232, how is the ground clearance voltage adder calculated for transmission lines exceeding 22 kV?",
            standardRef = "NESC C2-2023 Table 232-1",
            category = "Line Design",
            options = listOf(
                "0.4 inches per kV in excess of 22 kV",
                "1.0 inch per kV in excess of 22 kV",
                "0.2 inches per kV in excess of 50 kV",
                "A flat 3.0 feet for all transmission class lines"
            ),
            correctIndex = 0,
            explanation = "NESC Rule 232 mandates a base clearance up to 22 kV plus 0.4 inches (0.033 ft) per kV over 22 kV, plus 3% per 1,000 ft above 3,300 ft altitude."
        ),
        QuizQuestion(
            id = "q_02",
            question = "Which federal mandate requires transmission providers to implement hourly Ambient-Adjusted Ratings (AAR) based on forecasted ambient air temperature?",
            standardRef = "18 CFR § 35.28",
            category = "Line Design",
            options = listOf(
                "NERC CIP-014",
                "FERC Order 881",
                "FERC Order 1000",
                "OSHA 1910.269"
            ),
            correctIndex = 1,
            explanation = "FERC Order 881 requires hourly Ambient-Adjusted Ratings (AARs) evaluated at ≤5°F temperature bins and separate daytime/nighttime solar heating."
        ),
        QuizQuestion(
            id = "q_03",
            question = "Why do weathered overhead conductors generally achieve higher steady-state thermal ampacity than brand-new shiny conductors under IEEE Std 738?",
            standardRef = "IEEE Std 738 Clause 6",
            category = "Line Design",
            options = listOf(
                "DC electrical resistance decreases as aluminum oxidizes",
                "Conductor tensile strength increases over service life",
                "Surface emissivity (ε) increases from ~0.23 up to 0.70–0.90, boosting radiative cooling",
                "Weathered strands absorb less convective wind drag"
            ),
            correctIndex = 2,
            explanation = "Oxidation darkens aluminum strands, raising emissivity (ε) from ~0.23 to 0.70–0.90, which substantially increases radiative heat dissipation (q_r ∝ ε)."
        ),
        QuizQuestion(
            id = "q_04",
            question = "According to NACE SP0169, what is the primary polarized cathodic protection potential criterion for protecting buried tower steel?",
            standardRef = "NACE SP0169 / ISO 15589",
            category = "Corrosion",
            options = listOf(
                "-500 mV DC vs. silver/silver chloride",
                "+850 mV DC vs. saturated calomel",
                "0.00 mV neutral potential",
                "-850 mV DC relative to a saturated Cu/CuSO4 (CSE) reference electrode"
            ),
            correctIndex = 3,
            explanation = "A cathodic potential of at least -850 mV (-0.85 V) DC relative to a saturated copper-copper sulfate reference electrode verifies full cathodic protection."
        ),
        QuizQuestion(
            id = "q_05",
            question = "Under IEEE Std 1243, why is maintaining tower footing resistance below 10–15 Ω essential on EHV transmission lines?",
            standardRef = "IEEE Std 1243 / IEEE Std 80",
            category = "Lightning and Grounding",
            options = listOf(
                "To reduce steady-state 60 Hz load losses",
                "To keep tower crossarm potential below insulator CFO and prevent backflashover",
                "To prevent galvanic zinc corrosion on tower legs",
                "To reduce wet-weather corona audible noise"
            ),
            correctIndex = 1,
            explanation = "During a lightning strike to the shield wire or tower top, high footing resistance drives V = I·R above the insulator Critical Flashover Voltage (CFO), triggering backflashover."
        ),
        QuizQuestion(
            id = "q_06",
            question = "What aerodynamic mechanism drives high-frequency (3–120 Hz), low-amplitude conductor strand fatigue adjacent to suspension clamps?",
            standardRef = "IEEE Std 563 / IEEE Std 664",
            category = "Conductor and Hardware",
            options = listOf(
                "Aeolian vibration caused by alternating Karman vortex shedding",
                "Subconductor wake flutter in twin bundles",
                "Full-span asymmetric ice galloping",
                "Magnetostriction in the galvanized steel core"
            ),
            correctIndex = 0,
            explanation = "Light steady laminar winds (1–7 m/s) shed alternating Karman vortices at Strouhal frequency f = 0.185·V/D, mitigated with Stockbridge dampers."
        ),
        QuizQuestion(
            id = "q_07",
            question = "What is the primary operational benefit of HTLS ACCC (Aluminum Conductor Composite Core) over conventional ACSR?",
            standardRef = "ASTM B987 / CIGRE TB 498",
            category = "Conductor and Hardware",
            options = listOf(
                "Weighs twice as much to resist blowout wind sway",
                "Eliminates the need for vibration dampers on all spans",
                "Operates up to ~180°C continuous with minimal thermal sag elongation",
                "Eliminates corona discharge above 500 kV without bundling"
            ),
            correctIndex = 2,
            explanation = "ACCC's carbon-glass composite core has an ultra-low thermal expansion coefficient, allowing near-2× ampacity upgrades without violating ground clearances."
        ),
        QuizQuestion(
            id = "q_08",
            question = "Under FAA 14 CFR Part 77, at what general structure height Above Ground Level (AGL) does FAA obstruction notice become mandatory regardless of airport proximity?",
            standardRef = "14 CFR Part 77 / AC 70/7460-1M",
            category = "Right-of-Way and Environment",
            options = listOf(
                "100 feet (30.5 m) AGL",
                "150 feet (45.7 m) AGL",
                "350 feet (107 m) AGL",
                "200 feet (61 m) AGL"
            ),
            correctIndex = 3,
            explanation = "Any structure exceeding 200 ft AGL—or penetrating airport 100:1 / 50:1 imaginary surfaces—requires FAA Form 7460-1 filing and marking/lighting review."
        ),
        QuizQuestion(
            id = "q_09",
            question = "In OSHA 29 CFR 1910.269, what two components sum to form the Minimum Approach Distance (MAD) for live-line transmission work?",
            standardRef = "29 CFR § 1910.269 / IEEE Std 516",
            category = "Inspection and Assessment",
            options = listOf(
                "Physical arm reach + step potential radius",
                "Electrical air breakdown distance (D_E) + Inadvertent movement ergonomic buffer (2 ft / 0.61 m)",
                "Mid-span sag depth + blowout sway angle",
                "Arc flash boundary + limited approach boundary"
            ),
            correctIndex = 1,
            explanation = "MAD = D_E (altitude- and surge-adjusted electrical air gap) + D_M (2.0 ft / 0.61 m ergonomic allowance for inadvertent worker movement)."
        ),
        QuizQuestion(
            id = "q_10",
            question = "Under NACE SP0177, what is the maximum allowable steady-state AC touch voltage on above-ground metallic appurtenances of a collocated pipeline?",
            standardRef = "NACE SP0177 / IEEE Std 80",
            category = "Right-of-Way and Environment",
            options = listOf(
                "50 Volts AC",
                "120 Volts AC",
                "15 Volts AC",
                "5 Volts AC"
            ),
            correctIndex = 2,
            explanation = "NACE SP0177 limits steady-state AC touch voltage on accessible metallic pipeline structures within a shared corridor to ≤15 V AC."
        ),
        QuizQuestion(
            id = "q_11",
            question = "What are the NESC Rule 250B Heavy Loading District radial glaze ice thickness, wind pressure, and additive constant K?",
            standardRef = "NESC C2-2023 Table 250-1",
            category = "Line Design",
            options = listOf(
                "0.50 in radial ice, 4.0 psf wind, K = 0.30 lb/ft at 0°F",
                "0.25 in radial ice, 6.0 psf wind, K = 0.20 lb/ft at 15°F",
                "1.00 in radial ice, 9.0 psf wind, K = 0.50 lb/ft at 0°F",
                "0.00 in ice, 9.0 psf wind, K = 0.05 lb/ft at 30°F"
            ),
            correctIndex = 0,
            explanation = "NESC Heavy District prescribes 0.50 in radial ice, 4.0 psf wind, 0°F temperature, and K = 0.30 lb/ft."
        ),
        QuizQuestion(
            id = "q_12",
            question = "For a level dead-end section containing spans of unequal length, how is the Ruling Span (S_r) computed?",
            standardRef = "NESC Section 25 / ASCE 74",
            category = "Line Design",
            options = listOf(
                "Arithmetic mean of all spans: Σ(S_i) / N",
                "Square root of the sum of cubes divided by sum of spans: √[Σ(S_i³) / Σ(S_i)]",
                "Maximum single span multiplied by 0.85",
                "Geometric mean of the shortest and longest spans"
            ),
            correctIndex = 1,
            explanation = "Ruling span S_r = √[Σ(S_i³) / Σ(S_i)] accurately weights longer spans because thermal and elastic sag changes scale with span length cubed."
        ),
        QuizQuestion(
            id = "q_13",
            question = "In a transmission structure running angle of θ degrees with horizontal conductor tension H on both sides, what is the transverse angle pull per phase?",
            standardRef = "ASCE Manual 74 / NESC 252",
            category = "Line Design",
            options = listOf(
                "H · cos(θ)",
                "H · tan(θ)",
                "2 · H · sin(θ / 2)",
                "H · sin(θ)"
            ),
            correctIndex = 2,
            explanation = "Vector summation of equal tensions H deflected by angle θ produces a resultant bisecting angle pull of 2·H·sin(θ/2)."
        ),
        QuizQuestion(
            id = "q_14",
            question = "What happens when a valley transmission tower experiences a negative weight span under cold temperature conditions?",
            standardRef = "ASCE Manual 74",
            category = "Line Design",
            options = listOf(
                "The phase conductor exerts net upward lift (uplift) on the suspension insulator string",
                "The horizontal tension drops to zero",
                "The tower footing resistance doubles",
                "The conductor ampacity decreases by 30%"
            ),
            correctIndex = 0,
            explanation = "Negative weight span means the low point of the catenary falls outside the tower, creating uplift that can invert suspension strings unless hold-down weights or dead-end clamps are installed."
        ),
        QuizQuestion(
            id = "q_15",
            question = "What is the Surge Impedance Loading (SIL) relationship for a lossless three-phase overhead transmission line?",
            standardRef = "EPRI Red Book",
            category = "Conductor and Hardware",
            options = listOf(
                "SIL = V_LL · Z_c",
                "SIL = Z_c / V_LL²",
                "SIL = √3 · V_LL / Z_c",
                "SIL = V_LL² / Z_c"
            ),
            correctIndex = 3,
            explanation = "Three-phase SIL (in MW) equals V_LL² (in kV²) divided by characteristic surge impedance Z_c (in Ω)."
        ),
        QuizQuestion(
            id = "q_16",
            question = "How does bundling phase conductors into 2, 3, or 4 subconductors affect EHV line electrical performance?",
            standardRef = "EPRI Red Book Chapter 3 & 6",
            category = "Conductor and Hardware",
            options = listOf(
                "Increases series inductive reactance and increases corona noise",
                "Lowers surface electric field gradient (reducing corona noise) and lowers inductive reactance (raising SIL)",
                "Doubles surge impedance Z_c and halves charging MVAR",
                "Eliminates the need for shield wires"
            ),
            correctIndex = 1,
            explanation = "Bundling expands the effective GMR, lowering X_L, decreasing Z_c (boosting SIL), and drastically cutting surface voltage gradient to suppress rain corona audible noise."
        ),
        QuizQuestion(
            id = "q_17",
            question = "Why is ACSR/TW (Trapezoidal Wire) selected over round-strand ACSR on wind-limited corridors?",
            standardRef = "ASTM B779",
            category = "Conductor and Hardware",
            options = listOf(
                "It eliminates the steel core completely",
                "It can run continuously at 250°C",
                "Its compact fill factor yields ~10% smaller diameter for the same kcmil, lowering wind & ice loads",
                "It requires zero tension stringing equipment"
            ),
            correctIndex = 2,
            explanation = "Trapezoidal strands eliminate interstitial air voids, achieving smaller outer diameter (reducing transverse wind/ice load) for equal aluminum cross-section."
        ),
        QuizQuestion(
            id = "q_18",
            question = "Which IEC 60815 specific creepage distance is typically specified for 'Heavy' industrial or coastal marine pollution zones?",
            standardRef = "IEC 60815-1",
            category = "Conductor and Hardware",
            options = listOf(
                "16 mm/kV (L-L)",
                "20 mm/kV (L-L)",
                "25 mm/kV (L-L)",
                "10 mm/kV (L-L)"
            ),
            correctIndex = 2,
            explanation = "IEC 60815 assigns 16 mm/kV (Light), 20 mm/kV (Medium), 25 mm/kV (Heavy), and 31 mm/kV (Very Heavy) based on maximum system L-L voltage."
        ),
        QuizQuestion(
            id = "q_19",
            question = "Per IEEE Std 524, what is the minimum recommended stringing block sheave root diameter for pulling/angle blocks or HTLS conductors?",
            standardRef = "IEEE Std 524-2016 Section 9",
            category = "Construction and Stringing",
            options = listOf(
                "20 × conductor outside diameter",
                "8 × conductor outside diameter",
                "10 × conductor outside diameter",
                "35 × conductor outside diameter"
            ),
            correctIndex = 0,
            explanation = "IEEE Std 524 recommends a minimum root diameter of 20×d for angle, end-pulling, and HTLS (ACSS/ACCC) blocks to avoid birdcaging and strand fatigue."
        ),
        QuizQuestion(
            id = "q_20",
            question = "Why is a guy wire lead-to-height ratio below 0.58 (guy angle > 60° from horizontal) discouraged on wood or steel dead-end poles?",
            standardRef = "NESC Table 253-1 / RUS 1724E-200",
            category = "Construction and Stringing",
            options = listOf(
                "It decreases guy tension below minimum preload",
                "It sharply increases guy tension and transfers severe axial down-thrust that can buckle the pole",
                "It increases lightning shielding angle",
                "It violates FAA Part 77 imaginary approach surfaces"
            ),
            correctIndex = 1,
            explanation = "Because guy tension scales as 1/cos(θ) and pole vertical thrust scales as tan(θ), steep guy angles (>60°) overload both the anchor strand and pole column buckling capacity."
        ),
        QuizQuestion(
            id = "q_21",
            question = "In Broms' analytical method for a rigid drilled pier in cohesive clay, how is the uppermost soil zone treated?",
            standardRef = "IEEE Std 691 / ASCE Manual 113",
            category = "Construction and Stringing",
            options = listOf(
                "Soil passive resistance is doubled in the top 3 feet",
                "Only skin friction is considered for overturning",
                "Lateral soil resistance in the top 1.5 × shaft diameter (1.5·B) is neglected",
                "Clay is modeled using a 35° friction angle"
            ),
            correctIndex = 2,
            explanation = "Broms' cohesive clay model neglects lateral resistance in the top 1.5·B depth to account for surface desiccation cracking, frost heave, and soil gap formation."
        ),
        QuizQuestion(
            id = "q_22",
            question = "What is the purpose of a 'running ground' (traveling ground) during overhead conductor tension stringing?",
            standardRef = "IEEE Std 524 / OSHA 1910.269",
            category = "Construction and Stringing",
            options = listOf(
                "To measure tower footing resistance while pulling",
                "To increase bullwheel back-tension automatically",
                "To lubricate aluminum strands passing through sheaves",
                "To safely drain induced AC voltages and static charge on moving wires near energized lines"
            ),
            correctIndex = 3,
            explanation = "Running grounds maintain continuous low-impedance bonding between the moving conductor/pulling line and earth to protect stringing crews from electromagnetic/electrostatic induction."
        ),
        QuizQuestion(
            id = "q_23",
            question = "Under ISO 9223 atmospheric corrosivity classification, which category corresponds to severe coastal marine surf or heavy chemical industrial exposure?",
            standardRef = "ISO 9223 / ASTM A123",
            category = "Corrosion",
            options = listOf(
                "C1 / C2",
                "C5 / CX",
                "C3",
                "Grade B"
            ),
            correctIndex = 1,
            explanation = "ISO 9223 classifies C5 (Very High) and CX (Extreme) as harsh coastal/offshore or chemical industrial environments where hot-dip zinc depletes >4.2 µm/yr."
        ),
        QuizQuestion(
            id = "q_24",
            question = "In AC interference corrosion on buried steel (ISO 18086 / NACE SP0106), above what AC current density (i_AC) at a coating holiday does severe accelerated pitting occur?",
            standardRef = "ISO 18086 / NACE SP0106",
            category = "Corrosion",
            options = listOf(
                "1 A/m²",
                "5 A/m²",
                "30 to 100 A/m²",
                "500 A/m²"
            ),
            correctIndex = 2,
            explanation = "ISO 18086 notes AC corrosion risk rises sharply above 30 A/m² and becomes severe above 100 A/m² even when DC cathodic protection meets -850 mV."
        ),
        QuizQuestion(
            id = "q_25",
            question = "During wood pole structural assessment, why does external shell decay reduce remaining bending strength much faster than internal heartwood hollowing of the same thickness?",
            standardRef = "NESC Rule 261 / ANSI O5.1",
            category = "Inspection and Assessment",
            options = listOf(
                "Section modulus scales with the cube of outer diameter (D³), so outer wood fibers carry the highest bending stress",
                "Heartwood carries 90% of pole bending load",
                "External decay lowers soil resistivity around the pole butt",
                "Internal decay strengthens the outer shell through case hardening"
            ),
            correctIndex = 0,
            explanation = "Bending stress is maximized at the outermost perimeter; losing outer diameter reduces section modulus as (D_eff / D_0)³, whereas an inner hollow core removes low-stress wood near the neutral axis."
        ),
        QuizQuestion(
            id = "q_26",
            question = "Which hardware mitigation is most effective for preventing mid-span phase-to-phase clash during severe asymmetric ice galloping?",
            standardRef = "EPRI Orange Book / CIGRE TB 322",
            category = "Inspection and Assessment",
            options = listOf(
                "Installing smaller Stockbridge vibration dampers",
                "Installing insulated Interphase Spacers (IPS) at 1/3 and 2/3 span points",
                "Painting the conductor matte black",
                "Lowering tower footing resistance below 5 Ω"
            ),
            correctIndex = 1,
            explanation = "Interphase spacers physically couple adjacent phases while maintaining electrical insulation, preventing phases from clashing out-of-phase during high-amplitude galloping."
        ),
        QuizQuestion(
            id = "q_27",
            question = "In a Wenner 4-point soil resistivity survey with equal probe spacing 'a' and measured resistance 'R', what is the apparent soil resistivity ρ?",
            standardRef = "IEEE Std 81",
            category = "Lightning and Grounding",
            options = listOf(
                "ρ = R / (2 · π · a)",
                "ρ = π · a² · R",
                "ρ = 2 · π · a · R",
                "ρ = 4 · π · R / a"
            ),
            correctIndex = 2,
            explanation = "IEEE Std 81 defines Wenner apparent soil resistivity as ρ = 2·π·a·R (Ω·m when 'a' is in meters), probing soil roughly to depth 'a'."
        ),
        QuizQuestion(
            id = "q_28",
            question = "Why do overhead transmission lines typically target a negative or low (<15°–20°) lightning shielding angle?",
            standardRef = "IEEE Std 1243 / Electrogeometric Model",
            category = "Lightning and Grounding",
            options = listOf(
                "To increase phase-to-phase capacitance",
                "To prevent high-current lightning strokes from bypassing the shield wire and striking phase conductors directly",
                "To reduce mechanical wind load on the crossarm",
                "To eliminate the need for tower grounding"
            ),
            correctIndex = 1,
            explanation = "Per the Armstrong-Whitehead Electrogeometric Model (EGM), smaller or negative shielding angles narrow the exposed arc on outer phase conductors, driving SFFOR near zero."
        ),
        QuizQuestion(
            id = "q_29",
            question = "Under NERC Reliability Standard FAC-003-4, what equation forms the engineering basis for Table 2 Minimum Vegetation Clearance Distances (MVCD)?",
            standardRef = "NERC FAC-003-4",
            category = "Right-of-Way and Environment",
            options = listOf(
                "Gallet switching-surge air gap flashover equation with altitude correction",
                "Stefan-Boltzmann blackbody radiation equation",
                "Romanoff underground soil pitting power law",
                "Euler column buckling equation"
            ),
            correctIndex = 0,
            explanation = "NERC FAC-003-4 derives its MVCD values from the Gallet air-gap flashover equation using switching surge factor T and IEEE 516 altitude air density correction."
        ),
        QuizQuestion(
            id = "q_30",
            question = "Why does FAA AC 70/7460-1M require 36-inch spherical marker balls on the highest wire of long river or canyon transmission crossings?",
            standardRef = "FAA AC 70/7460-1M Chapter 12",
            category = "Right-of-Way and Environment",
            options = listOf(
                "To damp aeolian vortex vibration across water spans",
                "To balance phase impedance on long spans",
                "To visually alert low-flying aircraft to thin overhead wires that blend into terrain/water backgrounds",
                "To melt glaze ice off the overhead ground wire"
            ),
            correctIndex = 2,
            explanation = "Thin shield wires and OPGW are nearly invisible to low-altitude pilots over waterways and canyons; alternating aviation orange/white/yellow 36\" spheres spaced ≤200 ft provide visual warning."
        )
    )

    fun cardsForCategory(category: String): List<FlashcardItem> {
        if (category.equals("All", ignoreCase = true)) return cards
        return cards.filter { it.category.equals(category, ignoreCase = true) }
    }

    fun questionsForCategory(category: String): List<QuizQuestion> {
        if (category.equals("All", ignoreCase = true)) return quizQuestions
        return quizQuestions.filter { it.category.equals(category, ignoreCase = true) }
    }

    /**
     * Builds a freshly randomized Exam Quiz session:
     * 1) Shuffles question order and draws up to [maxQuestions] questions.
     * 2) Shuffles the 4 answer choices for EVERY question and remaps [QuizQuestion.correctIndex]
     *    so correct answers are distributed uniformly across A, B, C, and D on every attempt.
     */
    fun buildRandomizedExam(
        category: String = "All",
        maxQuestions: Int = 10,
        random: kotlin.random.Random = kotlin.random.Random.Default
    ): List<QuizQuestion> {
        val pool = questionsForCategory(category)
        if (pool.isEmpty()) return emptyList()
        val drawn = pool.shuffled(random).take(maxQuestions.coerceAtLeast(1))
        return drawn.map { q ->
            val indexed = q.options.mapIndexed { idx, text -> idx to text }.shuffled(random)
            val newCorrectIndex = indexed.indexOfFirst { it.first == q.correctIndex }.coerceAtLeast(0)
            q.copy(
                options = indexed.map { it.second },
                correctIndex = newCorrectIndex
            )
        }
    }
}
