package com.example.ui.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp
import com.example.model.UnitConverter
import com.example.model.UnitSystem
import com.example.ui.theme.*
import kotlin.math.*

@Composable
fun CatenaryProfileCanvas(
    spanLength: Double,
    sag: Double,
    supportHeight: Double,
    minClearance: Double,
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    modifier: Modifier = Modifier
) {
    val isMetric = unitSystem == UnitSystem.METRIC
    val clearanceWarningThresholdFt = 22.0
    val clearanceColor = when {
        minClearance < clearanceWarningThresholdFt * 0.8 -> SafetyRed
        minClearance < clearanceWarningThresholdFt -> SafetyYellow
        else -> SafetyGreen
    }

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(195.dp)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f), RoundedCornerShape(12.dp))
            .border(1.dp, MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(12.dp))
            .padding(12.dp)
    ) {
        val primaryColor = MaterialTheme.colorScheme.primary
        val cyanColor = HighVoltageCyan
        val outlineColor = MaterialTheme.colorScheme.outline

        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            val groundY = h - 24f
            val towerLeftX = 44f
            val towerRightX = w - 44f
            val towerHeightPx = (h - 46f).coerceAtLeast(40f)
            val attachY = groundY - towerHeightPx

            // Ground Datum Line
            drawLine(
                color = Color.Gray,
                start = Offset(0f, groundY),
                end = Offset(w, groundY),
                strokeWidth = 3f
            )

            // Draw Left & Right Lattice Silhouettes
            listOf(towerLeftX, towerRightX).forEach { tx ->
                drawLine(color = outlineColor, start = Offset(tx - 10f, groundY), end = Offset(tx - 3f, attachY), strokeWidth = 3f)
                drawLine(color = outlineColor, start = Offset(tx + 10f, groundY), end = Offset(tx + 3f, attachY), strokeWidth = 3f)
                // Cross-bracing
                drawLine(color = outlineColor.copy(alpha = 0.6f), start = Offset(tx - 8f, groundY - towerHeightPx * 0.35f), end = Offset(tx + 6f, groundY - towerHeightPx * 0.7f), strokeWidth = 1.5f)
                drawLine(color = outlineColor.copy(alpha = 0.6f), start = Offset(tx + 8f, groundY - towerHeightPx * 0.35f), end = Offset(tx - 6f, groundY - towerHeightPx * 0.7f), strokeWidth = 1.5f)
                // Crossarm
                drawLine(color = outlineColor, start = Offset(tx - 16f, attachY), end = Offset(tx + 16f, attachY), strokeWidth = 3.5f)
            }

            // Dynamic sag ratio proportional to actual sag / supportHeight
            val safeHeight = supportHeight.coerceAtLeast(10.0)
            val sagFraction = (sag / safeHeight).toFloat().coerceIn(0.06f, 0.96f)
            val sagPx = towerHeightPx * sagFraction
            val midX = (towerLeftX + towerRightX) / 2f
            val midY = (attachY + sagPx).coerceAtMost(groundY - 2f)

            // Dashed horizontal reference at attachment height
            drawLine(
                color = outlineColor.copy(alpha = 0.45f),
                start = Offset(towerLeftX, attachY),
                end = Offset(towerRightX, attachY),
                strokeWidth = 1.5f,
                pathEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 8f), 0f)
            )

            // Conductor Catenary Curve
            val path = Path()
            val steps = 40
            val halfSpanPx = (towerRightX - towerLeftX) / 2f
            for (i in 0..steps) {
                val t = i.toFloat() / steps.toFloat()
                val px = towerLeftX + (towerRightX - towerLeftX) * t
                val normX = (px - midX) / halfSpanPx
                val py = attachY + (midY - attachY) * (1f - normX * normX)
                if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
            }

            drawPath(
                path = path,
                color = primaryColor,
                style = Stroke(width = 4.5f, cap = StrokeCap.Round)
            )

            // Midspan Sag Dimension Line
            drawLine(
                color = cyanColor,
                start = Offset(midX, attachY),
                end = Offset(midX, midY),
                strokeWidth = 2.5f
            )

            // Low-point marker
            drawCircle(
                color = EpriAmber,
                radius = 5.5f,
                center = Offset(midX, midY)
            )

            // Ground Clearance Line
            drawLine(
                color = clearanceColor,
                start = Offset(midX, midY),
                end = Offset(midX, groundY),
                strokeWidth = 2.5f
            )
        }

        val dispSpan = if (isMetric) "${String.format("%.0f", UnitConverter.feetToMeters(spanLength))} m" else "${spanLength.toInt()} ft"
        val dispSag = if (isMetric) "${String.format("%.2f", UnitConverter.feetToMeters(sag))} m" else "${String.format("%.1f", sag)} ft"
        val dispClr = if (isMetric) "${String.format("%.2f", UnitConverter.feetToMeters(minClearance))} m" else "${String.format("%.1f", minClearance)} ft"

        Row(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text("Span: $dispSpan", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("Sag: $dispSag", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = HighVoltageCyan)
            Text("Clr: $dispClr", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = clearanceColor)
        }
    }
}

