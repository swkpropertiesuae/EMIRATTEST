package com.emirattest.app.ui.screens

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.automirrored.rounded.Chat
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.data.CountryCorridor
import com.emirattest.app.data.EmirattestCatalog
import com.emirattest.app.data.QuickCalcTrack
import com.emirattest.app.ui.components.*
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel
import java.util.Locale

/**
 * Framer.com-Inspired 4-Tab Native Android Hub (v2.1.0):
 *   - Living Floating Brand Gradient Backdrop on EVERY tab
 *   - Bulletproof Zero-Overlap Top Bar (statusBars + displayCutout) & Floating Bottom Pill Dock
 *   - Visual-first, minimal copy, 100% consistent with emirattest.com web
 */
@Composable
fun HomeHubScreen(
    state: AppUiState,
    vm: EmirattestViewModel,
    onOpenChat: () -> Unit,
    onOpenProfile: () -> Unit,
    onOpenSettings: () -> Unit,
    onOpenCall: () -> Unit
) {
    val context = LocalContext.current
    val filePicker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri ->
        if (uri != null) {
            vm.selectHubTab(1)
            vm.runSafeScanFromUri(context, uri)
        }
    }

    Box(modifier = Modifier.fillMaxSize()) {
        FramerFloatingBackdrop()

        Scaffold(
            containerColor = Color.Transparent,
            contentWindowInsets = WindowInsets(0, 0, 0, 0),
            topBar = {
                FramerHomeTopBar(
                    staffMode = state.staffMode,
                    arabicMode = state.arabicMode,
                    onBrandClick = { vm.selectHubTab(0) },
                    onToggleLang = vm::toggleArabic,
                    onOpenChat = onOpenChat,
                    onOpenProfile = onOpenProfile
                )
            },
            bottomBar = {
                FramerFloatingNavBar(
                    selectedTab = state.selectedHubTab,
                    arabicMode = state.arabicMode,
                    onSelect = vm::selectHubTab
                )
            }
        ) { innerPadding ->
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
            ) {
                state.statusBanner?.let { msg ->
                    FramerAlertStrip(message = msg, isError = false, onDismiss = vm::clearBanners)
                }
                state.errorBanner?.let { err ->
                    FramerAlertStrip(message = err, isError = true, onDismiss = vm::clearBanners)
                }

                when (state.selectedHubTab) {
                    0 -> FramerHomeTab(
                        state = state,
                        vm = vm,
                        onGoScan = { vm.selectHubTab(1) },
                        onGoCountries = { code ->
                            vm.selectCountry(code)
                            vm.selectHubTab(2)
                        },
                        onOpenCall = onOpenCall,
                        onOpenChat = onOpenChat
                    )
                    1 -> FramerSafeScanTab(
                        state = state,
                        vm = vm,
                        onPickFile = { filePicker.launch("*/*") },
                        onRunSample = { vm.runSafeScanFromUri(context, null) },
                        onProceed = onOpenCall
                    )
                    2 -> FramerCountriesTab(
                        state = state,
                        vm = vm,
                        onStartCountryScan = { corridor ->
                            vm.updateScanParams(origin = corridor.scanOriginName)
                            vm.selectHubTab(1)
                        },
                        onBookDesk = onOpenCall
                    )
                    else -> FramerTrackTab(
                        state = state,
                        vm = vm,
                        onOpenChat = onOpenChat,
                        onOpenCall = onOpenCall,
                        onOpenSettings = onOpenSettings
                    )
                }
            }
        }
    }
}

@Composable
private fun FramerAlertStrip(message: String, isError: Boolean, onDismiss: () -> Unit) {
    val bg = if (isError) CoralSoft else TealSoft
    val fg = if (isError) CoralAction else EmirattestTeal
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 6.dp)
            .clip(RoundedCornerShape(12.dp))
            .background(bg)
            .border(1.dp, fg.copy(alpha = 0.25f), RoundedCornerShape(12.dp))
            .padding(horizontal = 12.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Text(
            text = message,
            color = fg,
            fontSize = 12.5.sp,
            fontWeight = FontWeight.SemiBold,
            modifier = Modifier.weight(1f)
        )
        Box(
            modifier = Modifier
                .size(26.dp)
                .clip(RoundedCornerShape(8.dp))
                .clickable(onClick = onDismiss),
            contentAlignment = Alignment.Center
        ) {
            Icon(Icons.Rounded.Close, contentDescription = "Dismiss", tint = fg, modifier = Modifier.size(16.dp))
        }
    }
}

