package com.example.ui.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext

private val DarkColorScheme =
  darkColorScheme(
    primary = EpriBlue,
    onPrimary = Color.White,
    primaryContainer = EpriBlueDark,
    onPrimaryContainer = Color.White,
    secondary = EpriTeal,
    onSecondary = Color.Black,
    secondaryContainer = Color(0xFF004D48),
    onSecondaryContainer = Color.White,
    tertiary = EpriAmber,
    onTertiary = Color.Black,
    background = EpriDarkBg,
    onBackground = Color(0xFFF1F5F9),
    surface = EpriSurface,
    onSurface = Color(0xFFF1F5F9),
    surfaceVariant = EpriSurfaceVariant,
    onSurfaceVariant = Color(0xFFCBD5E1),
    outline = EpriOutline,
    outlineVariant = EpriOutlineVariant,
    error = SafetyRed,
    onError = Color.White
  )

private val LightColorScheme =
  lightColorScheme(
    primary = EpriBlueDark,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFD6EEFC),
    onPrimaryContainer = Color(0xFF003660),
    secondary = Color(0xFF007A74),
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFD1F5F2),
    onSecondaryContainer = Color(0xFF003D39),
    tertiary = EpriAmberDark,
    onTertiary = Color.White,
    background = Color(0xFFF4F7FB),
    onBackground = Color(0xFF0B1C34),
    surface = Color(0xFFFFFFFF),
    onSurface = Color(0xFF0B1C34),
    surfaceVariant = Color(0xFFE5EDF5),
    onSurfaceVariant = Color(0xFF334E68),
    outline = Color(0xFF627D98),
    outlineVariant = Color(0xFFCBD7E6),
    error = Color(0xFFC81E1E),
    onError = Color.White
  )

@Composable
fun MyApplicationTheme(
  darkTheme: Boolean = true, // Default to EPRI dark mode; supports Field Daylight (light) mode
  dynamicColor: Boolean = false,
  content: @Composable () -> Unit,
) {
  val colorScheme =
    when {
      dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
        val context = LocalContext.current
        if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
      }
      darkTheme -> DarkColorScheme
      else -> LightColorScheme
    }

  MaterialTheme(colorScheme = colorScheme, typography = Typography, content = content)
}
