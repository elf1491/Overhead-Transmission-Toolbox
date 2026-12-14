package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.model.*
import com.example.ui.components.*
import com.example.ui.theme.*
import kotlin.math.*

import androidx.compose.foundation.horizontalScroll
import androidx.compose.material.icons.automirrored.filled.TrendingUp
import androidx.compose.ui.text.font.FontWeight

@Composable
fun LineDesignScreen(
    onNavigateBack: () -> Unit,
    activeToolId: String = "catenary",
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    onToggleUnitSystem: () -> Unit = {},
    modifier: Modifier = Modifier
) {
    var selectedTool by remember { mutableStateOf(activeToolId) }

    ToolScreenScaffold(
        title = "Line Design Tools",
        subtitle = "Catenary, NESC 250/232, IEEE 738 & FERC 881",
        unitSystem = unitSystem,
        onToggleUnitSystem = onToggleUnitSystem,
        onNavigateBack = onNavigateBack,
        modifier = modifier,
        tabsContent = {
            ScrollableTabRow(
                selectedTabIndex = when (selectedTool) {
                    "catenary" -> 0
                    "nesc_loading" -> 1
                    "ruling_span" -> 2
                    "blowout" -> 3
                    "ampacity" -> 4
                    "emissivity" -> 5
                    "nesc_clearance" -> 6
                    "ferc_aar" -> 7
                    else -> 0
                },
                edgePadding = 12.dp
            ) {
                Tab(
                    selected = selectedTool == "catenary",
                    onClick = { selectedTool = "catenary" },
                    text = { Text("Catenary Sag") },
                    icon = { Icon(Icons.Default.Timeline, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "nesc_loading",
                    onClick = { selectedTool = "nesc_loading" },
                    text = { Text("NESC 250 Load") },
                    icon = { Icon(Icons.Default.AcUnit, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "ruling_span",
                    onClick = { selectedTool = "ruling_span" },
                    text = { Text("Ruling Span") },
                    icon = { Icon(Icons.Default.Calculate, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "blowout",
                    onClick = { selectedTool = "blowout" },
                    text = { Text("Blowout / Sway") },
                    icon = { Icon(Icons.Default.Air, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "ampacity",
                    onClick = { selectedTool = "ampacity" },
                    text = { Text("IEEE 738 Ampacity") },
                    icon = { Icon(Icons.Default.Bolt, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "emissivity",
                    onClick = { selectedTool = "emissivity" },
                    text = { Text("Emissivity & Solar") },
                    icon = { Icon(Icons.Default.WbSunny, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "nesc_clearance",
                    onClick = { selectedTool = "nesc_clearance" },
                    text = { Text("NESC 232 Clearance") },
                    icon = { Icon(Icons.Default.Straighten, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "ferc_aar",
                    onClick = { selectedTool = "ferc_aar" },
                    text = { Text("FERC 881 AAR") },
                    icon = { Icon(Icons.AutoMirrored.Filled.TrendingUp, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
            }
        }
    ) {
        when (selectedTool) {
            "catenary" -> CatenaryCalculator(unitSystem = unitSystem)
            "nesc_loading" -> NescLoadingCalculator(unitSystem = unitSystem)
            "ruling_span" -> RulingSpanCalculator()
            "blowout" -> BlowoutCalculator()
            "ampacity" -> AmpacityCalculator()
            "emissivity" -> EmissivityCalculator()
            "nesc_clearance" -> NescClearanceCalculator()
            "ferc_aar" -> FercAarCalculator()
        }
    }
}

@Composable
fun CatenaryCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var spanStr by remember { mutableStateOf("800") }
    var weightStr by remember { mutableStateOf(STANDARD_CONDUCTORS[1].weightLbPerFt.toString()) }
    var tensionStr by remember { mutableStateOf("6300") } // ~20% of Drake RTS
    var heightStr by remember { mutableStateOf("65") } // ft
    var rbsStr by remember { mutableStateOf(STANDARD_CONDUCTORS[1].ratedBreakingStrengthLbf.toInt().toString()) }

    val span = spanStr.toDoubleOrNull() ?: 800.0
    val weight = weightStr.toDoubleOrNull() ?: 1.094
    val tension = tensionStr.toDoubleOrNull() ?: 6300.0
    val height = heightStr.toDoubleOrNull() ?: 65.0
    val rbs = rbsStr.toDoubleOrNull() ?: 31500.0

    val result = remember(span, weight, tension, height, rbs) {
        LineDesignEngine.calculateCatenary(span, weight, tension, height, rbs)
    }

    Text(
        text = "Catenary Sag & Tension Calculator",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Hyperbolic level span profile per IEEE 738 & NESC Section 25",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(12.dp))

    // Dynamic Interactive Profile Diagram
    CatenaryProfileCanvas(
        spanLength = span,
        sag = result.sag,
        supportHeight = height,
        minClearance = result.minGroundClearance,
        unitSystem = unitSystem
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { cond ->
            selectedConductor = cond
            weightStr = cond.weightLbPerFt.toString()
            rbsStr = cond.ratedBreakingStrengthLbf.toInt().toString()
            tensionStr = (cond.ratedBreakingStrengthLbf * 0.20).toInt().toString()
        },
        label = "Conductor Preset (${STANDARD_CONDUCTORS.size} in Library)"
    )

    Spacer(modifier = Modifier.height(10.dp))

    // Inputs
    EngineeringInputField(
        label = "Span Length",
        value = spanStr,
        onValueChange = { spanStr = it },
        unit = "ft",
        presetOptions = listOf("400 ft" to "400", "800 ft" to "800", "1200 ft" to "1200", "1600 ft" to "1600")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Conductor Weight per Unit Length",
        value = weightStr,
        onValueChange = { weightStr = it },
        unit = "lb/ft"
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Horizontal Tension (H)",
        value = tensionStr,
        onValueChange = { tensionStr = it },
        unit = "lbf",
        presetOptions = listOf(
            "15% RTS" to (rbs * 0.15).toInt().toString(),
            "20% RTS" to (rbs * 0.20).toInt().toString(),
            "25% RTS" to (rbs * 0.25).toInt().toString()
        )
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Attachment Height above Datum",
        value = heightStr,
        onValueChange = { heightStr = it },
        unit = "ft"
    )

    Spacer(modifier = Modifier.height(16.dp))

    // Results (honoring US / SI toggle with dual secondary readout)
    Text(
        text = "Catenary Analysis Results (${if (isMetric) "SI Metric" else "US Customary"})",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Mid-Span Maximum Sag (S)",
        value = if (isMetric) String.format("%.2f", UnitConverter.feetToMeters(result.sag)) else String.format("%.2f", result.sag),
        unit = if (isMetric) "m" else "ft",
        secondaryReadout = if (isMetric) "US: ${String.format("%.2f", result.sag)} ft" else "SI: ${String.format("%.2f", UnitConverter.feetToMeters(result.sag))} m",
        standardRef = "S = C·[cosh(L/2C) - 1]"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Ground Clearance at Mid-Span",
        value = if (isMetric) String.format("%.2f", UnitConverter.feetToMeters(result.minGroundClearance)) else String.format("%.2f", result.minGroundClearance),
        unit = if (isMetric) "m" else "ft",
        secondaryReadout = if (isMetric) "US: ${String.format("%.2f", result.minGroundClearance)} ft" else "SI: ${String.format("%.2f", UnitConverter.feetToMeters(result.minGroundClearance))} m",
        statusText = if (result.minGroundClearance >= 25.0) "Passes NESC Grade B standard clearance (>25 ft / 7.6 m)" else "Warning: Clearance below 25 ft (7.6 m) threshold",
        isPassed = result.minGroundClearance >= 25.0,
        standardRef = "NESC Table 232-1"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Maximum Tension at Support",
        value = if (isMetric) String.format("%.2f", UnitConverter.lbfToKiloNewtons(result.maxTension)) else String.format("%.0f", result.maxTension),
        unit = if (isMetric) "kN" else "lbf",
        secondaryReadout = if (isMetric) "US: ${String.format("%.0f", result.maxTension)} lbf" else "SI: ${String.format("%.2f", UnitConverter.lbfToKiloNewtons(result.maxTension))} kN",
        statusText = "Tension is ${String.format("%.1f", result.tensionPercentRts)}% of Rated Breaking Strength (RBS)",
        isPassed = result.tensionPercentRts <= 25.0,
        standardRef = "T_max = H + w·S"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Catenary Parameter (C = H / w)",
        value = if (isMetric) String.format("%.1f", UnitConverter.feetToMeters(result.catenaryParameterC)) else String.format("%.1f", result.catenaryParameterC),
        unit = if (isMetric) "m" else "ft",
        secondaryReadout = "Arc Length: ${String.format("%.2f", result.conductorArcLength)} ft (${String.format("%.2f", UnitConverter.feetToMeters(result.conductorArcLength))} m)",
        standardRef = "Curvature Constant"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "Catenary Sag & Tension Analysis",
        reportBody = """
            Span: $span ft (${String.format("%.1f", UnitConverter.feetToMeters(span))} m)
            Unit Weight: $weight lb/ft | Horiz Tension: $tension lbf
            Attachment Height: $height ft
            Mid-Span Sag: ${String.format("%.2f", result.sag)} ft (${String.format("%.2f", UnitConverter.feetToMeters(result.sag))} m)
            Ground Clearance: ${String.format("%.2f", result.minGroundClearance)} ft (${String.format("%.2f", UnitConverter.feetToMeters(result.minGroundClearance))} m)
            Max Support Tension: ${String.format("%.0f", result.maxTension)} lbf (${String.format("%.1f", result.tensionPercentRts)}% RTS)
            Catenary Parameter C: ${String.format("%.1f", result.catenaryParameterC)} ft
            Standard: IEEE Std 738 / NESC Section 25
        """.trimIndent()
    )
}

@Composable
fun RulingSpanCalculator() {
    var spanListStr by remember { mutableStateOf("650, 800, 920, 750, 840, 1100") }

    val spans = remember(spanListStr) {
        spanListStr.split(",")
            .mapNotNull { it.trim().toDoubleOrNull() }
            .filter { it > 0 }
    }

    val rulingSpan = remember(spans) {
        LineDesignEngine.calculateRulingSpan(spans)
    }

    Text(
        text = "Ruling Span (Equivalent Span) Calculator",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Calculates equivalent dead-end section span where suspension insulator swing equalizes tension.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    OutlinedTextField(
        value = spanListStr,
        onValueChange = { spanListStr = it },
        label = { Text("Span Lengths in Dead-End Section (ft, comma-separated)") },
        modifier = Modifier.fillMaxWidth(),
        shape = androidx.compose.foundation.shape.RoundedCornerShape(10.dp)
    )

    Spacer(modifier = Modifier.height(8.dp))

    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        SuggestionChip(
            onClick = { spanListStr = "500, 600, 750, 700, 550" },
            label = { Text("Suburban Section") }
        )
        SuggestionChip(
            onClick = { spanListStr = "800, 950, 1100, 1300, 900" },
            label = { Text("Mountain Valley") }
        )
    }

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Calculated Ruling Span (S_r)",
        value = String.format("%.1f", rulingSpan),
        unit = "ft",
        statusText = "Represents ${spans.size} tension-equalized spans (Total section length: ${spans.sum().toInt()} ft)",
        isPassed = true,
        standardRef = "S_r = √[Σ(S_i³) / Σ(S_i)]"
    )

    Spacer(modifier = Modifier.height(12.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant)
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Text(
                text = "Engineering Guidelines:",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
                color = MaterialTheme.colorScheme.primary
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = "• Sag in any individual span S_i is calculated as: Sag_i = Sag_ruling * (S_i / S_r)^2.\n" +
                        "• Long spans (>1.5 * S_r) or short spans (<0.5 * S_r) can cause severe insulator swing off vertical; consider dead-ending isolated atypical spans.",
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}

@Composable
fun BlowoutCalculator() {
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var diameterStr by remember { mutableStateOf(STANDARD_CONDUCTORS[1].diameterInches.toString()) }
    var weightStr by remember { mutableStateOf(STANDARD_CONDUCTORS[1].weightLbPerFt.toString()) }
    var windSpeedStr by remember { mutableStateOf("60") } // mph
    var sagStr by remember { mutableStateOf("22") } // ft
    var iceStr by remember { mutableStateOf("0.0") } // inches

    val diam = diameterStr.toDoubleOrNull() ?: 1.108
    val weight = weightStr.toDoubleOrNull() ?: 1.094
    val wind = windSpeedStr.toDoubleOrNull() ?: 60.0
    val sag = sagStr.toDoubleOrNull() ?: 22.0
    val ice = iceStr.toDoubleOrNull() ?: 0.0

    val result = remember(diam, weight, wind, sag, ice) {
        LineDesignEngine.calculateBlowout(diam, weight, wind, sag, ice)
    }

    Text(
        text = "Conductor Blowout & Sway Simulator",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Calculates transverse wind deflection angle and horizontal mid-span displacement.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(12.dp))

    BlowoutArcCanvas(
        blowoutAngleDeg = result.blowoutAngleDegrees,
        displacementFt = result.horizontalDisplacementFt,
        windForce = result.windForcePerFt
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { cond ->
            selectedConductor = cond
            diameterStr = cond.diameterInches.toString()
            weightStr = cond.weightLbPerFt.toString()
        },
        label = "Conductor Specification"
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Conductor Diameter",
        value = diameterStr,
        onValueChange = { diameterStr = it },
        unit = "in"
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Wind Speed",
        value = windSpeedStr,
        onValueChange = { windSpeedStr = it },
        unit = "mph",
        presetOptions = listOf("40 mph (4 psf)" to "39.5", "60 mph (9 psf)" to "59.3", "90 mph (Extreme)" to "90")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Mid-Span Sag at Wind Temperature",
        value = sagStr,
        onValueChange = { sagStr = it },
        unit = "ft"
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Radial Ice Thickness",
        value = iceStr,
        onValueChange = { iceStr = it },
        unit = "in",
        presetOptions = listOf("Bare (0\")" to "0.0", "Medium (0.25\")" to "0.25", "Heavy (0.50\")" to "0.50")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Conductor Blowout Angle (θ)",
        value = String.format("%.1f", result.blowoutAngleDegrees),
        unit = "deg",
        standardRef = "θ = arctan(F_wind / W_vert)"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Horizontal Conductor Displacement",
        value = String.format("%.2f", result.horizontalDisplacementFt),
        unit = "ft",
        statusText = "Requires minimum ROW width clearance margin of at least ${String.format("%.1f", result.horizontalDisplacementFt + 10.0)} ft from centerline.",
        isPassed = result.blowoutAngleDegrees < 45.0,
        standardRef = "Displacement = Sag · sin(θ)"
    )
}

@Composable
fun AmpacityCalculator() {
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var maxTempStr by remember { mutableStateOf("75") } // °C
    var ambientTempStr by remember { mutableStateOf("35") } // °C
    var windSpeedStr by remember { mutableStateOf("0.61") } // m/s (2 ft/s)
    var solarStr by remember { mutableStateOf("1000") } // W/m2

    val maxTemp = maxTempStr.toDoubleOrNull() ?: 75.0
    val ambTemp = ambientTempStr.toDoubleOrNull() ?: 35.0
    val wind = windSpeedStr.toDoubleOrNull() ?: 0.61
    val solar = solarStr.toDoubleOrNull() ?: 1000.0

    val result = remember(selectedConductor, maxTemp, ambTemp, wind, solar) {
        LineDesignEngine.calculateAmpacityIeee738(
            conductorDiameterMm = selectedConductor.diameterMm,
            conductorResistance75cOhmPerKm = selectedConductor.acResistance75cOhmPerKm,
            maxAllowableTempC = maxTemp,
            ambientTempC = ambTemp,
            windSpeedMetersPerSec = wind,
            solarIrradianceWPerM2 = solar
        )
    }

    Text(
        text = "IEEE Std 738 Steady-State Thermal Ampacity",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Heat balance: q_convection + q_radiation = I²·R + q_solar for ${selectedConductor.codeWord} (${selectedConductor.type})",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { cond ->
            selectedConductor = cond
            maxTempStr = cond.maxOperatingTempC.toString()
        },
        label = "Phase Conductor",
        includeGroundWires = false
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Max Conductor Operating Temperature",
        value = maxTempStr,
        onValueChange = { maxTempStr = it },
        unit = "°C",
        presetOptions = listOf("75°C (ACSR)" to "75", "100°C (Emerg)" to "100", "180°C (ACCC)" to "180", "200°C (ACSS)" to "200")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Ambient Temperature",
        value = ambientTempStr,
        onValueChange = { ambientTempStr = it },
        unit = "°C",
        presetOptions = listOf("25°C (Moderate)" to "25", "35°C (Summer Peak)" to "35", "40°C (Extreme Heat)" to "40")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Wind Speed (Perpendicular)",
        value = windSpeedStr,
        onValueChange = { windSpeedStr = it },
        unit = "m/s",
        presetOptions = listOf("0.61 m/s (2 ft/s standard)" to "0.61", "1.5 m/s (Light Breeze)" to "1.5", "0.2 m/s (Stagnant Air)" to "0.2")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Allowable Steady-State Ampacity",
        value = String.format("%.0f", result.ampacityAmperes),
        unit = "Amperes",
        statusText = "3-Phase 230kV Capacity: ${String.format("%.1f", result.mvaRating3Phase230kV)} MVA | 500kV: ${String.format("%.1f", result.mvaRating3Phase500kV)} MVA",
        isPassed = true,
        standardRef = "IEEE Std 738-2012"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Convective Heat Dissipation (q_c)",
        value = String.format("%.2f", result.convectionLossWPerM),
        unit = "W/m",
        standardRef = "Forced Convection"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Radiative Heat Dissipation (q_r)",
        value = String.format("%.2f", result.radiationLossWPerM),
        unit = "W/m",
        standardRef = "Stefan-Boltzmann qr = π·D·ε·σ·(Tc⁴ - Ta⁴)"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Solar Heat Absorption Gain (q_s)",
        value = String.format("%.2f", result.solarGainWPerM),
        unit = "W/m",
        standardRef = "qs = α·Qs·D"
    )
}

@Composable
fun EmissivityCalculator() {
    var selectedCondition by remember { mutableStateOf(ConductorSurfaceCondition.STANDARD_DESIGN_DEFAULT) }
    var customEpsStr by remember { mutableStateOf("0.80") }
    var customAlphaStr by remember { mutableStateOf("0.80") }
    var tcStr by remember { mutableStateOf("75") }
    var taStr by remember { mutableStateOf("35") }
    var windStr by remember { mutableStateOf("0.61") }
    var solarStr by remember { mutableStateOf("1000") }

    val customEps = customEpsStr.toDoubleOrNull() ?: 0.80
    val customAlpha = customAlphaStr.toDoubleOrNull() ?: 0.80
    val tc = tcStr.toDoubleOrNull() ?: 75.0
    val ta = taStr.toDoubleOrNull() ?: 35.0
    val wind = windStr.toDoubleOrNull() ?: 0.61
    val solar = solarStr.toDoubleOrNull() ?: 1000.0

    val result = remember(selectedCondition, customEps, customAlpha, tc, ta, wind, solar) {
        EmissivityEngine.calculateEmissivityImpact(
            surfaceCondition = selectedCondition,
            customEmissivity = customEps,
            customAbsorptivity = customAlpha,
            operatingTempC = tc,
            ambientTempC = ta,
            windSpeedMPerS = wind,
            solarIrradianceWPerM2 = solar
        )
    }

    Text(
        text = "Conductor Emissivity & Solar Absorptivity Calculator",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Quantifies surface radiation emissivity (ε) and solar absorptivity (α) aging per IEEE Std 738 Clause 6 & CIGRE TB 601.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    Text("Surface Weathering Condition & History:", style = MaterialTheme.typography.labelMedium, fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
    Spacer(modifier = Modifier.height(6.dp))

    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        ConductorSurfaceCondition.values().forEach { cond ->
            FilterChip(
                selected = selectedCondition == cond,
                onClick = {
                    selectedCondition = cond
                    customEpsStr = cond.defaultEmissivity.toString()
                    customAlphaStr = cond.defaultAbsorptivity.toString()
                },
                label = {
                    Column {
                        Text(cond.label, fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
                        Text("ε = ${cond.defaultEmissivity} • α = ${cond.defaultAbsorptivity} (${cond.standardCitation})", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                },
                modifier = Modifier.fillMaxWidth()
            )
        }
    }

    Spacer(modifier = Modifier.height(12.dp))

    EngineeringInputField(
        label = "Surface Emissivity (ε)",
        value = customEpsStr,
        onValueChange = { customEpsStr = it }
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Solar Absorptivity (α)",
        value = customAlphaStr,
        onValueChange = { customAlphaStr = it }
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Conductor Operating Temp (Tc)",
        value = tcStr,
        onValueChange = { tcStr = it },
        unit = "°C",
        presetOptions = listOf("75°C" to "75", "100°C" to "100", "180°C" to "180")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Ambient Air Temp (Ta)",
        value = taStr,
        onValueChange = { taStr = it },
        unit = "°C",
        presetOptions = listOf("25°C" to "25", "35°C" to "35", "40°C" to "40")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Drake 795 ACSR Ampacity with this Surface",
        value = String.format("%.0f", result.ampacityDrakeAmps),
        unit = "Amperes",
        statusText = "${if (result.ampacityVariancePercentFromDefault >= 0) "+" else ""}${String.format("%.1f", result.ampacityVariancePercentFromDefault)}% vs Standard IEEE 738 Default (ε=0.8, α=0.8)",
        isPassed = result.ampacityVariancePercentFromDefault >= -2.0,
        standardRef = "IEEE Std 738-2012"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Radiative Heat Dissipation (q_r)",
        value = String.format("%.2f", result.radiationHeatLossWPerM),
        unit = "W/m",
        statusText = "Solar Heat Gain (q_s): ${String.format("%.2f", result.solarHeatGainWPerM)} W/m | Net Radiation: ${String.format("%.2f", result.netRadiativeCoolingWPerM)} W/m",
        isPassed = true,
        standardRef = "qr = π·D·ε·σ·(Tc⁴ - Ta⁴)"
    )

    Spacer(modifier = Modifier.height(12.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant)
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Text(
                text = "Regulatory & Thermal Engineering Guidance:",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
                color = MaterialTheme.colorScheme.primary
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = result.engineeringAssessment,
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}

@Composable
fun NescClearanceCalculator() {
    var selectedTerrain by remember { mutableStateOf(NescTerrainType.ROADS_HIGHWAYS) }
    var voltageStr by remember { mutableStateOf("230") } // kV
    var altitudeStr by remember { mutableStateOf("1000") } // ft
    var actualClearanceStr by remember { mutableStateOf("32") } // ft

    val v = voltageStr.toDoubleOrNull() ?: 230.0
    val alt = altitudeStr.toDoubleOrNull() ?: 1000.0
    val actualCl = actualClearanceStr.toDoubleOrNull() ?: 32.0

    val result = remember(selectedTerrain, v, alt, actualCl) {
        RegulatoryClearanceEngine.calculateNescClearance(selectedTerrain, v, alt, actualCl)
    }

    Text(
        text = "NESC Rule 232 Vertical Ground Clearance",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Calculates mandatory regulatory vertical clearances above ground, roads, rails, and water per NESC C2-2023 Table 232-1.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    Text("Terrain / Crossing Type:", style = MaterialTheme.typography.labelMedium, fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
    Spacer(modifier = Modifier.height(6.dp))

    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        NescTerrainType.values().forEach { t ->
            FilterChip(
                selected = selectedTerrain == t,
                onClick = { selectedTerrain = t },
                label = {
                    Column {
                        Text(t.label, fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
                        Text("Base Clearance: ${t.baseClearanceFt} ft (${t.nescTableReference})", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                },
                modifier = Modifier.fillMaxWidth()
            )
        }
    }

    Spacer(modifier = Modifier.height(12.dp))

    EngineeringInputField(
        label = "Operating Voltage (Phase-to-Phase)",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("69 kV" to "69", "115 kV" to "115", "230 kV" to "230", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Elevation Above Sea Level",
        value = altitudeStr,
        onValueChange = { altitudeStr = it },
        unit = "ft",
        presetOptions = listOf("Sea Level (0 ft)" to "0", "1,000 ft" to "1000", "5,280 ft (Denver)" to "5280")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Actual Mid-Span Conductor Ground Clearance",
        value = actualClearanceStr,
        onValueChange = { actualClearanceStr = it },
        unit = "ft"
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Total Regulatory Clearance Required",
        value = String.format("%.2f", result.totalRequiredClearanceFt),
        unit = "ft (${String.format("%.2f", result.totalRequiredClearanceMeters)} m)",
        statusText = if (result.compliancePassed) "COMPLIANT: Clearance margin is +${String.format("%.2f", result.marginFt)} ft" else "VIOLATION: Clearance deficit of ${String.format("%.2f", abs(result.marginFt))} ft below NESC Table 232-1",
        isPassed = result.compliancePassed,
        standardRef = result.regulatoryCitation
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Clearance Component Breakdown",
        value = "${result.baseClearanceFt} ft",
        unit = "Base",
        statusText = "Voltage Adder (+0.4 in/kV over 22 kV): +${String.format("%.2f", result.voltageAdderFt)} ft | Altitude Adder (+3%/1k ft over 3300 ft): +${String.format("%.2f", result.altitudeAdderFt)} ft",
        isPassed = true,
        standardRef = "NESC Rule 232-C & Rule 232-D"
    )
}

@Composable
fun FercAarCalculator() {
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var ambientTempStr by remember { mutableStateOf("20") } // °C
    var isDaytime by remember { mutableStateOf(true) }
    var maxOperatingTempStr by remember { mutableStateOf("75") } // °C
    var voltageStr by remember { mutableStateOf("230") } // kV

    val ta = ambientTempStr.toDoubleOrNull() ?: 20.0
    val tcMax = maxOperatingTempStr.toDoubleOrNull() ?: 75.0
    val kv = voltageStr.toDoubleOrNull() ?: 230.0

    val result = remember(selectedConductor, ta, isDaytime, tcMax, kv) {
        FercAarEngine.calculateAar(
            ambientTempC = ta,
            isDaytime = isDaytime,
            conductorDiameterMm = selectedConductor.diameterMm,
            conductorResistance75cOhmPerKm = selectedConductor.acResistance75cOhmPerKm,
            maxOperatingTempC = tcMax,
            lineVoltageKv = kv
        )
    }

    Text(
        text = "FERC Order 881 Ambient-Adjusted Rating (AAR)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Hourly dynamic transmission ratings based on forecasted ambient air temperature and daytime/nighttime solar heating per 18 CFR § 35.28 & IEEE Std 738.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { cond ->
            selectedConductor = cond
            maxOperatingTempStr = cond.maxOperatingTempC.toString()
        },
        label = "Phase Conductor Specification",
        includeGroundWires = false
    )

    Spacer(modifier = Modifier.height(12.dp))

    EngineeringInputField(
        label = "Forecast Ambient Air Temperature",
        value = ambientTempStr,
        onValueChange = { ambientTempStr = it },
        unit = "°C",
        presetOptions = listOf(
            "-5°C (Winter)" to "-5",
            "15°C (Spring)" to "15",
            "25°C (Mild)" to "25",
            "38°C (Summer)" to "38",
            "43°C (Heat Wave)" to "43"
        )
    )

    Spacer(modifier = Modifier.height(10.dp))

    // Clean mobile-safe Switch Card with weighted text column so Switch never clips off-screen
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = androidx.compose.foundation.shape.RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f)
        ),
        border = CardDefaults.outlinedCardBorder()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 12.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = androidx.compose.ui.Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier
                    .weight(1f)
                    .padding(end = 12.dp)
            ) {
                Text(
                    text = if (isDaytime) "Daytime Solar Period" else "Nighttime Period (AAR Bonus)",
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = if (isDaytime) "Full solar heating applied (1,000 W/m²)" else "Zero solar radiation (FERC 881 nighttime headroom)",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            Switch(
                checked = isDaytime,
                onCheckedChange = { isDaytime = it }
            )
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Max Conductor Operating Temp",
        value = maxOperatingTempStr,
        onValueChange = { maxOperatingTempStr = it },
        unit = "°C",
        presetOptions = listOf("75°C (ACSR)" to "75", "90°C" to "90", "100°C (Emerg)" to "100", "200°C (ACSS)" to "200")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Nominal Line Voltage (L-L)",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("115 kV" to "115", "138 kV" to "138", "230 kV" to "230", "345 kV" to "345", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "FERC 881 Ambient-Adjusted Rating (AAR)",
        value = String.format("%.0f", result.aarRatingAmps),
        unit = "Amps",
        secondaryReadout = "Static 40°C Baseline: ${String.format("%.0f", result.staticBaseRatingAmps)} A • ${selectedConductor.codeWord} (${selectedConductor.type})",
        statusText = "${if (result.capacityGainPercent >= 0) "+" else ""}${String.format("%.1f", result.capacityGainPercent)}% vs Static 40°C Planning Basis",
        isPassed = result.capacityGainPercent >= -5.0,
        standardRef = "FERC 881 / IEEE 738"
    )

    Spacer(modifier = Modifier.height(8.dp))

    val totalMva = (sqrt(3.0) * kv * result.aarRatingAmps) / 1000.0
    MetricResultBox(
        label = "Transfer Capacity & Headroom",
        value = "${if (result.capacityGainMva >= 0) "+" else ""}${String.format("%.1f", result.capacityGainMva)}",
        unit = "MVA Δ",
        secondaryReadout = "Total AAR Transfer @ ${kv.toInt()} kV: ${String.format("%.1f", totalMva)} MVA (3-Phase)",
        statusText = if (result.capacityGainMva >= 0) "Additional hourly transfer headroom unlocked" else "Mandatory thermal derating during extreme heat",
        isPassed = result.capacityGainMva >= -1.0,
        standardRef = "S = √3 · V_LL · ΔI"
    )

    Spacer(modifier = Modifier.height(12.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant)
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Text(
                text = "FERC Compliance & Market Operations Analysis:",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.primary
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = result.economicBenefitAssessment,
                style = MaterialTheme.typography.bodySmall
            )
        }
    }

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "FERC Order 881 AAR (${selectedConductor.codeWord} @ ${kv.toInt()} kV)",
        reportBody = """
            Conductor: ${selectedConductor.codeWord} (${selectedConductor.type}, ${selectedConductor.sizeKcmil} kcmil)
            Forecast Ambient: $ta °C | Solar Period: ${if (isDaytime) "Daytime (1000 W/m²)" else "Nighttime (0 W/m²)"}
            Max Operating Temp: $tcMax °C | System Voltage: ${kv.toInt()} kV
            Static 40°C Rating: ${String.format("%.0f", result.staticBaseRatingAmps)} A
            FERC 881 AAR Rating: ${String.format("%.0f", result.aarRatingAmps)} A (${String.format("%.1f", totalMva)} MVA)
            Capacity Change: ${if (result.capacityGainPercent >= 0) "+" else ""}${String.format("%.1f", result.capacityGainPercent)}% (${if (result.capacityGainMva >= 0) "+" else ""}${String.format("%.1f", result.capacityGainMva)} MVA)
            Assessment: ${result.economicBenefitAssessment}
            Standard: ${result.fercCitation}
        """.trimIndent()
    )
}

@Composable
fun NescLoadingCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var selectedDistrict by remember { mutableStateOf(NescLoadingDistrict.HEAVY) }
    var customIceStr by remember { mutableStateOf("0.75") }
    var customWindStr by remember { mutableStateOf("6.0") }
    var windSpanStr by remember { mutableStateOf("800") }
    var weightSpanStr by remember { mutableStateOf("850") }
    var lineAngleStr by remember { mutableStateOf("10") }
    var tensionStr by remember { mutableStateOf("11000") }

    val customIce = customIceStr.toDoubleOrNull() ?: 0.75
    val customWind = customWindStr.toDoubleOrNull() ?: 6.0
    val windSpan = windSpanStr.toDoubleOrNull() ?: 800.0
    val weightSpan = weightSpanStr.toDoubleOrNull() ?: 850.0
    val lineAngle = lineAngleStr.toDoubleOrNull() ?: 10.0
    val tension = tensionStr.toDoubleOrNull() ?: 11000.0

    val result = remember(selectedConductor, selectedDistrict, customIce, customWind, windSpan, weightSpan, lineAngle, tension) {
        LineDesignEngine.calculateNescLoadingAndAngle(
            conductorDiameterInches = selectedConductor.diameterInches,
            bareWeightLbPerFt = selectedConductor.weightLbPerFt,
            district = selectedDistrict,
            customIceInches = customIce,
            customWindPsf = customWind,
            windSpanFt = windSpan,
            weightSpanFt = weightSpan,
            lineDeflectionAngleDeg = lineAngle,
            conductorTensionLbf = tension
        )
    }

    Text(
        text = "NESC 250 Ice/Wind & Structure Angle Load",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Combined NESC Rule 250B/250C conductor resultant load, running-angle pull, and Grade B factored structure loads (ASCE 74).",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(12.dp))

    NescLoadVectorCanvas(
        verticalLoadLbf = result.verticalStructureLoadLbf,
        transverseLoadLbf = result.totalTransverseLoadLbf,
        swingAngleDeg = result.insulatorSwingAngleDeg,
        unitSystem = unitSystem
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { selectedConductor = it },
        label = "Conductor Specification (${STANDARD_CONDUCTORS.size} in Library)"
    )

    Spacer(modifier = Modifier.height(10.dp))

    Text("NESC Loading District (Table 250-1):", style = MaterialTheme.typography.labelMedium)
    Row(
        horizontalArrangement = Arrangement.spacedBy(6.dp),
        modifier = Modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
    ) {
        NescLoadingDistrict.entries.forEach { dist ->
            FilterChip(
                selected = selectedDistrict == dist,
                onClick = { selectedDistrict = dist },
                label = { Text(dist.label) }
            )
        }
    }

    if (selectedDistrict == NescLoadingDistrict.CUSTOM) {
        Spacer(modifier = Modifier.height(8.dp))
        EngineeringInputField(
            label = "Custom Radial Glaze Ice Thickness",
            value = customIceStr,
            onValueChange = { customIceStr = it },
            unit = "in"
        )
        Spacer(modifier = Modifier.height(8.dp))
        EngineeringInputField(
            label = "Custom Wind Pressure",
            value = customWindStr,
            onValueChange = { customWindStr = it },
            unit = "psf"
        )
    }

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Wind Span (Horizontal Span)",
        value = windSpanStr,
        onValueChange = { windSpanStr = it },
        unit = "ft",
        presetOptions = listOf("500 ft" to "500", "800 ft" to "800", "1200 ft" to "1200")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Weight Span (Vertical Span)",
        value = weightSpanStr,
        onValueChange = { weightSpanStr = it },
        unit = "ft",
        presetOptions = listOf("Uplift (-100)" to "-100", "600 ft" to "600", "850 ft" to "850", "1100 ft" to "1100")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Line Deflection Angle (θ)",
        value = lineAngleStr,
        onValueChange = { lineAngleStr = it },
        unit = "deg",
        presetOptions = listOf("Tangent (0°)" to "0", "Light (5°)" to "5", "Running (15°)" to "15", "Heavy (45°)" to "45")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Loaded Conductor Tension (H)",
        value = tensionStr,
        onValueChange = { tensionStr = it },
        unit = "lbf"
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "NESC Resultant Conductor Unit Load (W_r)",
        value = if (isMetric) String.format("%.2f", result.resultantUnitLoadLbPerFt * 14.5939) else String.format("%.3f", result.resultantUnitLoadLbPerFt),
        unit = if (isMetric) "N/m" else "lb/ft",
        secondaryReadout = "Ice: ${String.format("%.3f", result.iceWeightLbPerFt)} lb/ft • Wind: ${String.format("%.3f", result.windUnitLoadLbPerFt)} lb/ft • Vert: ${String.format("%.3f", result.verticalUnitLoadLbPerFt)} lb/ft",
        standardRef = "W_r = √(W_v² + W_h²) + K"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Total Transverse Structure Load (Per Phase)",
        value = if (isMetric) String.format("%.2f", UnitConverter.lbfToKiloNewtons(result.totalTransverseLoadLbf)) else String.format("%.0f", result.totalTransverseLoadLbf),
        unit = if (isMetric) "kN" else "lbf",
        secondaryReadout = "Wind: ${result.transverseWindLoadLbf.toInt()} lbf + Angle Pull: ${result.transverseAngleTensionLbf.toInt()} lbf | Grade B Factored: ${result.factoredTransverseGradeBLbf.toInt()} lbf",
        standardRef = "T = W_h·S_w + 2H·sin(θ/2)"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Vertical Structure Load & Insulator Swing",
        value = if (isMetric) String.format("%.2f", UnitConverter.lbfToKiloNewtons(result.verticalStructureLoadLbf)) else String.format("%.0f", result.verticalStructureLoadLbf),
        unit = if (isMetric) "kN" else "lbf",
        secondaryReadout = "Grade B Factored Vertical (1.5×): ${result.factoredVerticalGradeBLbf.toInt()} lbf • Swing Angle: ${String.format("%.1f", result.insulatorSwingAngleDeg)}° • W/W Ratio: ${String.format("%.2f", result.weightToWindRatio)}",
        statusText = result.engineeringAdvisory,
        isPassed = !result.isUpliftOrHighSwing,
        standardRef = "NESC Table 253-1 (Grade B)"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "NESC 250 Ice/Wind & Angle Structure Load (${selectedConductor.codeWord})",
        reportBody = """
            Conductor: ${selectedConductor.codeWord} (${selectedConductor.sizeKcmil} kcmil ${selectedConductor.type})
            Loading Case: ${selectedDistrict.label}
            Wind Span: $windSpan ft | Weight Span: $weightSpan ft | Line Angle: $lineAngle°
            Ice Weight: ${String.format("%.3f", result.iceWeightLbPerFt)} lb/ft | Resultant W_r: ${String.format("%.3f", result.resultantUnitLoadLbPerFt)} lb/ft
            Unfactored Vertical Load: ${result.verticalStructureLoadLbf.toInt()} lbf (Grade B Factored: ${result.factoredVerticalGradeBLbf.toInt()} lbf)
            Unfactored Transverse Load: ${result.totalTransverseLoadLbf.toInt()} lbf (Grade B Factored: ${result.factoredTransverseGradeBLbf.toInt()} lbf)
            Insulator Swing Angle: ${String.format("%.1f", result.insulatorSwingAngleDeg)}°
            Advisory: ${result.engineeringAdvisory}
            Standard: NESC C2-2023 Rule 250B/250C & Table 253-1
        """.trimIndent()
    )
}
