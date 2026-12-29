package com.emirattest.app.ui.screens

import androidx.annotation.DrawableRes
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.data.CountryCorridor
import com.emirattest.app.data.EmirattestCatalog
import com.emirattest.app.data.QuickCalcTrack
import com.emirattest.app.ui.components.BrandHairline
import com.emirattest.app.ui.components.SquircleIconBadge
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel
import java.util.Locale

/**
 * Day-1 Ultra-Simple 4-Tab Material 3 Android App:
 *   0 = Home      (Real Flag 1+2 Minimum Fee Calculator + Exact 4-Step Workflow + 6 Popular Docs)
 *   1 = Safe Scan (Zero-Storage AES-256-GCM RAM Document Scan + Free Education vs Proceed)
 *   2 = Countries (All 18 Countries with Real Flag Photos + Search + Exact 4-Step Chains)
 *   3 = Track     (Order Tracking, Live Bilingual Desk, 4-hr Callback, SHA-256 Seal & URL Guard)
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

    Scaffold(
        containerColor = FrostBg,
        topBar = {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(
                        Brush.horizontalGradient(
                            colors = listOf(MidnightNavy, Color(0xFF0E3B78), Color(0xFF095F66))
                        )
                    )
                    .statusBarsPadding()
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(9.dp),
                        modifier = Modifier.clickable { vm.selectHubTab(0) }
                    ) {
                        Box(
                            modifier = Modifier
                                .size(32.dp)
                                .clip(RoundedCornerShape(9.dp))
                                .background(Color.White)
                                .padding(4.dp)
                        ) {
                            Image(
                                painter = painterResource(id = R.drawable.emirattest_mark),
                                contentDescription = "emirattest.com",
                                modifier = Modifier.fillMaxSize(),
                                contentScale = ContentScale.Fit
                            )
                        }
                        Column {
                            Text(
                                text = if (state.staffMode) "emirattest PRO" else "emirattest.com",
                                color = Color.White,
                                fontSize = 16.5.sp,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = if (state.arabicMode) "تصديق الخارجية والسفارات" else "UAE MOFA · 0% Govt Markup",
                                color = Color(0xFF5EEAD4),
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Medium
                            )
                        }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                        TextButton(
                            onClick = vm::toggleArabic,
                            contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp),
                            modifier = Modifier.height(34.dp)
                        ) {
                            Text(
                                if (state.arabicMode) "EN" else "عربي",
                                color = Color.White,
                                fontSize = 12.5.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        IconButton(
                            onClick = onOpenChat,
                            modifier = Modifier
                                .size(36.dp)
                                .clip(RoundedCornerShape(10.dp))
                                .background(Color.White.copy(alpha = 0.14f))
                        ) {
                            Icon(Icons.AutoMirrored.Rounded.Chat, contentDescription = "Live Chat", tint = Color.White, modifier = Modifier.size(18.dp))
                        }
                        IconButton(
                            onClick = onOpenProfile,
                            modifier = Modifier
                                .size(36.dp)
                                .clip(RoundedCornerShape(10.dp))
                                .background(Color.White.copy(alpha = 0.14f))
                        ) {
                            Icon(Icons.Rounded.Person, contentDescription = "Account", tint = Color.White, modifier = Modifier.size(18.dp))
                        }
                    }
                }
                BrandHairline()
            }
        },
        bottomBar = {
            NavigationBar(
                containerColor = SurfaceWhite,
                tonalElevation = 8.dp
            ) {
                val navItems = if (state.arabicMode) {
                    listOf(
                        Triple("الرئيسية", Icons.Rounded.Home, 0),
                        Triple("فحص آمن", Icons.Rounded.DocumentScanner, 1),
                        Triple("الدول", Icons.Rounded.Public, 2),
                        Triple("تتبع", Icons.Rounded.TrackChanges, 3)
                    )
                } else {
                    listOf(
                        Triple("Home", Icons.Rounded.Home, 0),
                        Triple("Safe Scan", Icons.Rounded.DocumentScanner, 1),
                        Triple("Countries", Icons.Rounded.Public, 2),
                        Triple("Track", Icons.Rounded.TrackChanges, 3)
                    )
                }
                navItems.forEach { (label, icon, idx) ->
                    NavigationBarItem(
                        selected = state.selectedHubTab == idx,
                        onClick = { vm.selectHubTab(idx) },
                        icon = { Icon(icon, contentDescription = label) },
                        label = { Text(label, fontSize = 11.5.sp, fontWeight = FontWeight.SemiBold) },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = CeruleanBlue,
                            selectedTextColor = CeruleanBlue,
                            indicatorColor = CeruleanSoft,
                            unselectedIconColor = InkMuted,
                            unselectedTextColor = InkMuted
                        )
                    )
                }
            }
        }
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            // Optional Live Status / Error Toast Banner
            state.statusBanner?.let { msg ->
                Surface(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 6.dp),
                    color = TealSoft,
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(msg, color = EmirattestTeal, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                        IconButton(onClick = vm::clearBanners, modifier = Modifier.size(24.dp)) {
                            Icon(Icons.Rounded.Close, contentDescription = "Dismiss", tint = EmirattestTeal, modifier = Modifier.size(16.dp))
                        }
                    }
                }
            }
            state.errorBanner?.let { err ->
                Surface(
                    modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 6.dp),
                    color = CoralSoft,
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(err, color = CoralAction, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                        IconButton(onClick = vm::clearBanners, modifier = Modifier.size(24.dp)) {
                            Icon(Icons.Rounded.Close, contentDescription = "Dismiss", tint = CoralAction, modifier = Modifier.size(16.dp))
                        }
                    }
                }
            }

            when (state.selectedHubTab) {
                0 -> SimpleHomeTab(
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
                1 -> SimpleSafeScanTab(
                    state = state,
                    vm = vm,
                    onPickFile = { filePicker.launch("*/*") },
                    onRunSample = { vm.runSafeScanFromUri(context, null) },
                    onProceed = onOpenCall
                )
                2 -> SimpleCountriesTab(
                    state = state,
                    vm = vm,
                    onStartCountryScan = { corridor ->
                        vm.updateScanParams(origin = corridor.scanOriginName)
                        vm.selectHubTab(1)
                    },
                    onBookDesk = onOpenCall
                )
                else -> SimpleTrackAndDeskTab(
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

/* ============================================================================
   TAB 0: SIMPLE DAY-1 HOME (1+2 Calculator + 4-Step Workflow + 6 Popular Docs)
   ============================================================================ */
@Composable
private fun SimpleHomeTab(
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

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // 1. Real Country Flag Quick Strip
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Tap Your Country", fontSize = 15.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
                    Text(
                        "All 18 Countries →",
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = CeruleanBlue,
                        modifier = Modifier.clickable { onGoCountries("IN") }
                    )
                }
                Row(
                    modifier = Modifier.horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    EmirattestCatalog.corridors.take(9).forEach { c ->
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = SurfaceWhite,
                            shadowElevation = 1.dp,
                            modifier = Modifier
                                .border(1.dp, SoftBorder, RoundedCornerShape(12.dp))
                                .clickable { onGoCountries(c.code) }
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 8.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(7.dp)
                            ) {
                                FlagPhoto(c.flagRes, width = 28.dp, height = 19.dp)
                                Text(c.shortName, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
                            }
                        }
                    }
                }
            }
        }

        // 2. Simple 1 + 2 Minimum Fee Checker (Pickup Strictly Optional OFF by default)
        item {
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = SurfaceWhite,
                shadowElevation = 3.dp,
                modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFFCDE2F6), RoundedCornerShape(20.dp))
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text("MINIMUM FEE CHECKER", fontSize = 10.5.sp, fontWeight = FontWeight.ExtraBold, color = EmirattestTeal, letterSpacing = 0.8.sp)
                            Text("1. Fixed Govt + 2. Platform Only", fontSize = 16.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
                        }
                        Surface(color = TealSoft, shape = RoundedCornerShape(20.dp)) {
                            Text("0% Markup", color = EmirattestTeal, fontSize = 11.sp, fontWeight = FontWeight.Bold, modifier = Modifier.padding(horizontal = 9.dp, vertical = 4.dp))
                        }
                    }

                    // Track Selector Pills with Real Flags
                    Row(
                        modifier = Modifier.horizontalScroll(rememberScrollState()),
                        horizontalArrangement = Arrangement.spacedBy(7.dp)
                    ) {
                        EmirattestCatalog.quickTracks.forEach { tr ->
                            val selected = tr.id == activeTrack.id
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = if (selected) MidnightNavy else FrostBg,
                                modifier = Modifier
                                    .border(1.dp, if (selected) MidnightNavy else SoftBorder, RoundedCornerShape(10.dp))
                                    .clickable { vm.selectCalcTrack(tr.id) }
                            ) {
                                Row(
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 7.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    FlagPhoto(tr.flagRes, width = 20.dp, height = 14.dp)
                                    Text(
                                        tr.shortLabel,
                                        color = if (selected) Color.White else InkPrimary,
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.SemiBold
                                    )
                                }
                            }
                        }
                    }

                    // Line 1: Cerulean Fixed Exact Govt Charge
                    Surface(color = Color(0xFFF0F9FF), shape = RoundedCornerShape(13.dp), modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFFBAE6FD), RoundedCornerShape(13.dp))) {
                        Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            NumberPill("1", CeruleanBlue)
                            Column(Modifier.weight(1f)) {
                                Text("Fixed exact govt charges", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                                Text(activeTrack.govtLabel, fontSize = 11.5.sp, color = InkSecondary, lineHeight = 15.sp)
                            }
                            Text("AED ${activeTrack.govtAed}", fontWeight = FontWeight.ExtraBold, fontSize = 14.5.sp, color = CeruleanBlue, maxLines = 1, softWrap = false)
                        }
                    }

                    // Line 2: Emerald emirattest.com Platform Charge
                    Surface(color = Color(0xFFECFEFC), shape = RoundedCornerShape(13.dp), modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFF99F6E4), RoundedCornerShape(13.dp))) {
                        Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            NumberPill("2", EmirattestTeal)
                            Column(Modifier.weight(1f)) {
                                Text("emirattest.com platform fee", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                                Text(
                                    "${if (state.calcBusiness) "Corporate B2B" else "Direct packet (up to 5 docs)"} · +AED ${String.format(Locale.US, "%.2f", vatAed)} 5% VAT",
                                    fontSize = 11.5.sp,
                                    color = InkSecondary
                                )
                            }
                            Text("AED $platformAed", fontWeight = FontWeight.ExtraBold, fontSize = 14.5.sp, color = EmirattestTeal, maxLines = 1, softWrap = false)
                        }
                    }

                    // Line 3: Strictly Optional Pickup & Delivery (OFF by default)
                    Surface(
                        color = if (state.calcNeedPickup) Color(0xFFF5F8FF) else SurfaceWhite,
                        shape = RoundedCornerShape(13.dp),
                        modifier = Modifier.fillMaxWidth().border(1.dp, SoftBorder, RoundedCornerShape(13.dp))
                    ) {
                        Column(Modifier.padding(horizontal = 12.dp, vertical = 8.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                                NumberPill("3", InkMuted)
                                Column(Modifier.weight(1f)) {
                                    Text("Pickup & delivery (optional)", fontWeight = FontWeight.SemiBold, fontSize = 13.sp, color = InkPrimary)
                                    Text(
                                        if (state.calcNeedPickup) "${state.calcEmirate} two-way: +AED $optionalCourier" else "OFF — only toggle if you need doorstep collection",
                                        fontSize = 11.sp,
                                        color = InkMuted
                                    )
                                }
                                Switch(
                                    checked = state.calcNeedPickup,
                                    onCheckedChange = vm::toggleCalcPickup
                                )
                            }
                            if (state.calcNeedPickup) {
                                Row(
                                    modifier = Modifier.horizontalScroll(rememberScrollState()).padding(top = 6.dp),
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
                    }

                    // Total Gradient Summary Card
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(
                                Brush.linearGradient(listOf(MidnightNavy, Color(0xFF0E3B78), Color(0xFF095F66)))
                            )
                            .padding(16.dp)
                    ) {
                        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Column {
                                    Text(
                                        if (state.calcNeedPickup) "TOTAL (1 + 2 + OPTIONAL 3)" else "MINIMUM TOTAL (1 + 2 ONLY)",
                                        color = Color(0xFF5EEAD4),
                                        fontSize = 10.5.sp,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Text(
                                        String.format(Locale.US, "AED %,.2f", grandTotal),
                                        color = Color.White,
                                        fontSize = 26.sp,
                                        fontWeight = FontWeight.ExtraBold
                                    )
                                }
                                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                                    FlagPhoto(activeTrack.flagRes, width = 26.dp, height = 18.dp)
                                    Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = Color(0xFF5EEAD4), modifier = Modifier.size(14.dp))
                                    FlagPhoto(R.drawable.flag_ae, width = 26.dp, height = 18.dp)
                                }
                            }
                            Text(activeTrack.summaryNote, color = Color.White.copy(alpha = 0.78f), fontSize = 11.5.sp)
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                                Button(
                                    onClick = onOpenCall,
                                    modifier = Modifier.weight(1f),
                                    shape = RoundedCornerShape(12.dp),
                                    colors = ButtonDefaults.buttonColors(containerColor = EmeraldBright, contentColor = Color(0xFF062238))
                                ) {
                                    Text("Start Attestation", fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                }
                                OutlinedButton(
                                    onClick = onGoScan,
                                    modifier = Modifier.weight(1f),
                                    shape = RoundedCornerShape(12.dp),
                                    colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White)
                                ) {
                                    Text("Free Scan", fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                                }
                            }
                        }
                    }
                }
            }
        }

        // 3. Exact 4-Step Visual Workflow (1 -> 2 -> 3 -> 4)
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("How It Works · 4 Simple Steps", fontSize = 16.5.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
                val steps = listOf(
                    Triple("01", "Pick Country & Document", "See exact fixed govt fees + AED 39 upfront") to CeruleanBlue,
                    Triple("02", "Free Zero-Storage Scan", "Check lamination, spelling & paperless rules") to AmberGold,
                    Triple("03", "Embassy & UAE MOFA", "Track every stamp live on App & WhatsApp") to RoyalPurple,
                    Triple("04", "Attested & Ready", "Digital QR, Dubai desk, or optional delivery") to EmirattestTeal
                )
                steps.forEach { (info, color) ->
                    Surface(
                        color = SurfaceWhite,
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier.fillMaxWidth().border(1.dp, SoftBorder, RoundedCornerShape(14.dp))
                    ) {
                        Row(
                            modifier = Modifier.padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Box(
                                modifier = Modifier.size(34.dp).clip(RoundedCornerShape(10.dp)).background(color),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(info.first, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 12.5.sp)
                            }
                            Column(Modifier.weight(1f)) {
                                Text(info.second, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                                Text(info.third, fontSize = 12.sp, color = InkSecondary)
                            }
                        }
                    }
                }
            }
        }

        // 4. 6 Popular Document Types
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("Popular Documents", fontSize = 16.5.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
                EmirattestCatalog.popularDocs.forEach { doc ->
                    val style = docStyle(doc.id)
                    Surface(
                        color = SurfaceWhite,
                        shape = RoundedCornerShape(15.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .border(1.dp, SoftBorder, RoundedCornerShape(15.dp))
                            .clickable {
                                vm.selectCalcTrack(doc.calcTrackId)
                                vm.updateScanParams(docType = doc.scanDocType)
                                onGoScan()
                            }
                    ) {
                        Row(
                            modifier = Modifier.padding(13.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            SquircleIconBadge(style.first, style.second, style.third, size = 44.dp)
                            Column(Modifier.weight(1f)) {
                                Text(doc.title, fontWeight = FontWeight.Bold, fontSize = 14.5.sp, color = InkPrimary)
                                Text(doc.subLine, fontSize = 11.5.sp, color = InkSecondary, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Text(doc.priceLine, fontSize = 12.sp, fontWeight = FontWeight.Bold, color = style.third)
                            }
                            Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = InkMuted)
                        }
                    }
                }
            }
        }

        // Quick Live Desk Help Bar
        item {
            Surface(
                color = CeruleanSoft,
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth().clickable(onClick = onOpenChat)
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    SquircleIconBadge(Icons.AutoMirrored.Rounded.Chat, SurfaceWhite, CeruleanBlue, size = 40.dp)
                    Column(Modifier.weight(1f)) {
                        Text("Not sure which step you need?", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                        Text("Ask our bilingual EN / AR desk now — instant answer", fontSize = 12.sp, color = InkSecondary)
                    }
                    Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = CeruleanBlue)
                }
            }
        }
    }
}