@Composable
fun BlowoutArcCanvas(
    blowoutAngleDeg: Double,
    displacementFt: Double,
    windForce: Double,
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    modifier: Modifier = Modifier
) {
    val isMetric = unitSystem == UnitSystem.METRIC
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(185.dp)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f), RoundedCornerShape(12.dp))
            .border(1.dp, MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(12.dp))
            .padding(12.dp)
    ) {
        val primaryColor = MaterialTheme.colorScheme.primary
        val cyanColor = HighVoltageCyan
        val outlineColor = MaterialTheme.colorScheme.outline

        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            val pivotX = w * 0.35f
            val pivotY = 22f
            val pendulumLen = (h - 58f).coerceAtLeast(40f)

            // Tower Crossarm
            drawLine(
                color = outlineColor,
                start = Offset(pivotX - 50f, pivotY),
                end = Offset(pivotX + 50f, pivotY),
                strokeWidth = 4f
            )

            // Vertical Reference (Plumb line)
            drawLine(
                color = Color.Gray,
                start = Offset(pivotX, pivotY),
                end = Offset(pivotX, pivotY + pendulumLen),
                strokeWidth = 2f,
                pathEffect = PathEffect.dashPathEffect(floatArrayOf(6f, 6f), 0f)
            )

            // Deflected Conductor (Blowout angle)
            val angleRad = Math.toRadians(blowoutAngleDeg.coerceIn(0.0, 75.0)).toFloat()
            val conductorX = pivotX + (pendulumLen * sin(angleRad))
            val conductorY = pivotY + (pendulumLen * cos(angleRad))

            drawLine(
                color = primaryColor,
                start = Offset(pivotX, pivotY),
                end = Offset(conductorX, conductorY),
                strokeWidth = 4f
            )

            // Conductor circle
            drawCircle(
                color = EpriAmber,
                radius = 8f,
                center = Offset(conductorX, conductorY)
            )

            // Wind arrow
            val windY = pivotY + pendulumLen * 0.48f
            drawLine(
                color = cyanColor,
                start = Offset(pivotX - 58f, windY),
                end = Offset(pivotX + 35f, windY),
                strokeWidth = 3f,
                cap = StrokeCap.Round
            )

            // ROW Edge Boundary
            val rowEdgeX = w - 28f
            drawLine(
                color = SafetyRed,
                start = Offset(rowEdgeX, 10f),
                end = Offset(rowEdgeX, h - 22f),
                strokeWidth = 2f,
                pathEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 6f), 0f)
            )
        }

        val dispWind = if (isMetric) "${String.format("%.1f", windForce * 14.5939)} N/m" else "${String.format("%.2f", windForce)} lb/ft"
        val dispShift = if (isMetric) "${String.format("%.2f", UnitConverter.feetToMeters(displacementFt))} m" else "${String.format("%.1f", displacementFt)} ft"

        Row(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text("Wind: $dispWind", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = HighVoltageCyan)
            Text("Angle: ${String.format("%.1f", blowoutAngleDeg)}°", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = EpriAmber)
            Text("Sway: $dispShift", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = MaterialTheme.colorScheme.onSurface)
        }
    }
}

