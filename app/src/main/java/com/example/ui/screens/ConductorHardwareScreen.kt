package com.example.ui.screens

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.dp
import com.example.model.*
import com.example.ui.components.*

import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.text.font.FontWeight
import com.example.ui.theme.EngineeringMonoFont

@Composable
fun ConductorHardwareScreen(
    onNavigateBack: () -> Unit,
    activeToolId: String = "conductor_db",
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    onToggleUnitSystem: () -> Unit = {},
    modifier: Modifier = Modifier
) {
    var selectedTool by remember { mutableStateOf(activeToolId) }

    ToolScreenScaffold(
        title = "Conductor & Hardware",
        subtitle = "${STANDARD_CONDUCTORS.size} Conductors, Line Impedance / SIL, Dampers & Insulators",
        unitSystem = unitSystem,
        onToggleUnitSystem = onToggleUnitSystem,
        onNavigateBack = onNavigateBack,
        modifier = modifier,
        tabsContent = {
            ScrollableTabRow(
                selectedTabIndex = when (selectedTool) {
                    "conductor_db" -> 0
                    "line_impedance" -> 1
                    "aeolian_vibration" -> 2
                    "insulator_string" -> 3
                    else -> 0
                },
                edgePadding = 12.dp
            ) {
                Tab(
                    selected = selectedTool == "conductor_db",
                    onClick = { selectedTool = "conductor_db" },
                    text = { Text("Conductor DB") },
                    icon = { Icon(Icons.Default.Dataset, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "line_impedance",
                    onClick = { selectedTool = "line_impedance" },
                    text = { Text("Impedance & SIL") },
                    icon = { Icon(Icons.Default.ElectricalServices, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "aeolian_vibration",
                    onClick = { selectedTool = "aeolian_vibration" },
                    text = { Text("Aeolian Damper") },
                    icon = { Icon(Icons.Default.GraphicEq, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "insulator_string",
                    onClick = { selectedTool = "insulator_string" },
                    text = { Text("Insulator Creepage") },
                    icon = { Icon(Icons.Default.Layers, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
            }
        }
    ) {
        when (selectedTool) {
            "conductor_db" -> ConductorDatabaseView()
            "line_impedance" -> LineImpedanceSilCalculator()
            "aeolian_vibration" -> AeolianVibrationCalculator()
            "insulator_string" -> InsulatorStringCalculator()
        }
    }
}

@Composable
fun ConductorDatabaseView() {
    var searchQuery by remember { mutableStateOf("") }
    var selectedTypeFilter by remember { mutableStateOf("All") }
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake default

    Text(
        text = "Standard Transmission Conductor Reference (${STANDARD_CONDUCTORS.size} Types)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "ASTM B232 / B779 / B856 / B399 / B987 specs across ACSR, ACSR/TW, ACSS, AAAC, AAC, ACCC, ACCR, OHGW & OPGW.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(12.dp))

    OutlinedTextField(
        value = searchQuery,
        onValueChange = { searchQuery = it },
        leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
        placeholder = { Text("Search code word, type, or kcmil (Drake, Suwannee, ACCC, OPGW)...") },
        modifier = Modifier.fillMaxWidth(),
        singleLine = true,
        shape = RoundedCornerShape(10.dp)
    )

    Spacer(modifier = Modifier.height(8.dp))

    // Conductor Type Filters (all 9 conductor families)
    Row(
        horizontalArrangement = Arrangement.spacedBy(6.dp),
        modifier = Modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
    ) {
        CONDUCTOR_TYPES.forEach { type ->
            FilterChip(
                selected = selectedTypeFilter == type,
                onClick = { selectedTypeFilter = type },
                label = { Text(type) }
            )
        }
    }

    Spacer(modifier = Modifier.height(6.dp))

    // Full Horizontally Scrollable Conductor Selector (no 4-item truncation!)
    val filtered = remember(searchQuery, selectedTypeFilter) {
        STANDARD_CONDUCTORS.filter { cond ->
            val typeMatch = selectedTypeFilter == "All" || cond.type.equals(selectedTypeFilter, ignoreCase = true)
            val queryMatch = searchQuery.isBlank() ||
                    cond.codeWord.contains(searchQuery, ignoreCase = true) ||
                    cond.sizeKcmil.toString().contains(searchQuery) ||
                    cond.type.contains(searchQuery, ignoreCase = true)
            typeMatch && queryMatch
        }
    }

    LazyRow(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 4.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items(filtered, key = { it.codeWord }) { cond ->
            FilterChip(
                selected = selectedConductor.codeWord == cond.codeWord,
                onClick = { selectedConductor = cond },
                label = {
                    Text(
                        if (cond.sizeKcmil > 0) "${cond.codeWord} (${cond.sizeKcmil.toInt()})" else cond.codeWord
                    )
                }
            )
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    // Detailed Card for Selected Conductor
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = androidx.compose.foundation.shape.RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .padding(end = 8.dp)
                ) {
                    Text(
                        text = "${selectedConductor.codeWord} (${selectedConductor.type})",
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Text(
                        text = "${if (selectedConductor.sizeKcmil > 0) "${selectedConductor.sizeKcmil} kcmil • " else ""}Stranding ${selectedConductor.strandingAlSt} • Max ${selectedConductor.maxOperatingTempC}°C",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }

                Surface(
                    shape = androidx.compose.foundation.shape.RoundedCornerShape(8.dp),
                    color = MaterialTheme.colorScheme.primary.copy(alpha = 0.15f)
                ) {
                    Text(
                        text = "${selectedConductor.standardAmpacityAmps.toInt()} A",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
                        color = MaterialTheme.colorScheme.primary,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                    )
                }
            }

            HorizontalDivider(modifier = Modifier.padding(vertical = 12.dp))

            // Properties Grid
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Column {
                    Text("Overall Diameter:", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text("${selectedConductor.diameterInches}\" (${String.format("%.1f", selectedConductor.diameterMm)} mm)", fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
                }
                Column {
                    Text("Linear Weight:", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text("${selectedConductor.weightLbPerFt} lb/ft (${String.format("%.2f", selectedConductor.weightKgPerM)} kg/m)", fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
                }
            }

            Spacer(modifier = Modifier.height(10.dp))

            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Column {
                    Text("Rated Breaking Strength:", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text("${selectedConductor.ratedBreakingStrengthLbf.toInt()} lbf (${String.format("%.1f", selectedConductor.rbsKn)} kN)", fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
                }
                Column {
                    Text("AC Resistance @ 75°C:", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text("${selectedConductor.acResistance75cOhmPerMile} Ω/mi", fontWeight = FontWeight.SemiBold, fontFamily = EngineeringMonoFont)
                }
            }
        }
    }

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "Conductor Spec Sheet: ${selectedConductor.codeWord} (${selectedConductor.type})",
        reportBody = """
            Code Word: ${selectedConductor.codeWord} (${selectedConductor.type})
            Size: ${if (selectedConductor.sizeKcmil > 0) "${selectedConductor.sizeKcmil} kcmil" else "Shield / Ground Wire"} | Stranding: ${selectedConductor.strandingAlSt}
            Diameter: ${selectedConductor.diameterInches} in (${String.format("%.1f", selectedConductor.diameterMm)} mm)
            Weight: ${selectedConductor.weightLbPerFt} lb/ft (${String.format("%.2f", selectedConductor.weightKgPerM)} kg/m)
            Rated Breaking Strength (RTS): ${selectedConductor.ratedBreakingStrengthLbf.toInt()} lbf (${String.format("%.1f", selectedConductor.rbsKn)} kN)
            AC Resistance @ 75°C: ${selectedConductor.acResistance75cOhmPerMile} Ω/mi
            Standard Ampacity: ${selectedConductor.standardAmpacityAmps.toInt()} A
        """.trimIndent()
    )
}

@Composable
fun AeolianVibrationCalculator() {
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var diamStr by remember { mutableStateOf(String.format("%.2f", STANDARD_CONDUCTORS[1].diameterMm)) }
    var weightStr by remember { mutableStateOf(String.format("%.3f", STANDARD_CONDUCTORS[1].weightKgPerM)) }
    var everydayTensionStr by remember { mutableStateOf(String.format("%.1f", STANDARD_CONDUCTORS[1].rbsKn * 0.20)) }
    var rbsKnStr by remember { mutableStateOf(String.format("%.1f", STANDARD_CONDUCTORS[1].rbsKn)) }
    var windSpeedStr by remember { mutableStateOf("3.5") } // m/s

    val diam = diamStr.toDoubleOrNull() ?: 28.14
    val weight = weightStr.toDoubleOrNull() ?: 1.628
    val everydayT = everydayTensionStr.toDoubleOrNull() ?: 28.0
    val rbs = rbsKnStr.toDoubleOrNull() ?: 140.1
    val wind = windSpeedStr.toDoubleOrNull() ?: 3.5

    val result = remember(diam, weight, everydayT, rbs, wind) {
        ConductorHardwareEngine.calculateVibrationAndDamper(diam, weight, everydayT, rbs, wind)
    }

    Text(
        text = "Aeolian Vibration & Stockbridge Damper Positioning",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Vortex-shedding Strouhal frequency f = (St·V)/d and optimum nodal distance x = 0.8·(λ/2) from suspension clamp per IEEE Std 664 & CIGRE SC22.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { cond ->
            selectedConductor = cond
            diamStr = String.format("%.2f", cond.diameterMm)
            weightStr = String.format("%.3f", cond.weightKgPerM)
            rbsKnStr = String.format("%.1f", cond.rbsKn)
            everydayTensionStr = String.format("%.1f", cond.rbsKn * 0.20)
        },
        label = "Conductor / Shield Wire Selection"
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Conductor Diameter",
        value = diamStr,
        onValueChange = { diamStr = it },
        unit = "mm"
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Everyday Horizontal Tension (T_0)",
        value = everydayTensionStr,
        onValueChange = { everydayTensionStr = it },
        unit = "kN",
        presetOptions = listOf(
            "16% RTS" to String.format("%.1f", rbs * 0.16),
            "20% RTS" to String.format("%.1f", rbs * 0.20),
            "24% RTS" to String.format("%.1f", rbs * 0.24)
        )
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Laminar Wind Velocity (Transverse)",
        value = windSpeedStr,
        onValueChange = { windSpeedStr = it },
        unit = "m/s",
        presetOptions = listOf("2.0 m/s (Light)" to "2.0", "3.5 m/s (Standard)" to "3.5", "6.0 m/s (High)" to "6.0")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Recommended Damper Distance from Clamp",
        value = String.format("%.1f", result.recommendedDamperDistanceInches),
        unit = "inches",
        statusText = "${String.format("%.2f", result.recommendedDamperDistanceMeters)} meters from mouth of suspension clamp. ${result.recommendation}",
        isPassed = result.cigreEverydayTensionLimitPassed,
        standardRef = "x = 0.8 · (V_wave / 2f)"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Vortex Shedding Strouhal Frequency",
        value = String.format("%.1f", result.strouhalFrequencyHz),
        unit = "Hz",
        statusText = "Half Loop Length λ/2 = ${String.format("%.2f", result.halfLoopLengthMeters)} meters",
        isPassed = true,
        standardRef = "Strouhal St = 0.185"
    )
}

@Composable
fun InsulatorStringCalculator() {
    var lineVoltageStr by remember { mutableStateOf("230") } // kV
    var selectedPollution by remember { mutableStateOf("Heavy (25 mm/kV)") }
    var meRatingStr by remember { mutableStateOf("30000") } // lbs
    var workingLoadStr by remember { mutableStateOf("8500") } // lbs

    val lineV = lineVoltageStr.toDoubleOrNull() ?: 230.0
    val meRating = meRatingStr.toDoubleOrNull() ?: 30000.0
    val workingLoad = workingLoadStr.toDoubleOrNull() ?: 8500.0

    val result = remember(lineV, selectedPollution, meRating, workingLoad) {
        ConductorHardwareEngine.calculateInsulatorString(lineV, selectedPollution, meRating, workingLoad)
    }

    Text(
        text = "Insulator String Mechanical Rating & Creepage Distance",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "IEC 60815 Site Pollution Severity (SPS) specific creepage and ANSI C29.2 M&E mechanical capacity.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "Nominal System Voltage (Phase-to-Phase)",
        value = lineVoltageStr,
        onValueChange = { lineVoltageStr = it },
        unit = "kV",
        presetOptions = listOf("115 kV" to "115", "230 kV" to "230", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(10.dp))

    Text("Site Pollution Severity Level (IEC 60815):", style = MaterialTheme.typography.labelMedium)
    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        listOf("Light (16 mm/kV)", "Medium (20 mm/kV)", "Heavy (25 mm/kV)").forEach { lvl ->
            FilterChip(
                selected = selectedPollution.startsWith(lvl.take(5)),
                onClick = { selectedPollution = lvl },
                label = { Text(lvl.take(12)) }
            )
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Insulator Mechanical & Electrical (M&E) Rating",
        value = meRatingStr,
        onValueChange = { meRatingStr = it },
        unit = "lbf",
        presetOptions = listOf("25,000 lb (Class 52-3)" to "25000", "30,000 lb (Class 52-5)" to "30000", "50,000 lb (Heavy Dead-End)" to "50000")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Max Applied Mechanical Working Load",
        value = workingLoadStr,
        onValueChange = { workingLoadStr = it },
        unit = "lbf"
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Required Standard 10\" x 5-3/4\" Bells",
        value = "${result.numberOfStandardDiscs} Bells",
        statusText = "Total Creepage: ${result.requiredTotalCreepageMm.toInt()} mm (Polymer String Length: ${String.format("%.2f", result.polymerStringLengthMeters)} m)",
        isPassed = true,
        standardRef = "IEC 60815 / ANSI C29.2"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Mechanical Safety Factor",
        value = String.format("%.2f", result.mechanicalSafetyFactor),
        unit = ": 1",
        statusText = result.mechanicalVerdict,
        isPassed = result.mechanicalSafetyFactor >= 2.5,
        standardRef = "Target M&E SF >= 2.50:1"
    )
}

@Composable
fun LineImpedanceSilCalculator() {
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var voltageStr by remember { mutableStateOf("230") }
    var bundleCount by remember { mutableStateOf(1) }
    var bundleSpacingStr by remember { mutableStateOf("18") }
    var gmdStr by remember { mutableStateOf("22") }
    var lengthStr by remember { mutableStateOf("40") }
    var loadMvaStr by remember { mutableStateOf("200") }
    var pfStr by remember { mutableStateOf("0.95") }

    val voltage = voltageStr.toDoubleOrNull() ?: 230.0
    val bundleSpacing = bundleSpacingStr.toDoubleOrNull() ?: 18.0
    val gmd = gmdStr.toDoubleOrNull() ?: 22.0
    val length = lengthStr.toDoubleOrNull() ?: 40.0
    val loadMva = loadMvaStr.toDoubleOrNull() ?: 200.0
    val pf = pfStr.toDoubleOrNull() ?: 0.95

    val result = remember(selectedConductor, voltage, bundleCount, bundleSpacing, gmd, length, loadMva, pf) {
        ConductorHardwareEngine.calculateLineImpedanceAndSil(
            voltageKv = voltage,
            conductorDiameterIn = selectedConductor.diameterInches,
            resistance75cOhmPerMile = selectedConductor.acResistance75cOhmPerMile,
            bundleCount = bundleCount,
            bundleSpacingIn = bundleSpacing,
            gmdFeet = gmd,
            lineLengthMiles = length,
            loadMva = loadMva,
            powerFactor = pf
        )
    }

    Text(
        text = "3-Phase Line Impedance & Surge Impedance Loading (SIL)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "60 Hz positive-sequence X_L, shunt charging B_C, surge impedance Z_c, SIL (MW), and voltage drop per EPRI Red Book.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(12.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { selectedConductor = it },
        label = "Phase Conductor",
        includeGroundWires = false
    )

    Spacer(modifier = Modifier.height(8.dp))

    Text("Subconductors per Phase Bundle:", style = MaterialTheme.typography.labelMedium)
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        listOf(1, 2, 3, 4).forEach { count ->
            FilterChip(
                selected = bundleCount == count,
                onClick = { bundleCount = count },
                label = { Text(if (count == 1) "Single" else "$count-Bundle") }
            )
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Nominal Line Voltage (L-L)",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("138 kV" to "138", "230 kV" to "230", "345 kV" to "345", "500 kV" to "500", "765 kV" to "765")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Equivalent Phase Spacing (GMD)",
        value = gmdStr,
        onValueChange = { gmdStr = it },
        unit = "ft",
        presetOptions = listOf("138kV (15 ft)" to "15", "230kV (22 ft)" to "22", "345kV (30 ft)" to "30", "500kV (38 ft)" to "38")
    )

    if (bundleCount > 1) {
        Spacer(modifier = Modifier.height(8.dp))
        EngineeringInputField(
            label = "Bundle Subconductor Spacing",
            value = bundleSpacingStr,
            onValueChange = { bundleSpacingStr = it },
            unit = "in",
            presetOptions = listOf("18 in" to "18", "20 in" to "20")
        )
    }

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Line Length",
        value = lengthStr,
        onValueChange = { lengthStr = it },
        unit = "mi",
        presetOptions = listOf("15 mi" to "15", "40 mi" to "40", "100 mi" to "100")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "3-Phase Load Flow",
        value = loadMvaStr,
        onValueChange = { loadMvaStr = it },
        unit = "MVA"
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Surge Impedance Loading (SIL)",
        value = String.format("%.1f", result.surgeImpedanceLoadingMw),
        unit = "MW",
        secondaryReadout = "Characteristic Impedance Z_c = ${String.format("%.1f", result.surgeImpedanceZcOhms)} Ω",
        statusText = result.loadingStatus,
        isPassed = result.isVoltageDropAcceptable,
        standardRef = "SIL = kV² / Z_c"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "60 Hz Series Impedance (R + jX_L)",
        value = "${String.format("%.3f", result.resistanceOhmPerMile)} + j${String.format("%.3f", result.inductiveReactanceOhmPerMile)}",
        unit = "Ω/mi",
        secondaryReadout = "Shunt Susceptance B_C = ${String.format("%.2f", result.capacitiveSusceptanceMicroSPerMile)} µS/mi • Line Charging = ${String.format("%.1f", result.lineChargingMvar)} MVAR",
        standardRef = "EPRI Red Book"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Estimated Voltage Drop & I²R Losses",
        value = String.format("%.2f", result.voltageDropPercent),
        unit = "% ΔV",
        secondaryReadout = "Active Line Losses = ${String.format("%.2f", result.activePowerLossMw)} MW over $length mi @ PF $pf",
        isPassed = result.isVoltageDropAcceptable,
        standardRef = "Target ΔV <= 5.0%"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "Line Impedance & SIL Study (${voltage.toInt()} kV ${selectedConductor.codeWord})",
        reportBody = """
            System Voltage: ${voltage.toInt()} kV | Conductor: $bundleCount× ${selectedConductor.codeWord} (${selectedConductor.type})
            Phase GMD: $gmd ft | Line Length: $length mi | Load: $loadMva MVA @ PF $pf
            Series Impedance: ${String.format("%.3f", result.resistanceOhmPerMile)} + j${String.format("%.3f", result.inductiveReactanceOhmPerMile)} Ω/mi
            Shunt Susceptance B_C: ${String.format("%.2f", result.capacitiveSusceptanceMicroSPerMile)} µS/mi
            Surge Impedance Z_c: ${String.format("%.1f", result.surgeImpedanceZcOhms)} Ω
            Surge Impedance Loading (SIL): ${String.format("%.1f", result.surgeImpedanceLoadingMw)} MW
            Shunt Charging: ${String.format("%.1f", result.lineChargingMvar)} MVAR
            Voltage Drop: ${String.format("%.2f", result.voltageDropPercent)}% | I²R Loss: ${String.format("%.2f", result.activePowerLossMw)} MW
            Assessment: ${result.loadingStatus}
        """.trimIndent()
    )
}
