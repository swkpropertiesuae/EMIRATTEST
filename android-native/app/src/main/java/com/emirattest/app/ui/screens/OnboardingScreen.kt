package com.emirattest.app.ui.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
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
import com.emirattest.app.ui.components.EmirattestButton
import com.emirattest.app.ui.components.EmirattestButtonTone
import com.emirattest.app.ui.theme.*

/**
 * Day-1 Simple Welcome Screen:
 * Crisp emirattest.com logo + real country flags + 3-line promise + one big Get Started button.
 */
@Composable
fun OnboardingScreen(
    arabicMode: Boolean,
    onStart: () -> Unit
) {
    val showcaseFlags = listOf(
        R.drawable.flag_in,
        R.drawable.flag_ae,
        R.drawable.flag_gb,
        R.drawable.flag_us,
        R.drawable.flag_ph,
        R.drawable.flag_pk,
        R.drawable.flag_de
    )

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(Color(0xFFF0F9FF), SurfaceWhite, Color(0xFFECFEFC))
                )
            )
            .statusBarsPadding()
    ) {
        BrandHairline()

        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 22.dp, vertical = 14.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Image(
                painter = painterResource(id = R.drawable.emirattest_logo_light),
                contentDescription = "emirattest.com",
                modifier = Modifier.height(44.dp),
                contentScale = ContentScale.Fit
            )

            Spacer(Modifier.height(22.dp))

            // Central Verified Seal Mark
            Surface(
                modifier = Modifier
                    .size(110.dp)
                    .shadow(16.dp, RoundedCornerShape(28.dp), ambientColor = CeruleanBlue),
                shape = RoundedCornerShape(28.dp),
                color = SurfaceWhite
            ) {
                Box(contentAlignment = Alignment.Center, modifier = Modifier.padding(16.dp)) {
                    Image(
                        painter = painterResource(id = R.drawable.emirattest_mark),
                        contentDescription = "emirattest verified mark",
                        modifier = Modifier.fillMaxSize(),
                        contentScale = ContentScale.Fit
                    )
                }
            }

            Spacer(Modifier.height(22.dp))

            // Real Country Flags Strip (Responsive scroll-safe on 320dp–430dp phones)
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(7.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                showcaseFlags.forEach { flagRes ->
                    Image(
                        painter = painterResource(id = flagRes),
                        contentDescription = null,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(width = 32.dp, height = 22.dp)
                            .clip(RoundedCornerShape(5.dp))
                            .border(1.dp, SoftBorder, RoundedCornerShape(5.dp))
                    )
                }
            }

            Spacer(Modifier.height(22.dp))

            // 3 Simple Day-1 Promises
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                WelcomeBullet(CeruleanBlue, CeruleanSoft, "1. Fixed Exact Government Fees (0% markup)")
                WelcomeBullet(EmirattestTeal, TealSoft, "2. AED 39 emirattest.com Platform Fee (up to 5 docs)")
                WelcomeBullet(RoyalPurple, PurpleSoft, "3. Free Zero-Storage Scan (0 bytes saved on phone/server)")
            }
        }

        BottomWavePanel(
            curveHeight = 40.dp,
            aboveColor = Color(0xFFECFEFC),
            containerColor = MidnightNavyDeep
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 4.dp, bottom = 18.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = if (arabicMode) "تصديق شهاداتك في الإمارات.\nببساطة ووضوح كامل." else "UAE MOFA Attestation.\nSimple. Transparent. Direct.",
                    color = Color.White,
                    fontFamily = BricolageGrotesqueFamily,
                    fontSize = 23.sp,
                    fontWeight = FontWeight.Bold,
                    lineHeight = 29.sp,
                    textAlign = TextAlign.Center
                )
                Spacer(Modifier.height(8.dp))
                Text(
                    text = if (arabicMode) {
                        "اختر الدولة والمستند واعرف الخطوات والتكلفة الرسمية الدقيقة في ثوانٍ."
                    } else {
                        "Clear degrees, marriage, birth, PCC, POAs & MOJ translations in 4 simple steps. Pay only 1. Fixed govt + 2. AED 39."
                    },
                    color = Color.White.copy(alpha = 0.78f),
                    fontSize = 13.5.sp,
                    lineHeight = 19.sp,
                    textAlign = TextAlign.Center
                )
                Spacer(Modifier.height(20.dp))

                EmirattestButton(
                    text = if (arabicMode) "ابدأ الآن" else "Get Started",
                    onClick = onStart,
                    modifier = Modifier.fillMaxWidth(),
                    tone = EmirattestButtonTone.VibrantOnDark,
                    trailingIcon = Icons.AutoMirrored.Rounded.ArrowForward
                )

                Spacer(Modifier.height(12.dp))
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Icon(Icons.Rounded.Shield, contentDescription = null, tint = Color(0xFF5EEAD4), modifier = Modifier.size(14.dp))
                    Text(
                        "DET Activity 8299003 (8299.85) · UAE PDPL 45/2021 · 18 Countries",
                        color = Color.White.copy(alpha = 0.62f),
                        fontSize = 11.sp
                    )
                }
            }
        }
    }
}

@Composable
private fun WelcomeBullet(tint: Color, bg: Color, text: String) {
    Surface(
        color = bg,
        shape = RoundedCornerShape(12.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 13.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = tint, modifier = Modifier.size(18.dp))
            Text(text, color = InkPrimary, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
        }
    }
}
