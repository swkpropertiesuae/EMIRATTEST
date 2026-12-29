package com.emirattest.app.ui.screens

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Chat
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.data.ServiceItem
import com.emirattest.app.ui.components.*
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel
import java.util.Locale

private enum class ActiveToolSheet { NONE, SAFE_SCAN, ESTIMATOR, VERIFY }

/**
 * Screens 2, 3, and 4 — Unified Hub matching the 3 central reference screens:
 * Top Midnight Navy S-Curve Canopy + [Camera | emirattest | Search + Profile] +
 * 3-Tab Dark Pill ("Cases | Vault | Desk") + crisp FrostBg list + signature squircle FABs.
 */
@OptIn(ExperimentalMaterial3Api::class)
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
    var showSearch by remember { mutableStateOf(false) }
    var activeSheet by remember { mutableStateOf(ActiveToolSheet.NONE) }

    val filePicker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri ->
        if (uri != null) {
            activeSheet = ActiveToolSheet.SAFE_SCAN
            vm.runSafeScanFromUri(context, uri)
        }
    }

    Box(modifier = Modifier.fillMaxSize().background(FrostBg)) {
        Column(modifier = Modifier.fillMaxSize()) {
            // Signature Top Midnight Navy S-Curve Canopy
            TopWaveHeader(curveDepth = 34.dp) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    // Left Camera / Safe Scan trigger (matches top-left camera icon in reference)
                    IconButton(
                        onClick = { activeSheet = ActiveToolSheet.SAFE_SCAN },
                        modifier = Modifier
                            .size(40.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(Color.White.copy(alpha = 0.09f))
                    ) {
                        Icon(Icons.Rounded.CameraAlt, contentDescription = "Zero-Storage Safe Scan", tint = Color.White, modifier = Modifier.size(20.dp))
                    }

                    // Center Brand Identity
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        modifier = Modifier.clickable { onOpenProfile() }
                    ) {
                        Box(
                            modifier = Modifier
                                .size(28.dp)
                                .clip(RoundedCornerShape(8.dp))
                                .background(Color.White)
                                .padding(3.dp)
                        ) {
                            Image(
                                painter = painterResource(id = R.drawable.emirattest_mark),
                                contentDescription = null,
                                modifier = Modifier.fillMaxSize(),
                                contentScale = ContentScale.Fit
                            )
                        }
                        Text(
                            text = if (state.staffMode) "emirattest PRO" else "emirattest",
                            color = Color.White,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold,
                            letterSpacing = (-0.3).sp
                        )
                    }

                    // Right Search + Profile/Settings shortcuts
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        IconButton(
                            onClick = { showSearch = !showSearch },
                            modifier = Modifier
                                .size(40.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(Color.White.copy(alpha = 0.09f))
                        ) {
                            Icon(Icons.Rounded.Search, contentDescription = "Search", tint = Color.White, modifier = Modifier.size(20.dp))
                        }
                        IconButton(
                            onClick = onOpenProfile,
                            modifier = Modifier
                                .size(40.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(CoralAction.copy(alpha = 0.22f))
                        ) {
                            Icon(Icons.Rounded.Person, contentDescription = "Profile", tint = Color.White, modifier = Modifier.size(20.dp))
                        }
                    }
                }

                Spacer(Modifier.height(16.dp))

                // 3-Tab Dark Pill matching "Chats | Status | Calls"
                NavySegmentedTabs(
                    tabs = if (state.arabicMode) listOf("الطلبات", "الخزنة", "المكتب") else listOf("Cases", "Vault", "Desk"),
                    selectedIndex = state.selectedHubTab,
                    onSelect = vm::selectHubTab
                )

                if (showSearch) {
                    Spacer(Modifier.height(12.dp))
                    OutlinedTextField(
                        value = state.searchQuery,
                        onValueChange = vm::updateSearch,
                        placeholder = { Text("Search UAE MOFA, POA, Golden Visa...", color = Color.White.copy(alpha = 0.55f), fontSize = 13.5.sp) },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(14.dp),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedTextColor = Color.White,
                            unfocusedTextColor = Color.White,
                            focusedBorderColor = CoralAction,
                            unfocusedBorderColor = Color.White.copy(alpha = 0.2f),
                            focusedContainerColor = NavyElevated,
                            unfocusedContainerColor = NavyElevated
                        )
                    )
                }
            }

            // Optional Status / Error Toast Banner
            state.statusBanner?.let { msg ->
                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp, vertical = 4.dp),
                    color = TealSoft,
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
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
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp, vertical = 4.dp),
                    color = CoralSoft,
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(err, color = CoralAction, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                        IconButton(onClick = vm::clearBanners, modifier = Modifier.size(24.dp)) {
                            Icon(Icons.Rounded.Close, contentDescription = "Dismiss", tint = CoralAction, modifier = Modifier.size(16.dp))
                        }
                    }
                }
            }

            // Tab Body (Cases / Vault / Desk)
            when (state.selectedHubTab) {
                0 -> CasesTabContent(
                    state = state,
                    onOpenChat = onOpenChat,
                    onOpenEstimator = { slug ->
                        vm.updateEstimateInputs(serviceSlug = slug)
                        activeSheet = ActiveToolSheet.ESTIMATOR
                    },
                    onOpenSafeScan = { activeSheet = ActiveToolSheet.SAFE_SCAN },
                    onOpenSettings = onOpenSettings
                )
                1 -> VaultTabContent(
                    state = state,
                    onPickSafeScanFile = { filePicker.launch("*/*") },
                    onOpenSafeScanSheet = { activeSheet = ActiveToolSheet.SAFE_SCAN },
                    onOpenVerifySheet = { activeSheet = ActiveToolSheet.VERIFY },
                    onOpenEstimator = { activeSheet = ActiveToolSheet.ESTIMATOR }
                )
                else -> DeskTabContent(
                    state = state,
                    onOpenCall = onOpenCall,
                    onOpenChat = onOpenChat,
                    onOpenProfile = onOpenProfile,
                    onOpenSettings = onOpenSettings
                )
            }
        }

        // Bottom-right signature Floating Action Buttons (exact match to uploaded reference!)
        Box(
            modifier = Modifier
                .align(Alignment.BottomEnd)
                .navigationBarsPadding()
                .padding(end = 20.dp, bottom = 20.dp)
        ) {
            when (state.selectedHubTab) {
                0 -> SquircleFab(
                    icon = Icons.AutoMirrored.Rounded.Chat,
                    contentDescription = "Live Desk Chat",
                    containerColor = CoralAction,
                    onClick = onOpenChat
                )
                1 -> Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    SquircleFab(
                        icon = Icons.Rounded.Calculate,
                        contentDescription = "Fee Calculator",
                        containerColor = MidnightNavy,
                        onClick = { activeSheet = ActiveToolSheet.ESTIMATOR }
                    )
                    SquircleFab(
                        icon = Icons.Rounded.CameraAlt,
                        contentDescription = "Zero-Storage Safe Scan",
                        containerColor = CoralAction,
                        onClick = { activeSheet = ActiveToolSheet.SAFE_SCAN }
                    )
                }
                else -> SquircleFab(
                    icon = Icons.Rounded.Call,
                    contentDescription = "Direct Dubai Desk",
                    containerColor = CoralAction,
                    onClick = onOpenCall
                )
            }
        }
    }

    // Modal Sheets (Zero-Storage Safe Scan, Live AED Estimator, Seal & Domain Verifier)
    if (activeSheet != ActiveToolSheet.NONE) {
        ModalBottomSheet(
            onDismissRequest = { activeSheet = ActiveToolSheet.NONE },
            containerColor = SurfaceWhite,
            shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp)
        ) {
            when (activeSheet) {
                ActiveToolSheet.SAFE_SCAN -> SafeScanBottomSheet(
                    state = state,
                    vm = vm,
                    onPickFile = { filePicker.launch("*/*") },
                    onRunSample = { vm.runSafeScanFromUri(context, null) },
                    onProceedChat = {
                        activeSheet = ActiveToolSheet.NONE
                        onOpenChat()
                    }
                )
                ActiveToolSheet.ESTIMATOR -> FeeEstimatorBottomSheet(
                    state = state,
                    vm = vm,
                    onBookViaDesk = {
                        activeSheet = ActiveToolSheet.NONE
                        onOpenCall()
                    }
                )
                ActiveToolSheet.VERIFY -> VerificationToolsBottomSheet(state = state, vm = vm)
                ActiveToolSheet.NONE -> Unit
            }
        }
    }
}