/* ============================================================================
   TAB 0: FRAMER VISUAL-FIRST HOME (Animated Folio + Ribbon + 1+2 Calc + 4-Step + Carousel)
   ============================================================================ */
@Composable
private fun FramerHomeTab(
    state: AppUiState,
    vm: EmirattestViewModel,
    onGoScan: () -> Unit,
    onGoCountries: (String) -> Unit,
    onOpenCall: () -> Unit,
    onOpenChat: () -> Unit
) {
    val activeTrack: QuickCalcTrack = EmirattestCatalog.quickTracks
        .find { it.id == state.selectedCalcTrackId } ?: EmirattestCatalog.quickTracks.first()
    val platformAed = if (state.calcBusiness) activeTrack.platformB2bAed else activeTrack.platformDirectAed
    val vatAed = platformAed * 0.05
    val minTotal = activeTrack.govtAed + platformAed + vatAed
    val optionalCourier = if (state.calcNeedPickup) {
        (EmirattestCatalog.optionalCourierOneWayByEmirate[state.calcEmirate] ?: 19) * 2
    } else 0
    val grandTotal = minTotal + optionalCourier

    var activeStepIdx by remember { mutableIntStateOf(0) }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // 1. Monumental Minimal Hero Heading
        item {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(
                    text = if (state.arabicMode) "تصديق شهاداتك في الإمارات." else "UAE MOFA Attestation.",
                    color = InkPrimary,
                    fontFamily = BricolageGrotesqueFamily,
                    fontSize = 26.sp,
                    fontWeight = FontWeight.ExtraBold,
                    lineHeight = 30.sp
                )
                Text(
                    text = if (state.arabicMode) "1. الرسوم الحكومية (0% زيادة) + 2. رسوم المنصة 39 درهماً." else "1. Fixed govt fees (0% markup) + 2. AED 39 flat fee.",
                    color = InkSecondary,
                    fontSize = 13.5.sp
                )
            }
        }

        // 2. Bespoke Animated Consular Certificate Folio Stage
        item {
            FramerAnimatedFolioCard(
                onSelectTrack = { trackId -> vm.selectCalcTrack(trackId) },
                onOpenScan = onGoScan
            )
        }

        // 3. Clean Single-Row Corridor & Authority Ribbon
        item {
            FramerCorridorRibbon(onPickCountry = onGoCountries)
        }

        // 4. Frosted 1 + 2 Minimum Fee Calculator
        item {
            FramerGlassCard(cornerRadius = 20.dp, contentPadding = PaddingValues(16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "1. Govt + 2. Platform Fee",
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 16.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkPrimary,
                        modifier = Modifier.weight(1f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Spacer(Modifier.width(8.dp))
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(50))
                            .background(TealSoft)
                            .padding(horizontal = 9.dp, vertical = 4.dp)
                    ) {
                        Text("0% Markup", color = EmirattestTeal, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    }
                }

                Spacer(Modifier.height(12.dp))

                // 7 Real-Flag Track Pills
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    EmirattestCatalog.quickTracks.forEach { tr ->
                        val selected = tr.id == activeTrack.id
                        Row(
                            modifier = Modifier
                                .clip(RoundedCornerShape(10.dp))
                                .background(if (selected) MidnightNavy else Color(0xFFF3F8FE))
                                .border(1.dp, if (selected) MidnightNavy else SoftBorder, RoundedCornerShape(10.dp))
                                .clickable { vm.selectCalcTrack(tr.id) }
                                .padding(horizontal = 10.dp, vertical = 7.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            FramerFlag(tr.flagRes, width = 18.dp, height = 13.dp)
                            Text(
                                text = tr.shortLabel,
                                color = if (selected) Color.White else InkPrimary,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1
                            )
                        }
                    }
                }

                Spacer(Modifier.height(12.dp))

                // Row 1: Fixed Govt
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(13.dp))
                        .background(CeruleanSoft)
                        .border(1.dp, Color(0xFFBAE6FD), RoundedCornerShape(13.dp))
                        .padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    NumberPill("1", CeruleanBlue)
                    Column(Modifier.weight(1f)) {
                        Text("Fixed govt fees", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                        Text(activeTrack.govtLabel, fontSize = 11.sp, color = InkSecondary, maxLines = 2, overflow = TextOverflow.Ellipsis)
                    }
                    Text("AED ${activeTrack.govtAed}", fontWeight = FontWeight.ExtraBold, fontSize = 14.5.sp, color = CeruleanBlue, maxLines = 1)
                }

                Spacer(Modifier.height(8.dp))

                // Row 2: Platform
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(13.dp))
                        .background(TealSoft)
                        .border(1.dp, Color(0xFF99F6E4), RoundedCornerShape(13.dp))
                        .padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    NumberPill("2", EmirattestTeal)
                    Column(Modifier.weight(1f)) {
                        Text("Platform fee", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                        Text(
                            "${if (state.calcBusiness) "B2B" else "Direct (up to 5 docs)"} · +AED ${String.format(Locale.US, "%.2f", vatAed)} VAT",
                            fontSize = 11.sp,
                            color = InkSecondary,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                    Text("AED $platformAed", fontWeight = FontWeight.ExtraBold, fontSize = 14.5.sp, color = EmirattestTeal, maxLines = 1)
                }

                Spacer(Modifier.height(8.dp))

                // Row 3: Optional Pickup (OFF by default)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(13.dp))
                        .background(if (state.calcNeedPickup) Color(0xFFF5F8FF) else Color(0xAAFFFFFF))
                        .border(1.dp, SoftBorder, RoundedCornerShape(13.dp))
                        .padding(horizontal = 12.dp, vertical = 8.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        NumberPill("3", InkMuted)
                        Column(Modifier.weight(1f)) {
                            Text("Pickup (optional)", fontWeight = FontWeight.SemiBold, fontSize = 13.sp, color = InkPrimary)
                            Text(
                                if (state.calcNeedPickup) "${state.calcEmirate} two-way: +AED $optionalCourier" else "Desk & digital MOFA free",
                                fontSize = 11.sp,
                                color = InkMuted
                            )
                        }
                        Switch(checked = state.calcNeedPickup, onCheckedChange = vm::toggleCalcPickup)
                    }
                    if (state.calcNeedPickup) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .horizontalScroll(rememberScrollState())
                                .padding(top = 6.dp),
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            EmirattestCatalog.optionalCourierOneWayByEmirate.keys.forEach { em ->
                                FilterChip(
                                    selected = state.calcEmirate == em,
                                    onClick = { vm.setCalcEmirate(em) },
                                    label = { Text(em, fontSize = 11.5.sp) }
                                )
                            }
                        }
                    }
                }

                Spacer(Modifier.height(12.dp))

                // Aurora Navy Total Box
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                        .background(
                            Brush.linearGradient(listOf(MidnightNavy, Color(0xFF0E3B78), Color(0xFF095F66)))
                        )
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text(
                                if (state.calcNeedPickup) "TOTAL (1 + 2 + COURIER)" else "MINIMUM (1 + 2 ONLY)",
                                color = EmeraldBright,
                                fontSize = 10.sp,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                String.format(Locale.US, "AED %,.2f", grandTotal),
                                color = Color.White,
                                fontFamily = BricolageGrotesqueFamily,
                                fontSize = 26.sp,
                                fontWeight = FontWeight.ExtraBold
                            )
                        }
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                            FramerFlag(activeTrack.flagRes, width = 24.dp, height = 16.dp)
                            Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = EmeraldBright, modifier = Modifier.size(13.dp))
                            FramerFlag(R.drawable.flag_ae, width = 24.dp, height = 16.dp)
                        }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                        EmirattestButton(
                            text = "Start Now",
                            onClick = onOpenCall,
                            modifier = Modifier.weight(1f),
                            tone = EmirattestButtonTone.VibrantOnDark
                        )
                        EmirattestOutlineButton(
                            text = "Safe Scan",
                            onClick = onGoScan,
                            modifier = Modifier.weight(1f),
                            onDark = true
                        )
                    }
                }
            }
        }

        // 5. Interactive 4-Step Visual Flow Strip
        item {
            val steps = listOf(
                Triple("01", "Select", "1 + 2 Split") to CeruleanBlue,
                Triple("02", "0 B Scan", "RAM Check") to AmberGold,
                Triple("03", "MOFA", "4-Step Chain") to RoyalPurple,
                Triple("04", "Verified", "QR + SHA-256") to EmirattestTeal
            )
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text(
                    text = "4-step attestation flow.",
                    fontFamily = BricolageGrotesqueFamily,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Bold,
                    color = InkPrimary
                )
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    steps.forEachIndexed { idx, (info, color) ->
                        val sel = idx == activeStepIdx
                        Column(
                            modifier = Modifier
                                .weight(1f)
                                .clip(RoundedCornerShape(14.dp))
                                .background(if (sel) Color(0xF5FFFFFF) else Color(0xCCFFFFFF))
                                .border(
                                    width = if (sel) 1.5.dp else 1.dp,
                                    color = if (sel) color else SoftBorder,
                                    shape = RoundedCornerShape(14.dp)
                                )
                                .clickable { activeStepIdx = idx }
                                .padding(horizontal = 8.dp, vertical = 10.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(26.dp)
                                    .clip(RoundedCornerShape(8.dp))
                                    .background(color),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(info.first, color = Color.White, fontFamily = JetBrainsMonoFamily, fontSize = 10.5.sp, fontWeight = FontWeight.Bold)
                            }
                            Text(info.second, color = InkPrimary, fontSize = 11.5.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                            Text(info.third, color = InkMuted, fontSize = 9.5.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            }
        }

        // 6. Horizontal Swipeable Popular Documents Carousel
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Popular documents",
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkPrimary
                    )
                    Text(
                        text = "18 Countries →",
                        color = CeruleanBlue,
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.clickable { onGoCountries("IN") }
                    )
                }

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    EmirattestCatalog.popularDocs.forEach { doc ->
                        val style = docStyle(doc.id)
                        Column(
                            modifier = Modifier
                                .width(210.dp)
                                .clip(RoundedCornerShape(18.dp))
                                .background(Color(0xEEFFFFFF))
                                .border(1.dp, SoftBorder, RoundedCornerShape(18.dp))
                                .clickable {
                                    vm.selectCalcTrack(doc.calcTrackId)
                                    vm.updateScanParams(docType = doc.scanDocType)
                                    onGoScan()
                                }
                                .padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                SquircleIconBadge(style.first, style.second, style.third, size = 40.dp)
                                Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = style.third, modifier = Modifier.size(16.dp))
                            }
                            Text(
                                text = doc.title,
                                color = InkPrimary,
                                fontFamily = BricolageGrotesqueFamily,
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                            Text(
                                text = doc.priceLine,
                                color = style.third,
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }
        }

        // 7. Compact Live Desk Pill
        item {
            FramerGlassCard(
                containerColor = Color(0xF0FFFFFF),
                borderColor = Color(0xFFBAE6FD),
                contentPadding = PaddingValues(14.dp),
                modifier = Modifier.clickable(onClick = onOpenChat)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    SquircleIconBadge(Icons.AutoMirrored.Rounded.Chat, CeruleanSoft, CeruleanBlue, size = 40.dp)
                    Column(Modifier.weight(1f)) {
                        Text("Bilingual EN / AR Live Desk", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                        Text("Ask fees, paperless rules or India Delhi steps", fontSize = 11.5.sp, color = InkSecondary)
                    }
                    Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = CeruleanBlue)
                }
            }
        }
    }
}

