package com.example.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.MenuBook
import androidx.compose.material.icons.automirrored.filled.TrendingUp
import androidx.compose.material.icons.automirrored.filled.VolumeUp
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.model.*
import com.example.ui.components.*
import com.example.ui.theme.*

data class CategoryDefinition(
    val id: String,
    val title: String,
    val subtitle: String,
    val icon: ImageVector,
    val tools: List<ToolDefinition>
)

data class ToolDefinition(
    val id: String,
    val title: String,
    val tag: String, // CALCULATOR, SIMULATION, DATABASE
    val description: String,
    val icon: ImageVector,
    val screenCategory: String
)

val APP_CATEGORIES = listOf(
    CategoryDefinition(
        id = "line_design",
        title = "Line Design",
        subtitle = "Catenary sag, NESC 250 ice/wind, ruling span & ampacity",
        icon = Icons.Default.Timeline,
        tools = listOf(
            ToolDefinition(
                id = "catenary",
                title = "Catenary Sag & Tension",
                tag = "CALCULATOR",
                description = "Level span sag, clearance to ground datum, and tension % RTS under NESC loading.",
                icon = Icons.Default.Timeline,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "nesc_loading",
                title = "NESC 250 Ice/Wind & Angle Load",
                tag = "SIMULATION",
                description = "Rule 250B/250C resultant ice+wind loading, Grade B factored loads, running angle pull, and swing check.",
                icon = Icons.Default.AcUnit,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "ruling_span",
                title = "Ruling Span (Equivalent Span)",
                tag = "CALCULATOR",
                description = "Equivalent dead-end section tension and sag distribution across suspension spans.",
                icon = Icons.Default.Calculate,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "blowout",
                title = "Conductor Blowout & Sway",
                tag = "SIMULATION",
                description = "Transverse wind deflection angle, blowout arc, and right-of-way buffer clearance.",
                icon = Icons.Default.Air,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "ampacity",
                title = "IEEE 738 Thermal Ampacity",
                tag = "CALCULATOR",
                description = "Steady-state current rating based on convective, radiative, and solar heat balance.",
                icon = Icons.Default.Bolt,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "emissivity",
                title = "Emissivity & Solar Absorptivity",
                tag = "CALCULATOR",
                description = "Quantifies surface radiation ε and solar α weathering per IEEE 738 Clause 6, evaluating ampacity impact.",
                icon = Icons.Default.WbSunny,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "nesc_clearance",
                title = "NESC 232 Ground Clearance",
                tag = "CALCULATOR",
                description = "Mandatory regulatory vertical clearances above roads, rails, and waterways per NESC Table 232-1.",
                icon = Icons.Default.Straighten,
                screenCategory = "line_design"
            ),
            ToolDefinition(
                id = "ferc_aar",
                title = "FERC 881 Ambient-Adjusted Rating",
                tag = "CALCULATOR",
                description = "Hourly dynamic transmission ratings based on ambient temperatures and day/night solar heating per FERC Order 881.",
                icon = Icons.AutoMirrored.Filled.TrendingUp,
                screenCategory = "line_design"
            )
        )
    ),
    CategoryDefinition(
        id = "corrosion",
        title = "Corrosion",
        subtitle = "Atmospheric zinc loss, soil anchors & AC interference",
        icon = Icons.Default.Shield,
        tools = listOf(
            ToolDefinition(
                id = "zinc_life",
                title = "Galvanizing Coating Life",
                tag = "CALCULATOR",
                description = "Predicts hot-dip zinc depletion rate and years to first maintenance per ISO 9223 (C1-CX).",
                icon = Icons.Default.Shield,
                screenCategory = "corrosion"
            ),
            ToolDefinition(
                id = "soil_anchor",
                title = "Soil Anchor & Foundation Loss",
                tag = "SIMULATION",
                description = "Romanoff underground pitting model for buried guy anchor rods and grillage steel.",
                icon = Icons.Default.Landscape,
                screenCategory = "corrosion"
            ),
            ToolDefinition(
                id = "ac_corrosion",
                title = "AC Interference & Corrosion Risk",
                tag = "CALCULATOR",
                description = "Evaluates AC current density discharge and pitting criteria per ISO 18086 / NACE SP0106.",
                icon = Icons.Default.ElectricBolt,
                screenCategory = "corrosion"
            ),
            ToolDefinition(
                id = "cp_anode",
                title = "Cathodic Protection Sizing",
                tag = "CALCULATOR",
                description = "Sacrificial magnesium and zinc anode mass requirements for guy anchors and grillages.",
                icon = Icons.Default.BatteryChargingFull,
                screenCategory = "corrosion"
            )
        )
    ),
    CategoryDefinition(
        id = "inspection",
        title = "Inspection & Assessment",
        subtitle = "Defect priority matrix, galloping ellipse, pole sounding & buckling",
        icon = Icons.Default.AssignmentLate,
        tools = listOf(
            ToolDefinition(
                id = "defect_matrix",
                title = "Transmission Defect Priority (DSI)",
                tag = "SIMULATION",
                description = "EPRI / NESC structural, foundation, hardware, and insulator defect scoring with P1-P5 urgency.",
                icon = Icons.Default.AssignmentLate,
                screenCategory = "inspection"
            ),
            ToolDefinition(
                id = "galloping",
                title = "Galloping Ellipse & Phase Clash",
                tag = "SIMULATION",
                description = "EPRI Orange Book / CIGRE TB 322 single & double-loop ice galloping envelope clearance check.",
                icon = Icons.Default.SyncAlt,
                screenCategory = "inspection"
            ),
            ToolDefinition(
                id = "wood_pole",
                title = "Wood Pole Shell Remaining Strength",
                tag = "CALCULATOR",
                description = "ASCE Manual 91 / ANSI O5.1 hollow cylinder section modulus for groundline heartwood decay.",
                icon = Icons.Default.Park,
                screenCategory = "inspection"
            ),
            ToolDefinition(
                id = "lattice_buckling",
                title = "Lattice Member Buckling Capacity",
                tag = "CALCULATOR",
                description = "ASCE 10 column slenderness ratio KL/r and allowable compressive axial capacity in kips.",
                icon = Icons.Default.Architecture,
                screenCategory = "inspection"
            ),
            ToolDefinition(
                id = "osha_mad",
                title = "OSHA Minimum Approach Distance (MAD)",
                tag = "CALCULATOR",
                description = "Live-line worker MAD clearances per OSHA 1910.269 & IEEE 516 with elevation altitude adjustment.",
                icon = Icons.Default.Security,
                screenCategory = "inspection"
            )
        )
    ),
    CategoryDefinition(
        id = "lightning",
        title = "Lightning & Grounding",
        subtitle = "Footing impedance, shielding failure & backflashover",
        icon = Icons.Default.FlashOn,
        tools = listOf(
            ToolDefinition(
                id = "footing_resistance",
                title = "Footing Grounding & Counterpoise",
                tag = "SIMULATION",
                description = "IEEE 80 / 142 low frequency and high-current impulse impedance with soil ionization.",
                icon = Icons.Default.Bolt,
                screenCategory = "lightning"
            ),
            ToolDefinition(
                id = "shielding_angle",
                title = "Shielding Angle & Strike Protection",
                tag = "CALCULATOR",
                description = "Electrogeometric model (EGM) protection cone and shielding failure flashover rate (SFFOR).",
                icon = Icons.Default.Umbrella,
                screenCategory = "lightning"
            ),
            ToolDefinition(
                id = "backflashover",
                title = "Critical Backflashover & Outage Rate",
                tag = "CALCULATOR",
                description = "Calculates critical stroke current Ic and annual lightning outage trips per 100 km-yr.",
                icon = Icons.Default.FlashOn,
                screenCategory = "lightning"
            ),
            ToolDefinition(
                id = "wenner_test",
                title = "Wenner 4-Point Soil Profiler",
                tag = "CALCULATOR",
                description = "IEEE Std 81 apparent soil resistivity calculation and soil stratification classification.",
                icon = Icons.Default.Sensors,
                screenCategory = "lightning"
            )
        )
    ),
    CategoryDefinition(
        id = "conductor",
        title = "Conductor & Hardware",
        subtitle = "21-conductor DB, Line Impedance / SIL, dampers & creepage",
        icon = Icons.Default.Dataset,
        tools = listOf(
            ToolDefinition(
                id = "conductor_db",
                title = "Conductor Database & Specs",
                tag = "DATABASE",
                description = "${STANDARD_CONDUCTORS.size} standard ACSR, ACSR/TW, ACSS, AAAC, AAC, ACCC, ACCR, OHGW & OPGW conductors.",
                icon = Icons.Default.Dataset,
                screenCategory = "conductor"
            ),
            ToolDefinition(
                id = "line_impedance",
                title = "Line Impedance & SIL (MW)",
                tag = "CALCULATOR",
                description = "60 Hz bundled conductor X_L, B_C, surge impedance Z_c, Surge Impedance Loading (SIL), and voltage drop.",
                icon = Icons.Default.ElectricalServices,
                screenCategory = "conductor"
            ),
            ToolDefinition(
                id = "aeolian_vibration",
                title = "Aeolian Vibration & Damper Sizing",
                tag = "CALCULATOR",
                description = "Strouhal frequency and recommended Stockbridge damper placement distance from clamp mouth.",
                icon = Icons.Default.GraphicEq,
                screenCategory = "conductor"
            ),
            ToolDefinition(
                id = "insulator_string",
                title = "Insulator Creepage & Rating",
                tag = "CALCULATOR",
                description = "IEC 60815 pollution severity creepage distance and ANSI C29.2 mechanical safety factor.",
                icon = Icons.Default.Layers,
                screenCategory = "conductor"
            )
        )
    ),
    CategoryDefinition(
        id = "row_env",
        title = "Right-of-Way & Environment",
        subtitle = "Ground EMF profiler, ROW corridor width, MVCD & FAA marking",
        icon = Icons.Default.Waves,
        tools = listOf(
            ToolDefinition(
                id = "emf_profile",
                title = "EMF Ground Level Profiler",
                tag = "SIMULATION",
                description = "Calculates lateral Electric (kV/m) and Magnetic (mG) profiles against ICNIRP public limits.",
                icon = Icons.Default.Waves,
                screenCategory = "row_env"
            ),
            ToolDefinition(
                id = "row_width",
                title = "ROW Corridor Minimum Width",
                tag = "CALCULATOR",
                description = "NESC Rule 234 minimum corridor width considering structure base, blowout, and clearance.",
                icon = Icons.Default.Straighten,
                screenCategory = "row_env"
            ),
            ToolDefinition(
                id = "corona_noise",
                title = "Corona Loss & Audible Noise",
                tag = "CALCULATOR",
                description = "EPRI wet-conductor rain noise (dBA) and active corona loss (kW/km) under bundle conductor.",
                icon = Icons.AutoMirrored.Filled.VolumeUp,
                screenCategory = "row_env"
            ),
            ToolDefinition(
                id = "nerc_mvcd",
                title = "NERC FAC-003-4 MVCD Clearance",
                tag = "CALCULATOR",
                description = "Mandatory federal minimum vegetation clearance distances preventing tree flashovers under Gallet equation.",
                icon = Icons.Default.Park,
                screenCategory = "row_env"
            ),
            ToolDefinition(
                id = "faa_obstruction",
                title = "FAA Tower Marking & Lighting",
                tag = "CALCULATOR",
                description = "Evaluates FAA Part 77 airspace hazard slope, orange/white paint banding, and 36\" catenary marker balls.",
                icon = Icons.Default.FlightTakeoff,
                screenCategory = "row_env"
            )
        )
    ),
    CategoryDefinition(
        id = "construction",
        title = "Construction & Stringing",
        subtitle = "IEEE 524 stringing blocks, guy/anchor sizing & Broms piers",
        icon = Icons.Default.Engineering,
        tools = listOf(
            ToolDefinition(
                id = "stringing_block",
                title = "Pulling & Stringing Block Load",
                tag = "CALCULATOR",
                description = "IEEE Std 524 minimum sheave root diameter (20d/14d), angle & vertical resultant load, SWL check, and uplift warning.",
                icon = Icons.Default.PrecisionManufacturing,
                screenCategory = "construction"
            ),
            ToolDefinition(
                id = "guy_anchor",
                title = "Guy Wire Tension & Anchor Sizing",
                tag = "CALCULATOR",
                description = "Dead-end and running-angle guy wire tension, EHS steel strand sizing (NESC Grade B), and pole axial down-thrust.",
                icon = Icons.Default.Architecture,
                screenCategory = "construction"
            ),
            ToolDefinition(
                id = "drilled_pier",
                title = "Drilled Pier / Caisson (Broms)",
                tag = "CALCULATOR",
                description = "IEEE Std 691 lateral shear & overturning foundation safety factor for cohesive clay or granular sand shafts.",
                icon = Icons.Default.Foundation,
                screenCategory = "construction"
            )
        )
    )
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HomeScreen(
    selectedCategoryIndex: Int,
    onCategorySelected: (Int) -> Unit,
    onLaunchTool: (category: String, toolId: String) -> Unit,
    onOpenGlossary: (categoryName: String?) -> Unit,
    onOpenFlashcards: (categoryName: String?) -> Unit = {},
    onOpenChat: () -> Unit = {},
    unitSystem: UnitSystem,
    onToggleUnitSystem: () -> Unit,
    isDarkTheme: Boolean = true,
    onToggleTheme: () -> Unit = {},
    pinnedToolIds: Set<String> = emptySet(),
    onTogglePinTool: (String) -> Unit = {},
    modifier: Modifier = Modifier
) {
    var searchQuery by remember { mutableStateOf("") }

    val allTools = remember { APP_CATEGORIES.flatMap { it.tools } }
    val pinnedTools = remember(pinnedToolIds, allTools) {
        allTools.filter { it.id in pinnedToolIds }
    }
    val currentCategory = APP_CATEGORIES[selectedCategoryIndex.coerceIn(0, APP_CATEGORIES.lastIndex)]

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.padding(end = 10.dp)
                        ) {
                            Text(
                                text = "OTT",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Black,
                                fontFamily = EngineeringMonoFont,
                                color = MaterialTheme.colorScheme.onPrimary,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                            )
                        }
                        Column {
                            Text(
                                text = "Transmission Toolbox",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            Text(
                                text = "${allTools.size} Field Tools • ${GlossaryRepository.allTerms.size} Standards",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                },
                actions = {
                    // Unit Toggle Button (US / SI)
                    FilterChip(
                        selected = unitSystem == UnitSystem.METRIC,
                        onClick = onToggleUnitSystem,
                        label = {
                            Text(
                                text = if (unitSystem == UnitSystem.IMPERIAL) "US" else "SI",
                                fontFamily = EngineeringMonoFont,
                                fontWeight = FontWeight.Bold
                            )
                        },
                        modifier = Modifier
                            .padding(end = 4.dp)
                            .testTag("unit_toggle_btn")
                    )

                    // Field Daylight / Dark Mode Toggle
                    IconButton(
                        onClick = onToggleTheme,
                        modifier = Modifier.testTag("theme_toggle_btn")
                    ) {
                        Icon(
                            imageVector = if (isDarkTheme) Icons.Default.LightMode else Icons.Default.DarkMode,
                            contentDescription = if (isDarkTheme) "Switch to Field Daylight Mode" else "Switch to Dark Mode",
                            tint = if (isDarkTheme) EpriAmber else MaterialTheme.colorScheme.primary
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.surface
                )
            )
        },
        floatingActionButton = {
            ExtendedFloatingActionButton(
                onClick = onOpenChat,
                icon = { Icon(Icons.Default.Psychology, contentDescription = null) },
                text = { Text("Ask Assistant", fontWeight = FontWeight.SemiBold) },
                containerColor = EpriTeal,
                contentColor = Color.White,
                modifier = Modifier.testTag("home_fab_chat_btn")
            )
        },
        modifier = modifier
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            // Search Input Row
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = { Text("Search ${allTools.size} calculators, SIL, NESC, IEEE...") },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                trailingIcon = if (searchQuery.isNotEmpty()) {
                    {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(Icons.Default.Clear, contentDescription = "Clear")
                        }
                    }
                } else null,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 6.dp)
                    .testTag("home_search_input"),
                shape = RoundedCornerShape(12.dp),
                singleLine = true
            )

            // Quick Engineering Workbench Actions (Glossary, Study/Quiz, AI Assistant)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 4.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FilledTonalButton(
                    onClick = { onOpenGlossary(null) },
                    shape = RoundedCornerShape(10.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 8.dp),
                    modifier = Modifier
                        .weight(1f)
                        .testTag("top_bar_glossary_btn")
                ) {
                    Icon(Icons.AutoMirrored.Filled.MenuBook, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(5.dp))
                    Text("Glossary", style = MaterialTheme.typography.labelMedium, maxLines = 1)
                }

                FilledTonalButton(
                    onClick = { onOpenFlashcards(null) },
                    shape = RoundedCornerShape(10.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 8.dp),
                    modifier = Modifier
                        .weight(1f)
                        .testTag("top_bar_flashcards_btn")
                ) {
                    Icon(Icons.Default.School, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(5.dp))
                    Text("Study & Quiz", style = MaterialTheme.typography.labelMedium, maxLines = 1)
                }

                FilledTonalButton(
                    onClick = onOpenChat,
                    shape = RoundedCornerShape(10.dp),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 8.dp),
                    colors = ButtonDefaults.filledTonalButtonColors(
                        containerColor = EpriTeal.copy(alpha = 0.16f),
                        contentColor = EpriTeal
                    ),
                    modifier = Modifier
                        .weight(1f)
                        .testTag("top_bar_chat_btn")
                ) {
                    Icon(Icons.Default.Psychology, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(5.dp))
                    Text("Assistant", style = MaterialTheme.typography.labelMedium, maxLines = 1)
                }
            }

            if (searchQuery.isNotEmpty()) {
                // Global Search Results View
                val matchingTools = remember(searchQuery) {
                    allTools.filter {
                        it.title.contains(searchQuery, ignoreCase = true) ||
                                it.description.contains(searchQuery, ignoreCase = true) ||
                                it.tag.contains(searchQuery, ignoreCase = true)
                    }
                }

                val matchingTerms = remember(searchQuery) {
                    GlossaryRepository.searchTerms(searchQuery)
                }

                LazyColumn(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp),
                    contentPadding = PaddingValues(top = 8.dp, bottom = 96.dp)
                ) {
                    item {
                        Text(
                            text = "Matching Calculators & Simulations (${matchingTools.size})",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.padding(vertical = 4.dp)
                        )
                    }

                    items(matchingTools, key = { it.id }) { tool ->
                        ToolTileCard(
                            title = tool.title,
                            tag = tool.tag,
                            description = tool.description,
                            icon = tool.icon,
                            isPinned = tool.id in pinnedToolIds,
                            onTogglePin = { onTogglePinTool(tool.id) },
                            onClick = { onLaunchTool(tool.screenCategory, tool.id) }
                        )
                    }

                    item {
                        Text(
                            text = "Matching Glossary Terms (${matchingTerms.size})",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.secondary,
                            modifier = Modifier.padding(top = 12.dp, bottom = 4.dp)
                        )
                    }

                    items(matchingTerms, key = { it.id }) { term ->
                        GlossaryCard(term = term)
                    }
                }
            } else {
                // Pinned Quick-Launch Strip
                if (pinnedTools.isNotEmpty()) {
                    Column(modifier = Modifier.padding(top = 4.dp, bottom = 2.dp)) {
                        Text(
                            text = "PINNED FIELD TOOLS",
                            style = MaterialTheme.typography.labelSmall,
                            fontFamily = EngineeringMonoFont,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.padding(horizontal = 16.dp, vertical = 2.dp)
                        )
                        LazyRow(
                            contentPadding = PaddingValues(horizontal = 16.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            items(pinnedTools, key = { "pin_${it.id}" }) { tool ->
                                AssistChip(
                                    onClick = { onLaunchTool(tool.screenCategory, tool.id) },
                                    leadingIcon = {
                                        Icon(
                                            imageVector = tool.icon,
                                            contentDescription = null,
                                            tint = MaterialTheme.colorScheme.primary,
                                            modifier = Modifier.size(16.dp)
                                        )
                                    },
                                    label = {
                                        Text(
                                            text = tool.title.substringBefore(" ("),
                                            style = MaterialTheme.typography.labelMedium,
                                            maxLines = 1
                                        )
                                    },
                                    shape = RoundedCornerShape(10.dp),
                                    modifier = Modifier.testTag("pinned_chip_${tool.id}")
                                )
                            }
                        }
                    }
                }

                // Category Tabs Row
                ScrollableTabRow(
                    selectedTabIndex = selectedCategoryIndex,
                    edgePadding = 16.dp,
                    modifier = Modifier.testTag("category_tab_row")
                ) {
                    APP_CATEGORIES.forEachIndexed { index, cat ->
                        Tab(
                            selected = selectedCategoryIndex == index,
                            onClick = { onCategorySelected(index) },
                            text = { Text(cat.title) },
                            icon = { Icon(cat.icon, contentDescription = null, modifier = Modifier.size(18.dp)) },
                            modifier = Modifier.testTag("tab_${cat.id}")
                        )
                    }
                }

                // Category Tools List with Header and Glossary Shortcut
                LazyColumn(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp),
                    contentPadding = PaddingValues(top = 14.dp, bottom = 96.dp)
                ) {
                    // Category Hero Banner
                    item {
                        CategoryHeaderCard(
                            title = currentCategory.title,
                            subtitle = currentCategory.subtitle,
                            icon = currentCategory.icon,
                            colorAccent = when (currentCategory.id) {
                                "line_design" -> EpriBlue
                                "corrosion" -> EpriTeal
                                "inspection" -> EpriAmber
                                "lightning" -> EpriBlueLight
                                "conductor" -> EpriTealLight
                                else -> EpriAmberLight
                            },
                            onGlossaryClick = { onOpenGlossary(currentCategory.title) }
                        )
                    }

                    item {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Available Engineering Tools",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                            Text(
                                text = "${currentCategory.tools.size} tools • Tap ★ to pin",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }

                    // Tool Tiles
                    items(currentCategory.tools, key = { it.id }) { tool ->
                        ToolTileCard(
                            title = tool.title,
                            tag = tool.tag,
                            description = tool.description,
                            icon = tool.icon,
                            colorAccent = when (tool.tag) {
                                "CALCULATOR" -> EpriBlue
                                "SIMULATION" -> EpriTeal
                                else -> EpriAmber
                            },
                            isPinned = tool.id in pinnedToolIds,
                            onTogglePin = { onTogglePinTool(tool.id) },
                            onClick = { onLaunchTool(tool.screenCategory, tool.id) }
                        )
                    }

                    // Category Glossary Preview Section
                    item {
                        val categoryTerms = GlossaryRepository.termsForCategory(currentCategory.title)
                        if (categoryTerms.isNotEmpty()) {
                            Column(modifier = Modifier.padding(top = 10.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = "${currentCategory.title} Key Terms",
                                        style = MaterialTheme.typography.titleMedium,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Row {
                                        TextButton(onClick = { onOpenFlashcards(currentCategory.title) }) {
                                            Icon(Icons.Default.School, contentDescription = null, modifier = Modifier.size(16.dp))
                                            Spacer(modifier = Modifier.width(4.dp))
                                            Text("Quiz")
                                        }
                                        TextButton(onClick = { onOpenGlossary(currentCategory.title) }) {
                                            Text("View All (${categoryTerms.size})")
                                        }
                                    }
                                }

                                categoryTerms.take(2).forEach { term ->
                                    GlossaryCard(
                                        term = term,
                                        modifier = Modifier.padding(vertical = 4.dp)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