/* ============================================================================
   TAB 0: CASES & SERVICES (Matches "All Chats" reference screen)
   ============================================================================ */
@Composable
private fun CasesTabContent(
    state: AppUiState,
    onOpenChat: () -> Unit,
    onOpenEstimator: (String) -> Unit,
    onOpenSafeScan: () -> Unit,
    onOpenSettings: () -> Unit
) {
    val q = state.searchQuery.trim().lowercase(Locale.US)
    val attestationServices = state.services.filter {
        it.category == "attestation" && it.kind == "case" &&
            (q.isEmpty() || it.nameEn.lowercase().contains(q) || it.summaryEn.lowercase().contains(q))
    }
    val proServices = state.services.filter {
        it.category in listOf("pro", "business", "logistics") &&
            (q.isEmpty() || it.nameEn.lowercase().contains(q) || it.summaryEn.lowercase().contains(q))
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 4.dp, bottom = 104.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = if (state.arabicMode) "جميع الطلبات والخدمات" else "All Filings & Desks",
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Bold,
                    color = InkPrimary
                )
                IconButton(onClick = onOpenSettings, modifier = Modifier.size(32.dp)) {
                    Icon(Icons.Rounded.Tune, contentDescription = "Settings", tint = InkSecondary, modifier = Modifier.size(20.dp))
                }
            }
        }

        // Authenticated User Cases (if signed in)
        if (state.userCases.isNotEmpty()) {
            item {
                Text("My Active Cases", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkMuted)
            }
            items(state.userCases) { c ->
                HubListRow(
                    icon = Icons.Rounded.Description,
                    iconBg = TealSoft,
                    iconTint = EmirattestTeal,
                    title = c.title.ifBlank { c.serviceName },
                    subtitle = "${c.ref} · ${c.statusLabel}",
                    trailingTop = "${c.docCount} doc",
                    badgeCount = null,
                    dotColor = EmirattestTeal,
                    onClick = onOpenChat
                )
            }
        }

        // Featured Direct Desks (Matches "Friends" list styling)
        item {
            Text("Direct UAE Desks · AED 39 Packet", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkMuted)
        }
        item {
            HubListRow(
                icon = Icons.Rounded.SupportAgent,
                iconBg = CoralSoft,
                iconTint = CoralAction,
                title = "Emirattest Live Desk",
                subtitle = "Ask bilingual EN/AR advisor · Instant quote",
                trailingTop = "Online",
                badgeCount = "1",
                onClick = onOpenChat
            )
        }
        item {
            HubListRow(
                icon = Icons.Rounded.VerifiedUser,
                iconBg = TealSoft,
                iconTint = EmirattestTeal,
                title = "Zero-Storage Safe Scan",
                subtitle = "Check steps & quotes in RAM · 0 bytes stored",
                trailingTop = "Free",
                dotColor = EmirattestTeal,
                onClick = onOpenSafeScan
            )
        }

        if (state.loadingServices && attestationServices.isEmpty()) {
            item {
                Box(Modifier.fillMaxWidth().padding(24.dp), contentAlignment = Alignment.Center) {
                    CircularProgressIndicator(color = CoralAction, strokeWidth = 2.5.dp)
                }
            }
        }

        items(attestationServices.take(5)) { svc ->
            val palette = serviceStyle(svc.slug)
            HubListRow(
                icon = palette.first,
                iconBg = palette.second,
                iconTint = palette.third,
                title = if (state.arabicMode && svc.nameAr.isNotBlank()) svc.nameAr else svc.nameEn,
                subtitle = svc.summaryEn,
                trailingTop = if (svc.baseFeeAed > 0) "AED ${svc.baseFeeAed}" else "Free",
                onClick = { onOpenEstimator(svc.slug) }
            )
        }

        if (proServices.isNotEmpty()) {
            item {
                Spacer(Modifier.height(4.dp))
                Text("Residency, Golden Visa & Corporate PRO", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkMuted)
            }
            items(proServices.take(5)) { svc ->
                val palette = serviceStyle(svc.slug)
                HubListRow(
                    icon = palette.first,
                    iconBg = palette.second,
                    iconTint = palette.third,
                    title = if (state.arabicMode && svc.nameAr.isNotBlank()) svc.nameAr else svc.nameEn,
                    subtitle = svc.summaryEn,
                    trailingTop = if (svc.baseFeeAed > 0) "AED ${svc.baseFeeAed}" else "Custom",
                    onClick = { onOpenEstimator(svc.slug) }
                )
            }
        }
    }
}