/* ============================================================================
   TAB 1: FRAMER OPTICAL ZERO-STORAGE SAFE SCAN (0 BYTES SAVED)
   ============================================================================ */
@Composable
private fun FramerSafeScanTab(
    state: AppUiState,
    vm: EmirattestViewModel,
    onPickFile: () -> Unit,
    onRunSample: () -> Unit,
    onProceed: () -> Unit
) {
    val quickOrigins = EmirattestCatalog.corridors.map { it.scanOriginName }
    val docTypes = listOf("educational" to "Degree", "personal" to "Marriage / Birth", "commercial" to "Commercial / POA")

    val scanAnim = rememberInfiniteTransition(label = "ramLaser")
    val laserPos by scanAnim.animateFloat(
        initialValue = 0.12f,
        targetValue = 0.88f,
        animationSpec = infiniteRepeatable(tween(2200, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "ramLaserY"
    )

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Animated Dark-Navy RAM Scanner Visual Header
        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(Brush.linearGradient(listOf(MidnightNavy, Color(0xFF0E3B78), Color(0xFF095F66))))
                    .padding(16.dp)
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(7.dp)) {
                            Icon(Icons.Rounded.Lock, contentDescription = null, tint = EmeraldBright, modifier = Modifier.size(16.dp))
                            Text("0 Bytes Stored · RAM Only", color = EmeraldBright, fontSize = 11.5.sp, fontWeight = FontWeight.Bold)
                        }
                        Text("AES-256-GCM", color = Color(0xFFBAE6FD), fontFamily = JetBrainsMonoFamily, fontSize = 10.sp)
                    }
                    Text(
                        text = "Zero-Storage Safe Scan",
                        color = Color.White,
                        fontFamily = BricolageGrotesqueFamily,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Bold
                    )

                    // Live Scanner Visual Viewport
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(64.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(Color.White.copy(alpha = 0.08f))
                            .border(1.dp, Color.White.copy(alpha = 0.16f), RoundedCornerShape(12.dp))
                    ) {
                        Row(
                            modifier = Modifier.fillMaxSize().padding(horizontal = 12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text("✓ Unlaminated", color = EmeraldBright, fontSize = 11.5.sp, fontWeight = FontWeight.SemiBold)
                            Text("✓ Name Match", color = EmeraldBright, fontSize = 11.5.sp, fontWeight = FontWeight.SemiBold)
                            Text("✓ Digital MOFA", color = EmeraldBright, fontSize = 11.5.sp, fontWeight = FontWeight.SemiBold)
                        }
                        Canvas(modifier = Modifier.matchParentSize()) {
                            val y = size.height * laserPos
                            drawLine(
                                brush = Brush.horizontalGradient(listOf(Color.Transparent, EmeraldBright, Color.Transparent)),
                                start = Offset(10f, y),
                                end = Offset(size.width - 10f, y),
                                strokeWidth = 3f
                            )
                        }
                    }
                }
            }
        }

        // Clean Scanner Inputs
        item {
            FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(16.dp)) {
                Text("1. Country", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                Spacer(Modifier.height(8.dp))
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    quickOrigins.forEach { country ->
                        val sel = state.scanOrigin == country
                        Row(
                            modifier = Modifier
                                .clip(RoundedCornerShape(10.dp))
                                .background(if (sel) MidnightNavy else Color(0xFFF3F8FE))
                                .border(1.dp, if (sel) MidnightNavy else SoftBorder, RoundedCornerShape(10.dp))
                                .clickable { vm.updateScanParams(origin = country) }
                                .padding(horizontal = 10.dp, vertical = 7.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            FramerFlag(EmirattestCatalog.flagResForCountryName(country), width = 20.dp, height = 14.dp)
                            Text(country, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = if (sel) Color.White else InkPrimary)
                        }
                    }
                }

                Spacer(Modifier.height(12.dp))
                Text("2. Document", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                Spacer(Modifier.height(8.dp))
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    docTypes.forEach { (k, label) ->
                        FilterChip(
                            selected = state.scanDocType == k,
                            onClick = { vm.updateScanParams(docType = k) },
                            label = { Text(label, fontSize = 12.sp) }
                        )
                    }
                }

                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = state.scanRequirement,
                    onValueChange = { vm.updateScanParams(requirement = it) },
                    label = { Text("3. Purpose") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(ButtonRadius),
                    colors = emirattestInputColors()
                )

                Spacer(Modifier.height(14.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    EmirattestButton(
                        text = "Scan File",
                        onClick = onPickFile,
                        enabled = !state.scanLoading,
                        tone = EmirattestButtonTone.Teal,
                        leadingIcon = Icons.Rounded.UploadFile,
                        modifier = Modifier.weight(1.1f)
                    )
                    EmirattestOutlineButton(
                        text = if (state.scanLoading) "Checking…" else "Try Sample",
                        onClick = onRunSample,
                        enabled = !state.scanLoading,
                        modifier = Modifier.weight(1f)
                    )
                }

                if (state.scanLoading) {
                    Spacer(Modifier.height(10.dp))
                    LinearProgressIndicator(modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)), color = EmirattestTeal)
                }
            }
        }

        state.scanResult?.let { res ->
            item {
                FramerGlassCard(containerColor = TealSoft, borderColor = Color(0xFF99F6E4), contentPadding = PaddingValues(14.dp)) {
                    Text("✓ 0 Bytes Saved · RAM Wipe Verified", fontWeight = FontWeight.Bold, color = EmirattestTeal, fontSize = 14.sp)
                    Text("${res.encryption} · ${res.bytesZeroed} B zeroed", fontSize = 12.sp, color = InkPrimary)
                    Text("SHA-256: ${res.wipeProofSha256.take(24)}…", fontFamily = JetBrainsMonoFamily, fontSize = 11.sp, color = InkSecondary)
                }
            }
            items(res.steps) { st ->
                FramerGlassCard(contentPadding = PaddingValues(12.dp), cornerRadius = 14.dp) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        NumberPill("${st.step}", CeruleanBlue)
                        Column(Modifier.weight(1f)) {
                            Text(st.title, fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                            Text("${st.authority} · ${st.estDays}", fontSize = 11.5.sp, color = InkSecondary)
                        }
                        if (st.officialFeeAed > 0) {
                            Text("AED ${st.officialFeeAed}", fontWeight = FontWeight.Bold, fontSize = 12.5.sp, color = EmirattestTeal)
                        }
                    }
                }
            }
            items(res.quotes) { q ->
                FramerGlassCard(
                    containerColor = if (q.isDirect) TealSoft else Color(0xEEFFFFFF),
                    borderColor = if (q.isDirect) EmirattestTeal else SoftBorder,
                    contentPadding = PaddingValues(14.dp),
                    cornerRadius = 15.dp
                ) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                        Text(q.name, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Spacer(Modifier.width(8.dp))
                        Text(String.format(Locale.US, "AED %,.2f", q.totalAed), fontWeight = FontWeight.ExtraBold, fontSize = 15.sp, color = if (q.isDirect) EmirattestTeal else InkPrimary)
                    }
                    Spacer(Modifier.height(4.dp))
                    Text(
                        "1. Govt AED ${q.officialChargesAed.toInt()} · 2. Fee+VAT AED ${String.format(Locale.US, "%.2f", q.serviceChargeAed + q.platformChargeAed + q.vatAed)}",
                        fontSize = 11.5.sp,
                        color = InkSecondary
                    )
                }
            }
            item {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    EmirattestOutlineButton(
                        text = "Free Learn",
                        onClick = { vm.setScanDecision("educational") },
                        modifier = Modifier.weight(1f)
                    )
                    EmirattestButton(
                        text = "Proceed (AED 39)",
                        onClick = {
                            vm.setScanDecision("proceed")
                            onProceed()
                        },
                        tone = EmirattestButtonTone.Teal,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }
    }
}

