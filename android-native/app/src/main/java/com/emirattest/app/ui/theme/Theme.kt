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

// Emirattest 2.0 Colorful Corporate Palette (Derived from emirattest.com Logo + Framer Daylight System)
val MidnightNavy = Color(0xFF0B1E3D)
val NavyElevated = Color(0xFF153462)
val NavySoft = Color(0xFF1E3A5F)
val FrostBg = Color(0xFFF3F8FE)
val SurfaceWhite = Color(0xFFFFFFFF)
val SoftBorder = Color(0xFFD9E6F4)
val InkPrimary = Color(0xFF0F2544)
val InkSecondary = Color(0xFF475569)
val InkMuted = Color(0xFF64748B)

// Vibrant Brand & Category Accents
val CeruleanBlue = Color(0xFF0481C4)
val CeruleanSoft = Color(0xFFE0F2FE)
val EmirattestTeal = Color(0xFF0B877D)
val TealSoft = Color(0xFFCCFBF1)
val CobaltBlue = Color(0xFF1D4ED8)
val CobaltSoft = Color(0xFFDBEAFE)
val CoralAction = Color(0xFFE11D48)
val CoralSoft = Color(0xFFFFE4E6)
val RoyalPurple = Color(0xFF4F46E5)
val PurpleSoft = Color(0xFFE0E7FF)
val AmberGold = Color(0xFFD97706)
val AmberSoft = Color(0xFFFEF3C7)
val EmeraldBright = Color(0xFF10B981)

private val EmirattestColorScheme = lightColorScheme(
    primary = CeruleanBlue,
    onPrimary = Color.White,
    secondary = EmirattestTeal,
    onSecondary = Color.White,
    tertiary = CobaltBlue,
    background = FrostBg,
    onBackground = InkPrimary,
    surface = SurfaceWhite,
    onSurface = InkPrimary,
    surfaceVariant = Color(0xFFEAF2FB),
    onSurfaceVariant = InkSecondary,
    outline = SoftBorder
)

val EmirattestTypography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 27.sp,
        lineHeight = 33.sp,
        letterSpacing = (-0.5).sp
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 21.sp,
        lineHeight = 27.sp,
        letterSpacing = (-0.3).sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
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
        fontSize = 14.5.sp,
        lineHeight = 21.sp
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