/* ============================================================================
   TAB 1: ZERO-STORAGE VAULT & VERIFICATION (Matches "My Status" screen)
   ============================================================================ */
@Composable
private fun VaultTabContent(
    state: AppUiState,
    onPickSafeScanFile: () -> Unit,
    onOpenSafeScanSheet: () -> Unit,
    onOpenVerifySheet: () -> Unit,
    onOpenEstimator: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 4.dp, bottom = 110.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("My Private Safe Vault", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
        }
        item {
            // Top "Add status" row -> "Scan certificate in volatile RAM"
            HubListRow(
                icon = Icons.Rounded.DocumentScanner,
                iconBg = CoralSoft,
                iconTint = CoralAction,
                title = "Scan Certificate (0 Bytes Saved)",
                subtitle = "AES-256-GCM RAM wipe · Exact steps & agent quotes",
                trailingTop = "Tap +",
                badgeCount = "+",
                onClick = onPickSafeScanFile
            )
        }

        state.scanResult?.let { last ->
            item {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = TealSoft,
                    modifier = Modifier.fillMaxWidth().clickable(onClick = onOpenSafeScanSheet)
                ) {
                    Column(Modifier.padding(16.dp)) {
                        Row(
                            Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text("Last RAM Wipe Proof", fontWeight = FontWeight.Bold, color = EmirattestTeal, fontSize = 14.sp)
                            Text("${last.bytesZeroed} B wiped", color = EmirattestTeal, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                        }
                        Spacer(Modifier.height(4.dp))
                        Text(
                            "SHA-256: ${last.wipeProofSha256.take(24)}… · ${last.steps.size} verified stages · Tap to view full comparison",
                            color = InkSecondary,
                            fontSize = 12.5.sp
                        )
                    }
                }
            }
        }

        item {
            Spacer(Modifier.height(4.dp))
            Text("Custody & Compliance Tools", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkMuted)
        }
        item {
            HubListRow(
                icon = Icons.Rounded.Calculate,
                iconBg = CobaltSoft,
                iconTint = CobaltBlue,
                title = "Live UAE Official Fee Ledger",
                subtitle = "MOFA AED 150 · Corporate POA AED 2,000 · 0% markup",
                trailingTop = "Live",
                onClick = onOpenEstimator
            )
        }
        item {
            HubListRow(
                icon = Icons.Rounded.QrCodeScanner,
                iconBg = PurpleSoft,
                iconTint = RoyalPurple,
                title = "Verify SHA-256 Custody Seal",
                subtitle = "Public zero-PII proof for HR, banks & universities",
                trailingTop = "Check",
                onClick = onOpenVerifySheet
            )
        }
        item {
            HubListRow(
                icon = Icons.Rounded.GppGood,
                iconBg = AmberSoft,
                iconTint = AmberGold,
                title = "Anti-Phishing Domain Verifier",
                subtitle = "Verify UAE MOFA, VFS, ICP & consular payment URLs",
                trailingTop = "Guard",
                onClick = onOpenVerifySheet
            )
        }
        item {
            HubListRow(
                icon = Icons.Rounded.LocalShipping,
                iconBg = TealSoft,
                iconTint = EmirattestTeal,
                title = "7-Emirate Sealed Pickup Tariff",
                subtitle = "Dubai AED 19 · Sharjah AED 25 · Abu Dhabi AED 35",
                trailingTop = "All UAE",
                onClick = onOpenEstimator
            )
        }
    }
}

