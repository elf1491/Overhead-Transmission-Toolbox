package com.example.model

import kotlin.math.*

data class ConductorSpec(
    val codeWord: String,
    val type: String, // ACSR, ACSR/TW, ACSS, AAAC, AAC, ACCC, ACCR, OHGW, OPGW
    val sizeKcmil: Double,
    val strandingAlSt: String,
    val diameterInches: Double,
    val weightLbPerFt: Double,
    val ratedBreakingStrengthLbf: Double,
    val acResistance75cOhmPerMile: Double,
    val standardAmpacityAmps: Double,
    val maxOperatingTempC: Int = 75
) {
    val diameterMm: Double get() = diameterInches * 25.4
    val weightKgPerM: Double get() = weightLbPerFt * 1.48816
    val rbsKn: Double get() = ratedBreakingStrengthLbf * 0.00444822
    val acResistance75cOhmPerKm: Double get() = acResistance75cOhmPerMile / 1.60934
}

val CONDUCTOR_TYPES = listOf("All", "ACSR", "ACSR/TW", "ACSS", "AAAC", "AAC", "ACCC", "ACCR", "OHGW", "OPGW")

val STANDARD_CONDUCTORS = listOf(
    // --- Standard ACSR (ASTM B232) ---
    ConductorSpec("Hawk", "ACSR", 477.0, "26/7", 0.858, 0.655, 19500.0, 0.219, 659.0, 75),
    ConductorSpec("Drake", "ACSR", 795.0, "26/7", 1.108, 1.094, 31500.0, 0.139, 907.0, 75),
    ConductorSpec("Raven", "ACSR", 105.6, "6/1", 0.398, 0.145, 4380.0, 0.875, 240.0, 75),
    ConductorSpec("Pigeon", "ACSR", 167.8, "6/1", 0.502, 0.231, 6620.0, 0.556, 315.0, 75),
    ConductorSpec("Penguin", "ACSR", 211.6, "6/1", 0.563, 0.291, 8290.0, 0.442, 430.0, 75),
    ConductorSpec("Waxwing", "ACSR", 266.8, "18/1", 0.609, 0.289, 6880.0, 0.390, 449.0, 75),
    ConductorSpec("Partridge", "ACSR", 266.8, "26/7", 0.642, 0.367, 11300.0, 0.385, 475.0, 75),
    ConductorSpec("Ostrich", "ACSR", 300.0, "26/7", 0.680, 0.413, 12700.0, 0.342, 505.0, 75),
    ConductorSpec("Merlin", "ACSR", 336.4, "18/1", 0.684, 0.365, 8680.0, 0.309, 519.0, 75),
    ConductorSpec("Linnet", "ACSR", 336.4, "26/7", 0.720, 0.463, 14100.0, 0.306, 535.0, 75),
    ConductorSpec("Oriole", "ACSR", 336.4, "30/7", 0.741, 0.527, 17300.0, 0.304, 540.0, 75),
    ConductorSpec("Ibis", "ACSR", 397.5, "26/7", 0.783, 0.547, 16300.0, 0.260, 594.0, 75),
    ConductorSpec("Lark", "ACSR", 397.5, "30/7", 0.806, 0.623, 20300.0, 0.258, 598.0, 75),
    ConductorSpec("Flicker", "ACSR", 477.0, "24/7", 0.846, 0.615, 17200.0, 0.220, 652.0, 75),
    ConductorSpec("Hen", "ACSR", 477.0, "30/7", 0.883, 0.747, 23800.0, 0.217, 666.0, 75),
    ConductorSpec("Dove", "ACSR", 556.5, "26/7", 0.927, 0.766, 22600.0, 0.188, 726.0, 75),
    ConductorSpec("Eagle", "ACSR", 556.5, "30/7", 0.953, 0.872, 27800.0, 0.186, 734.0, 75),
    ConductorSpec("Rook", "ACSR", 636.0, "24/7", 0.977, 0.819, 22600.0, 0.175, 779.0, 75),
    ConductorSpec("Grosbeak", "ACSR", 636.0, "26/7", 0.990, 0.875, 25200.0, 0.174, 786.0, 75),
    ConductorSpec("Egret", "ACSR", 636.0, "30/19", 1.019, 0.988, 31500.0, 0.172, 795.0, 75),
    ConductorSpec("Starling", "ACSR", 715.5, "26/7", 1.051, 0.985, 28400.0, 0.155, 848.0, 75),
    ConductorSpec("Tern", "ACSR", 795.0, "45/7", 1.063, 0.896, 22100.0, 0.142, 887.0, 75),
    ConductorSpec("Condor", "ACSR", 795.0, "54/7", 1.092, 1.024, 28200.0, 0.140, 899.0, 75),
    ConductorSpec("Mallard", "ACSR", 795.0, "30/19", 1.140, 1.235, 38400.0, 0.138, 918.0, 75),
    ConductorSpec("Ruddy", "ACSR", 900.0, "45/7", 1.131, 1.015, 24400.0, 0.126, 959.0, 75),
    ConductorSpec("Rail", "ACSR", 954.0, "45/7", 1.165, 1.075, 26300.0, 0.120, 990.0, 75),
    ConductorSpec("Cardinal", "ACSR", 954.0, "54/7", 1.196, 1.226, 33800.0, 0.117, 1014.0, 75),
    ConductorSpec("Ortolan", "ACSR", 1033.5, "45/7", 1.212, 1.165, 27700.0, 0.111, 1042.0, 75),
    ConductorSpec("Curlew", "ACSR", 1033.5, "54/7", 1.246, 1.328, 36300.0, 0.108, 1063.0, 75),
    ConductorSpec("Bluejay", "ACSR", 1113.0, "45/7", 1.259, 1.254, 30700.0, 0.103, 1109.0, 75),
    ConductorSpec("Finch", "ACSR", 1113.0, "54/19", 1.293, 1.431, 39100.0, 0.102, 1115.0, 75),
    ConductorSpec("Bunting", "ACSR", 1192.5, "45/7", 1.302, 1.344, 32000.0, 0.097, 1160.0, 75),
    ConductorSpec("Grackle", "ACSR", 1192.5, "54/19", 1.338, 1.533, 41900.0, 0.096, 1168.0, 75),
    ConductorSpec("Bittern", "ACSR", 1272.0, "45/7", 1.345, 1.434, 34100.0, 0.091, 1205.0, 75),
    ConductorSpec("Pheasant", "ACSR", 1272.0, "54/19", 1.382, 1.635, 43600.0, 0.090, 1210.0, 75),
    ConductorSpec("Bobolink", "ACSR", 1431.0, "45/7", 1.427, 1.613, 38300.0, 0.082, 1298.0, 75),
    ConductorSpec("Plover", "ACSR", 1431.0, "54/19", 1.465, 1.840, 49100.0, 0.081, 1308.0, 75),
    ConductorSpec("Lapwing", "ACSR", 1590.0, "45/7", 1.504, 1.792, 42200.0, 0.075, 1380.0, 75),
    ConductorSpec("Falcon", "ACSR", 1590.0, "54/19", 1.545, 2.044, 54500.0, 0.074, 1385.0, 75),
    ConductorSpec("Chukar", "ACSR", 1780.0, "84/19", 1.602, 2.074, 51000.0, 0.068, 1465.0, 75),
    ConductorSpec("Bluebird", "ACSR", 2156.0, "84/19", 1.762, 2.511, 60300.0, 0.058, 1623.0, 75),
    ConductorSpec("Thrasher", "ACSR", 2312.0, "76/19", 1.802, 2.526, 56700.0, 0.055, 1685.0, 75),

    // --- Trapezoidal Wire ACSR/TW (ASTM B779) ---
    ConductorSpec("Suwannee (795 TW)", "ACSR/TW", 795.0, "20/7 TW", 0.993, 1.094, 31500.0, 0.138, 915.0, 75),
    ConductorSpec("Calumet (954 TW)", "ACSR/TW", 954.0, "32/7 TW", 1.084, 1.229, 33500.0, 0.116, 1020.0, 75),
    ConductorSpec("Catawba (1272 TW)", "ACSR/TW", 1272.0, "39/19 TW", 1.245, 1.635, 43600.0, 0.089, 1220.0, 75),
    ConductorSpec("Yukon (1590 TW)", "ACSR/TW", 1590.0, "36/7 TW", 1.380, 1.792, 42200.0, 0.074, 1390.0, 75),

    // --- Aluminum Conductor Steel Supported ACSS (ASTM B856) ---
    ConductorSpec("Hawk/ACSS", "ACSS", 477.0, "26/7", 0.858, 0.655, 19500.0, 0.219, 1080.0, 200),
    ConductorSpec("Grosbeak/ACSS", "ACSS", 636.0, "26/7", 0.990, 0.875, 25200.0, 0.174, 1270.0, 200),
    ConductorSpec("Drake/ACSS", "ACSS", 795.0, "26/7", 1.108, 1.094, 31500.0, 0.139, 1420.0, 200),
    ConductorSpec("Cardinal/ACSS", "ACSS", 954.0, "54/7", 1.196, 1.226, 33800.0, 0.117, 1590.0, 200),
    ConductorSpec("Bittern/ACSS", "ACSS", 1272.0, "45/7", 1.345, 1.434, 34100.0, 0.091, 1890.0, 200),
    ConductorSpec("Falcon/ACSS", "ACSS", 1590.0, "54/19", 1.545, 2.044, 54500.0, 0.074, 2190.0, 200),

    // --- All-Aluminum Alloy Conductor AAAC 6201 (ASTM B399) ---
    ConductorSpec("Darien", "AAAC", 559.5, "19", 0.858, 0.524, 18800.0, 0.194, 650.0, 75),
    ConductorSpec("Flint", "AAAC", 740.8, "37", 0.991, 0.693, 24400.0, 0.148, 780.0, 75),
    ConductorSpec("Greeley", "AAAC", 927.2, "37", 1.108, 0.868, 28200.0, 0.119, 930.0, 75),
    ConductorSpec("Notrees", "AAAC", 1233.6, "61", 1.279, 1.155, 39600.0, 0.092, 1110.0, 75),

    // --- All-Aluminum Conductor AAC 1350 (ASTM B231) ---
    ConductorSpec("Arbutus", "AAC", 795.0, "37", 1.026, 0.746, 13900.0, 0.142, 875.0, 75),
    ConductorSpec("Magnolia", "AAC", 954.0, "37", 1.124, 0.895, 16400.0, 0.120, 975.0, 75),
    ConductorSpec("Narcissus", "AAC", 1272.0, "61", 1.300, 1.193, 22000.0, 0.092, 1165.0, 75),

    // --- HTLS Carbon Composite Core ACCC (ASTM B987) ---
    ConductorSpec("Drake/ACCC", "ACCC", 1020.0, "TW Composite", 1.108, 0.990, 41100.0, 0.106, 1790.0, 180),
    ConductorSpec("Cardinal/ACCC", "ACCC", 1222.0, "TW Composite", 1.196, 1.186, 42400.0, 0.089, 1980.0, 180),

    // --- HTLS Metal Matrix Composite Core ACCR ---
    ConductorSpec("Drake/ACCR", "ACCR", 795.0, "26/7 MMC", 1.108, 0.930, 31400.0, 0.141, 1640.0, 210),

    // --- Overhead Ground Wires (OHGW) & Optical Ground Wires (OPGW) ---
    ConductorSpec("3/8\" EHS Steel", "OHGW", 0.0, "7-Strand", 0.360, 0.273, 15400.0, 5.800, 120.0, 75),
    ConductorSpec("7/16\" EHS Steel", "OHGW", 0.0, "7-Strand", 0.435, 0.399, 20800.0, 4.100, 150.0, 75),
    ConductorSpec("7 No. 8 Alumoweld", "OHGW", 0.0, "7-Strand AW", 0.385, 0.262, 15930.0, 1.410, 195.0, 75),
    ConductorSpec("OPGW 48-Fiber", "OPGW", 0.0, "Alumoweld", 0.546, 0.425, 18500.0, 0.920, 260.0, 75),
    ConductorSpec("OPGW 96-Fiber HD", "OPGW", 0.0, "Al/AW Dual", 0.642, 0.565, 24200.0, 0.610, 340.0, 75)
)

