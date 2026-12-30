package com.emirattest.app.ui.components

import androidx.annotation.DrawableRes
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.automirrored.rounded.Chat
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.ui.theme.*
import kotlinx.coroutines.delay

/**
 * ============================================================================
 * FRAMER.COM-INSPIRED ZERO-OVERLAP ANDROID DESIGN SYSTEM (emirattest.com)
 *   - Living visible floating brand gradients (Cerulean + Teal + Gold + Cobalt)
 *   - Safe WindowInsets (statusBars + displayCutout + navigationBars) everywhere
 *   - Frosted architectural Bento surfaces (100% consistent with emirattest.com)
 * ============================================================================
 */

@Composable
fun FramerFloatingBackdrop(modifier: Modifier = Modifier) {
    val transition = rememberInfiniteTransition(label = "framerAmbient")
    val drift1 by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 12000, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "drift1"
    )
    val drift2 by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 15500, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "drift2"
    )

    Canvas(
        modifier = modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(Color(0xFFEEF7FF), Color(0xFFFAFDFF), Color(0xFFECFEFC))
                )
            )
    ) {
        val w = size.width
        val h = size.height

        // Orb 1 — Brand Cerulean (Top Left drifting smoothly)
        val c1 = Offset(w * (0.14f + 0.14f * drift1), h * (0.10f + 0.08f * drift2))
        drawCircle(
            brush = Brush.radialGradient(
                colors = listOf(
                    Color(0x520481C4),
                    Color(0x2838BDF8),
                    Color.Transparent
                ),
                center = c1,
                radius = w * 0.85f
            ),
            radius = w * 0.85f,
            center = c1
        )

        // Orb 2 — Certified Teal (Top Right drifting smoothly)
        val c2 = Offset(w * (0.88f - 0.15f * drift2), h * (0.24f + 0.10f * drift1))
        drawCircle(
            brush = Brush.radialGradient(
                colors = listOf(
                    Color(0x4C0B877D),
                    Color(0x262DD4BF),
                    Color.Transparent
                ),
                center = c2,
                radius = w * 0.82f
            ),
            radius = w * 0.82f,
            center = c2
        )

        // Orb 3 — Soft Emirati Sunlight Amber (Center Warmth)
        val c3 = Offset(w * (0.52f - 0.12f * drift1), h * (0.56f - 0.08f * drift2))
        drawCircle(
            brush = Brush.radialGradient(
                colors = listOf(
                    Color(0x36F59E0B),
                    Color(0x16FBBF24),
                    Color.Transparent
                ),
                center = c3,
                radius = w * 0.70f
            ),
            radius = w * 0.70f,
            center = c3
        )

        // Orb 4 — Royal Cobalt (Lower Left Depth)
        val c4 = Offset(w * (0.18f + 0.16f * drift2), h * (0.86f - 0.09f * drift1))
        drawCircle(
            brush = Brush.radialGradient(
                colors = listOf(
                    Color(0x3A1D4ED8),
                    Color(0x1A60A5FA),
                    Color.Transparent
                ),
                center = c4,
                radius = w * 0.78f
            ),
            radius = w * 0.78f,
            center = c4
        )
    }
}

/**
 * Bulletproof Zero-Overlap Home Top Bar:
 * - Insets strictly below BOTH statusBars AND displayCutout (punch-hole / notch safe!)
 * - Brand lockup uses weight(1f) + ellipsis so it NEVER touches the trailing pills
 * - Trailing pills are clean fixed 38.dp boxes with 8.dp spacing (no Material3 48dp collision)
 */