/* ============================================================================
   TAB 2: DIRECT UAE DESKS & CALLS (Matches "All Calls" reference screen)
   ============================================================================ */
@Composable
private fun DeskTabContent(
    state: AppUiState,
    onOpenCall: () -> Unit,
    onOpenChat: () -> Unit,
    onOpenProfile: () -> Unit,
    onOpenSettings: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 4.dp, bottom = 104.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("UAE Direct Desks", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
        }
        item {
            Text("Priority Channels · 4-Hour SLA", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkMuted)
        }
        item {
            DeskCallRow(
                icon = Icons.Rounded.LocationCity,
                iconBg = CoralSoft,
                iconTint = CoralAction,
                title = "Dubai Attestation Desk",
                subtitle = "Mon–Fri · 09:00–18:00 UAE GST",
                actionIcon = Icons.Rounded.Call,
                actionTint = CobaltBlue,
                onClick = onOpenCall
            )
        }
        item {
            DeskCallRow(
                icon = Icons.Rounded.AccountBalance,
                iconBg = TealSoft,
                iconTint = EmirattestTeal,
                title = "Abu Dhabi Embassy Counter",
                subtitle = "Daily diplomatic runner shuttle · AED 35",
                actionIcon = Icons.Rounded.Call,
                actionTint = EmirattestTeal,
                onClick = onOpenCall
            )
        }
        item {
            DeskCallRow(
                icon = Icons.AutoMirrored.Rounded.Chat,
                iconBg = PurpleSoft,
                iconTint = RoyalPurple,
                title = "Bilingual AI & Human Advisor",
                subtitle = "Instant English & Arabic document guidance",
                actionIcon = Icons.AutoMirrored.Rounded.Chat,
                actionTint = CoralAction,
                onClick = onOpenChat
            )
        }

        item {
            Spacer(Modifier.height(4.dp))
            Text("Workspaces & Governance", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, color = InkMuted)
        }
        item {
            DeskCallRow(
                icon = Icons.Rounded.Badge,
                iconBg = CobaltSoft,
                iconTint = CobaltBlue,
                title = "Staff / PRO Field Runner Cockpit",
                subtitle = if (state.session != null) "Signed in: ${state.session.name} (${state.session.role})" else "Sign in for live GPS shift check-in & runs",
                actionIcon = Icons.Rounded.ChevronRight,
                actionTint = InkSecondary,
                onClick = onOpenProfile
            )
        }
        item {
            DeskCallRow(
                icon = Icons.Rounded.Policy,
                iconBg = AmberSoft,
                iconTint = AmberGold,
                title = "UAE PDPL 45/2021 & Legal Suite",
                subtitle = "DET 8299.85 · CBUAE Circular 15/2021 · Terms",
                actionIcon = Icons.Rounded.ChevronRight,
                actionTint = InkSecondary,
                onClick = onOpenSettings
            )
        }
    }
}

