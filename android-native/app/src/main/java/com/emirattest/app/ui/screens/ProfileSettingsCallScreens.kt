package com.emirattest.app.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.animation.core.*
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.Chat
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.R
import com.emirattest.app.ui.components.SquircleIconBadge
import com.emirattest.app.ui.components.TopWaveHeader
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel

/* ============================================================================
   SCREEN 6: PROFILE & STAFF MODE (Matches Dark Navy S-Curve Profile Reference)
   ============================================================================ */
@Composable
fun ProfileScreen(
    state: AppUiState,
    vm: EmirattestViewModel,
    onBack: () -> Unit,
    onOpenSettings: () -> Unit
) {
    var authTab by remember { mutableStateOf(0) } // 0 = Sign in, 1 = Create account
    var name by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("+9715") }
    var password by remember { mutableStateOf("") }
    var staffEmirate by remember { mutableStateOf("Dubai") }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(FrostBg)
            .verticalScroll(rememberScrollState())
    ) {
        // Dark Midnight Navy S-Curve Profile Canopy
        TopWaveHeader(curveDepth = 38.dp) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                IconButton(onClick = onBack) {
                    Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = Color.White)
                }
                Text("Profile", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                IconButton(onClick = onOpenSettings) {
                    Icon(Icons.Rounded.Settings, contentDescription = "Settings", tint = Color.White)
                }
            }

            Spacer(Modifier.height(14.dp))

            // Centered Rounded Squircle Avatar (matches reference profile portrait frame)
            Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Surface(
                    modifier = Modifier.size(86.dp),
                    shape = RoundedCornerShape(24.dp),
                    color = Color.White
                ) {
                    Box(contentAlignment = Alignment.Center, modifier = Modifier.padding(14.dp)) {
                        Image(
                            painter = painterResource(id = R.drawable.emirattest_mark),
                            contentDescription = "Account Emblem",
                            modifier = Modifier.fillMaxSize(),
                            contentScale = ContentScale.Fit
                        )
                    }
                }
                Spacer(Modifier.height(12.dp))
                Text(
                    text = state.session?.name ?: "Emirattest Guest",
                    color = Color.White,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = state.session?.let { "Active now · ${it.role.uppercase()}" } ?: "Sign in for synced UAE cases & receipts",
                    color = Color.White.copy(alpha = 0.65f),
                    fontSize = 12.5.sp
                )
                Spacer(Modifier.height(20.dp))

                // Twin Accent Stat Counters matching "250+ | 85" in reference
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text("Direct Desk", color = Color.White.copy(alpha = 0.62f), fontSize = 12.sp)
                        Spacer(Modifier.height(4.dp))
                        Text("AED 39", color = CoralAction, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                    }
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(if (state.session != null) "Active Cases" else "Govt Markup", color = Color.White.copy(alpha = 0.62f), fontSize = 12.sp)
                        Spacer(Modifier.height(4.dp))
                        Text(
                            if (state.session != null) "${state.userCases.size}" else "0%",
                            color = Color(0xFF5EEAD4),
                            fontSize = 22.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 10.dp)
                .navigationBarsPadding(),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            if (state.session != null) {
                ProfileInfoRow("Email address", state.session.email, "Verified")
                ProfileInfoRow("Phone number", state.session.phone.ifBlank { "+971 UAE Account" }, "UAE PDPL")
                ProfileInfoRow("Account role", state.session.role.uppercase(), "Active")

                // Client <-> Staff / PRO Runner Cockpit Card
                Surface(color = SurfaceWhite, shape = RoundedCornerShape(18.dp), modifier = Modifier.fillMaxWidth()) {
                    Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
                            Column(Modifier.weight(1f)) {
                                Text("Emirattest Staff & PRO Runner Mode", fontWeight = FontWeight.Bold, fontSize = 14.5.sp)
                                Text("Log GPS shift check-ins & embassy counter runs", fontSize = 12.sp, color = InkSecondary)
                            }
                            Switch(checked = state.staffMode, onCheckedChange = { vm.toggleStaffMode() })
                        }
                        if (state.staffMode) {
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                listOf("Dubai", "Abu Dhabi", "Sharjah").forEach { em ->
                                    FilterChip(selected = staffEmirate == em, onClick = { staffEmirate = em }, label = { Text(em) })
                                }
                            }
                            Button(
                                onClick = { vm.staffGpsCheckIn(staffEmirate, "field_gps") },
                                enabled = !state.busyAction,
                                shape = RoundedCornerShape(12.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = EmirattestTeal),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Icon(Icons.Rounded.MyLocation, contentDescription = null, modifier = Modifier.size(18.dp))
                                Spacer(Modifier.width(8.dp))
                                Text("Log Field Runner Check-In ($staffEmirate)")
                            }
                        }
                    }
                }

                OutlinedButton(
                    onClick = vm::logout,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(14.dp),
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = CoralAction)
                ) {
                    Text("Sign Out", fontWeight = FontWeight.Bold)
                }
            } else {
                // Live Sign In / Create Account Card wired to https://emirattest.com/api/auth/*
                Surface(color = SurfaceWhite, shape = RoundedCornerShape(20.dp), modifier = Modifier.fillMaxWidth()) {
                    Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                            FilterChip(
                                selected = authTab == 0,
                                onClick = { authTab = 0 },
                                label = { Text("Sign in") },
                                modifier = Modifier.weight(1f)
                            )
                            FilterChip(
                                selected = authTab == 1,
                                onClick = { authTab = 1 },
                                label = { Text("Create account") },
                                modifier = Modifier.weight(1f)
                            )
                        }

                        if (authTab == 1) {
                            OutlinedTextField(
                                value = name,
                                onValueChange = { name = it },
                                label = { Text("Full name") },
                                singleLine = true,
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(12.dp)
                            )
                            OutlinedTextField(
                                value = phone,
                                onValueChange = { phone = it },
                                label = { Text("UAE phone or WhatsApp") },
                                singleLine = true,
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(12.dp)
                            )
                        }
                        OutlinedTextField(
                            value = email,
                            onValueChange = { email = it },
                            label = { Text("Email address") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        )
                        OutlinedTextField(
                            value = password,
                            onValueChange = { password = it },
                            label = { Text("Password") },
                            singleLine = true,
                            visualTransformation = PasswordVisualTransformation(),
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        )
                        Button(
                            onClick = {
                                if (authTab == 0) vm.login(email, password)
                                else vm.register(name, email, password, phone)
                            },
                            enabled = !state.busyAction && email.isNotBlank() && password.length >= 6,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(14.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = CoralAction),
                            contentPadding = PaddingValues(vertical = 14.dp)
                        ) {
                            Text(
                                if (state.busyAction) "Connecting..." else if (authTab == 0) "Sign in to emirattest.com" else "Create free account",
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }
            }
            Spacer(Modifier.height(16.dp))
        }
    }
}