data class AeolianDamperResult(
    val strouhalFrequencyHz: Double,
    val wavelengthMeters: Double,
    val halfLoopLengthMeters: Double,
    val recommendedDamperDistanceMeters: Double,
    val recommendedDamperDistanceInches: Double,
    val cigreEverydayTensionLimitPassed: Boolean,
    val recommendation: String
)

data class InsulatorCreepageResult(
    val requiredTotalCreepageMm: Double,
    val numberOfStandardDiscs: Int,
    val polymerStringLengthMeters: Double,
    val mechanicalSafetyFactor: Double,
    val mechanicalVerdict: String
)

data class LineImpedanceSilResult(
    val resistanceOhmPerMile: Double,
    val inductiveReactanceOhmPerMile: Double,
    val capacitiveSusceptanceMicroSPerMile: Double,
    val surgeImpedanceZcOhms: Double,
    val surgeImpedanceLoadingMw: Double,
    val lineChargingMvar: Double,
    val voltageDropPercent: Double,
    val activePowerLossMw: Double,
    val loadingStatus: String,
    val isVoltageDropAcceptable: Boolean
)

object ConductorHardwareEngine {

    /**
     * Aeolian Vibration & Stockbridge Damper Placement (IEEE Std 664 & CIGRE SC22)
     * Strouhal: f = (St * V) / d
     * Damper position: x = 0.8 * (lambda / 2)
     */
    fun calculateVibrationAndDamper(
        conductorDiameterMm: Double = 28.14, // Drake mm
        conductorWeightKgPerM: Double = 1.628,
        everydayTensionKn: Double = 28.0, // everyday tension
        rbsKn: Double = 140.1, // RTS in kN
        windSpeedMPerS: Double = 3.5 // typical laminar wind 1 to 7 m/s
    ): AeolianDamperResult {
        val dMeters = conductorDiameterMm / 1000.0
        val strouhal = 0.185 // typical for stranded conductor
        val frequency = (strouhal * windSpeedMPerS) / dMeters

        // Wave velocity V_w = sqrt(T / m)
        val tensionNewtons = everydayTensionKn * 1000.0
        val waveVelocity = sqrt(tensionNewtons / conductorWeightKgPerM)

        val wavelength = waveVelocity / max(1.0, frequency)
        val halfLoop = wavelength / 2.0

        // Recommended damper distance from clamp mouth: 0.8 * halfLoop
        val damperDistM = 0.8 * halfLoop
        val damperDistInches = damperDistM * 39.3701

        val everydayPct = (everydayTensionKn / rbsKn) * 100.0
        val cigrePassed = everydayPct <= 18.0 // CIGRE safe limit without dampers is ~18% RTS

        val rec = when {
            everydayPct > 22.0 -> "High Tension Hazard: Everyday tension (${String.format("%.1f", everydayPct)}% RTS) exceeds 22%. Install dual Stockbridge dampers per span end to prevent fatigue strand breakage."
            everydayPct > 18.0 -> "Vibration Mitigation Required: Everyday tension exceeds 18% RTS CIGRE un-damped limit. One Stockbridge damper required at each span end."
            else -> "Low Vibration Risk: Conductor self-damping adequate under standard terrain."
        }

        return AeolianDamperResult(
            strouhalFrequencyHz = frequency,
            wavelengthMeters = wavelength,
            halfLoopLengthMeters = halfLoop,
            recommendedDamperDistanceMeters = damperDistM,
            recommendedDamperDistanceInches = damperDistInches,
            cigreEverydayTensionLimitPassed = cigrePassed,
            recommendation = rec
        )
    }