/* ============================================================================
   REUSABLE REFERENCE-MATCHED LIST ROWS
   ============================================================================ */
@Composable
private fun HubListRow(
    icon: ImageVector,
    iconBg: Color,
    iconTint: Color,
    title: String,
    subtitle: String,
    trailingTop: String,
    badgeCount: String? = null,
    dotColor: Color? = null,
    onClick: () -> Unit
) {
    Surface(
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).clickable(onClick = onClick),
        color = SurfaceWhite,
        shape = RoundedCornerShape(18.dp),
        tonalElevation = 0.dp
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            SquircleIconBadge(
                icon = icon,
                bgColor = iconBg,
                tintColor = iconTint,
                badgeDotColor = dotColor,
                badgeCount = badgeCount
            )
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = InkPrimary,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Spacer(Modifier.height(2.dp))
                Text(
                    text = subtitle,
                    fontSize = 12.5.sp,
                    color = InkSecondary,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Text(
                text = trailingTop,
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                color = if (trailingTop.startsWith("AED")) EmirattestTeal else InkMuted
            )
        }
    }
}

@Composable
private fun DeskCallRow(
    icon: ImageVector,
    iconBg: Color,
    iconTint: Color,
    title: String,
    subtitle: String,
    actionIcon: ImageVector,
    actionTint: Color,
    onClick: () -> Unit
) {
    Surface(
        modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).clickable(onClick = onClick),
        color = SurfaceWhite,
        shape = RoundedCornerShape(18.dp)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            SquircleIconBadge(icon = icon, bgColor = iconBg, tintColor = iconTint)
            Column(modifier = Modifier.weight(1f)) {
                Text(title, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary, maxLines = 1, overflow = TextOverflow.Ellipsis)
                Spacer(Modifier.height(2.dp))
                Text(subtitle, fontSize = 12.5.sp, color = InkSecondary, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            Box(
                modifier = Modifier.size(36.dp).clip(CircleShape).background(actionTint.copy(alpha = 0.10f)),
                contentAlignment = Alignment.Center
            ) {
                Icon(actionIcon, contentDescription = null, tint = actionTint, modifier = Modifier.size(18.dp))
            }
        }
    }
}

private fun serviceStyle(slug: String): Triple<ImageVector, Color, Color> = when {
    slug.contains("educational") -> Triple(Icons.Rounded.School, CobaltSoft, CobaltBlue)
    slug.contains("personal") -> Triple(Icons.Rounded.FamilyRestroom, CoralSoft, CoralAction)
    slug.contains("commercial") -> Triple(Icons.Rounded.BusinessCenter, PurpleSoft, RoyalPurple)
    slug.contains("translation") -> Triple(Icons.Rounded.Translate, TealSoft, EmirattestTeal)
    slug.contains("golden") -> Triple(Icons.Rounded.WorkspacePremium, AmberSoft, AmberGold)
    else -> Triple(Icons.Rounded.AssignmentTurnedIn, TealSoft, EmirattestTeal)
}

/* ============================================================================
   INTERACTIVE MODAL 1: ZERO-STORAGE SAFE SCAN (LIVE /api/public/ephemeral-scan)
   ============================================================================ */