/* ============================================================================
   TAB 2: 18 COUNTRIES REAL-FLAG HUB (Zero Clutter)
   ============================================================================ */
@Composable
private fun FramerCountriesTab(
    state: AppUiState,
    vm: EmirattestViewModel,
    onStartCountryScan: (CountryCorridor) -> Unit,
    onBookDesk: () -> Unit
) {
    val q = state.searchQuery.trim().lowercase(Locale.US)
    val filtered = EmirattestCatalog.corridors.filter { c ->
        q.isEmpty() || c.fullName.lowercase().contains(q) || c.region.lowercase().contains(q) ||
            c.steps.any { it.lowercase().contains(q) }
    }
    val selected = filtered.find { it.code == state.selectedCountryCode } ?: filtered.firstOrNull() ?: EmirattestCatalog.corridors.first()

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            OutlinedTextField(
                value = state.searchQuery,
                onValueChange = vm::updateSearch,
                placeholder = { Text("Search India, UK, USA, Germany, Apostille…", fontSize = 13.5.sp) },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = CeruleanBlue) },
                singleLine = true,
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(14.dp),
                colors = emirattestInputColors()
            )
        }

        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                filtered.forEach { c ->
                    val isSel = c.code == selected.code
                    Row(
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .background(if (isSel) MidnightNavy else Color(0xEEFFFFFF))
                            .border(1.dp, if (isSel) MidnightNavy else SoftBorder, RoundedCornerShape(12.dp))
                            .clickable { vm.selectCountry(c.code) }
                            .padding(horizontal = 11.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(7.dp)
                    ) {
                        FramerFlag(c.flagRes, width = 24.dp, height = 16.dp)
                        Text(
                            text = c.shortName,
                            fontSize = 12.5.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (isSel) Color.White else InkPrimary
                        )
                    }
                }
            }
        }

        item {
            FramerGlassCard(cornerRadius = 20.dp, contentPadding = PaddingValues(16.dp)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    FramerFlag(selected.flagRes, width = 34.dp, height = 23.dp)
                    Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = CeruleanBlue, modifier = Modifier.size(15.dp))
                    FramerFlag(R.drawable.flag_ae, width = 34.dp, height = 23.dp)
                    Column(Modifier.weight(1f)) {
                        Text(selected.fullName, fontFamily = BricolageGrotesqueFamily, fontWeight = FontWeight.Bold, fontSize = 17.sp, color = InkPrimary)
                        Text("${selected.region} · ${selected.timeline}", fontSize = 11.5.sp, color = EmirattestTeal, fontWeight = FontWeight.SemiBold)
                    }
                }

                Spacer(Modifier.height(12.dp))
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(12.dp))
                        .background(CeruleanSoft)
                        .padding(12.dp)
                ) {
                    Text("1. Fixed govt (0% markup)", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = CeruleanBlue)
                    Text(selected.fixedGovtNote, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
                }

                Spacer(Modifier.height(8.dp))
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(12.dp))
                        .background(TealSoft)
                        .padding(12.dp)
                ) {
                    Text("2. Platform fee", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = EmirattestTeal)
                    Text("AED 39 Direct (up to 5 docs) · AED 19 B2B", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
                }

                Spacer(Modifier.height(12.dp))
                val stepColors = listOf(CeruleanBlue, CobaltBlue, RoyalPurple, EmirattestTeal)
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    selected.steps.forEachIndexed { idx, stepText ->
                        Row(verticalAlignment = Alignment.Top, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            NumberPill("0${idx + 1}", stepColors[idx % stepColors.size])
                            Text(stepText, fontSize = 13.sp, color = InkPrimary, lineHeight = 18.sp, modifier = Modifier.padding(top = 2.dp))
                        }
                    }
                }

                Spacer(Modifier.height(12.dp))
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(12.dp))
                        .background(AmberSoft)
                        .padding(11.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(Icons.Rounded.Info, contentDescription = null, tint = AmberGold, modifier = Modifier.size(16.dp))
                    Text(selected.ruleTip, fontSize = 11.5.sp, color = Color(0xFF78350F), lineHeight = 16.sp)
                }

                Spacer(Modifier.height(14.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    EmirattestOutlineButton(
                        text = "Safe Scan",
                        onClick = { onStartCountryScan(selected) },
                        modifier = Modifier.weight(1f)
                    )
                    EmirattestButton(
                        text = "Start Now",
                        onClick = onBookDesk,
                        tone = EmirattestButtonTone.Teal,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }
    }
}