    /**
     * Insulator String Sizing & Creepage per IEC 60815
     */
    fun calculateInsulatorString(
        lineVoltageKvLtoL: Double = 230.0,
        pollutionLevel: String = "Heavy (25 mm/kV)", // Light 16, Medium 20, Heavy 25, Very Heavy 31
        insulatorMeRatingLbs: Double = 30000.0, // ANSI Class 52-5
        appliedWorkingLoadLbs: Double = 8500.0
    ): InsulatorCreepageResult {
        val specificCreepageMmPerKv = when {
            pollutionLevel.contains("16") || pollutionLevel.contains("Light") -> 16.0
            pollutionLevel.contains("20") || pollutionLevel.contains("Medium") -> 20.0
            pollutionLevel.contains("25") || pollutionLevel.contains("Heavy") -> 25.0
            else -> 31.0
        }

        // Required creepage = Specific creepage * max line-to-line operating voltage
        val maxOperatingVoltage = lineVoltageKvLtoL * 1.05
        val requiredTotalCreepage = specificCreepageMmPerKv * maxOperatingVoltage

        // Standard ANSI 52-3/5 disc provides ~292 mm (11.5") creepage and 146 mm (5.75") spacing
        val standardDiscCreepage = 292.0
        val numDiscs = ceil(requiredTotalCreepage / standardDiscCreepage).toInt()

        val polymerLengthM = (numDiscs * 146.0) / 1000.0

        val sf = if (appliedWorkingLoadLbs > 0) insulatorMeRatingLbs / appliedWorkingLoadLbs else 5.0
        val verdict = if (sf >= 2.5) {
            "PASS: Mechanical Safety Factor (${String.format("%.2f", sf)}) meets standard 2.5:1 requirement."
        } else {
            "INSUFFICIENT: Safety Factor (${String.format("%.2f", sf)}) is below 2.5:1 under working load."
        }

        return InsulatorCreepageResult(
            requiredTotalCreepageMm = requiredTotalCreepage,
            numberOfStandardDiscs = max(3, numDiscs),
            polymerStringLengthMeters = polymerLengthM,
            mechanicalSafetyFactor = sf,
            mechanicalVerdict = verdict
        )
    }

