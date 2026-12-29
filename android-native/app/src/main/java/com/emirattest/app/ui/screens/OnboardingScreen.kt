package com.emirattest.app.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Public
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material.icons.rounded.VerifiedUser
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.ui.components.BottomWavePanel
import com.emirattest.app.ui.components.BrandHairline
import com.emirattest.app.ui.theme.*

/**
 * Screen 1 — Welcome / Onboarding Splash matching the leftmost reference screen:
 * Pure white upper illustration canvas + colorful Emirattest brand mark +
 * Sweeping bottom Midnight Navy S-Curve Canopy + vibrant coral "Let's Start ->" button.
 */
@Composable
fun OnboardingScreen(
    arabicMode: Boolean,
    onStart: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(SurfaceWhite)
            .statusBarsPadding()
    ) {
        BrandHairline()

        // Upper Pure White Visual Showcase
        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .padding(horizontal = 28.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Image(
                painter = painterResource(id = R.drawable.emirattest_logo_light),
                contentDescription = "emirattest.com",
                modifier = Modifier
                    .height(42.dp)
                    .padding(bottom = 8.dp),
                contentScale = ContentScale.Fit
            )

            Spacer(Modifier.height(18.dp))

            // Clean geometric hero emblem matching the airy circular illustration from the reference
            Box(
                modifier = Modifier.size(220.dp),
                contentAlignment = Alignment.Center
            ) {
                Canvas(modifier = Modifier.fillMaxSize()) {
                    drawCircle(
                        color = FrostBg,
                        radius = size.minDimension * 0.44f,
                        center = center
                    )
                    drawCircle(
                        color = CoralSoft,
                        radius = 22.dp.toPx(),
                        center = Offset(size.width * 0.16f, size.height * 0.34f)
                    )
                    drawCircle(
                        color = AmberSoft,
                        radius = 18.dp.toPx(),
                        center = Offset(size.width * 0.36f, size.height * 0.12f)
                    )
                    drawCircle(
                        color = TealSoft,
                        radius = 24.dp.toPx(),
                        center = Offset(size.width * 0.84f, size.height * 0.28f)
                    )
                }

                // Floating coral badge (top-right, matching red bubble in reference)
                Box(
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .offset(x = (-14).dp, y = 24.dp)
                        .shadow(8.dp, RoundedCornerShape(14.dp))
                        .clip(RoundedCornerShape(14.dp))
                        .background(CoralAction)
                        .padding(horizontal = 12.dp, vertical = 7.dp)
                ) {
                    Text(
                        "AED 39",
                        color = Color.White,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }

                // Floating teal shield badge (left)
                Box(
                    modifier = Modifier
                        .align(Alignment.CenterStart)
                        .offset(x = 8.dp, y = (-12).dp)
                        .size(44.dp)
                        .shadow(6.dp, RoundedCornerShape(14.dp))
                        .clip(RoundedCornerShape(14.dp))
                        .background(EmirattestTeal),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(Icons.Rounded.VerifiedUser, contentDescription = null, tint = Color.White, modifier = Modifier.size(22.dp))
                }

                // Center crisp squircle brand mark
                Surface(
                    modifier = Modifier
                        .size(116.dp)
                        .shadow(16.dp, RoundedCornerShape(30.dp)),
                    shape = RoundedCornerShape(30.dp),
                    color = SurfaceWhite
                ) {
                    Box(contentAlignment = Alignment.Center, modifier = Modifier.padding(18.dp)) {
                        Image(
                            painter = painterResource(id = R.drawable.emirattest_mark),
                            contentDescription = "Emirattest Verified Seal",
                            modifier = Modifier.fillMaxSize(),
                            contentScale = ContentScale.Fit
                        )
                    }
                }

                // Bottom-right globe chip
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .offset(x = (-18).dp, y = (-20).dp)
                        .clip(CircleShape)
                        .background(CobaltBlue)
                        .padding(horizontal = 10.dp, vertical = 6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        Icon(Icons.Rounded.Public, contentDescription = null, tint = Color.White, modifier = Modifier.size(14.dp))
                        Text("0% Markup", color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }

        // Bottom Sweeping Midnight Navy S-Curve Canopy
        BottomWavePanel(
            curveHeight = 46.dp,
            aboveColor = SurfaceWhite,
            containerColor = MidnightNavy
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 6.dp, bottom = 22.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = if (arabicMode) "مصدّقة في الإمارات.\nمعترف بها عالمياً." else "Attested in the UAE.\nAccepted Worldwide.",
                    color = Color.White,
                    fontSize = 25.sp,
                    fontWeight = FontWeight.Bold,
                    lineHeight = 31.sp,
                    textAlign = TextAlign.Center
                )
                Spacer(Modifier.height(12.dp))
                Text(
                    text = if (arabicMode) {
                        "تصديق الخارجية الإماراتية والسفارات والأبوستيل والترجمة القانونية المعتمدة مع فحص آمن بلا تخزين."
                    } else {
                        "Direct UAE MOFA, embassy legalisation, Hague Apostille, MOJ legal translation, and zero-storage private document checks."
                    },
                    color = Color.White.copy(alpha = 0.72f),
                    fontSize = 13.5.sp,
                    lineHeight = 20.sp,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.padding(horizontal = 8.dp)
                )
                Spacer(Modifier.height(26.dp))

                Button(
                    onClick = onStart,
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = CoralAction,
                        contentColor = Color.White
                    ),
                    contentPadding = PaddingValues(horizontal = 32.dp, vertical = 15.dp),
                    elevation = ButtonDefaults.buttonElevation(defaultElevation = 8.dp)
                ) {
                    Text(
                        text = if (arabicMode) "ابدأ الآن" else "Let's Start",
                        fontSize = 15.5.sp,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.width(8.dp))
                    Icon(
                        imageVector = Icons.AutoMirrored.Rounded.ArrowForward,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                }

                Spacer(Modifier.height(16.dp))
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Icon(Icons.Rounded.Shield, contentDescription = null, tint = Color(0xFF5EEAD4), modifier = Modifier.size(14.dp))
                    Text(
                        "DET 8299.85 · UAE PDPL 45/2021 · 0 Bytes Stored Scan",
                        color = Color.White.copy(alpha = 0.54f),
                        fontSize = 11.sp
                    )
                }
            }
        }
    }
}