@Composable
fun NescLoadVectorCanvas(
    verticalLoadLbf: Double,
    transverseLoadLbf: Double,
    swingAngleDeg: Double,
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    modifier: Modifier = Modifier
) {
    val isMetric = unitSystem == UnitSystem.METRIC
    val swingColor = if (swingAngleDeg > 45.0) SafetyRed else if (swingAngleDeg > 30.0) SafetyYellow else SafetyGreen

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(180.dp)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f), RoundedCornerShape(12.dp))
            .border(1.dp, MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(12.dp))
            .padding(12.dp)
    ) {
        val primaryColor = MaterialTheme.colorScheme.primary
        val outlineColor = MaterialTheme.colorScheme.outline

        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            val originX = w * 0.30f
            val originY = 26f
            val maxVecLen = min(w * 0.52f, h - 58f).coerceAtLeast(40f)

            val safeV = verticalLoadLbf.coerceAtLeast(1.0)
            val safeT = transverseLoadLbf.coerceAtLeast(0.0)
            val res = hypot(safeV, safeT).coerceAtLeast(1.0)

            val vx = originX
            val vy = originY + (safeV / res).toFloat() * maxVecLen
            val tx = originX + (safeT / res).toFloat() * maxVecLen
            val ty = originY

            // Structure attachment arm
            drawLine(color = outlineColor, start = Offset(originX - 36f, originY), end = Offset(originX + 36f, originY), strokeWidth = 4f)

            // Vertical vector (gravity + ice)
            drawLine(color = primaryColor, start = Offset(originX, originY), end = Offset(vx, vy), strokeWidth = 3.5f, cap = StrokeCap.Round)
            // Transverse vector (wind + angle tension)
            drawLine(color = EpriAmber, start = Offset(originX, originY), end = Offset(tx, ty), strokeWidth = 3.5f, cap = StrokeCap.Round)
            // Resultant vector
            drawLine(color = swingColor, start = Offset(originX, originY), end = Offset(tx, vy), strokeWidth = 4.5f, cap = StrokeCap.Round)
            drawCircle(color = swingColor, radius = 6f, center = Offset(tx, vy))

            // Dashed completion box
            drawLine(color = outlineColor.copy(alpha = 0.45f), start = Offset(vx, vy), end = Offset(tx, vy), strokeWidth = 1.5f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(5f, 5f), 0f))
            drawLine(color = outlineColor.copy(alpha = 0.45f), start = Offset(tx, ty), end = Offset(tx, vy), strokeWidth = 1.5f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(5f, 5f), 0f))
        }

        val vStr = if (isMetric) "${String.format("%.1f", UnitConverter.lbfToKiloNewtons(verticalLoadLbf))} kN" else "${verticalLoadLbf.toInt()} lbf"
        val tStr = if (isMetric) "${String.format("%.1f", UnitConverter.lbfToKiloNewtons(transverseLoadLbf))} kN" else "${transverseLoadLbf.toInt()} lbf"

        Row(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text("Vert: $vStr", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = MaterialTheme.colorScheme.primary)
            Text("Trans: $tStr", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = EpriAmber)
            Text("Swing: ${String.format("%.1f", swingAngleDeg)}°", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = swingColor)
        }
    }
}

@Composable
fun GallopingEllipseCanvas(
    majorAxisFt: Double,
    minorAxisFt: Double,
    verticalSpacingFt: Double,
    horizontalOffsetFt: Double,
    minAirGapFt: Double,
    passed: Boolean,
    unitSystem: UnitSystem = UnitSystem.IMPERIAL,
    modifier: Modifier = Modifier
) {
    val isMetric = unitSystem == UnitSystem.METRIC
    val statusColor = if (passed) SafetyGreen else SafetyRed

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(210.dp)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f), RoundedCornerShape(12.dp))
            .border(1.dp, statusColor.copy(alpha = 0.5f), RoundedCornerShape(12.dp))
            .padding(12.dp)
    ) {
        val primaryColor = MaterialTheme.colorScheme.primary
        val cyanColor = HighVoltageCyan

        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height - 24f

            val totalSpanVertFt = (verticalSpacingFt + majorAxisFt + 4.0).coerceAtLeast(10.0)
            val totalSpanHorizFt = (abs(horizontalOffsetFt) + minorAxisFt + 6.0).coerceAtLeast(10.0)
            val scale = min(h / totalSpanVertFt.toFloat(), w / totalSpanHorizFt.toFloat()) * 0.85f

            val centerX = w / 2f
            val centerY = h / 2f

            val dxPx = (horizontalOffsetFt.toFloat() * scale) / 2f
            val dyPx = (verticalSpacingFt.toFloat() * scale) / 2f

            val upperCenter = Offset(centerX - dxPx, centerY - dyPx)
            val lowerCenter = Offset(centerX + dxPx, centerY + dyPx)

            val rx = (minorAxisFt.toFloat() / 2f) * scale
            val ry = (majorAxisFt.toFloat() / 2f) * scale

            // Upper phase galloping ellipse
            drawOval(
                color = primaryColor.copy(alpha = 0.16f),
                topLeft = Offset(upperCenter.x - rx, upperCenter.y - ry),
                size = Size(rx * 2f, ry * 2f)
            )
            drawOval(
                color = primaryColor,
                topLeft = Offset(upperCenter.x - rx, upperCenter.y - ry),
                size = Size(rx * 2f, ry * 2f),
                style = Stroke(width = 3f)
            )

            // Lower phase galloping ellipse
            drawOval(
                color = cyanColor.copy(alpha = 0.16f),
                topLeft = Offset(lowerCenter.x - rx, lowerCenter.y - ry),
                size = Size(rx * 2f, ry * 2f)
            )
            drawOval(
                color = cyanColor,
                topLeft = Offset(lowerCenter.x - rx, lowerCenter.y - ry),
                size = Size(rx * 2f, ry * 2f),
                style = Stroke(width = 3f)
            )

            // Phase centers and vector line
            drawLine(
                color = statusColor,
                start = upperCenter,
                end = lowerCenter,
                strokeWidth = 2f,
                pathEffect = PathEffect.dashPathEffect(floatArrayOf(6f, 6f), 0f)
            )
            drawCircle(color = EpriAmber, radius = 5f, center = upperCenter)
            drawCircle(color = EpriAmber, radius = 5f, center = lowerCenter)
        }

        val majStr = if (isMetric) "${String.format("%.1f", UnitConverter.feetToMeters(majorAxisFt))} m" else "${String.format("%.1f", majorAxisFt)} ft"
        val gapStr = if (isMetric) "${String.format("%.2f", UnitConverter.feetToMeters(minAirGapFt))} m" else "${String.format("%.1f", minAirGapFt)} ft"

        Row(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text("Ellipse: $majStr", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = MaterialTheme.colorScheme.primary)
            Text("Air Gap: $gapStr", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = statusColor)
            Text(if (passed) "CLEAR" else "CLASH RISK", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = statusColor)
        }
    }
}