    /**
     * 3-Phase Overhead Line Impedance, Charging MVAR, Voltage Drop & Surge Impedance Loading (SIL)
     * Per EPRI Transmission Line Reference Book (Red Book) & IEEE Std 738 / 1313.
     */
    fun calculateLineImpedanceAndSil(
        voltageKv: Double = 230.0,
        conductorDiameterIn: Double = 1.108,
        resistance75cOhmPerMile: Double = 0.139,
        bundleCount: Int = 1,
        bundleSpacingIn: Double = 18.0,
        gmdFeet: Double = 22.0,
        lineLengthMiles: Double = 40.0,
        loadMva: Double = 200.0,
        powerFactor: Double = 0.95
    ): LineImpedanceSilResult {
        val n = bundleCount.coerceIn(1, 4)
        val radiusFt = max(0.005, (conductorDiameterIn / 2.0) / 12.0)
        // Standard ACSR 26/7 or 54/7 GMR ≈ 0.809 * radius
        val gmrSingleFt = 0.809 * radiusFt
        val spacingFt = max(0.5, bundleSpacingIn / 12.0)

        val dSl = when (n) {
            1 -> gmrSingleFt
            2 -> sqrt(gmrSingleFt * spacingFt)
            3 -> (gmrSingleFt * spacingFt.pow(2)).pow(1.0 / 3.0)
            else -> 1.091 * (gmrSingleFt * spacingFt.pow(3)).pow(0.25)
        }

        val dSc = when (n) {
            1 -> radiusFt
            2 -> sqrt(radiusFt * spacingFt)
            3 -> (radiusFt * spacingFt.pow(2)).pow(1.0 / 3.0)
            else -> 1.091 * (radiusFt * spacingFt.pow(3)).pow(0.25)
        }

        val safeGmd = max(gmdFeet, max(dSl, dSc) * 2.0)
        val lnL = ln(safeGmd / dSl)
        val lnC = ln(safeGmd / dSc)

        // 60 Hz positive-sequence line parameters
        val rEq = resistance75cOhmPerMile / n
        val xL = 0.12134 * lnL // ohm/mile
        val bC = 33.753 / lnC // microSiemens/mile (uS/mi)

        // Characteristic (Surge) Impedance Zc = sqrt(L / C) ≈ 59.96 * sqrt(lnL * lnC)
        val zc = 59.958 * sqrt(lnL * lnC)
        val silMw = (voltageKv * voltageKv) / zc

        // Shunt capacitive charging MVAR = V_kV^2 * (bC * 1e-6) * length
        val chargingMvar = voltageKv * voltageKv * (bC * 1e-6) * lineLengthMiles

        // Line current and approximate voltage drop / active losses
        val pf = powerFactor.coerceIn(0.5, 1.0)
        val sinPhi = sqrt(max(0.0, 1.0 - pf * pf))
        val lineCurrentA = if (voltageKv > 0) (loadMva * 1000.0) / (sqrt(3.0) * voltageKv) else 0.0
        val totalR = rEq * lineLengthMiles
        val totalX = xL * lineLengthMiles
        val vDropVoltsPh = lineCurrentA * (totalR * pf + totalX * sinPhi)
        val vPhVolts = (voltageKv * 1000.0) / sqrt(3.0)
        val vDropPct = if (vPhVolts > 0) (vDropVoltsPh / vPhVolts) * 100.0 else 0.0
        val powerLossMw = (3.0 * lineCurrentA * lineCurrentA * totalR) / 1_000_000.0

        val silRatio = if (silMw > 0) (loadMva * pf) / silMw else 0.0
        val status = when {
            vDropPct > 5.0 -> "HIGH VOLTAGE DROP (${String.format("%.1f", vDropPct)}%): Exceeds typical 5% steady-state limit. Consider bundling or shunt/series compensation."
            silRatio > 1.5 -> "HEAVY INDUCTIVE LOADING (${String.format("%.2f", silRatio)}× SIL): Line absorbs net MVAR; verify voltage stability."
            silRatio < 0.7 -> "LIGHT / CAPACITIVE LOADING (${String.format("%.2f", silRatio)}× SIL): Line generates net charging MVAR (Ferranti voltage rise risk)."
            else -> "BALANCED LOADING (${String.format("%.2f", silRatio)}× SIL): Near Surge Impedance Loading with flat voltage profile."
        }

        return LineImpedanceSilResult(
            resistanceOhmPerMile = rEq,
            inductiveReactanceOhmPerMile = xL,
            capacitiveSusceptanceMicroSPerMile = bC,
            surgeImpedanceZcOhms = zc,
            surgeImpedanceLoadingMw = silMw,
            lineChargingMvar = chargingMvar,
            voltageDropPercent = vDropPct,
            activePowerLossMw = powerLossMw,
            loadingStatus = status,
            isVoltageDropAcceptable = vDropPct <= 5.0
        )
    }
}