/* ============================================================================
   TAB 1: ONE-TAP ZERO-STORAGE SAFE SCAN (0 BYTES SAVED)
   ============================================================================ */
@Composable
private fun SimpleSafeScanTab(
    state: AppUiState,
    vm: EmirattestViewModel,
    onPickFile: () -> Unit,
    onRunSample: () -> Unit,
    onProceed: () -> Unit
) {
    val quickOrigins = listOf("India", "United Kingdom", "United States", "Philippines", "Pakistan", "Canada", "Australia", "Germany", "Egypt")
    val docTypes = listOf("educational" to "Degree", "personal" to "Marriage / Birth / PCC", "commercial" to "Commercial / POA")

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Surface(
                shape = RoundedCornerShape(18.dp),
                color = MidnightNavy,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Icon(Icons.Rounded.Shield, contentDescription = null, tint = Color(0xFF5EEAD4), modifier = Modifier.size(20.dp))
                        Text("Zero-Storage Private Safe Scan", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                    }
                    Text(
                        "Scan your certificate in volatile AES-256-GCM RAM (0 bytes saved). Get exact steps + Emirattest Direct (AED 39) & registered agent quotes. Use free for learning or proceed.",
                        color = Color.White.copy(alpha = 0.8f),
                        fontSize = 12.5.sp,
                        lineHeight = 18.sp
                    )
                }
            }
        }

        item {
            Surface(
                color = SurfaceWhite,
                shape = RoundedCornerShape(18.dp),
                modifier = Modifier.fillMaxWidth().border(1.dp, SoftBorder, RoundedCornerShape(18.dp))
            ) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("1. Issuing Country", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        quickOrigins.forEach { country ->
                            val sel = state.scanOrigin == country
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = if (sel) CeruleanSoft else FrostBg,
                                modifier = Modifier
                                    .border(1.dp, if (sel) CeruleanBlue else SoftBorder, RoundedCornerShape(10.dp))
                                    .clickable { vm.updateScanParams(origin = country) }
                            ) {
                                Row(
                                    modifier = Modifier.padding(horizontal = 9.dp, vertical = 7.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    FlagPhoto(EmirattestCatalog.flagResForCountryName(country), width = 22.dp, height = 15.dp)
                                    Text(country, fontSize = 12.sp, fontWeight = if (sel) FontWeight.Bold else FontWeight.Medium, color = InkPrimary)
                                }
                            }
                        }
                    }

                    Text("2. Document Type", fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        docTypes.forEach { (k, label) ->
                            FilterChip(
                                selected = state.scanDocType == k,
                                onClick = { vm.updateScanParams(docType = k) },
                                label = { Text(label, fontSize = 12.sp) }
                            )
                        }
                    }

                    OutlinedTextField(
                        value = state.scanRequirement,
                        onValueChange = { vm.updateScanParams(requirement = it) },
                        label = { Text("3. What do you need it for?") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp)
                    )

                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                        Button(
                            onClick = onPickFile,
                            enabled = !state.scanLoading,
                            modifier = Modifier.weight(1.2f),
                            shape = RoundedCornerShape(13.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = CeruleanBlue),
                            contentPadding = PaddingValues(vertical = 13.dp)
                        ) {
                            Icon(Icons.Rounded.UploadFile, contentDescription = null, modifier = Modifier.size(18.dp))
                            Spacer(Modifier.width(6.dp))
                            Text("Scan / Upload", fontWeight = FontWeight.Bold)
                        }
                        OutlinedButton(
                            onClick = onRunSample,
                            enabled = !state.scanLoading,
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(13.dp),
                            contentPadding = PaddingValues(vertical = 13.dp)
                        ) {
                            Text(if (state.scanLoading) "Checking..." else "Try Sample", fontWeight = FontWeight.SemiBold)
                        }
                    }

                    if (state.scanLoading) {
                        LinearProgressIndicator(modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)), color = EmirattestTeal)
                    }
                }
            }
        }

        state.scanResult?.let { res ->
            item {
                Surface(color = TealSoft, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
                    Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Text("✓ 0 Bytes Saved · RAM Wipe Verified", fontWeight = FontWeight.Bold, color = EmirattestTeal, fontSize = 14.sp)
                        Text("${res.encryption} · ${res.bytesZeroed} bytes zeroed", fontSize = 12.sp, color = InkPrimary)
                        Text("Proof SHA-256: ${res.wipeProofSha256.take(26)}…", fontSize = 11.sp, color = InkSecondary)
                    }
                }
            }

            item {
                Text("Exact Steps For Your Document", fontWeight = FontWeight.Bold, fontSize = 15.5.sp, color = InkPrimary)
            }
            items(res.steps) { st ->
                Surface(color = SurfaceWhite, shape = RoundedCornerShape(13.dp), modifier = Modifier.fillMaxWidth().border(1.dp, SoftBorder, RoundedCornerShape(13.dp))) {
                    Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        NumberPill("${st.step}", CeruleanBlue)
                        Column(Modifier.weight(1f)) {
                            Text(st.title, fontWeight = FontWeight.Bold, fontSize = 13.5.sp, color = InkPrimary)
                            Text("${st.authority} · ${st.estDays}", fontSize = 12.sp, color = InkSecondary)
                        }
                        if (st.officialFeeAed > 0) {
                            Text("AED ${st.officialFeeAed}", fontWeight = FontWeight.Bold, fontSize = 12.5.sp, color = EmirattestTeal)
                        }
                    }
                }
            }

            item {
                Text("Exact Cost Comparison (Us vs Registered Agents)", fontWeight = FontWeight.Bold, fontSize = 15.5.sp, color = InkPrimary)
            }
            items(res.quotes) { q ->
                Surface(
                    color = if (q.isDirect) Color(0xFFECFEFC) else SurfaceWhite,
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth().border(1.dp, if (q.isDirect) EmirattestTeal else SoftBorder, RoundedCornerShape(14.dp))
                ) {
                    Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Text(q.name, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                            Text(String.format(Locale.US, "AED %,.2f", q.totalAed), fontWeight = FontWeight.ExtraBold, fontSize = 15.sp, color = if (q.isDirect) EmirattestTeal else InkPrimary)
                        }
                        Text(
                            "1. Fixed Govt: AED ${q.officialChargesAed.toInt()} · 2. Service/Platform + VAT: AED ${String.format(Locale.US, "%.2f", q.serviceChargeAed + q.platformChargeAed + q.vatAed)} · 3. Optional Pickup: AED ${q.courierAed.toInt()}",
                            fontSize = 11.5.sp,
                            color = InkSecondary
                        )
                    }
                }
            }

            item {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    OutlinedButton(
                        onClick = { vm.setScanDecision("educational") },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(13.dp)
                    ) { Text("Just Learning (Free)", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold) }
                    Button(
                        onClick = {
                            vm.setScanDecision("proceed")
                            onProceed()
                        },
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(13.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = EmirattestTeal)
                    ) { Text("Proceed (AED 39)", fontSize = 12.5.sp, fontWeight = FontWeight.Bold) }
                }
            }
        }
    }
}