@Composable
fun GroundingTowerCanvas(
    rodsCount: Int,
    lowFreqOhms: Double,
    impulseOhms: Double,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(180.dp)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f), RoundedCornerShape(12.dp))
            .border(1.dp, MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(12.dp))
            .padding(12.dp)
    ) {
        val primaryColor = MaterialTheme.colorScheme.primary
        val cyanColor = HighVoltageCyan
        val outlineColor = MaterialTheme.colorScheme.outline

        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            val groundLevelY = h * 0.45f
            val towerCenterX = w * 0.5f

            // Sky / Ground Division
            drawLine(
                color = Color.DarkGray,
                start = Offset(0f, groundLevelY),
                end = Offset(w, groundLevelY),
                strokeWidth = 3f
            )

            // Tower Lattice Legs
            drawLine(
                color = outlineColor,
                start = Offset(towerCenterX - 50f, 15f),
                end = Offset(towerCenterX - 70f, groundLevelY),
                strokeWidth = 3f
            )
            drawLine(
                color = outlineColor,
                start = Offset(towerCenterX + 50f, 15f),
                end = Offset(towerCenterX + 70f, groundLevelY),
                strokeWidth = 3f
            )
            // Cross bracing
            drawLine(
                color = outlineColor,
                start = Offset(towerCenterX - 60f, 20f),
                end = Offset(towerCenterX + 60f, groundLevelY - 15f),
                strokeWidth = 2f
            )

            // Tower Footing Grillage / Base Plates
            drawRect(
                color = Color.Gray,
                topLeft = Offset(towerCenterX - 85f, groundLevelY - 4f),
                size = Size(30f, 8f)
            )
            drawRect(
                color = Color.Gray,
                topLeft = Offset(towerCenterX + 55f, groundLevelY - 4f),
                size = Size(30f, 8f)
            )

            // Driven Ground Rods
            val rodSpacing = (w - 80f) / (rodsCount + 1).coerceAtLeast(2)
            for (i in 1..rodsCount.coerceAtMost(6)) {
                val rx = 40f + rodSpacing * i
                drawLine(
                    color = primaryColor,
                    start = Offset(rx, groundLevelY),
                    end = Offset(rx, h - 22f),
                    strokeWidth = 4f
                )
            }

            // Buried Counterpoise Wire
            drawLine(
                color = cyanColor,
                start = Offset(20f, groundLevelY + 25f),
                end = Offset(w - 20f, groundLevelY + 25f),
                strokeWidth = 3f
            )
        }

        Row(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text("Rods: $rodsCount driven", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = EpriAmber)
            Text("60Hz R: ${String.format("%.1f", lowFreqOhms)} Ω", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = if (lowFreqOhms <= 10.0) SafetyGreen else SafetyYellow)
            Text("Impulse Ri: ${String.format("%.1f", impulseOhms)} Ω", style = MaterialTheme.typography.labelSmall, fontFamily = EngineeringMonoFont, color = HighVoltageCyan)
        }
    }
}
