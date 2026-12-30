package com.emirattest.app.ui.screens

import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.ui.components.*
import com.emirattest.app.ui.theme.*

/**
 * Framer.com-Inspired Daylight Welcome Screen:
 * - Zero dark S-wave clutter, zero overlap with status bar, cutout, or navigation bar
 * - Living floating brand gradients + live animated certificate preview + crisp 1 + 2 CTA
 */
@Composable
fun OnboardingScreen(
    arabicMode: Boolean,
    onStart: () -> Unit
) {
    val showcaseFlags = listOf(
        R.drawable.flag_in, R.drawable.flag_ae, R.drawable.flag_gb,
        R.drawable.flag_us, R.drawable.flag_ph, R.drawable.flag_pk,
        R.drawable.flag_ca, R.drawable.flag_de
    )

    val laserAnim = rememberInfiniteTransition(label = "welcomeLaser")
    val laserY by laserAnim.animateFloat(
        initialValue = 0.12f,
        targetValue = 0.88f,
        animationSpec = infiniteRepeatable(tween(2400, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "welcomeLaserY"
    )

    Box(modifier = Modifier.fillMaxSize()) {
        FramerFloatingBackdrop()

        Column(
            modifier = Modifier
                .fillMaxSize()
                .windowInsetsPadding(WindowInsets.statusBars.union(WindowInsets.displayCutout))
                .navigationBarsPadding()
        ) {
            BrandHairline()

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState())
                    .padding(horizontal = 22.dp, vertical = 18.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(18.dp)
            ) {
                Spacer(Modifier.height(4.dp))

                // Top Brand Logo + Live Status Pill
                Image(
                    painter = painterResource(id = R.drawable.emirattest_logo_light),
                    contentDescription = "emirattest.com",
                    modifier = Modifier.height(38.dp),
                    contentScale = ContentScale.Fit
                )

                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(50))
                        .background(Color(0xEBFFFFFF))
                        .border(1.dp, Color(0xFFCFE3F5), RoundedCornerShape(50))
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    Box(Modifier.size(7.dp).clip(CircleShape).background(EmirattestTeal))
                    Text(
                        text = if (arabicMode) "مكتب دبي · 0% زيادة حكومية" else "Dubai Direct · 0% Govt Markup",
                        color = InkPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }

                // Monumental Framer Headline
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = if (arabicMode) "تصديق شهاداتك في الإمارات." else "UAE MOFA Attestation.",
                        color = InkPrimary,
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 30.sp,
                        fontWeight = FontWeight.ExtraBold,
                        lineHeight = 34.sp,
                        textAlign = TextAlign.Center
                    )
                    Text(
                        text = if (arabicMode) "ببساطة ووضوح كامل." else "Simple. Transparent. Direct.",
                        color = CeruleanBlue,
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 24.sp,
                        fontWeight = FontWeight.Bold,
                        lineHeight = 29.sp,
                        textAlign = TextAlign.Center
                    )
                }

                // Animated Consular Folio Visual Centerpiece
                FramerGlassCard(
                    cornerRadius = 22.dp,
                    contentPadding = PaddingValues(16.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(14.dp))
                            .background(Color(0xFFF8FCFF))
                            .border(1.dp, SoftBorder, RoundedCornerShape(14.dp))
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(14.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(5.dp)) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    FramerFlag(R.drawable.flag_in, 22.dp, 15.dp)
                                    Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = CeruleanBlue, modifier = Modifier.size(13.dp))
                                    FramerFlag(R.drawable.flag_ae, 22.dp, 15.dp)
                                }
                                Text(
                                    text = "Degree & Civil Certificates",
                                    color = InkPrimary,
                                    fontFamily = BricolageGrotesqueFamily,
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.Bold
                                )
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                                ) {
                                    Icon(Icons.Rounded.Lock, contentDescription = null, tint = EmirattestTeal, modifier = Modifier.size(12.dp))
                                    Text(
                                        text = "0 B RAM Safe Scan · SHA-256",
                                        color = EmirattestTeal,
                                        fontSize = 11.5.sp,
                                        fontWeight = FontWeight.Bold
                                    )
                                }
                            }

                            // Embossed Vector Seal
                            Box(modifier = Modifier.size(60.dp), contentAlignment = Alignment.Center) {
                                Canvas(modifier = Modifier.fillMaxSize()) {
                                    val r = size.minDimension / 2f
                                    drawCircle(Color(0x160B877D), radius = r - 2f)
                                    drawCircle(
                                        color = EmirattestTeal,
                                        radius = r - 3f,
                                        style = Stroke(3f, pathEffect = PathEffect.dashPathEffect(floatArrayOf(7f, 5f)))
                                    )
                                    drawCircle(CeruleanBlue, radius = r - 11f, style = Stroke(1.8f))
                                }
                                Icon(Icons.Rounded.Check, contentDescription = null, tint = EmirattestTeal, modifier = Modifier.size(24.dp))
                            }
                        }

                        Canvas(modifier = Modifier.matchParentSize()) {
                            val y = size.height * laserY
                            drawLine(
                                brush = Brush.horizontalGradient(
                                    listOf(Color.Transparent, CeruleanBlue, EmeraldBright, CeruleanBlue, Color.Transparent)
                                ),
                                start = Offset(12f, y),
                                end = Offset(size.width - 12f, y),
                                strokeWidth = 3.5f
                            )
                        }
                    }

                    Spacer(Modifier.height(12.dp))

                    // 3 Compact Metric Pills
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        WelcomeStatPill("MOFA", "AED 150", CeruleanSoft, CeruleanBlue, Modifier.weight(1f))
                        WelcomeStatPill("Platform", "AED 39", TealSoft, EmirattestTeal, Modifier.weight(1f))
                        WelcomeStatPill("Safe Scan", "0 Bytes", PurpleSoft, RoyalPurple, Modifier.weight(1f))
                    }
                }

                // Real Flags Row
                Row(
                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    showcaseFlags.forEach { flagRes ->
                        FramerFlag(flagRes, width = 34.dp, height = 23.dp)
                    }
                }
            }

            // Clean Bottom CTA Dock (Safe Above Navigation Bar)
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color(0xEBFFFFFF))
                    .border(1.dp, Color(0xFFD8E6F3))
                    .padding(horizontal = 20.dp, vertical = 14.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                EmirattestButton(
                    text = if (arabicMode) "ابدأ الآن" else "Get Started",
                    onClick = onStart,
                    modifier = Modifier.fillMaxWidth(),
                    tone = EmirattestButtonTone.Navy,
                    trailingIcon = Icons.AutoMirrored.Rounded.ArrowForward
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    Icon(Icons.Rounded.Shield, contentDescription = null, tint = EmirattestTeal, modifier = Modifier.size(13.dp))
                    Text(
                        text = "DET 8299003 (8299.85) · UAE PDPL 45/2021 · 18 Countries",
                        color = InkMuted,
                        fontSize = 11.sp
                    )
                }
            }
        }
    }
}

@Composable
private fun WelcomeStatPill(
    label: String,
    value: String,
    bg: Color,
    accent: Color,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(12.dp))
            .background(bg)
            .padding(horizontal = 8.dp, vertical = 9.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(label, color = InkSecondary, fontSize = 10.5.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
        Text(value, color = accent, fontFamily = BricolageGrotesqueFamily, fontSize = 14.5.sp, fontWeight = FontWeight.Bold, maxLines = 1)
    }
}
