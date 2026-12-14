package com.example.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.model.*
import com.example.ui.components.*

@Composable
fun ConstructionScreen(
    onNavigateBack: () -> Unit,
    activeToolId: String = "stringing_block",
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    onToggleUnitSystem: () -> Unit = {},
    modifier: Modifier = Modifier
) {
    var selectedTool by remember { mutableStateOf(activeToolId) }

    ToolScreenScaffold(
        title = "Construction & Stringing",
        subtitle = "IEEE Std 524 • NESC Guying • IEEE 691 Broms Pier",
        unitSystem = unitSystem,
        onToggleUnitSystem = onToggleUnitSystem,
        onNavigateBack = onNavigateBack,
        modifier = modifier,
        tabsContent = {
            ScrollableTabRow(
                selectedTabIndex = when (selectedTool) {
                    "stringing_block" -> 0
                    "guy_anchor" -> 1
                    "drilled_pier" -> 2
                    else -> 0
                },
                edgePadding = 12.dp
            ) {
                Tab(
                    selected = selectedTool == "stringing_block",
                    onClick = { selectedTool = "stringing_block" },
                    text = { Text("Stringing Block") },
                    icon = { Icon(Icons.Default.PrecisionManufacturing, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "guy_anchor",
                    onClick = { selectedTool = "guy_anchor" },
                    text = { Text("Guy & Anchor") },
                    icon = { Icon(Icons.Default.Architecture, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "drilled_pier",
                    onClick = { selectedTool = "drilled_pier" },
                    text = { Text("Drilled Pier") },
                    icon = { Icon(Icons.Default.Foundation, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
            }
        }
    ) {
        when (selectedTool) {
            "stringing_block" -> StringingBlockCalculator(unitSystem = unitSystem)
            "guy_anchor" -> GuyAnchorCalculator(unitSystem = unitSystem)
            "drilled_pier" -> DrilledPierCalculator(unitSystem = unitSystem)
        }
    }
}

@Composable
fun StringingBlockCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var selectedConductor by remember { mutableStateOf(STANDARD_CONDUCTORS[1]) } // Drake
    var tensionStr by remember { mutableStateOf("6000") }
    var lineAngleStr by remember { mutableStateOf("15") }
    var verticalBreakoverStr by remember { mutableStateOf("10") }
    var weightSpanStr by remember { mutableStateOf("800") }
    var blockSwlStr by remember { mutableStateOf("15000") }
    var isAngleOrEndBlock by remember { mutableStateOf(true) }

    val tension = tensionStr.toDoubleOrNull() ?: 6000.0
    val lineAngle = lineAngleStr.toDoubleOrNull() ?: 15.0
    val vertAngle = verticalBreakoverStr.toDoubleOrNull() ?: 10.0
    val weightSpan = weightSpanStr.toDoubleOrNull() ?: 800.0
    val swl = blockSwlStr.toDoubleOrNull() ?: 15000.0

    val result = remember(selectedConductor, tension, lineAngle, vertAngle, weightSpan, swl, isAngleOrEndBlock) {
        ConstructionEngine.calculateStringingBlockLoad(
            conductorDiameterInches = selectedConductor.diameterInches,
            conductorWeightLbPerFt = selectedConductor.weightLbPerFt,
            stringingTensionLbf = tension,
            lineDeflectionAngleDeg = lineAngle,
            verticalBreakoverDeg = vertAngle,
            weightSpanFt = weightSpan,
            blockSwlLbf = swl,
            isEndOrHeavyAngleBlock = isAngleOrEndBlock
        )
    }

    Text(
        text = "Pulling & Stringing Block Load (IEEE 524)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Computes minimum sheave root diameter (20d / 14d), traveler resultant load, dynamic impact factor, and uplift risk per IEEE Std 524-2016.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    ConductorQuickPicker(
        selectedConductor = selectedConductor,
        onConductorSelected = { cond ->
            selectedConductor = cond
            tensionStr = (cond.ratedBreakingStrengthLbf * 0.20).toInt().toString()
        },
        label = "Conductor / Shield Wire Being Pulled"
    )

    Spacer(modifier = Modifier.height(10.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f)),
        border = CardDefaults.outlinedCardBorder()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f).padding(end = 12.dp)) {
                Text(
                    text = if (isAngleOrEndBlock) "Pulling / Angle / HTLS Block (20d)" else "Minor Tangent Traveler (14d)",
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "IEEE 524 mandates ≥20× diameter root groove on angles, pulling blocks & ACSS/ACCC",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            Switch(checked = isAngleOrEndBlock, onCheckedChange = { isAngleOrEndBlock = it })
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Stringing / Pulling Tension (T)",
        value = tensionStr,
        onValueChange = { tensionStr = it },
        unit = "lbf",
        presetOptions = listOf("4,000 lb" to "4000", "6,000 lb" to "6000", "10,000 lb" to "10000")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Horizontal Line Deflection Angle (θ)",
        value = lineAngleStr,
        onValueChange = { lineAngleStr = it },
        unit = "deg",
        presetOptions = listOf("Tangent (0°)" to "0", "15° Angle" to "15", "30° Angle" to "30", "60° Heavy" to "60")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Vertical Breakover Angle (+Down / -Up)",
        value = verticalBreakoverStr,
        onValueChange = { verticalBreakoverStr = it },
        unit = "deg",
        presetOptions = listOf("Uplift (-15°)" to "-15", "Level (0°)" to "0", "10° Down" to "10", "25° Down" to "25")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Weight Span at Block",
        value = weightSpanStr,
        onValueChange = { weightSpanStr = it },
        unit = "ft",
        presetOptions = listOf("500 ft" to "500", "800 ft" to "800", "1200 ft" to "1200")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Traveler Block Safe Working Load (SWL)",
        value = blockSwlStr,
        onValueChange = { blockSwlStr = it },
        unit = "lbf",
        presetOptions = listOf("10,000 lb" to "10000", "15,000 lb" to "15000", "25,000 lb" to "25000")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Resultant Stringing Block Load",
        value = if (isMetric) String.format("%.2f", UnitConverter.lbfToKiloNewtons(result.resultantBlockLoadLbf)) else String.format("%.0f", result.resultantBlockLoadLbf),
        unit = if (isMetric) "kN" else "lbf",
        secondaryReadout = "1.5× Dynamic Factored: ${result.factoredBlockLoadLbf.toInt()} lbf (${String.format("%.1f", UnitConverter.lbfToKiloNewtons(result.factoredBlockLoadLbf))} kN) • SWL SF: ${String.format("%.2f", result.safetyFactorOnSwl)}:1",
        statusText = result.advisory,
        isPassed = result.isSwlAdequate && !result.isUpliftWarning,
        standardRef = "IEEE Std 524-2016"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Minimum Sheave Root Groove Diameter",
        value = if (isMetric) String.format("%.0f", result.minSheaveRootDiameterInches * 25.4) else String.format("%.1f", result.minSheaveRootDiameterInches),
        unit = if (isMetric) "mm" else "inches",
        secondaryReadout = "Horiz Angle Load: ${result.horizontalAngleLoadLbf.toInt()} lbf • Net Vertical Load: ${result.verticalLoadLbf.toInt()} lbf",
        standardRef = "IEEE 524 Sec. 9"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "IEEE 524 Stringing Block Analysis (${selectedConductor.codeWord})",
        reportBody = """
            Conductor: ${selectedConductor.codeWord} (${selectedConductor.type}, Ø ${selectedConductor.diameterInches}")
            Pulling Tension: ${tension.toInt()} lbf | Line Angle: $lineAngle° | Vertical Breakover: $vertAngle°
            Min Sheave Root Diameter: ${String.format("%.1f", result.minSheaveRootDiameterInches)} in (${String.format("%.0f", result.minSheaveRootDiameterInches * 25.4)} mm)
            Horizontal Angle Load: ${result.horizontalAngleLoadLbf.toInt()} lbf | Vertical Load: ${result.verticalLoadLbf.toInt()} lbf
            Resultant Block Load: ${result.resultantBlockLoadLbf.toInt()} lbf (1.5x Factored: ${result.factoredBlockLoadLbf.toInt()} lbf)
            Block SWL: ${swl.toInt()} lbf (SF = ${String.format("%.2f", result.safetyFactorOnSwl)}:1)
            Advisory: ${result.advisory}
        """.trimIndent()
    )
}

@Composable
fun GuyAnchorCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var horizLoadStr by remember { mutableStateOf("12000") }
    var heightStr by remember { mutableStateOf("55") }
    var leadStr by remember { mutableStateOf("35") }
    var overloadStr by remember { mutableStateOf("1.65") }
    var numGuys by remember { mutableStateOf(1) }

    val horiz = horizLoadStr.toDoubleOrNull() ?: 12000.0
    val height = heightStr.toDoubleOrNull() ?: 55.0
    val lead = leadStr.toDoubleOrNull() ?: 35.0
    val ovf = overloadStr.toDoubleOrNull() ?: 1.65

    val result = remember(horiz, height, lead, ovf, numGuys) {
        ConstructionEngine.calculateGuyAnchor(
            horizontalLoadLbf = horiz,
            attachmentHeightFt = height,
            anchorLeadFt = lead,
            overloadFactor = ovf,
            numberOfGuys = numGuys
        )
    }

    Text(
        text = "Guy Wire Tension & Anchor Sizing",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Calculates dead-end / angle guy wire tension, EHS steel strand sizing (0.90φ), and axial pole compression per NESC Grade B & RUS 1724E-200.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "Total Horizontal Load at Guy Attachment",
        value = horizLoadStr,
        onValueChange = { horizLoadStr = it },
        unit = "lbf",
        presetOptions = listOf("6,000 lb" to "6000", "12,000 lb" to "12000", "24,000 lb" to "24000")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Guy Attachment Height Above Ground",
        value = heightStr,
        onValueChange = { heightStr = it },
        unit = "ft",
        presetOptions = listOf("45 ft" to "45", "55 ft" to "55", "70 ft" to "70")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Anchor Lead Distance from Pole Base",
        value = leadStr,
        onValueChange = { leadStr = it },
        unit = "ft",
        presetOptions = listOf("25 ft (Tight)" to "25", "35 ft (Std)" to "35", "55 ft (1:1 Lead)" to "55")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "NESC Overload Factor",
        value = overloadStr,
        onValueChange = { overloadStr = it },
        unit = "×",
        presetOptions = listOf("1.65 (Grade B Tension)" to "1.65", "2.50 (Grade B Wind)" to "2.50", "1.10 (Extreme)" to "1.10")
    )

    Spacer(modifier = Modifier.height(10.dp))

    Text("Parallel Guy Strands Sharing Load:", style = MaterialTheme.typography.labelMedium)
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        listOf(1, 2, 3, 4).forEach { count ->
            FilterChip(
                selected = numGuys == count,
                onClick = { numGuys = count },
                label = { Text("$count Guy${if (count > 1) "s" else ""}") }
            )
        }
    }

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Factored Guy Tension (Per Strand)",
        value = if (isMetric) String.format("%.2f", UnitConverter.lbfToKiloNewtons(result.factoredGuyTensionGradeBLbf)) else String.format("%.0f", result.factoredGuyTensionGradeBLbf),
        unit = if (isMetric) "kN" else "lbf",
        secondaryReadout = "Unfactored: ${result.unfactoredGuyTensionLbf.toInt()} lbf • Guy Angle: ${String.format("%.1f", result.guyAngleFromHorizontalDeg)}° • Length: ${String.format("%.1f", result.guyLengthFt)} ft",
        statusText = result.advisory,
        isPassed = result.isDesignPassed,
        standardRef = "NESC Table 253-1"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Recommended Guy Strand & Pole Thrust",
        value = result.recommendedStrand,
        unit = "",
        secondaryReadout = "Utilization: ${String.format("%.1f", result.guyStrengthUtilizationPct)}% of 0.90×RBS (${(result.strandRbsLbf * 0.9).toInt()} lbf) • Total Pole Down-Thrust: ${result.poleAxialCompressionLbf.toInt()} lbf",
        standardRef = "ASTM A475 EHS"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "Guy Wire & Anchor Sizing ($numGuys × ${result.recommendedStrand})",
        reportBody = """
            Horizontal Load: ${horiz.toInt()} lbf | Attachment Height: $height ft | Anchor Lead: $lead ft
            Guy Angle: ${String.format("%.1f", result.guyAngleFromHorizontalDeg)}° | Guy Length: ${String.format("%.1f", result.guyLengthFt)} ft | Parallel Guys: $numGuys
            Unfactored Tension/Guy: ${result.unfactoredGuyTensionLbf.toInt()} lbf
            Factored Tension/Guy (${ovf}x): ${result.factoredGuyTensionGradeBLbf.toInt()} lbf
            Total Pole Axial Compression Thrust: ${result.poleAxialCompressionLbf.toInt()} lbf
            Recommended Strand: ${result.recommendedStrand} (${String.format("%.1f", result.guyStrengthUtilizationPct)}% utilized)
            Advisory: ${result.advisory}
        """.trimIndent()
    )
}

@Composable
fun DrilledPierCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var soilType by remember { mutableStateOf(PierSoilType.COHESIVE_CLAY) }
    var diameterStr by remember { mutableStateOf("5.0") }
    var depthStr by remember { mutableStateOf("18.0") }
    var momentStr by remember { mutableStateOf("900") }
    var shearStr by remember { mutableStateOf("25") }
    var claySuStr by remember { mutableStateOf("1500") }
    var sandPhiStr by remember { mutableStateOf("34") }
    var unitWeightStr by remember { mutableStateOf("115") }

    val diam = diameterStr.toDoubleOrNull() ?: 5.0
    val depth = depthStr.toDoubleOrNull() ?: 18.0
    val moment = momentStr.toDoubleOrNull() ?: 900.0
    val shear = shearStr.toDoubleOrNull() ?: 25.0
    val su = claySuStr.toDoubleOrNull() ?: 1500.0
    val phi = sandPhiStr.toDoubleOrNull() ?: 34.0
    val gamma = unitWeightStr.toDoubleOrNull() ?: 115.0

    val result = remember(soilType, diam, depth, moment, shear, su, phi, gamma) {
        ConstructionEngine.calculateDrilledPier(
            soilType = soilType,
            shaftDiameterFt = diam,
            embedmentDepthFt = depth,
            appliedMomentFtKips = moment,
            appliedShearKips = shear,
            clayUndrainedShearPsf = su,
            sandFrictionAngleDeg = phi,
            soilUnitWeightPcf = gamma
        )
    }

    Text(
        text = "Drilled Pier / Caisson Lateral Capacity (Broms)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Preliminary lateral shear & overturning foundation check for transmission monopoles and dead-end shafts per IEEE Std 691 & ASCE 113.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    Text("Soil Subsurface Profile:", style = MaterialTheme.typography.labelMedium)
    Spacer(modifier = Modifier.height(6.dp))
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        PierSoilType.entries.forEach { st ->
            FilterChip(
                selected = soilType == st,
                onClick = { soilType = st },
                label = { Text(st.label) },
                modifier = Modifier.fillMaxWidth()
            )
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Drilled Shaft Diameter (B)",
        value = diameterStr,
        onValueChange = { diameterStr = it },
        unit = "ft",
        presetOptions = listOf("4 ft" to "4.0", "5 ft" to "5.0", "6 ft" to "6.0", "8 ft" to "8.0")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Embedment Depth (L)",
        value = depthStr,
        onValueChange = { depthStr = it },
        unit = "ft",
        presetOptions = listOf("14 ft" to "14.0", "18 ft" to "18.0", "24 ft" to "24.0", "30 ft" to "30.0")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Applied Groundline Overturning Moment (M)",
        value = momentStr,
        onValueChange = { momentStr = it },
        unit = "ft-kips",
        presetOptions = listOf("500" to "500", "900" to "900", "1,800" to "1800", "3,000" to "3000")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Applied Groundline Shear (V)",
        value = shearStr,
        onValueChange = { shearStr = it },
        unit = "kips",
        presetOptions = listOf("15 kips" to "15", "25 kips" to "25", "50 kips" to "50")
    )

    Spacer(modifier = Modifier.height(8.dp))

    if (soilType == PierSoilType.COHESIVE_CLAY) {
        EngineeringInputField(
            label = "Clay Undrained Shear Strength (s_u / c_u)",
            value = claySuStr,
            onValueChange = { claySuStr = it },
            unit = "psf",
            presetOptions = listOf("Soft (600)" to "600", "Stiff (1500)" to "1500", "Hard (3000)" to "3000")
        )
    } else {
        EngineeringInputField(
            label = "Sand Internal Friction Angle (φ)",
            value = sandPhiStr,
            onValueChange = { sandPhiStr = it },
            unit = "deg",
            presetOptions = listOf("Loose (30°)" to "30", "Medium (34°)" to "34", "Dense (38°)" to "38")
        )
        Spacer(modifier = Modifier.height(8.dp))
        EngineeringInputField(
            label = "Effective Soil Unit Weight (γ')",
            value = unitWeightStr,
            onValueChange = { unitWeightStr = it },
            unit = "pcf",
            presetOptions = listOf("Submerged (60)" to "60", "Moist (115)" to "115", "Dense (125)" to "125")
        )
    }

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Overturning Safety Factor (Broms)",
        value = String.format("%.2f", result.safetyFactor),
        unit = ": 1",
        secondaryReadout = "Ultimate Moment Capacity: ${if (isMetric) "${String.format("%.0f", result.ultimateOverturningMomentFtKips * 1.3558)} kN·m" else "${String.format("%.0f", result.ultimateOverturningMomentFtKips)} ft-kips"} • DCR: ${String.format("%.2f", result.demandCapacityRatio)}",
        statusText = result.advisory,
        isPassed = result.isDesignAdequate,
        standardRef = "IEEE Std 691 / Broms"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Ultimate Lateral Shear Capacity (H_u)",
        value = if (isMetric) String.format("%.1f", result.ultimateLateralShearKips * 4.44822) else String.format("%.1f", result.ultimateLateralShearKips),
        unit = if (isMetric) "kN" else "kips",
        secondaryReadout = "Recommended Min Depth for SF ≥ 2.0: ${result.minRecommendedDepthFt.toInt()} ft (${String.format("%.1f", UnitConverter.feetToMeters(result.minRecommendedDepthFt))} m)",
        standardRef = "ASCE Manual 113"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "Drilled Pier Lateral Capacity (${diam} ft × ${depth} ft)",
        reportBody = """
            Soil Profile: ${soilType.label}
            Shaft Diameter: $diam ft | Embedment Depth: $depth ft
            Applied Groundline Loads: M = $moment ft-kips, V = $shear kips
            Ultimate Lateral Shear Capacity: ${String.format("%.1f", result.ultimateLateralShearKips)} kips
            Ultimate Overturning Moment Capacity: ${String.format("%.0f", result.ultimateOverturningMomentFtKips)} ft-kips
            Safety Factor: ${String.format("%.2f", result.safetyFactor)}:1 (DCR = ${String.format("%.2f", result.demandCapacityRatio)})
            Min Recommended Depth (SF >= 2.0): ${result.minRecommendedDepthFt.toInt()} ft
            Advisory: ${result.advisory}
        """.trimIndent()
    )
}
