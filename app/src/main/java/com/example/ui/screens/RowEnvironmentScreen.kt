package com.example.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.VolumeUp
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.model.*
import com.example.ui.components.*
import com.example.ui.theme.EngineeringMonoFont

@Composable
fun RowEnvironmentScreen(
    onNavigateBack: () -> Unit,
    activeToolId: String = "emf_profile",
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    onToggleUnitSystem: () -> Unit = {},
    modifier: Modifier = Modifier
) {
    var selectedTool by remember { mutableStateOf(activeToolId) }

    ToolScreenScaffold(
        title = "ROW & Environment",
        subtitle = "IEEE 644 • NERC FAC-003 • FAA Part 77",
        unitSystem = unitSystem,
        onToggleUnitSystem = onToggleUnitSystem,
        onNavigateBack = onNavigateBack,
        modifier = modifier,
        tabsContent = {
            ScrollableTabRow(
                selectedTabIndex = when (selectedTool) {
                    "emf_profile" -> 0
                    "row_width" -> 1
                    "corona_noise" -> 2
                    "nerc_mvcd" -> 3
                    "faa_obstruction" -> 4
                    else -> 0
                },
                edgePadding = 12.dp
            ) {
                Tab(
                    selected = selectedTool == "emf_profile",
                    onClick = { selectedTool = "emf_profile" },
                    text = { Text("EMF Profiler") },
                    icon = { Icon(Icons.Default.Waves, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "row_width",
                    onClick = { selectedTool = "row_width" },
                    text = { Text("ROW Corridor Width") },
                    icon = { Icon(Icons.Default.Straighten, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "corona_noise",
                    onClick = { selectedTool = "corona_noise" },
                    text = { Text("Corona & Noise") },
                    icon = { Icon(Icons.AutoMirrored.Filled.VolumeUp, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "nerc_mvcd",
                    onClick = { selectedTool = "nerc_mvcd" },
                    text = { Text("NERC FAC-003 MVCD") },
                    icon = { Icon(Icons.Default.Park, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
                Tab(
                    selected = selectedTool == "faa_obstruction",
                    onClick = { selectedTool = "faa_obstruction" },
                    text = { Text("FAA Tower Marking") },
                    icon = { Icon(Icons.Default.FlightTakeoff, contentDescription = null, modifier = Modifier.size(18.dp)) }
                )
            }
        }
    ) {
        when (selectedTool) {
            "emf_profile" -> EmfProfileCalculator()
            "row_width" -> RowWidthCalculator(unitSystem = unitSystem)
            "corona_noise" -> CoronaNoiseCalculator()
            "nerc_mvcd" -> NercMvcdCalculator(unitSystem = unitSystem)
            "faa_obstruction" -> FaaObstructionCalculator(unitSystem = unitSystem)
        }
    }
}

@Composable
fun EmfProfileCalculator() {
    var voltageStr by remember { mutableStateOf("230") } // kV
    var currentStr by remember { mutableStateOf("800") } // Amps
    var clearanceStr by remember { mutableStateOf("35") } // ft
    var spacingStr by remember { mutableStateOf("20") } // ft
    var rowWidthStr by remember { mutableStateOf("125") } // ft

    val v = voltageStr.toDoubleOrNull() ?: 230.0
    val i = currentStr.toDoubleOrNull() ?: 800.0
    val cl = clearanceStr.toDoubleOrNull() ?: 35.0
    val sp = spacingStr.toDoubleOrNull() ?: 20.0
    val rowW = rowWidthStr.toDoubleOrNull() ?: 125.0

    val result = remember(v, i, cl, sp, rowW) {
        RowEnvironmentalEngine.calculateEmfProfile(v, i, cl, sp, rowW)
    }

    Text(
        text = "Electric & Magnetic Field (EMF) Ground Profiler",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Evaluates lateral Electric Field (kV/m) and Magnetic Flux Density (mG) 1 meter above ground per IEEE Std 644 and ICNIRP public guidelines.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "Operating Line Voltage",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("115 kV" to "115", "230 kV" to "230", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Balanced Line Current",
        value = currentStr,
        onValueChange = { currentStr = it },
        unit = "Amperes",
        presetOptions = listOf("400 A" to "400", "800 A" to "800", "1500 A" to "1500")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Conductor Minimum Clearance Above Ground",
        value = clearanceStr,
        onValueChange = { clearanceStr = it },
        unit = "ft"
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Total Right-of-Way Width",
        value = rowWidthStr,
        onValueChange = { rowWidthStr = it },
        unit = "ft",
        presetOptions = listOf("100 ft" to "100", "125 ft" to "125", "200 ft" to "200")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Peak Electric Field (E-Field)",
        value = String.format("%.2f", result.maxElectricFieldKvM),
        unit = "kV / m",
        statusText = "Edge of ROW: ${String.format("%.2f", result.edgeOfRowElectricFieldKvM)} kV/m (ICNIRP Public Threshold: 5.0 kV/m)",
        isPassed = result.icnirpLimitPassed,
        standardRef = "IEEE Std 644 / ICNIRP"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Peak Magnetic Flux Density (B-Field)",
        value = String.format("%.1f", result.maxMagneticFieldMG),
        unit = "milliGauss (mG)",
        statusText = "Edge of ROW: ${String.format("%.1f", result.edgeOfRowMagneticFieldMG)} mG (${String.format("%.2f", result.edgeOfRowMagneticFieldMG / 10.0)} µT). ${result.evaluationNotes}",
        isPassed = result.icnirpLimitPassed,
        standardRef = "ICNIRP 2000 mG (200 µT)"
    )
}

@Composable
fun RowWidthCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var voltageStr by remember { mutableStateOf("230") } // kV
    var baseWidthStr by remember { mutableStateOf("25") } // ft
    var sagStr by remember { mutableStateOf("22") } // ft
    var windPsfStr by remember { mutableStateOf("6.0") } // psf

    val v = voltageStr.toDoubleOrNull() ?: 230.0
    val base = baseWidthStr.toDoubleOrNull() ?: 25.0
    val sag = sagStr.toDoubleOrNull() ?: 22.0
    val wind = windPsfStr.toDoubleOrNull() ?: 6.0

    val result = remember(v, base, sag, wind) {
        RowEnvironmentalEngine.calculateRowWidth(v, base, 800.0, sag, wind)
    }

    Text(
        text = "Right-of-Way Minimum Corridor Width",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Calculates minimum legal corridor width per NESC Rule 234 Table 234-1 accounting for structure width, wind blowout, electrical clearance, and danger tree buffer.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "Operating Line Voltage (L-L)",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("69 kV" to "69", "115 kV" to "115", "230 kV" to "230", "345 kV" to "345", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Outer-to-Outer Phase / Crossarm Width",
        value = baseWidthStr,
        onValueChange = { baseWidthStr = it },
        unit = "ft",
        presetOptions = listOf("Monopole (14 ft)" to "14", "H-Frame (25 ft)" to "25", "500kV Lattice (42 ft)" to "42")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Maximum Mid-Span Conductor Sag",
        value = sagStr,
        onValueChange = { sagStr = it },
        unit = "ft",
        presetOptions = listOf("15 ft" to "15", "22 ft" to "22", "35 ft" to "35")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "NESC Blowout Wind Pressure",
        value = windPsfStr,
        onValueChange = { windPsfStr = it },
        unit = "psf",
        presetOptions = listOf("4 psf (Light)" to "4.0", "6 psf (NESC 234)" to "6.0", "9 psf (Extreme)" to "9.0")
    )

    Spacer(modifier = Modifier.height(16.dp))

    val totalFt = result.totalRecommendedRowWidthFt
    val totalM = UnitConverter.feetToMeters(totalFt)
    val halfRowFt = totalFt / 2.0

    MetricResultBox(
        label = "Total Minimum Recommended ROW Width",
        value = if (isMetric) String.format("%.1f", totalM) else "${totalFt.toInt()}",
        unit = if (isMetric) "m" else "ft",
        secondaryReadout = if (isMetric) "US: ${totalFt.toInt()} ft (±${String.format("%.1f", halfRowFt)} ft from centerline)" else "SI: ${String.format("%.1f", totalM)} m • ±${String.format("%.1f", halfRowFt)} ft from centerline",
        statusText = "Meets NESC Rule 234 horizontal clearance & blowout envelope",
        isPassed = true,
        standardRef = "NESC Table 234-1"
    )

    Spacer(modifier = Modifier.height(10.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.6f)),
        border = CardDefaults.outlinedCardBorder()
    ) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(
                text = "Corridor Width Component Breakdown",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.primary
            )
            HorizontalDivider(modifier = Modifier.padding(vertical = 2.dp))
            BreakdownMetricRow("Structure / Outer Phase Width", "${String.format("%.1f", result.structureBaseWidthFt)} ft")
            BreakdownMetricRow("Conductor Blowout (2 × ${String.format("%.1f", result.maxConductorBlowoutFt)} ft)", "${String.format("%.1f", result.maxConductorBlowoutFt * 2.0)} ft")
            BreakdownMetricRow("Electrical Clearance (2 × ${String.format("%.1f", result.electricalClearanceBufferFt)} ft)", "${String.format("%.1f", result.electricalClearanceBufferFt * 2.0)} ft")
            BreakdownMetricRow("Danger Tree Buffer (2 × ${result.vegetationDangerTreeBufferFt.toInt()} ft)", "${(result.vegetationDangerTreeBufferFt * 2.0).toInt()} ft")
            HorizontalDivider(modifier = Modifier.padding(vertical = 2.dp))
            BreakdownMetricRow("Total Minimum ROW Corridor", "${totalFt.toInt()} ft (${String.format("%.1f", totalM)} m)", highlight = true)
        }
    }

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "ROW Corridor Width (${v.toInt()} kV)",
        reportBody = """
            Line Voltage: ${v.toInt()} kV | Outer Phase Width: $base ft
            Max Mid-Span Sag: $sag ft | Blowout Wind: $wind psf
            Blowout per Side: ${String.format("%.1f", result.maxConductorBlowoutFt)} ft
            Electrical Clearance per Side: ${String.format("%.1f", result.electricalClearanceBufferFt)} ft
            Danger Tree Buffer per Side: ${result.vegetationDangerTreeBufferFt.toInt()} ft
            Total Minimum ROW Width: ${totalFt.toInt()} ft (${String.format("%.1f", totalM)} m)
            Half-ROW from Centerline: ±${String.format("%.1f", halfRowFt)} ft
            Standard: ${result.nescRuleCitation}
        """.trimIndent()
    )
}

@Composable
private fun BreakdownMetricRow(label: String, value: String, highlight: Boolean = false) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodySmall,
            fontWeight = if (highlight) FontWeight.Bold else FontWeight.Normal,
            color = if (highlight) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier
                .weight(1f)
                .padding(end = 8.dp)
        )
        Text(
            text = value,
            style = MaterialTheme.typography.bodySmall,
            fontFamily = EngineeringMonoFont,
            fontWeight = if (highlight) FontWeight.Bold else FontWeight.SemiBold,
            color = if (highlight) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface
        )
    }
}

@Composable
fun CoronaNoiseCalculator() {
    var voltageStr by remember { mutableStateOf("500") } // kV
    var bundleCountStr by remember { mutableStateOf("3") }
    var diameterCmStr by remember { mutableStateOf("2.81") } // cm

    val v = voltageStr.toDoubleOrNull() ?: 500.0
    val bundle = bundleCountStr.toIntOrNull() ?: 3
    val diam = diameterCmStr.toDoubleOrNull() ?: 2.81

    val result = remember(v, bundle, diam) {
        RowEnvironmentalEngine.calculateCoronaNoise(v, bundle, diam)
    }

    Text(
        text = "Corona Loss & Audible Noise (EPRI)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = androidx.compose.ui.text.font.FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Estimates wet-conductor rain crackle noise and active corona power loss per EPRI Transmission Line Reference Book.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "System Voltage",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("230 kV" to "230", "345 kV" to "345", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(8.dp))

    EngineeringInputField(
        label = "Subconductors per Phase Bundle",
        value = bundleCountStr,
        onValueChange = { bundleCountStr = it },
        unit = "conductors",
        presetOptions = listOf("1 (Single)" to "1", "2 (Twin Bundle)" to "2", "3 (Tri-Bundle)" to "3", "4 (Quad)" to "4")
    )

    Spacer(modifier = Modifier.height(16.dp))

    MetricResultBox(
        label = "Wet Conductor Rain Audible Noise",
        value = String.format("%.1f", result.wetRainAudibleNoisedBa),
        unit = "dBA @ ROW",
        statusText = if (result.epriStandardPassed) "Complies with EPRI residential corridor guideline (<= 53-58 dBA)" else "Exceeds standard target; consider larger subconductor diameter or bundled configuration",
        isPassed = result.epriStandardPassed,
        standardRef = "EPRI Reference Book Chapter 6"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Corona Power Loss (Heavy Rain)",
        value = String.format("%.1f", result.coronaLossKwPerKm),
        unit = "kW / km",
        statusText = "Surface Voltage Gradient: ${String.format("%.1f", result.surfaceGradientKvPerCm)} kV_rms/cm",
        isPassed = true,
        standardRef = "EPRI Formula"
    )
}

@Composable
fun NercMvcdCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var voltageStr by remember { mutableStateOf("230") } // kV
    var transientFactorStr by remember { mutableStateOf("2.4") }
    var altitudeStr by remember { mutableStateOf("1500") } // ft
    var windBufferStr by remember { mutableStateOf("3.0") } // ft
    var observedDistanceStr by remember { mutableStateOf("12.0") } // ft

    val kv = voltageStr.toDoubleOrNull() ?: 230.0
    val t = transientFactorStr.toDoubleOrNull() ?: 2.4
    val alt = altitudeStr.toDoubleOrNull() ?: 1500.0
    val windBuf = windBufferStr.toDoubleOrNull() ?: 3.0
    val obsDist = observedDistanceStr.toDoubleOrNull() ?: 12.0

    val result = remember(kv, t, alt, windBuf, obsDist) {
        NercMvcdEngine.calculateMvcd(
            lineVoltageKv = kv,
            transientFactorT = t,
            altitudeFt = alt,
            windSwayBufferFt = windBuf,
            observedVegetationClearanceFt = obsDist
        )
    }

    Text(
        text = "NERC FAC-003-4 Minimum Vegetation Clearance (MVCD)",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Federal mandatory vegetation clearance to prevent conductor-to-tree flashover under switching surges per NERC FAC-003 Table 2 & Gallet equation.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "Line Voltage (Phase-to-Phase)",
        value = voltageStr,
        onValueChange = { voltageStr = it },
        unit = "kV",
        presetOptions = listOf("69 kV" to "69", "115 kV" to "115", "230 kV" to "230", "345 kV" to "345", "500 kV" to "500")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Transient Overvoltage Factor (T)",
        value = transientFactorStr,
        onValueChange = { transientFactorStr = it },
        unit = "p.u.",
        presetOptions = listOf("2.0 (500kV)" to "2.0", "2.4 (230-345kV)" to "2.4", "3.0 (<=138kV)" to "3.0")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Elevation Above Sea Level",
        value = altitudeStr,
        onValueChange = { altitudeStr = it },
        unit = "ft",
        presetOptions = listOf("Sea Level" to "0", "1,500 ft" to "1500", "5,280 ft" to "5280", "8,000 ft" to "8000")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Conductor Wind Sway Buffer",
        value = windBufferStr,
        onValueChange = { windBufferStr = it },
        unit = "ft",
        presetOptions = listOf("2.0 ft" to "2.0", "3.0 ft" to "3.0", "5.0 ft" to "5.0")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Field-Observed Tree Clearance (LiDAR / Survey)",
        value = observedDistanceStr,
        onValueChange = { observedDistanceStr = it },
        unit = "ft"
    )

    Spacer(modifier = Modifier.height(16.dp))

    val isCompliant = obsDist >= result.totalMvcdRequiredFt
    val marginFt = obsDist - result.totalMvcdRequiredFt

    MetricResultBox(
        label = "Mandatory Total MVCD Required",
        value = if (isMetric) String.format("%.2f", result.totalMvcdRequiredMeters) else String.format("%.2f", result.totalMvcdRequiredFt),
        unit = if (isMetric) "m" else "ft",
        secondaryReadout = if (isMetric) "US: ${String.format("%.2f", result.totalMvcdRequiredFt)} ft • Margin: ${if (marginFt >= 0) "+" else ""}${String.format("%.2f", marginFt)} ft" else "SI: ${String.format("%.2f", result.totalMvcdRequiredMeters)} m • Margin: ${if (marginFt >= 0) "+" else ""}${String.format("%.2f", marginFt)} ft",
        statusText = result.complianceStatus,
        isPassed = isCompliant,
        standardRef = "NERC FAC-003-4"
    )

    Spacer(modifier = Modifier.height(10.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.6f)),
        border = CardDefaults.outlinedCardBorder()
    ) {
        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(
                text = "Gallet Air Gap & Compliance Breakdown",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.primary
            )
            HorizontalDivider(modifier = Modifier.padding(vertical = 2.dp))
            BreakdownMetricRow("Gallet Electrical Flashover Gap", "${String.format("%.2f", result.electricalClearanceMvcdFt)} ft")
            BreakdownMetricRow("Altitude Correction Factor (A)", "${String.format("%.2f", result.altitudeCorrectionFactorA)}×")
            BreakdownMetricRow("Wind Sway / Growth Buffer", "${String.format("%.2f", result.windSwayBufferFt)} ft")
            BreakdownMetricRow("Observed Field Tree Distance", "${String.format("%.2f", obsDist)} ft")
            HorizontalDivider(modifier = Modifier.padding(vertical = 2.dp))
            BreakdownMetricRow("Compliance Margin", "${if (marginFt >= 0) "+" else ""}${String.format("%.2f", marginFt)} ft", highlight = true)
        }
    }

    Spacer(modifier = Modifier.height(10.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant)
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Text(
                text = "NERC FAC-003 Regulatory Compliance Note:",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.primary
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = "Under NERC Standard FAC-003-4, sustained vegetation contact or encroachment inside MVCD is a reportable Category 1 (grow-in) or Category 2 (fall-in) reliability event. Maintain LiDAR inspection records.",
                style = MaterialTheme.typography.bodySmall
            )
        }
    }

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "NERC FAC-003-4 MVCD Check (${kv.toInt()} kV)",
        reportBody = """
            Line Voltage: ${kv.toInt()} kV | Transient Factor T: $t p.u.
            Elevation: ${alt.toInt()} ft (Factor A = ${String.format("%.2f", result.altitudeCorrectionFactorA)})
            Gallet Air Gap: ${String.format("%.2f", result.electricalClearanceMvcdFt)} ft | Wind Buffer: $windBuf ft
            Mandatory Total MVCD: ${String.format("%.2f", result.totalMvcdRequiredFt)} ft (${String.format("%.2f", result.totalMvcdRequiredMeters)} m)
            Observed Tree Clearance: $obsDist ft (Margin: ${if (marginFt >= 0) "+" else ""}${String.format("%.2f", marginFt)} ft)
            Status: ${result.complianceStatus}
            Standard: ${result.nercStandardCitation}
        """.trimIndent()
    )
}