@Composable
private fun SafeScanBottomSheet(
    state: AppUiState,
    vm: EmirattestViewModel,
    onPickFile: () -> Unit,
    onRunSample: () -> Unit,
    onProceedChat: () -> Unit
) {
    val origins = listOf("India", "Pakistan", "Philippines", "United Kingdom", "United States", "Egypt")
    val docTypes = listOf("educational" to "Academic Degree", "personal" to "Civil Record", "commercial" to "Corporate POA")
    val emirates = listOf("Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah")

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 22.dp, vertical = 8.dp)
            .navigationBarsPadding(),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            SquircleIconBadge(Icons.Rounded.Shield, TealSoft, EmirattestTeal, size = 42.dp)
            Column {
                Text("Zero-Storage Private Safe Scan", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
                Text("AES-256-GCM volatile RAM · 0 bytes stored on disk", fontSize = 12.sp, color = EmirattestTeal, fontWeight = FontWeight.SemiBold)
            }
        }

        Text("Issuing Country", fontSize = 12.5.sp, fontWeight = FontWeight.Bold, color = InkSecondary)
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            origins.forEach { country ->
                FilterChip(
                    selected = state.scanOrigin == country,
                    onClick = { vm.updateScanParams(origin = country) },
                    label = { Text(country) }
                )
            }
        }

        Text("Document Type", fontSize = 12.5.sp, fontWeight = FontWeight.Bold, color = InkSecondary)
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            docTypes.forEach { (k, label) ->
                FilterChip(
                    selected = state.scanDocType == k,
                    onClick = { vm.updateScanParams(docType = k) },
                    label = { Text(label) }
                )
            }
        }

        Text("UAE Pickup Emirate", fontSize = 12.5.sp, fontWeight = FontWeight.Bold, color = InkSecondary)
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            emirates.forEach { em ->
                FilterChip(
                    selected = state.scanEmirate == em,
                    onClick = { vm.updateScanParams(emirate = em) },
                    label = { Text(em) }
                )
            }
        }

        OutlinedTextField(
            value = state.scanRequirement,
            onValueChange = { vm.updateScanParams(requirement = it) },
            label = { Text("Your exact requirement") },
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(14.dp)
        )

        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
            Button(
                onClick = onPickFile,
                enabled = !state.scanLoading,
                modifier = Modifier.weight(1f),
                shape = RoundedCornerShape(14.dp),
                colors = ButtonDefaults.buttonColors(containerColor = CoralAction)
            ) {
                Icon(Icons.Rounded.UploadFile, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(6.dp))
                Text("Scan File", fontWeight = FontWeight.Bold)
            }
            OutlinedButton(
                onClick = onRunSample,
                enabled = !state.scanLoading,
                modifier = Modifier.weight(1f),
                shape = RoundedCornerShape(14.dp)
            ) {
                Text(if (state.scanLoading) "Scanning..." else "Instant Demo", fontWeight = FontWeight.SemiBold)
            }
        }

        if (state.scanLoading) {
            LinearProgressIndicator(modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)), color = EmirattestTeal)
        }

        state.scanResult?.let { res ->
            // 1. RAM Wipe Receipt
            Surface(color = TealSoft, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
                Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text("0 Bytes Stored · Wipe Proof Verified", fontWeight = FontWeight.Bold, color = EmirattestTeal, fontSize = 14.sp)
                    Text("${res.encryption} · ${res.bytesZeroed} bytes zeroed", fontSize = 12.sp, color = InkPrimary)
                    Text("SHA-256: ${res.wipeProofSha256.take(30)}…", fontSize = 11.sp, color = InkSecondary)
                }
            }

            // 2. Exact Verified Steps
            Text("Exact Authority Sequence", fontWeight = FontWeight.Bold, fontSize = 15.sp, color = InkPrimary)
            res.steps.forEach { st ->
                Surface(color = FrostBg, shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth()) {
                    Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Box(Modifier.size(28.dp).clip(CircleShape).background(MidnightNavy), contentAlignment = Alignment.Center) {
                            Text("${st.step}", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 12.sp)
                        }
                        Column(Modifier.weight(1f)) {
                            Text(st.title, fontWeight = FontWeight.SemiBold, fontSize = 13.5.sp, color = InkPrimary)
                            Text("${st.authority} · ${st.estDays}", fontSize = 12.sp, color = InkSecondary)
                        }
                        if (st.officialFeeAed > 0) {
                            Text("AED ${st.officialFeeAed}", fontWeight = FontWeight.Bold, fontSize = 12.5.sp, color = EmirattestTeal)
                        }
                    }
                }
            }

            // 3. Itemized Comparison: Emirattest Direct vs Registered Agents
            Text("Emirattest Direct vs. Registered Agents", fontWeight = FontWeight.Bold, fontSize = 15.sp, color = InkPrimary)
            res.quotes.forEach { q ->
                Surface(
                    color = if (q.isDirect) TealSoft else FrostBg,
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Text(q.name, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = InkPrimary)
                            Text(String.format(Locale.US, "AED %,.2f", q.totalAed), fontWeight = FontWeight.Bold, fontSize = 15.sp, color = if (q.isDirect) EmirattestTeal else InkPrimary)
                        }
                        Text(
                            "Official: AED ${q.officialChargesAed.toInt()} · Service: AED ${q.serviceChargeAed.toInt()} · Platform: AED ${q.platformChargeAed.toInt()} · Courier: AED ${q.courierAed.toInt()} · VAT: AED ${String.format(Locale.US, "%.2f", q.vatAed)}",
                            fontSize = 11.5.sp,
                            color = InkSecondary
                        )
                    }
                }
            }

            // 4. User Decision: Educational Only vs Proceed
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                OutlinedButton(
                    onClick = { vm.setScanDecision("educational") },
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text("Educational Only", fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
                }
                Button(
                    onClick = {
                        vm.setScanDecision("proceed")
                        onProceedChat()
                    },
                    modifier = Modifier.weight(1f),
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = EmirattestTeal)
                ) {
                    Text("Proceed (AED 39)", fontSize = 12.5.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
        Spacer(Modifier.height(12.dp))
    }
}

