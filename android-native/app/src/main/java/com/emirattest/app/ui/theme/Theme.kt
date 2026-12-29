package com.emirattest.app.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R

// ============================================================================
// emirattest.com Unified Design System — 100% Token Parity with Web CSS
// ============================================================================
val MidnightNavy = Color(0xFF0F2544)
val MidnightNavyDeep = Color(0xFF0B1E3D)
val NavyElevated = Color(0xFF163664)
val NavySoft = Color(0xFF1E3A5F)
val FrostBg = Color(0xFFF3F8FE)
val SurfaceWhite = Color(0xFFFFFFFF)
val SoftBorder = Color(0xFFD8E6F3)
val InkPrimary = Color(0xFF0F2544)
val InkSecondary = Color(0xFF475569)
val InkMuted = Color(0xFF64748B)

// Unified Corporate Brand Palette (Matches web/src/styles.css & ui21st.css)
val CeruleanBlue = Color(0xFF0481C4)
val CeruleanSoft = Color(0xFFF0F9FF)
val EmirattestTeal = Color(0xFF0B877D)
val EmirattestTealDark = Color(0xFF086961)
val TealSoft = Color(0xFFECFEFC)
val CobaltBlue = Color(0xFF1B4FD8)
val CobaltSoft = Color(0xFFEFF6FF)
val CoralAction = Color(0xFFB91C1C) // Strictly semantic danger/error & civil badge
val CoralSoft = Color(0xFFFEF2F2)
val RoyalPurple = Color(0xFF4F46E5)
val PurpleSoft = Color(0xFFEEF2FF)
val AmberGold = Color(0xFFD97706)
val AmberSoft = Color(0xFFFFFBEB)
val EmeraldBright = Color(0xFF2DD4BF)

// Exact Same Fonts as emirattest.com Web (Bricolage Grotesque + Hanken Grotesk + JetBrains Mono)
val BricolageGrotesqueFamily = FontFamily(
    Font(R.font.bricolage_grotesque_600, FontWeight.SemiBold),
    Font(R.font.bricolage_grotesque_700, FontWeight.Bold),
    Font(R.font.bricolage_grotesque_800, FontWeight.ExtraBold)
)

val HankenGroteskFamily = FontFamily(
    Font(R.font.hanken_grotesk_400, FontWeight.Normal),
    Font(R.font.hanken_grotesk_500, FontWeight.Medium),
    Font(R.font.hanken_grotesk_600, FontWeight.SemiBold),
    Font(R.font.hanken_grotesk_700, FontWeight.Bold),
    Font(R.font.hanken_grotesk_800, FontWeight.ExtraBold)
)

val JetBrainsMonoFamily = FontFamily(
    Font(R.font.jetbrains_mono_500, FontWeight.Medium),
    Font(R.font.jetbrains_mono_600, FontWeight.SemiBold)
)

// Unified Radii (10dp sm / 12dp buttons & inputs / 16dp cards — exact 1:1 match with web)
val ButtonRadius = 12.dp
val CardRadius = 16.dp
val ChipRadius = 10.dp

val EmirattestShapes = Shapes(
    small = RoundedCornerShape(10.dp),
    medium = RoundedCornerShape(12.dp),
    large = RoundedCornerShape(16.dp),
    extraLarge = RoundedCornerShape(20.dp)
)

private val EmirattestColorScheme = lightColorScheme(
    primary = EmirattestTeal,
    onPrimary = Color.White,
    secondary = CeruleanBlue,
    onSecondary = Color.White,
    tertiary = MidnightNavy,
    onTertiary = Color.White,
    background = FrostBg,
    onBackground = InkPrimary,
    surface = SurfaceWhite,
    onSurface = InkPrimary,
    surfaceVariant = Color(0xFFEAF2FB),
    onSurfaceVariant = InkSecondary,
    outline = SoftBorder,
    error = CoralAction,
    onError = Color.White
)

val EmirattestTypography = Typography(
    displaySmall = TextStyle(
        fontFamily = BricolageGrotesqueFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 28.sp,
        lineHeight = 33.sp,
        letterSpacing = (-0.6).sp
    ),
    headlineLarge = TextStyle(
        fontFamily = BricolageGrotesqueFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 25.sp,
        lineHeight = 30.sp,
        letterSpacing = (-0.5).sp
    ),
    headlineMedium = TextStyle(
        fontFamily = BricolageGrotesqueFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 20.sp,
        lineHeight = 26.sp,
        letterSpacing = (-0.35).sp
    ),
    titleLarge = TextStyle(
        fontFamily = BricolageGrotesqueFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 17.5.sp,
        lineHeight = 23.sp,
        letterSpacing = (-0.25).sp
    ),
    titleMedium = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 15.sp,
        lineHeight = 20.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 14.5.sp,
        lineHeight = 21.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 13.5.sp,
        lineHeight = 19.sp
    ),
    bodySmall = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 12.sp,
        lineHeight = 17.sp
    ),
    labelLarge = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 18.sp
    ),
    labelMedium = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 12.sp,
        lineHeight = 16.sp
    ),
    labelSmall = TextStyle(
        fontFamily = HankenGroteskFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 10.5.sp,
        lineHeight = 14.sp
    )
)

@Composable
fun EmirattestTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = EmirattestColorScheme,
        typography = EmirattestTypography,
        shapes = EmirattestShapes,
        content = content
    )
}