/* ============================================================================
   TAB 2: 18 COUNTRIES WITH REAL FLAGS + INSTANT 4-STEP CHAIN
   ============================================================================ */
@Composable
private fun SimpleCountriesTab(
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
                placeholder = { Text("Search India, SDM, UK, USA, Germany, Apostille...", fontSize = 13.5.sp) },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = CeruleanBlue) },
                singleLine = true,
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(14.dp),
                colors = OutlinedTextFieldDefaults.colors(focusedContainerColor = SurfaceWhite, unfocusedContainerColor = SurfaceWhite)
            )
        }

        // Real Country Flag Selector Row
        item {
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                filtered.forEach { c ->
                    val isSel = c.code == selected.code
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (isSel) CeruleanSoft else SurfaceWhite,
                        modifier = Modifier
                            .border(1.5.dp, if (isSel) CeruleanBlue else SoftBorder, RoundedCornerShape(12.dp))
                            .clickable { vm.selectCountry(c.code) }
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(7.dp)
                        ) {
                            FlagPhoto(c.flagRes, width = 28.dp, height = 19.dp)
                            Text(c.shortName, fontSize = 12.5.sp, fontWeight = if (isSel) FontWeight.Bold else FontWeight.Medium, color = InkPrimary)
                        }
                    }
                }
            }
        }

        // Selected Country Exact Steps Card
        item {
            Surface(
                color = SurfaceWhite,
                shape = RoundedCornerShape(20.dp),
                shadowElevation = 2.dp,
                modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFFCDE2F6), RoundedCornerShape(20.dp))
            ) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        FlagPhoto(selected.flagRes, width = 40.dp, height = 27.dp)
                        Icon(Icons.AutoMirrored.Rounded.ArrowForward, contentDescription = null, tint = CeruleanBlue, modifier = Modifier.size(16.dp))
                        FlagPhoto(R.drawable.flag_ae, width = 40.dp, height = 27.dp)
                        Column(Modifier.weight(1f)) {
                            Text(selected.fullName, fontWeight = FontWeight.Bold, fontSize = 17.sp, color = InkPrimary)
                            Text("${selected.region} · ${selected.timeline}", fontSize = 12.sp, color = EmirattestTeal, fontWeight = FontWeight.SemiBold)
                        }
                    }

                    Surface(color = Color(0xFFF0F9FF), shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth()) {
                        Column(Modifier.padding(12.dp)) {
                            Text("1. Fixed exact government fees (0% markup)", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = CeruleanBlue)
                            Text(selected.fixedGovtNote, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
                        }
                    }
                    Surface(color = Color(0xFFECFEFC), shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth()) {
                        Column(Modifier.padding(12.dp)) {
                            Text("2. emirattest.com platform charge", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = EmirattestTeal)
                            Text("AED 39 Direct (up to 5 docs) · AED 19 Corporate B2B", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
                        }
                    }

                    Text("Exact Step-by-Step Chain", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                    val stepColors = listOf(CeruleanBlue, CobaltBlue, RoyalPurple, EmirattestTeal)
                    selected.steps.forEachIndexed { idx, stepText ->
                        Row(verticalAlignment = Alignment.Top, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            NumberPill("0${idx + 1}", stepColors[idx % stepColors.size])
                            Text(stepText, fontSize = 13.sp, color = InkPrimary, lineHeight = 18.sp, modifier = Modifier.padding(top = 3.dp))
                        }
                    }

                    Surface(color = AmberSoft, shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth()) {
                        Row(Modifier.padding(11.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Icon(Icons.Rounded.Info, contentDescription = null, tint = AmberGold, modifier = Modifier.size(17.dp))
                            Text(selected.ruleTip, fontSize = 12.sp, color = Color(0xFF78350F), lineHeight = 17.sp)
                        }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                        Button(
                            onClick = { onStartCountryScan(selected) },
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = CeruleanBlue)
                        ) { Text("Free Scan", fontWeight = FontWeight.Bold) }
                        Button(
                            onClick = onBookDesk,
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(12.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = EmirattestTeal)
                        ) { Text("Start Now", fontWeight = FontWeight.Bold) }
                    }
                }
            }
        }
    }
}