/* ============================================================================
   INTERACTIVE MODAL 2: LIVE AED OFFICIAL RECEIPT CALCULATOR
   ============================================================================ */
@Composable
private fun FeeEstimatorBottomSheet(
    state: AppUiState,
    vm: EmirattestViewModel,
    onBookViaDesk: () -> Unit
) {
    val classes = listOf(
        "educational-attestation" to "Academic Degree",
        "personal-attestation" to "Civil Record",
        "commercial-attestation" to "Corporate POA",
        "legal-translation" to "MOJ Translation"
    )
    val emirates = listOf("Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah")

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 22.dp, vertical = 8.dp)
            .navigationBarsPadding(),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text("Live UAE Official Receipt Ledger", fontSize = 19.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
        Text("0% markup on official government receipts · 5% UAE VAT on Emirattest coordination fee only.", fontSize = 12.5.sp, color = InkSecondary)

        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            classes.forEach { (slug, label) ->
                FilterChip(
                    selected = state.estServiceSlug == slug,
                    onClick = { vm.updateEstimateInputs(serviceSlug = slug) },
                    label = { Text(label) }
                )
            }
        }

        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            emirates.forEach { em ->
                FilterChip(
                    selected = state.estEmirate == em,
                    onClick = { vm.updateEstimateInputs(emirate = em) },
                    label = { Text(em) }
                )
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text("Documents in packet (up to 5 included)", fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilledTonalIconButton(onClick = { vm.updateEstimateInputs(docCount = state.estDocCount - 1) }, modifier = Modifier.size(34.dp)) {
                    Icon(Icons.Rounded.Remove, contentDescription = "Less")
                }
                Text("${state.estDocCount}", fontWeight = FontWeight.Bold, fontSize = 16.sp)
                FilledTonalIconButton(onClick = { vm.updateEstimateInputs(docCount = state.estDocCount + 1) }, modifier = Modifier.size(34.dp)) {
                    Icon(Icons.Rounded.Add, contentDescription = "More")
                }
            }
        }

        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
            Column(Modifier.weight(1f)) {
                Text("Corporate / HR Volume Account", fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                Text("AED 19 coordination instead of AED 39", fontSize = 12.sp, color = InkSecondary)
            }
            Switch(checked = state.estBusiness, onCheckedChange = { vm.updateEstimateInputs(business = it) })
        }

        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
            Column(Modifier.weight(1f)) {
                Text("Priority Dedicated Counter Run", fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                Text("+AED 99 runner dispatch effort", fontSize = 12.sp, color = InkSecondary)
            }
            Switch(checked = state.estExpedited, onCheckedChange = { vm.updateEstimateInputs(expedited = it) })
        }

        if (state.estimateLoading) {
            LinearProgressIndicator(modifier = Modifier.fillMaxWidth(), color = CoralAction)
        }

        state.estimate?.let { est ->
            Surface(color = MidnightNavy, shape = RoundedCornerShape(18.dp), modifier = Modifier.fillMaxWidth()) {
                Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("Emirattest Coordination", color = Color.White.copy(alpha = 0.78f), fontSize = 13.5.sp)
                        Text(String.format(Locale.US, "AED %,.2f", est.subtotalFee), color = Color(0xFF5EEAD4), fontWeight = FontWeight.Bold)
                    }
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("UAE 5% VAT (service fee only)", color = Color.White.copy(alpha = 0.78f), fontSize = 13.5.sp)
                        Text(String.format(Locale.US, "AED %,.2f", est.vat), color = Color.White, fontWeight = FontWeight.SemiBold)
                    }
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("Official Govt + Partner + Courier (0%)", color = Color.White.copy(alpha = 0.78f), fontSize = 13.5.sp)
                        Text(String.format(Locale.US, "AED %,.2f", est.passThroughTotal), color = Color.White, fontWeight = FontWeight.SemiBold)
                    }
                    HorizontalDivider(color = Color.White.copy(alpha = 0.14f))
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                        Column {
                            Text("Estimated Total", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                            Text("Est. window: ${est.minDays}–${est.maxDays} working days", color = Color.White.copy(alpha = 0.6f), fontSize = 11.5.sp)
                        }
                        Text(String.format(Locale.US, "AED %,.2f", est.total), color = Color.White, fontWeight = FontWeight.Bold, fontSize = 22.sp)
                    }
                }
            }
        }

        Button(
            onClick = onBookViaDesk,
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = CoralAction),
            contentPadding = PaddingValues(vertical = 15.dp)
        ) {
            Text("Book Doorstep Pickup via Dubai Desk", fontWeight = FontWeight.Bold, fontSize = 15.sp)
        }
        Spacer(Modifier.height(12.dp))
    }
}

