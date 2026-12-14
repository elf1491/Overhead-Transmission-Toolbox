package com.example.model

import kotlin.math.*

data class StringingBlockResult(
    val minSheaveRootDiameterInches: Double,
    val horizontalAngleLoadLbf: Double,
    val verticalLoadLbf: Double,
    val resultantBlockLoadLbf: Double,
    val factoredBlockLoadLbf: Double, // IEEE 524 impact factor 1.5x or 2.0x
    val safetyFactorOnSwl: Double,
    val isUpliftWarning: Boolean,
    val isSwlAdequate: Boolean,
    val advisory: String
)

data class GuyAnchorResult(
    val guyAngleFromHorizontalDeg: Double,
    val guyLengthFt: Double,
    val unfactoredGuyTensionLbf: Double,
    val factoredGuyTensionGradeBLbf: Double,
    val poleAxialCompressionLbf: Double,
    val recommendedStrand: String,
    val strandRbsLbf: Double,
    val guyStrengthUtilizationPct: Double,
    val isDesignPassed: Boolean,
    val advisory: String
)

enum class PierSoilType(val label: String) {
    COHESIVE_CLAY("Cohesive Clay (Undrained Shear s_u)"),
    GRANULAR_SAND("Cohesionless Sand (Friction Angle φ)")
}

data class DrilledPierResult(
    val soilType: PierSoilType,
    val ultimateLateralShearKips: Double,
    val ultimateOverturningMomentFtKips: Double,
    val demandCapacityRatio: Double,
    val safetyFactor: Double,
    val minRecommendedDepthFt: Double,
    val isDesignAdequate: Boolean,
    val advisory: String
)

object ConstructionEngine {

    /**
     * Pulling & Stringing Block Load Calculator (IEEE Std 524-2016)
     * Evaluates minimum sheave root diameter (20d standard / 14d tangent),
     * resultant vector load from horizontal line angle & vertical breakover angle,
     * and traveler Safe Working Load (SWL) safety factor.
     */
    fun calculateStringingBlockLoad(
        conductorDiameterInches: Double = 1.108,
        conductorWeightLbPerFt: Double = 1.094,
        stringingTensionLbf: Double = 6000.0,
        lineDeflectionAngleDeg: Double = 15.0,
        verticalBreakoverDeg: Double = 10.0, // positive = downward breakover, negative = uplift
        weightSpanFt: Double = 800.0,
        blockSwlLbf: Double = 15000.0,
        isEndOrHeavyAngleBlock: Boolean = true
    ): StringingBlockResult {
        val d = max(0.25, conductorDiameterInches)
        // IEEE Std 524 Section 9: 20*d for pulling/angle/HTLS blocks, 14*d for minor tangent travelers
        val minSheaveDiam = if (isEndOrHeavyAngleBlock || abs(lineDeflectionAngleDeg) > 10.0) {
            20.0 * d
        } else {
            14.0 * d
        }

        // Horizontal transverse component due to line angle: 2 * T * sin(theta/2)
        val horizAngleLoad = 2.0 * stringingTensionLbf * sin(Math.toRadians(abs(lineDeflectionAngleDeg) / 2.0))

        // Vertical load from weight span + vertical breakover angle of conductor through sheave
        val verticalBreakoverLoad = 2.0 * stringingTensionLbf * sin(Math.toRadians(verticalBreakoverDeg / 2.0))
        val deadWeightLoad = conductorWeightLbPerFt * weightSpanFt
        val totalVerticalLoad = deadWeightLoad + verticalBreakoverLoad

        val resultant = sqrt(horizAngleLoad.pow(2) + totalVerticalLoad.pow(2))
        // IEEE 524 dynamic pulling impact factor (1.5x standard)
        val factoredLoad = resultant * 1.5
        val sf = if (resultant > 0) blockSwlLbf / resultant else 10.0
        val isUplift = totalVerticalLoad < 0.0
        val swlAdequate = blockSwlLbf >= factoredLoad

        val advisory = when {
            isUplift -> "UPLIFT HAZARD: Net upward vertical load (${totalVerticalLoad.toInt()} lbf). Use hold-down blocks or tie-down rigging to prevent conductor jump-out."
            !swlAdequate -> "EXCEEDS BLOCK SWL: Factored stringing load (${factoredLoad.toInt()} lbf) exceeds traveler SWL (${blockSwlLbf.toInt()} lbf). Upgrade block rating or reduce tension."
            abs(lineDeflectionAngleDeg) > 30.0 -> "HEAVY ANGLE RIGGING: Use double/tandem stringing blocks (min ${String.format("%.1f", minSheaveDiam)}\" root dia) to prevent conductor birdcaging."
            else -> "PASS: Traveler SWL adequate (SF = ${String.format("%.2f", sf)}:1). Minimum root sheave diameter ${String.format("%.1f", minSheaveDiam)}\" per IEEE Std 524."
        }

        return StringingBlockResult(
            minSheaveRootDiameterInches = minSheaveDiam,
            horizontalAngleLoadLbf = horizAngleLoad,
            verticalLoadLbf = totalVerticalLoad,
            resultantBlockLoadLbf = resultant,
            factoredBlockLoadLbf = factoredLoad,
            safetyFactorOnSwl = sf,
            isUpliftWarning = isUplift,
            isSwlAdequate = swlAdequate,
            advisory = advisory
        )
    }