/* ============================================================================
   TAB 3: TRACK ORDER, VERIFICATION TOOLS & DESK (Zero Field Collision)
   ============================================================================ */
@Composable
private fun FramerTrackTab(
    state: AppUiState,
    vm: EmirattestViewModel,
    onOpenChat: () -> Unit,
    onOpenCall: () -> Unit,
    onOpenSettings: () -> Unit
) {
    var caseRef by remember { mutableStateOf("") }
    var last4 by remember { mutableStateOf("") }
    var sealCode by remember { mutableStateOf("") }
    var urlCheck by remember { mutableStateOf("https://www.mofa.gov.ae/en/services/attestation") }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(16.dp)) {
                Text("Track Your Order", fontFamily = BricolageGrotesqueFamily, fontWeight = FontWeight.Bold, fontSize = 17.sp, color = InkPrimary)
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = caseRef,
                    onValueChange = { caseRef = it },
                    label = { Text("Reference (EMT-...)") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(ButtonRadius),
                    colors = emirattestInputColors()
                )
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(
                    value = last4,
                    onValueChange = { last4 = it.take(4) },
                    label = { Text("Last 4 phone digits") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(ButtonRadius),
                    colors = emirattestInputColors()
                )
                Spacer(Modifier.height(12.dp))
                EmirattestButton(
                    text = "Check Live Status",
                    onClick = { vm.trackPublicCase(caseRef, last4) },
                    enabled = !state.busyAction && caseRef.isNotBlank() && last4.length == 4,
                    tone = EmirattestButtonTone.Teal,
                    modifier = Modifier.fillMaxWidth()
                )
                state.trackResult?.let { tr ->
                    Spacer(Modifier.height(10.dp))
                    Text(
                        "${tr.ref} · ${tr.statusLabel}\nNext: ${tr.nextAction}",
                        fontSize = 12.5.sp,
                        color = EmirattestTeal,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        }

        // Desk Action Bento Pair
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                FramerGlassCard(
                    modifier = Modifier.weight(1f).clickable(onClick = onOpenChat),
                    contentPadding = PaddingValues(14.dp)
                ) {
                    SquircleIconBadge(Icons.AutoMirrored.Rounded.Chat, CeruleanSoft, CeruleanBlue, size = 38.dp)
                    Spacer(Modifier.height(8.dp))
                    Text("Live Chat", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                    Text("EN / AR Desk", fontSize = 11.5.sp, color = InkSecondary)
                }
                FramerGlassCard(
                    modifier = Modifier.weight(1f).clickable(onClick = onOpenCall),
                    contentPadding = PaddingValues(14.dp)
                ) {
                    SquircleIconBadge(Icons.Rounded.Call, TealSoft, EmirattestTeal, size = 38.dp)
                    Spacer(Modifier.height(8.dp))
                    Text("Dubai Desk", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                    Text("4-hr Callback", fontSize = 11.5.sp, color = InkSecondary)
                }
            }
        }

        // SHA-256 Custody Seal & Official UAE URL Guard
        item {
            FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(16.dp)) {
                Text("SHA-256 Seal & URL Guard", fontFamily = BricolageGrotesqueFamily, fontWeight = FontWeight.Bold, fontSize = 16.5.sp, color = InkPrimary)
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    value = sealCode,
                    onValueChange = { sealCode = it },
                    label = { Text("Seal Code (EMT-SEAL-...)") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(ButtonRadius),
                    colors = emirattestInputColors()
                )
                Spacer(Modifier.height(8.dp))
                EmirattestButton(
                    text = "Verify Custody Seal",
                    onClick = { vm.verifyCustodySeal(sealCode) },
                    enabled = !state.busyAction && sealCode.isNotBlank(),
                    tone = EmirattestButtonTone.Teal,
                    modifier = Modifier.fillMaxWidth()
                )
                state.sealResult?.let { sl ->
                    Spacer(Modifier.height(6.dp))
                    Text("Valid · ${sl.caseRef} · ${sl.routeTitle}", fontSize = 12.sp, color = EmirattestTeal, fontWeight = FontWeight.SemiBold)
                }

                Spacer(Modifier.height(12.dp))
                HorizontalDivider(color = SoftBorder)
                Spacer(Modifier.height(12.dp))

                OutlinedTextField(
                    value = urlCheck,
                    onValueChange = { urlCheck = it },
                    label = { Text("Official UAE / Embassy URL") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(ButtonRadius),
                    colors = emirattestInputColors()
                )
                Spacer(Modifier.height(8.dp))
                EmirattestButton(
                    text = "Check Link Safety",
                    onClick = { vm.verifyOfficialLink(urlCheck) },
                    enabled = !state.busyAction && urlCheck.isNotBlank(),
                    tone = EmirattestButtonTone.Navy,
                    modifier = Modifier.fillMaxWidth()
                )
                state.linkResult?.let { lk ->
                    val good = lk.verdict == "VERIFIED_OFFICIAL"
                    Spacer(Modifier.height(6.dp))
                    Text(
                        "${lk.label} (${lk.host})\n${lk.advice}",
                        fontSize = 12.sp,
                        color = if (good) EmirattestTeal else CoralAction,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        }

        item {
            EmirattestOutlineButton(
                text = "Settings, Language & UAE PDPL",
                onClick = onOpenSettings,
                leadingIcon = Icons.Rounded.Settings,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}

@Composable
private fun NumberPill(num: String, color: Color) {
    Box(
        modifier = Modifier
            .size(26.dp)
            .clip(RoundedCornerShape(8.dp))
            .background(color),
        contentAlignment = Alignment.Center
    ) {
        Text(num, color = Color.White, fontFamily = JetBrainsMonoFamily, fontWeight = FontWeight.SemiBold, fontSize = 11.5.sp)
    }
}

private fun docStyle(id: String): Triple<ImageVector, Color, Color> = when (id) {
    "degree" -> Triple(Icons.Rounded.School, CeruleanSoft, CeruleanBlue)
    "family" -> Triple(Icons.Rounded.FamilyRestroom, CoralSoft, CoralAction)
    "moj" -> Triple(Icons.Rounded.Translate, TealSoft, EmirattestTeal)
    "poa" -> Triple(Icons.Rounded.BusinessCenter, CobaltSoft, CobaltBlue)
    "pcc" -> Triple(Icons.Rounded.VerifiedUser, AmberSoft, AmberGold)
    else -> Triple(Icons.Rounded.WorkspacePremium, PurpleSoft, RoyalPurple)
}