@Composable
private fun ProfileInfoRow(label: String, value: String, tag: String) {
    Surface(color = SurfaceWhite, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.padding(horizontal = 16.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column {
                Text(label, fontSize = 11.5.sp, color = InkMuted)
                Spacer(Modifier.height(2.dp))
                Text(value, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
            }
            Text(tag, fontSize = 12.sp, fontWeight = FontWeight.Bold, color = CoralAction)
        }
    }
}

/* ============================================================================
   SCREEN 7: SETTINGS & UAE LEGAL GOVERNANCE (Matches Bottom-Left White Reference)
   ============================================================================ */
@Composable
fun SettingsScreen(
    state: AppUiState,
    vm: EmirattestViewModel,
    onBack: () -> Unit,
    onOpenProfile: () -> Unit
) {
    val context = LocalContext.current
    val openUrl: (String) -> Unit = { url ->
        runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(SurfaceWhite)
            .statusBarsPadding()
            .navigationBarsPadding()
            .verticalScroll(rememberScrollState())
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = InkPrimary)
            }
            Spacer(Modifier.width(8.dp))
            Text("Settings", fontSize = 20.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
        }

        Column(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 22.dp, vertical = 8.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            SettingsGroupHeader("Account")
            SettingsRow(Icons.Rounded.PersonOutline, "Account settings", "Sign in, create account & Staff PRO mode", onOpenProfile)
            SettingsRow(Icons.Rounded.Gavel, "Legal & UAE Policies", "Terms of Service, UAE PDPL 45/2021, Refund Policy") {
                openUrl("https://emirattest.com/legal/privacy")
            }
            SettingsRow(Icons.Rounded.Verified, "Non-Government Facilitator Notice", "DET Activity 8299.85 · CBUAE Circular 15/2021") {
                openUrl("https://emirattest.com/legal/disclaimer")
            }

            Spacer(Modifier.height(14.dp))
            SettingsGroupHeader("Preference")
            SettingsRow(Icons.Rounded.Lock, "Zero-Storage Privacy", "Certificate scans stay in RAM only (0 bytes written)") {
                openUrl("https://emirattest.com/mobile")
            }
            SettingsRow(
                icon = Icons.Rounded.Language,
                title = "Language (EN / العربية)",
                subtitle = if (state.arabicMode) "Current: العربية (Arabic)" else "Current: English (UAE)",
                onClick = vm::toggleArabic
            )
            SettingsRow(Icons.Rounded.NotificationsNone, "Notifications & Expiry Radar", "Case milestones & 90-day PCC validity alerts") {
                openUrl("https://emirattest.com/command-center")
            }
            SettingsRow(Icons.Rounded.Language, "Open emirattest.com Web Portal", "Live AWS HTTPS production platform") {
                openUrl("https://emirattest.com")
            }

            Spacer(Modifier.height(20.dp))
            Surface(color = FrostBg, shape = RoundedCornerShape(14.dp), modifier = Modifier.fillMaxWidth()) {
                Column(Modifier.padding(14.dp)) {
                    Text("Emirattest for Android v2.0.0", fontWeight = FontWeight.Bold, fontSize = 13.sp, color = InkPrimary)
                    Text(
                        "Package: com.emirattest.app · Target API 35 (Android 15) · Connected live to https://emirattest.com. We never ask for passwords or UAE Pass OTP codes.",
                        fontSize = 11.5.sp,
                        color = InkSecondary,
                        lineHeight = 16.sp
                    )
                }
            }
        }
    }
}