    /**
     * Guy Wire Tension & Anchor Sizing (NESC Grade B Table 253-1 / RUS Bulletin 1724E-200)
     */
    fun calculateGuyAnchor(
        horizontalLoadLbf: Double = 12000.0,
        attachmentHeightFt: Double = 55.0,
        anchorLeadFt: Double = 35.0,
        overloadFactor: Double = 1.65, // NESC Grade B transverse tension overload factor
        numberOfGuys: Int = 1
    ): GuyAnchorResult {
        val h = max(5.0, attachmentHeightFt)
        val lead = max(5.0, anchorLeadFt)
        val guys = numberOfGuys.coerceIn(1, 4)

        val angleRad = atan2(h, lead)
        val angleDeg = Math.toDegrees(angleRad)
        val guyLen = sqrt(h * h + lead * lead)

        // Tension per guy = (Horizontal Load / guys) / cos(angle)
        val unfactoredTension = (horizontalLoadLbf / guys) / max(0.1, cos(angleRad))
        val factoredTension = unfactoredTension * overloadFactor
        // Vertical axial down-thrust transferred into pole from all guys
        val axialThrust = (unfactoredTension * guys) * sin(angleRad)

        // Standard EHS Galvanized Steel Guy Strands (ASTM A475) with 0.90 NESC strength factor
        val strandCatalog = listOf(
            Triple("3/8\" 7-Strand EHS Steel", 15400.0, 13860.0),
            Triple("7/16\" 7-Strand EHS Steel", 20800.0, 18720.0),
            Triple("1/2\" 7-Strand EHS Steel", 26900.0, 24210.0),
            Triple("9/16\" 7-Strand EHS Steel", 35000.0, 31500.0),
            Triple("5/8\" 19-Strand EHS Steel", 42400.0, 38160.0)
        )
        val chosen = strandCatalog.firstOrNull { it.third >= factoredTension } ?: strandCatalog.last()
        val utilizationPct = (factoredTension / chosen.third) * 100.0
        val passed = utilizationPct <= 100.0 && angleDeg <= 60.0

        val advisory = when {
            utilizationPct > 100.0 -> "OVERLOADED STRAND: Factored tension (${factoredTension.toInt()} lbf/guy) exceeds even 5/8\" EHS capacity (${chosen.third.toInt()} lbf). Add parallel guys or increase anchor lead."
            angleDeg > 60.0 -> "STEEP GUY ANGLE (${String.format("%.1f", angleDeg)}°): Lead-to-height ratio < 0.58 creates excessive pole buckling thrust (${axialThrust.toInt()} lbf). Extend anchor lead or use sidewalk guy strut."
            else -> "PASS: Use $guys × ${chosen.first} (NESC 0.90φ = ${chosen.third.toInt()} lbf, ${String.format("%.1f", utilizationPct)}% utilized). Verify pole buckling under ${axialThrust.toInt()} lbf down-thrust."
        }

        return GuyAnchorResult(
            guyAngleFromHorizontalDeg = angleDeg,
            guyLengthFt = guyLen,
            unfactoredGuyTensionLbf = unfactoredTension,
            factoredGuyTensionGradeBLbf = factoredTension,
            poleAxialCompressionLbf = axialThrust,
            recommendedStrand = chosen.first,
            strandRbsLbf = chosen.second,
            guyStrengthUtilizationPct = utilizationPct,
            isDesignPassed = passed,
            advisory = advisory
        )
    }