/* ============================================================================
   TAB 3: TRACK ORDER, LIVE DESK, SHA-256 SEAL & OFFICIAL URL GUARD
   ============================================================================ */
@Composable
private fun SimpleTrackAndDeskTab(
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
        // 1. Track Order
        item {
            Surface(color = SurfaceWhite, shape = RoundedCornerShape(18.dp), modifier = Modifier.fillMaxWidth().border(1.dp, SoftBorder, RoundedCornerShape(18.dp))) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("Track Your Attestation", fontWeight = FontWeight.Bold, fontSize = 16.5.sp, color = InkPrimary)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedTextField(
                            value = caseRef,
                            onValueChange = { caseRef = it },
                            label = { Text("Ref (EMT-...)") },
                            singleLine = true,
                            modifier = Modifier.weight(1.4f),
                            shape = RoundedCornerShape(12.dp)
                        )
                        OutlinedTextField(
                            value = last4,
                            onValueChange = { last4 = it.take(4) },
                            label = { Text("Last 4") },
                            singleLine = true,
                            modifier = Modifier.weight(0.8f),
                            shape = RoundedCornerShape(12.dp)
                        )
                    }
                    Button(
                        onClick = { vm.trackPublicCase(caseRef, last4) },
                        enabled = !state.busyAction && caseRef.isNotBlank() && last4.length == 4,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = CeruleanBlue)
                    ) { Text("Check Live Status", fontWeight = FontWeight.Bold) }
                    state.trackResult?.let { tr ->
                        Surface(color = TealSoft, shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth()) {
                            Text(
                                "${tr.ref} · ${tr.statusLabel}\nNext: ${tr.nextAction} (${tr.nextActionOwner})",
                                fontSize = 12.5.sp,
                                color = EmirattestTeal,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.padding(12.dp)
                            )
                        }
                    }
                }
            }
        }

        // 2. Direct Help Cards
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                Surface(
                    color = SurfaceWhite,
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.weight(1f).border(1.dp, SoftBorder, RoundedCornerShape(16.dp)).clickable(onClick = onOpenChat)
                ) {
                    Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        SquircleIconBadge(Icons.AutoMirrored.Rounded.Chat, CeruleanSoft, CeruleanBlue, size = 40.dp)
                        Text("Live Bilingual Chat", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                        Text("Instant EN / AR guidance", fontSize = 11.5.sp, color = InkSecondary)
                    }
                }
                Surface(
                    color = SurfaceWhite,
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.weight(1f).border(1.dp, SoftBorder, RoundedCornerShape(16.dp)).clickable(onClick = onOpenCall)
                ) {
                    Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        SquircleIconBadge(Icons.Rounded.Call, TealSoft, EmirattestTeal, size = 40.dp)
                        Text("Dubai Desk Call", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                        Text("4-business-hour SLA", fontSize = 11.5.sp, color = InkSecondary)
                    }
                }
            }
        }

        // 3. Verify SHA-256 Custody Seal & Official UAE URLs
        item {
            Surface(color = SurfaceWhite, shape = RoundedCornerShape(18.dp), modifier = Modifier.fillMaxWidth().border(1.dp, SoftBorder, RoundedCornerShape(18.dp))) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("Verify Custody Seal & Official URLs", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = InkPrimary)
                    OutlinedTextField(
                        value = sealCode,
                        onValueChange = { sealCode = it },
                        label = { Text("SHA-256 Seal Code (EMT-SEAL-...)") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp)
                    )
                    Button(
                        onClick = { vm.verifyCustodySeal(sealCode) },
                        enabled = !state.busyAction && sealCode.isNotBlank(),
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = EmirattestTeal)
                    ) { Text("Verify Custody Seal") }
                    state.sealResult?.let { sl ->
                        Text("Valid · ${sl.caseRef} · ${sl.routeTitle}", fontSize = 12.5.sp, color = EmirattestTeal, fontWeight = FontWeight.SemiBold)
                    }

                    HorizontalDivider(color = SoftBorder)

                    OutlinedTextField(
                        value = urlCheck,
                        onValueChange = { urlCheck = it },
                        label = { Text("Check Official UAE / Embassy URL") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp)
                    )
                    Button(
                        onClick = { vm.verifyOfficialLink(urlCheck) },
                        enabled = !state.busyAction && urlCheck.isNotBlank(),
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = MidnightNavy)
                    ) { Text("Check Link Safety") }
                    state.linkResult?.let { lk ->
                        val good = lk.verdict == "VERIFIED_OFFICIAL"
                        Text(
                            "${lk.label} (${lk.host})\n${lk.advice}",
                            fontSize = 12.sp,
                            color = if (good) EmirattestTeal else CoralAction,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                }
            }
        }

        item {
            OutlinedButton(
                onClick = onOpenSettings,
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(14.dp)
            ) {
                Icon(Icons.Rounded.Settings, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(8.dp))
                Text("Settings, Language & UAE PDPL Legal Suite", fontWeight = FontWeight.SemiBold)
            }
        }
    }
}

/* ============================================================================
   SMALL SHARED HELPERS
   ============================================================================ */
@Composable
private fun FlagPhoto(@DrawableRes flagRes: Int, width: Dp, height: Dp) {
    Image(
        painter = painterResource(id = flagRes),
        contentDescription = null,
        contentScale = ContentScale.Crop,
        modifier = Modifier
            .size(width = width, height = height)
            .clip(RoundedCornerShape(4.dp))
            .border(0.8.dp, Color(0x330F2544), RoundedCornerShape(4.dp))
    )
}

@Composable
private fun NumberPill(num: String, color: Color) {
    Box(
        modifier = Modifier.size(26.dp).clip(RoundedCornerShape(8.dp)).background(color),
        contentAlignment = Alignment.Center
    ) {
        Text(num, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 11.5.sp)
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