/* ============================================================================
   INTERACTIVE MODAL 3: CASE TRACKER, SHA-256 SEAL & ANTI-PHISHING VERIFIER
   ============================================================================ */
@Composable
private fun VerificationToolsBottomSheet(
    state: AppUiState,
    vm: EmirattestViewModel
) {
    var caseRef by remember { mutableStateOf("") }
    var last4 by remember { mutableStateOf("") }
    var sealCode by remember { mutableStateOf("") }
    var urlCheck by remember { mutableStateOf("https://www.mofa.gov.ae/en/services/attestation") }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 22.dp, vertical = 8.dp)
            .navigationBarsPadding(),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text("Track, Verify Seal & Official URLs", fontSize = 19.sp, fontWeight = FontWeight.Bold, color = InkPrimary)

        // 1. Case Tracking
        Surface(color = FrostBg, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
            Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Track Your Case", fontWeight = FontWeight.Bold, fontSize = 14.5.sp)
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
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = MidnightNavy)
                ) { Text("Check Case Status") }
                state.trackResult?.let { tr ->
                    Text("${tr.ref} · ${tr.statusLabel}\nNext: ${tr.nextAction} (${tr.nextActionOwner})", fontSize = 12.5.sp, color = EmirattestTeal, fontWeight = FontWeight.SemiBold)
                }
            }
        }

        // 2. SHA-256 Custody Seal
        Surface(color = FrostBg, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
            Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Verify SHA-256 Custody Seal (Zero PII)", fontWeight = FontWeight.Bold, fontSize = 14.5.sp)
                OutlinedTextField(
                    value = sealCode,
                    onValueChange = { sealCode = it },
                    label = { Text("Seal Code (EMT-SEAL-...)") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                )
                Button(
                    onClick = { vm.verifyCustodySeal(sealCode) },
                    enabled = !state.busyAction && sealCode.isNotBlank(),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = EmirattestTeal)
                ) { Text("Verify Seal") }
                state.sealResult?.let { sl ->
                    Text("Valid · ${sl.caseRef} · ${sl.routeTitle}\nSHA-256: ${sl.custodyHashSha256.take(24)}…", fontSize = 12.sp, color = EmirattestTeal)
                }
            }
        }

        // 3. Official UAE & Consular Domain Verifier
        Surface(color = FrostBg, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
            Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Anti-Phishing Domain Verifier", fontWeight = FontWeight.Bold, fontSize = 14.5.sp)
                OutlinedTextField(
                    value = urlCheck,
                    onValueChange = { urlCheck = it },
                    label = { Text("Paste any payment or attestation URL") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                )
                Button(
                    onClick = { vm.verifyOfficialLink(urlCheck) },
                    enabled = !state.busyAction && urlCheck.isNotBlank(),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = CoralAction)
                ) { Text("Inspect URL") }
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
        Spacer(Modifier.height(14.dp))
    }
}