    /**
     * Drilled Pier / Caisson Lateral Capacity (Broms Method — IEEE Std 691 / ASCE 113)
     * Evaluates short rigid free-head drilled shaft capacity in cohesive clay or granular sand.
     */
    fun calculateDrilledPier(
        soilType: PierSoilType = PierSoilType.COHESIVE_CLAY,
        shaftDiameterFt: Double = 5.0,
        embedmentDepthFt: Double = 18.0,
        appliedMomentFtKips: Double = 900.0,
        appliedShearKips: Double = 25.0,
        clayUndrainedShearPsf: Double = 1500.0, // s_u (psf)
        sandFrictionAngleDeg: Double = 34.0,     // phi (deg)
        soilUnitWeightPcf: Double = 115.0        // gamma (pcf)
    ): DrilledPierResult {
        val b = max(1.5, shaftDiameterFt)
        val l = max(4.0, embedmentDepthFt)
        val vApplied = max(0.1, appliedShearKips)
        val mApplied = max(0.0, appliedMomentFtKips)
        // Effective load eccentricity e = M / V
        val e = mApplied / vApplied

        val ultimateShearKips: Double
        val ultimateMomentFtKips: Double

        if (soilType == PierSoilType.COHESIVE_CLAY) {
            // Broms Cohesive Soil (neglect top 1.5*B soil resistance)
            val cuKsf = max(0.2, clayUndrainedShearPsf / 1000.0)
            val z0 = 1.5 * b
            val effectiveL = max(1.0, l - z0)
            // Solve Broms equilibrium for free-head rigid shaft:
            // H_u = 9 * cu * B * f, M_max = H_u * (e + z0 + 0.5*f) = 2.25 * cu * B * g^2, where f + g = effectiveL
            // Simplified exact quadratic ratio:
            val coeff = 9.0 * cuKsf * b
            // Iterate g to satisfy f + g = effectiveL and H_u*(e + z0 + 0.5*f) = 2.25*cu*B*g^2
            var low = 0.0
            var high = effectiveL
            repeat(30) {
                val mid = (low + high) / 2.0
                val g = effectiveL - mid
                val lhs = mid * (e + z0 + 0.5 * mid)
                val rhs = 0.25 * g * g
                if (lhs < rhs) low = mid else high = mid
            }
            val f = (low + high) / 2.0
            ultimateShearKips = coeff * f
            ultimateMomentFtKips = ultimateShearKips * e
        } else {
            // Broms Cohesionless Sand: K_p = tan^2(45 + phi/2)
            // H_u = (0.5 * gamma * B * L^3 * K_p) / (e + L)
            val phiRad = Math.toRadians(sandFrictionAngleDeg.coerceIn(22.0, 45.0))
            val kp = tan(PI / 4.0 + phiRad / 2.0).pow(2)
            val gammaKcf = max(0.06, soilUnitWeightPcf / 1000.0)
            ultimateShearKips = (0.5 * gammaKcf * b * l.pow(3) * kp) / (e + l)
            ultimateMomentFtKips = ultimateShearKips * e
        }

        val sf = if (vApplied > 0) ultimateShearKips / vApplied else 10.0
        val dcr = if (ultimateShearKips > 0) vApplied / ultimateShearKips else 99.0
        // Recommend embedment depth achieving SF >= 2.0
        val minDepth = if (sf >= 2.0) l else ceil(l * (2.0 / max(0.2, sf)).pow(0.45))
        val adequate = sf >= 2.0

        val advisory = when {
            sf < 1.5 -> "INSUFFICIENT EMBEDMENT (SF = ${String.format("%.2f", sf)}): Pier fails IEEE 691 overturning criteria. Increase depth to ≥ ${minDepth.toInt()} ft or enlarge shaft diameter."
            sf < 2.0 -> "MARGINAL CAPACITY (SF = ${String.format("%.2f", sf)}): Below typical 2.0 utility safety factor. Consider extending depth to ${minDepth.toInt()} ft."
            else -> "PASS: Drilled pier lateral capacity meets IEEE Std 691 / Broms criteria (SF = ${String.format("%.2f", sf)}:1, DCR = ${String.format("%.2f", dcr)})."
        }

        return DrilledPierResult(
            soilType = soilType,
            ultimateLateralShearKips = ultimateShearKips,
            ultimateOverturningMomentFtKips = ultimateMomentFtKips,
            demandCapacityRatio = dcr,
            safetyFactor = sf,
            minRecommendedDepthFt = minDepth,
            isDesignAdequate = adequate,
            advisory = advisory
        )
    }
}