@Composable
fun FramerHomeTopBar(
    staffMode: Boolean,
    arabicMode: Boolean,
    onBrandClick: () -> Unit,
    onToggleLang: () -> Unit,
    onOpenChat: () -> Unit,
    onOpenProfile: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(Color(0xE8FFFFFF))
            .windowInsetsPadding(WindowInsets.statusBars.union(WindowInsets.displayCutout))
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 60.dp)
                .padding(horizontal = 16.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Left Brand Slot (weighted so it shrinks safely before touching buttons)
            Row(
                modifier = Modifier
                    .weight(1f)
                    .clip(RoundedCornerShape(10.dp))
                    .clickable(onClick = onBrandClick)
                    .padding(vertical = 2.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(34.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .background(SurfaceWhite)
                        .border(1.dp, Color(0xFFCFE3F5), RoundedCornerShape(10.dp))
                        .padding(4.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.emirattest_mark),
                        contentDescription = "emirattest.com",
                        modifier = Modifier.fillMaxSize(),
                        contentScale = ContentScale.Fit
                    )
                }
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = if (staffMode) "emirattest PRO" else "emirattest.com",
                        color = InkPrimary,
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(6.dp)
                                .clip(CircleShape)
                                .background(EmirattestTeal)
                        )
                        Text(
                            text = if (arabicMode) "0% زيادة حكومية" else "Dubai Direct · 0% Markup",
                            color = EmirattestTeal,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }
            }

            // Right Fixed-Geometry Action Pills (Guaranteed Zero Overlap)
            Row(
                horizontalArrangement = Arrangement.spacedBy(7.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                TopPillButton(onClick = onToggleLang, width = 42.dp) {
                    Text(
                        text = if (arabicMode) "EN" else "AR",
                        color = InkPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1
                    )
                }
                TopPillButton(onClick = onOpenChat, width = 38.dp) {
                    Icon(
                        Icons.AutoMirrored.Rounded.Chat,
                        contentDescription = "Live Chat",
                        tint = CeruleanBlue,
                        modifier = Modifier.size(18.dp)
                    )
                }
                TopPillButton(onClick = onOpenProfile, width = 38.dp, highlighted = true) {
                    Icon(
                        Icons.Rounded.Person,
                        contentDescription = "Account",
                        tint = Color.White,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }
        BrandHairline()
    }
}

@Composable
fun TopPillButton(
    onClick: () -> Unit,
    width: Dp = 38.dp,
    highlighted: Boolean = false,
    content: @Composable BoxScope.() -> Unit
) {
    Box(
        modifier = Modifier
            .size(width = width, height = 38.dp)
            .clip(RoundedCornerShape(11.dp))
            .background(if (highlighted) MidnightNavy else Color(0xF2F8FCFF))
            .border(
                width = 1.dp,
                color = if (highlighted) MidnightNavy else Color(0xFFCFE3F5),
                shape = RoundedCornerShape(11.dp)
            )
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center,
        content = content
    )
}

/**
 * Bulletproof Zero-Overlap Sub-Screen Top Bar (Chat, Profile, Settings, Call):
 * - Safe statusBars + displayCutout insets
 * - Clean Back pill + weighted title + optional right pill
 */
@Composable
fun FramerSubTopBar(
    title: String,
    subtitle: String? = null,
    onBack: () -> Unit,
    trailingIcon: ImageVector? = null,
    trailingDescription: String? = null,
    onTrailingClick: (() -> Unit)? = null
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .background(Color(0xEBFFFFFF))
            .windowInsetsPadding(WindowInsets.statusBars.union(WindowInsets.displayCutout))
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 60.dp)
                .padding(horizontal = 16.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            TopPillButton(onClick = onBack, width = 38.dp) {
                Icon(
                    Icons.AutoMirrored.Rounded.ArrowBack,
                    contentDescription = "Back",
                    tint = InkPrimary,
                    modifier = Modifier.size(19.dp)
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    color = InkPrimary,
                    fontFamily = BricolageGrotesqueFamily,
                    fontSize = 17.sp,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                if (!subtitle.isNullOrBlank()) {
                    Text(
                        text = subtitle,
                        color = EmirattestTeal,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
            if (trailingIcon != null && onTrailingClick != null) {
                TopPillButton(onClick = onTrailingClick, width = 38.dp) {
                    Icon(
                        trailingIcon,
                        contentDescription = trailingDescription,
                        tint = CeruleanBlue,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }
        HorizontalDivider(color = Color(0xFFD8E6F3))
    }
}

/**
 * Framer Frosted Bento Surface Card (matches emirattest.com web glass cards 1:1).
 */
@Composable
fun FramerGlassCard(
    modifier: Modifier = Modifier,
    containerColor: Color = Color(0xECFFFFFF),
    borderColor: Color = Color(0xFFCFE3F5),
    cornerRadius: Dp = 18.dp,
    contentPadding: PaddingValues = PaddingValues(16.dp),
    content: @Composable ColumnScope.() -> Unit
) {
    Surface(
        modifier = modifier
            .fillMaxWidth()
            .border(1.dp, borderColor, RoundedCornerShape(cornerRadius)),
        shape = RoundedCornerShape(cornerRadius),
        color = containerColor,
        shadowElevation = 2.dp
    ) {
        Column(
            modifier = Modifier.padding(contentPadding),
            content = content
        )
    }
}

/**
 * Framer Floating Pill Bottom Navigation Dock:
 * - Sits comfortably above system navigation bar / gesture pill
 * - Crisp Midnight Navy active pill; ZERO overlap with scrolling content
 */
@Composable
fun FramerFloatingNavBar(
    selectedTab: Int,
    arabicMode: Boolean,
    onSelect: (Int) -> Unit
) {
    val items = if (arabicMode) {
        listOf(
            Triple("الرئيسية", Icons.Rounded.Home, 0),
            Triple("فحص آمن", Icons.Rounded.DocumentScanner, 1),
            Triple("الدول", Icons.Rounded.Public, 2),
            Triple("تتبع", Icons.Rounded.VerifiedUser, 3)
        )
    } else {
        listOf(
            Triple("Home", Icons.Rounded.Home, 0),
            Triple("Scan", Icons.Rounded.DocumentScanner, 1),
            Triple("Countries", Icons.Rounded.Public, 2),
            Triple("Track", Icons.Rounded.VerifiedUser, 3)
        )
    }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .background(Color.Transparent)
            .navigationBarsPadding()
            .padding(horizontal = 16.dp, vertical = 10.dp),
        contentAlignment = Alignment.Center
    ) {
        Surface(
            modifier = Modifier
                .fillMaxWidth()
                .shadow(14.dp, RoundedCornerShape(22.dp), ambientColor = MidnightNavy, spotColor = MidnightNavy)
                .border(1.dp, Color(0xFFCFE3F5), RoundedCornerShape(22.dp)),
            shape = RoundedCornerShape(22.dp),
            color = Color(0xF7FFFFFF)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 6.dp, vertical = 6.dp),
                horizontalArrangement = Arrangement.spacedBy(4.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                items.forEach { (label, icon, idx) ->
                    val selected = selectedTab == idx
                    val pillBg by animateColorAsState(
                        if (selected) MidnightNavy else Color.Transparent,
                        label = "dockBg"
                    )
                    val iconTint by animateColorAsState(
                        if (selected) EmeraldBright else InkMuted,
                        label = "dockIcon"
                    )
                    val textTint by animateColorAsState(
                        if (selected) Color.White else InkSecondary,
                        label = "dockText"
                    )

                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(16.dp))
                            .background(pillBg)
                            .clickable { onSelect(idx) }
                            .padding(vertical = 8.dp, horizontal = 4.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(3.dp)
                    ) {
                        Icon(
                            imageVector = icon,
                            contentDescription = label,
                            tint = iconTint,
                            modifier = Modifier.size(20.dp)
                        )
                        Text(
                            text = label,
                            color = textTint,
                            fontSize = 11.sp,
                            fontWeight = if (selected) FontWeight.Bold else FontWeight.SemiBold,
                            maxLines = 1,
                            softWrap = false,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }
            }
        }
    }
}

/**
 * Animated Consular Certificate Folio Hero Widget (Niche-Specific · Non-Generic):
 * Matches ConsularHeroStage on emirattest.com — live optical scan sweep, animated circular seal & 1+2 receipt.
 */
data class MiniFolioRoute(
    val id: String,
    val tabLabel: String,
    @DrawableRes val flagRes: Int,
    val docTitle: String,
    val subtitle: String,
    val modeTag: String,
    val stamps: List<String>,
    val govtAed: String,
    val feeAed: String,
    val days: String,
    val calcTrackId: String
)

private val HERO_FOLIO_ROUTES = listOf(
    MiniFolioRoute(
        id = "in",
        tabLabel = "India",
        flagRes = R.drawable.flag_in,
        docTitle = "University Degree",
        subtitle = "MOHRE Visa · Delhi Unified",
        modeTag = "DELHI UNIFIED",
        stamps = listOf("Notary", "SDM", "MEA", "MOFA"),
        govtAed = "AED 350",
        feeAed = "AED 39",
        days = "5–8d",
        calcTrackId = "india-uae"
    ),
    MiniFolioRoute(
        id = "ae",
        tabLabel = "UAE MOFA",
        flagRes = R.drawable.flag_ae,
        docTitle = "Digital PCC & Birth",
        subtitle = "Paperless Electronic MOFA QR",
        modeTag = "PAPERLESS QR",
        stamps = listOf("0 B Scan", "PDF OK", "AED 150", "e-QR"),
        govtAed = "AED 150",
        feeAed = "AED 39",
        days = "~2 hrs",
        calcTrackId = "mofa-only"
    ),
    MiniFolioRoute(
        id = "gb",
        tabLabel = "UK",
        flagRes = R.drawable.flag_gb,
        docTitle = "UK Marriage & Degree",
        subtitle = "FCDO + London Unified",
        modeTag = "LONDON UNIFIED",
        stamps = listOf("Solicitor", "FCDO", "Embassy", "MOFA"),
        govtAed = "AED 316",
        feeAed = "AED 39",
        days = "6–10d",
        calcTrackId = "uk-uae"
    ),
    MiniFolioRoute(
        id = "poa",
        tabLabel = "Corp POA",
        flagRes = R.drawable.flag_ae,
        docTitle = "Commercial POA",
        subtitle = "MOJ Arabic + MOFA Tariff",
        modeTag = "CORPORATE",
        stamps = listOf("MOJ", "Notary", "eDAS", "MOFA"),
        govtAed = "AED 2,000",
        feeAed = "AED 39",
        days = "1–3d",
        calcTrackId = "commercial"
    )
)

@Composable
fun FramerAnimatedFolioCard(
    onSelectTrack: (String) -> Unit,
    onOpenScan: () -> Unit
) {
    var activeIdx by remember { mutableIntStateOf(0) }
    val route = HERO_FOLIO_ROUTES[activeIdx]

    LaunchedEffect(activeIdx) {
        delay(5500)
        activeIdx = (activeIdx + 1) % HERO_FOLIO_ROUTES.size
    }

    val laserAnim = rememberInfiniteTransition(label = "folioLaser")
    val laserProgress by laserAnim.animateFloat(
        initialValue = 0.08f,
        targetValue = 0.92f,
        animationSpec = infiniteRepeatable(
            animation = tween(2600, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "laserY"
    )

    FramerGlassCard(
        containerColor = Color(0xF2FFFFFF),
        borderColor = Color(0xFFC5DFF5),
        cornerRadius = 20.dp,
        contentPadding = PaddingValues(14.dp)
    ) {
        // Single-row scrollable corridor tabs (zero overlap!)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            HERO_FOLIO_ROUTES.forEachIndexed { idx, r ->
                val sel = idx == activeIdx
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(10.dp))
                        .background(if (sel) MidnightNavy else Color(0xFFF3F8FE))
                        .border(1.dp, if (sel) MidnightNavy else SoftBorder, RoundedCornerShape(10.dp))
                        .clickable { activeIdx = idx }
                        .padding(horizontal = 10.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    FramerFlag(r.flagRes, width = 18.dp, height = 13.dp)
                    Text(
                        text = r.tabLabel,
                        color = if (sel) Color.White else InkPrimary,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1
                    )
                }
            }
        }

        Spacer(Modifier.height(10.dp))

        // Certificate Paper Sheet with Scoped Optical Scan Laser & Circular Embossing Seal
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(14.dp))
                .background(
                    Brush.linearGradient(listOf(Color(0xFFFFFFFF), Color(0xFFF2F9FF), Color(0xFFECFEFC)))
                )
                .border(1.dp, SoftBorder, RoundedCornerShape(14.dp))
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(14.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        FramerFlag(route.flagRes, width = 20.dp, height = 14.dp)
                        Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = CeruleanBlue, modifier = Modifier.size(12.dp))
                        FramerFlag(R.drawable.flag_ae, width = 20.dp, height = 14.dp)
                        Spacer(Modifier.width(2.dp))
                        Text(
                            text = route.modeTag,
                            color = CeruleanBlue,
                            fontFamily = JetBrainsMonoFamily,
                            fontSize = 9.5.sp,
                            fontWeight = FontWeight.SemiBold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                    Text(
                        text = route.docTitle,
                        color = InkPrimary,
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = route.subtitle,
                        color = InkSecondary,
                        fontSize = 12.sp,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                // Vector Circular Consular Embossing Seal (Custom Non-Govt Seal)
                Box(
                    modifier = Modifier.size(58.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        val r = size.minDimension / 2f
                        drawCircle(
                            color = Color(0x160B877D),
                            radius = r - 2f
                        )
                        drawCircle(
                            color = EmirattestTeal,
                            radius = r - 3f,
                            style = Stroke(
                                width = 3f,
                                pathEffect = PathEffect.dashPathEffect(floatArrayOf(7f, 5f))
                            )
                        )
                        drawCircle(
                            color = CeruleanBlue,
                            radius = r - 11f,
                            style = Stroke(width = 1.8f)
                        )
                    }
                    Icon(
                        imageVector = Icons.Rounded.Check,
                        contentDescription = "Verified",
                        tint = EmirattestTeal,
                        modifier = Modifier.size(22.dp)
                    )
                }
            }

            // Scoped Optical RAM Pre-Check Laser Beam inside Certificate Sheet ONLY
            Canvas(modifier = Modifier.matchParentSize()) {
                val y = size.height * laserProgress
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

        Spacer(Modifier.height(10.dp))

        // 4 Compact Stamp Checkpoints Row
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            val tones = listOf(
                Pair(CeruleanSoft, CeruleanBlue),
                Pair(PurpleSoft, RoyalPurple),
                Pair(AmberSoft, AmberGold),
                Pair(TealSoft, EmirattestTeal)
            )
            route.stamps.forEachIndexed { idx, label ->
                val (bg, accent) = tones[idx % tones.size]
                Row(
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(9.dp))
                        .background(bg)
                        .padding(horizontal = 6.dp, vertical = 7.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = accent, modifier = Modifier.size(12.dp))
                    Spacer(Modifier.width(3.dp))
                    Text(
                        text = label,
                        color = InkPrimary,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }

        Spacer(Modifier.height(10.dp))

        // Split 1 + 2 Receipt Strip
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(13.dp))
                .background(MidnightNavy)
                .padding(horizontal = 12.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier.weight(1f)
            ) {
                Column {
                    Text("1. Govt", color = Color(0xFF94A3B8), fontSize = 10.sp, fontWeight = FontWeight.SemiBold)
                    Text(route.govtAed, color = Color.White, fontFamily = BricolageGrotesqueFamily, fontSize = 15.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                }
                Text("+", color = Color(0xFF64748B), fontWeight = FontWeight.Bold)
                Column {
                    Text("2. Fee", color = Color(0xFF94A3B8), fontSize = 10.sp, fontWeight = FontWeight.SemiBold)
                    Text(route.feeAed, color = EmeraldBright, fontFamily = BricolageGrotesqueFamily, fontSize = 15.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(9.dp))
                        .background(Color.White.copy(alpha = 0.14f))
                        .clickable { onSelectTrack(route.calcTrackId) }
                        .padding(horizontal = 10.dp, vertical = 7.dp)
                ) {
                    Text("Quote", color = Color.White, fontSize = 11.5.sp, fontWeight = FontWeight.Bold)
                }
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(9.dp))
                        .background(EmirattestTeal)
                        .clickable(onClick = onOpenScan)
                        .padding(horizontal = 10.dp, vertical = 7.dp)
                ) {
                    Text("0 B Scan", color = Color.White, fontSize = 11.5.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

/**
 * Clean Single-Row Minimal Country & Authority Marquee Strip (matches emirattest.com web!)
 */
@Composable
fun FramerCorridorRibbon(
    onPickCountry: (String) -> Unit
) {
    val chips = listOf(
        Triple(R.drawable.flag_in, "India", "IN"),
        Triple(null, "UAE MOFA", "AE"),
        Triple(R.drawable.flag_gb, "UK", "GB"),
        Triple(null, "UAE MOJ", "AE"),
        Triple(R.drawable.flag_us, "USA", "US"),
        Triple(null, "MOHESR", "AE"),
        Triple(R.drawable.flag_ph, "Philippines", "PH"),
        Triple(null, "MOHRE", "AE"),
        Triple(R.drawable.flag_pk, "Pakistan", "PK"),
        Triple(R.drawable.flag_ca, "Canada", "CA"),
        Triple(R.drawable.flag_au, "Australia", "AU"),
        Triple(R.drawable.flag_de, "Germany", "DE"),
        Triple(R.drawable.flag_ae, "UAE", "AE")
    )

    Column(verticalArrangement = Arrangement.spacedBy(5.dp)) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            chips.forEach { (flagRes, label, code) ->
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(50))
                        .background(Color(0xEEFFFFFF))
                        .border(1.dp, SoftBorder, RoundedCornerShape(50))
                        .clickable { onPickCountry(code) }
                        .padding(horizontal = 12.dp, vertical = 7.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    if (flagRes != null) {
                        FramerFlag(flagRes, width = 20.dp, height = 14.dp)
                    } else {
                        Icon(
                            Icons.Rounded.AccountBalance,
                            contentDescription = null,
                            tint = CeruleanBlue,
                            modifier = Modifier.size(14.dp)
                        )
                    }
                    Text(
                        text = label,
                        color = InkPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1
                    )
                }
            }
        }
        Text(
            text = "18 corridors & filing authorities · Independent private facilitator (DET 8299003)",
            color = InkMuted,
            fontSize = 10.sp,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
fun FramerFlag(@DrawableRes flagRes: Int, width: Dp = 24.dp, height: Dp = 16.dp) {
    Image(
        painter = painterResource(id = flagRes),
        contentDescription = null,
        contentScale = ContentScale.Crop,
        modifier = Modifier
            .size(width = width, height = height)
            .clip(RoundedCornerShape(4.dp))
            .border(0.75.dp, Color(0x330F2544), RoundedCornerShape(4.dp))
    )
}
