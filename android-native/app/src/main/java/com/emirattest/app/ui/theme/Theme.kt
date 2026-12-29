package com.emirattest.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Signature Palette Matching Uploaded Reference UI + Emirattest Corporate Identity
val MidnightNavy = Color(0xFF181A33)
val NavyElevated = Color(0xFF25284A)
val NavySoft = Color(0xFF333863)
val FrostBg = Color(0xFFF5F7FC)
val SurfaceWhite = Color(0xFFFFFFFF)
val SoftBorder = Color(0xFFE4E9F5)
val InkPrimary = Color(0xFF181A33)
val InkSecondary = Color(0xFF646C88)
val InkMuted = Color(0xFF9198B2)

// Vibrant Reference Accents + Emirattest 4-Color Brand Accents
val CoralAction = Color(0xFFEC4E68)
val CoralSoft = Color(0xFFFCE7EB)
val EmirattestTeal = Color(0xFF0B877D)
val TealSoft = Color(0xFFE6F7F5)
val CobaltBlue = Color(0xFF1B4FD8)
val CobaltSoft = Color(0xFFEBF2FF)
val RoyalPurple = Color(0xFF7B4DFF)
val PurpleSoft = Color(0xFFF1EBFF)
val AmberGold = Color(0xFFF59E0B)
val AmberSoft = Color(0xFFFFF6E5)

private val EmirattestColorScheme = lightColorScheme(
    primary = CoralAction,
    onPrimary = Color.White,
    secondary = EmirattestTeal,
    onSecondary = Color.White,
    tertiary = CobaltBlue,
    background = FrostBg,
    onBackground = InkPrimary,
    surface = SurfaceWhite,
    onSurface = InkPrimary,
    surfaceVariant = Color(0xFFEDF1FA),
    onSurfaceVariant = InkSecondary,
    outline = SoftBorder
)

val EmirattestTypography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 28.sp,
        lineHeight = 34.sp,
        letterSpacing = (-0.5).sp
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 22.sp,
        lineHeight = 28.sp,
        letterSpacing = (-0.3).sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 18.sp,
        lineHeight = 24.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 15.sp,
        lineHeight = 20.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 15.sp,
        lineHeight = 22.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 13.5.sp,
        lineHeight = 19.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 12.sp,
        lineHeight = 16.sp
    )
)

@Composable
fun EmirattestTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = EmirattestColorScheme,
        typography = EmirattestTypography,
        content = content
    )
}