@Composable
private fun SettingsGroupHeader(title: String) {
    Text(title, fontSize = 12.5.sp, fontWeight = FontWeight.Bold, color = InkMuted, modifier = Modifier.padding(vertical = 8.dp))
}

@Composable
private fun SettingsRow(icon: ImageVector, title: String, subtitle: String, onClick: () -> Unit) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 13.dp, horizontal = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Icon(icon, contentDescription = null, tint = InkPrimary, modifier = Modifier.size(22.dp))
        Column(Modifier.weight(1f)) {
            Text(title, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
            Text(subtitle, fontSize = 12.sp, color = InkSecondary)
        }
        Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = InkMuted)
    }
    HorizontalDivider(color = SoftBorder)
}

/* ============================================================================
   SCREEN 8: DIRECT DUBAI DESK CALL & 4-HR CALLBACK (Matches Bottom-Right Pulse Ring Reference)
   ============================================================================ */
@Composable
fun DeskCallScreen(
    state: AppUiState,
    vm: EmirattestViewModel,
    onBack: () -> Unit,
    onOpenChat: () -> Unit
) {
    val context = LocalContext.current
    var name by remember { mutableStateOf(state.session?.name ?: "") }
    var phone by remember { mutableStateOf(state.session?.phone ?: "+9715") }
    var topic by remember { mutableStateOf("UAE MOFA attestation & doorstep pickup") }

    val pulseTransition = rememberInfiniteTransition(label = "callPulse")
    val ringScale by pulseTransition.animateFloat(
        initialValue = 0.94f,
        targetValue = 1.08f,
        animationSpec = infiniteRepeatable(tween(1500, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "scale"
    )

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(FrostBg)
            .statusBarsPadding()
            .navigationBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 24.dp, vertical = 14.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = InkPrimary)
            }
            Spacer(Modifier.weight(1f))
            Text("Dubai Attestation Desk", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = InkPrimary)
            Spacer(Modifier.weight(1f))
            Spacer(Modifier.width(48.dp))
        }

        Spacer(Modifier.height(14.dp))

        // Concentric Soft Coral Pulse Rings matching Screen 8 in uploaded reference
        Box(modifier = Modifier.size(190.dp), contentAlignment = Alignment.Center) {
            Box(
                modifier = Modifier
                    .size(180.dp)
                    .scale(ringScale)
                    .clip(CircleShape)
                    .background(CoralAction.copy(alpha = 0.08f))
            )
            Box(
                modifier = Modifier
                    .size(138.dp)
                    .scale(ringScale * 0.97f)
                    .clip(CircleShape)
                    .background(CoralAction.copy(alpha = 0.14f))
            )
            Surface(
                modifier = Modifier
                    .size(92.dp)
                    .shadow(12.dp, RoundedCornerShape(26.dp)),
                shape = RoundedCornerShape(26.dp),
                color = SurfaceWhite
            ) {
                Box(contentAlignment = Alignment.Center, modifier = Modifier.padding(16.dp)) {
                    Image(
                        painter = painterResource(id = R.drawable.emirattest_mark),
                        contentDescription = "Emirattest Dubai Desk",
                        modifier = Modifier.fillMaxSize(),
                        contentScale = ContentScale.Fit
                    )
                }
            }
        }

        Spacer(Modifier.height(12.dp))
        Text("Dubai Attestation Desk", fontSize = 22.sp, fontWeight = FontWeight.Bold, color = InkPrimary)
        Text(
            "4-Business-Hour SLA · Mon–Fri 09:00–18:00 UAE GST",
            fontSize = 13.sp,
            color = EmirattestTeal,
            fontWeight = FontWeight.SemiBold,
            textAlign = TextAlign.Center
        )

        Spacer(Modifier.height(22.dp))

        // Direct Callback Form wired live to POST https://emirattest.com/api/public/callback
        Surface(color = SurfaceWhite, shape = RoundedCornerShape(20.dp), modifier = Modifier.fillMaxWidth()) {
            Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("Request Priority Callback", fontWeight = FontWeight.Bold, fontSize = 15.sp, color = InkPrimary)
                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it },
                    label = { Text("Your name") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                )
                OutlinedTextField(
                    value = phone,
                    onValueChange = { phone = it },
                    label = { Text("UAE phone or WhatsApp") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                )
                OutlinedTextField(
                    value = topic,
                    onValueChange = { topic = it },
                    label = { Text("Document & destination") },
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                )
                state.statusBanner?.let { ok ->
                    Text(ok, color = EmirattestTeal, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
                }
            }
        }

        Spacer(Modifier.height(28.dp))

        // Exact 3 Circular Bottom Action Buttons from Reference Call Screen
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Left: Dark Midnight Navy (WhatsApp Desk)
            IconButton(
                onClick = {
                    runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://emirattest.com/whatsapp-demo"))) }
                },
                modifier = Modifier.size(58.dp).clip(CircleShape).background(MidnightNavy)
            ) {
                Icon(Icons.AutoMirrored.Rounded.Chat, contentDescription = "WhatsApp Desk", tint = Color.White, modifier = Modifier.size(24.dp))
            }

            // Center: Larger Vibrant Coral CTA (Submit Live Callback)
            IconButton(
                onClick = {
                    if (name.isNotBlank() && phone.isNotBlank()) {
                        vm.submitCallback(name, phone, topic)
                    }
                },
                enabled = !state.busyAction,
                modifier = Modifier
                    .size(72.dp)
                    .shadow(12.dp, CircleShape, ambientColor = CoralAction, spotColor = CoralAction)
                    .clip(CircleShape)
                    .background(CoralAction)
            ) {
                Icon(Icons.Rounded.Call, contentDescription = "Schedule Callback", tint = Color.White, modifier = Modifier.size(30.dp))
            }

            // Right: Soft Coral (Switch to Live AI Chat)
            IconButton(
                onClick = onOpenChat,
                modifier = Modifier.size(58.dp).clip(CircleShape).background(CoralAction.copy(alpha = 0.82f))
            ) {
                Icon(Icons.Rounded.SupportAgent, contentDescription = "Live Chat", tint = Color.White, modifier = Modifier.size(24.dp))
            }
        }
        Spacer(Modifier.height(10.dp))
        Text("Tap center button to send callback · Left for WhatsApp · Right for Live Chat", fontSize = 11.sp, color = InkMuted, textAlign = TextAlign.Center)
    }
}