@Composable
fun FaaObstructionCalculator(unitSystem: UnitSystem = UnitSystem.IMPERIAL) {
    val isMetric = unitSystem == UnitSystem.METRIC
    var structureHeightStr by remember { mutableStateOf("160") } // ft AGL
    var proximityStr by remember { mutableStateOf("15000") } // ft to runway
    var isInstrumentRunway by remember { mutableStateOf(true) }
    var isWaterCrossing by remember { mutableStateOf(false) }
    var spanLengthStr by remember { mutableStateOf("1200") } // ft

    val h = structureHeightStr.toDoubleOrNull() ?: 160.0
    val dist = proximityStr.toDoubleOrNull() ?: 15000.0
    val span = spanLengthStr.toDoubleOrNull() ?: 1200.0

    val result = remember(h, dist, isInstrumentRunway, isWaterCrossing, span) {
        FaaObstructionEngine.evaluateFaaObstruction(
            structureHeightAglFt = h,
            proximityToRunwayFt = dist,
            isInstrumentRunway = isInstrumentRunway,
            isWaterOrCanyonCrossing = isWaterCrossing,
            spanLengthFt = span
        )
    }

    Text(
        text = "FAA Part 77 Tower Marking & Lighting Evaluator",
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.primary
    )
    Text(
        text = "Evaluates FAA Advisory Circular AC 70/7460-1M airspace hazards, aviation orange/white paint banding, catenary marker balls, and obstruction beacons.",
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )

    Spacer(modifier = Modifier.height(14.dp))

    EngineeringInputField(
        label = "Structure Height Above Ground (AGL)",
        value = structureHeightStr,
        onValueChange = { structureHeightStr = it },
        unit = "ft",
        presetOptions = listOf("120 ft" to "120", "160 ft" to "160", "210 ft (>200)" to "210", "320 ft" to "320")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Horizontal Distance to Nearest Runway",
        value = proximityStr,
        onValueChange = { proximityStr = it },
        unit = "ft",
        presetOptions = listOf("8,000 ft" to "8000", "15,000 ft" to "15000", "25,000 ft (>20k)" to "25000")
    )

    Spacer(modifier = Modifier.height(10.dp))

    EngineeringInputField(
        label = "Crossing / Catenary Span Length",
        value = spanLengthStr,
        onValueChange = { spanLengthStr = it },
        unit = "ft",
        presetOptions = listOf("600 ft" to "600", "1,200 ft" to "1200", "2,000 ft" to "2000")
    )

    Spacer(modifier = Modifier.height(10.dp))

    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(12.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f)
        ),
        border = CardDefaults.outlinedCardBorder()
    ) {
        Column(modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .padding(end = 12.dp)
                ) {
                    Text(
                        text = if (isInstrumentRunway) "Instrument Runway (>3,200 ft)" else "Visual / Short Runway (≤3,200 ft)",
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.SemiBold
                    )
                    Text(
                        text = if (isInstrumentRunway) "100:1 imaginary approach slope within 20,000 ft" else "50:1 imaginary approach slope within 10,000–20,000 ft",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Switch(
                    checked = isInstrumentRunway,
                    onCheckedChange = { isInstrumentRunway = it }
                )
            }

            HorizontalDivider(modifier = Modifier.padding(vertical = 8.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .padding(end = 12.dp)
                ) {
                    Text(
                        text = "Navigable Waterway / Canyon Crossing",
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.SemiBold
                    )
                    Text(
                        text = "Triggers mandatory 36\" aerial marker spheres on shield wire / OPGW",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Switch(
                    checked = isWaterCrossing,
                    onCheckedChange = { isWaterCrossing = it }
                )
            }
        }
    }

    Spacer(modifier = Modifier.height(16.dp))

    val heightDisplay = if (isMetric) "${String.format("%.1f", UnitConverter.feetToMeters(h))} m" else "${h.toInt()} ft"
    val slopeLimitDisplay = if (isMetric) "${String.format("%.1f", UnitConverter.feetToMeters(result.slopeLimitHeightFt))} m" else "${String.format("%.1f", result.slopeLimitHeightFt)} ft"

    MetricResultBox(
        label = "FAA Form 7460-1 Airspace Notice",
        value = if (result.isObstructionTriggered) "NOTICE REQUIRED" else "CLEAR",
        unit = "",
        secondaryReadout = "Structure: $heightDisplay AGL • Slope Limit (${result.runwaySlopeRatio.toInt()}:1): $slopeLimitDisplay",
        statusText = if (result.isObstructionTriggered) {
            "File FAA Form 7460-1: Structure penetrates Part 77 imaginary slope ($slopeLimitDisplay) or meets/exceeds 200 ft AGL."
        } else {
            "Below 200 ft AGL threshold and clear of ${result.runwaySlopeRatio.toInt()}:1 runway imaginary surface."
        },
        isPassed = !result.isObstructionTriggered,
        standardRef = "14 CFR Part 77.9"
    )

    Spacer(modifier = Modifier.height(8.dp))

    MetricResultBox(
        label = "Aviation Marking & Paint Bands",
        value = if (result.requiresAviationMarkingPaint) "${result.paintBandsCount} Bands" else "Galvanized",
        unit = if (result.requiresAviationMarkingPaint) "${String.format("%.1f", result.bandHeightFt)} ft/band" else "No Paint",
        statusText = if (result.requiresAviationMarkingPaint) {
            "Apply 7 equal alternating Aviation Orange & White bands per AC 70/7460-1M Chapter 3."
        } else {
            "Standard galvanized lattice or weathered steel pole permitted without aviation paint."
        },
        isPassed = true,
        standardRef = "AC 70/7460-1M Ch. 3"
    )

    Spacer(modifier = Modifier.height(8.dp))

    val ballCount = if (result.requiresCatenaryMarkerBalls && result.markerBallSpacingFt > 0) {
        maxOf(1, (span / result.markerBallSpacingFt).toInt() - 1)
    } else 0

    MetricResultBox(
        label = "Catenary Marker Spheres & Lighting",
        value = if (result.requiresCatenaryMarkerBalls) "36\" Spheres" else "Not Required",
        unit = if (result.requiresCatenaryMarkerBalls) "~$ballCount balls @ ${result.markerBallSpacingFt.toInt()} ft" else "",
        secondaryReadout = "Lighting Spec: ${result.lightingSpecification}",
        statusText = if (result.requiresCatenaryMarkerBalls) {
            "Install alternating Aviation Orange, White & Yellow 36\" spheres on highest wire (OHGW/OPGW)."
        } else {
            "No catenary marker spheres triggered for this span geometry."
        },
        isPassed = true,
        standardRef = "AC 70/7460-1M Ch. 12"
    )

    Spacer(modifier = Modifier.height(14.dp))

    FieldReportActionBar(
        reportTitle = "FAA Part 77 Obstruction Evaluation (${h.toInt()} ft AGL)",
        reportBody = """
            Structure Height: ${h.toInt()} ft AGL | Runway Distance: ${dist.toInt()} ft (${result.runwaySlopeRatio.toInt()}:1 slope)
            Span Length: ${span.toInt()} ft | Water/Canyon Crossing: ${if (isWaterCrossing) "Yes" else "No"}
            FAA Notice 7460-1 Triggered: ${if (result.isObstructionTriggered) "YES (Slope Limit ${String.format("%.1f", result.slopeLimitHeightFt)} ft)" else "NO"}
            Paint Marking: ${if (result.requiresAviationMarkingPaint) "${result.paintBandsCount} Orange/White bands (${String.format("%.1f", result.bandHeightFt)} ft each)" else "None required"}
            Catenary Spheres: ${if (result.requiresCatenaryMarkerBalls) "36\" spheres (~$ballCount balls @ ${result.markerBallSpacingFt.toInt()} ft)" else "None required"}
            Lighting: ${result.lightingSpecification}
            Standard: ${result.faaCitation}
        """.trimIndent()
    )
}
