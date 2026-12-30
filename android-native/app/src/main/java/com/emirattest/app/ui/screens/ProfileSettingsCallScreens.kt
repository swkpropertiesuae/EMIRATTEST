package com.emirattest.app.ui.screens

import android.content.Intent
import android.net.Uri
import androidx.compose.animation.core.*
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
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
import androidx.compose.ui.draw.scale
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
import com.emirattest.app.ui.components.*
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel

/* ============================================================================
   ACCOUNT, SIGN-IN & STAFF PRO SCREEN (Framer Frosted Bento · Zero Overlap)
   ============================================================================ */
@Composable
fun ProfileScreen(
    state: AppUiState,
    vm: EmirattestViewModel,
    onBack: () -> Unit,
    onOpenSettings: () -> Unit
) {
    var authTab by remember { mutableIntStateOf(0) }
    var name by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var phone by remember { mutableStateOf("+9715") }
    var password by remember { mutableStateOf("") }
    var staffEmirate by remember { mutableStateOf("Dubai") }

    Box(modifier = Modifier.fillMaxSize()) {
        FramerFloatingBackdrop()

        Column(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
        ) {
            FramerSubTopBar(
                title = "Account",
                subtitle = state.session?.role?.uppercase() ?: "emirattest.com",
                onBack = onBack,
                trailingIcon = Icons.Rounded.Settings,
                trailingDescription = "Settings",
                onTrailingClick = onOpenSettings
            )

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState())
                    .navigationBarsPadding()
                    .padding(horizontal = 16.dp, vertical = 16.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                // Account Summary Card
                FramerGlassCard(cornerRadius = 20.dp, contentPadding = PaddingValues(18.dp)) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(58.dp)
                                .clip(RoundedCornerShape(16.dp))
                                .background(SurfaceWhite)
                                .border(1.dp, SoftBorder, RoundedCornerShape(16.dp))
                                .padding(10.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Image(
                                painter = painterResource(id = R.drawable.emirattest_mark),
                                contentDescription = "Account",
                                modifier = Modifier.fillMaxSize(),
                                contentScale = ContentScale.Fit
                            )
                        }
                        Column(Modifier.weight(1f)) {
                            Text(
                                text = state.session?.name ?: "Emirattest Account",
                                fontFamily = BricolageGrotesqueFamily,
                                fontSize = 19.sp,
                                fontWeight = FontWeight.Bold,
                                color = InkPrimary
                            )
                            Text(
                                text = state.session?.email ?: "Sign in for live UAE cases & receipts",
                                fontSize = 12.5.sp,
                                color = InkSecondary
                            )
                        }
                    }

                    Spacer(Modifier.height(14.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        AccountStatBox("Platform Fee", "AED 39", CeruleanSoft, CeruleanBlue, Modifier.weight(1f))
                        AccountStatBox(
                            label = if (state.session != null) "Active Cases" else "Govt Markup",
                            value = if (state.session != null) "${state.userCases.size}" else "0%",
                            bg = TealSoft,
                            accent = EmirattestTeal,
                            modifier = Modifier.weight(1f)
                        )
                    }
                }

                if (state.session != null) {
                    ProfileInfoRow("Email", state.session.email, "Verified")
                    ProfileInfoRow("Phone", state.session.phone.ifBlank { "+971 UAE" }, "PDPL")

                    FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(16.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(Modifier.weight(1f)) {
                                Text("Staff & PRO Runner Mode", fontWeight = FontWeight.Bold, fontSize = 14.5.sp, color = InkPrimary)
                                Text("GPS shift check-ins & counter runs", fontSize = 12.sp, color = InkSecondary)
                            }
                            Switch(checked = state.staffMode, onCheckedChange = { vm.toggleStaffMode() })
                        }
                        if (state.staffMode) {
                            Spacer(Modifier.height(10.dp))
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                listOf("Dubai", "Abu Dhabi", "Sharjah").forEach { em ->
                                    FilterChip(selected = staffEmirate == em, onClick = { staffEmirate = em }, label = { Text(em) })
                                }
                            }
                            Spacer(Modifier.height(10.dp))
                            EmirattestButton(
                                text = "GPS Check-In ($staffEmirate)",
                                onClick = { vm.staffGpsCheckIn(staffEmirate, "field_gps") },
                                enabled = !state.busyAction,
                                tone = EmirattestButtonTone.Teal,
                                leadingIcon = Icons.Rounded.MyLocation,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }

                    EmirattestOutlineButton(
                        text = "Sign Out",
                        onClick = vm::logout,
                        modifier = Modifier.fillMaxWidth()
                    )
                } else {
                    FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(16.dp)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                            AuthTabPill("Sign in", authTab == 0, { authTab = 0 }, Modifier.weight(1f))
                            AuthTabPill("Create account", authTab == 1, { authTab = 1 }, Modifier.weight(1f))
                        }
                        Spacer(Modifier.height(12.dp))
                        if (authTab == 1) {
                            OutlinedTextField(
                                value = name,
                                onValueChange = { name = it },
                                label = { Text("Full name") },
                                singleLine = true,
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(ButtonRadius),
                                colors = emirattestInputColors()
                            )
                            Spacer(Modifier.height(10.dp))
                            OutlinedTextField(
                                value = phone,
                                onValueChange = { phone = it },
                                label = { Text("UAE phone / WhatsApp") },
                                singleLine = true,
                                modifier = Modifier.fillMaxWidth(),
                                shape = RoundedCornerShape(ButtonRadius),
                                colors = emirattestInputColors()
                            )
                            Spacer(Modifier.height(10.dp))
                        }
                        OutlinedTextField(
                            value = email,
                            onValueChange = { email = it },
                            label = { Text("Email address") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(ButtonRadius),
                            colors = emirattestInputColors()
                        )
                        Spacer(Modifier.height(10.dp))
                        OutlinedTextField(
                            value = password,
                            onValueChange = { password = it },
                            label = { Text("Password") },
                            singleLine = true,
                            visualTransformation = PasswordVisualTransformation(),
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(ButtonRadius),
                            colors = emirattestInputColors()
                        )
                        Spacer(Modifier.height(14.dp))
                        EmirattestButton(
                            text = if (state.busyAction) "Connecting…" else if (authTab == 0) "Sign in" else "Create account",
                            onClick = {
                                if (authTab == 0) vm.login(email, password)
                                else vm.register(name, email, password, phone)
                            },
                            enabled = !state.busyAction && email.isNotBlank() && password.length >= 6,
                            tone = EmirattestButtonTone.Teal,
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun AuthTabPill(label: String, selected: Boolean, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(10.dp))
            .background(if (selected) MidnightNavy else Color(0xFFF3F8FE))
            .border(1.dp, if (selected) MidnightNavy else SoftBorder, RoundedCornerShape(10.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 10.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(label, color = if (selected) Color.White else InkPrimary, fontSize = 13.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun AccountStatBox(label: String, value: String, bg: Color, accent: Color, modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(12.dp))
            .background(bg)
            .padding(horizontal = 12.dp, vertical = 10.dp)
    ) {
        Text(label, color = InkSecondary, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
        Text(value, color = accent, fontFamily = BricolageGrotesqueFamily, fontSize = 20.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun ProfileInfoRow(label: String, value: String, tag: String) {
    FramerGlassCard(cornerRadius = 14.dp, contentPadding = PaddingValues(horizontal = 16.dp, vertical = 13.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column(Modifier.weight(1f)) {
                Text(label, fontSize = 11.5.sp, color = InkMuted)
                Text(value, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
            }
            Text(tag, fontSize = 12.sp, fontWeight = FontWeight.Bold, color = EmirattestTeal)
        }
    }
}

/* ============================================================================
   SETTINGS & UAE COMPLIANCE SCREEN (Framer Frosted Bento · Zero Overlap)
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

    Box(modifier = Modifier.fillMaxSize()) {
        FramerFloatingBackdrop()

        Column(modifier = Modifier.fillMaxSize()) {
            FramerSubTopBar(
                title = "Settings",
                subtitle = "emirattest.com · v2.1.0",
                onBack = onBack
            )

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState())
                    .navigationBarsPadding()
                    .padding(horizontal = 16.dp, vertical = 16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp)) {
                    SettingsRow(Icons.Rounded.PersonOutline, "Account & Staff Mode", "Sign in & PRO runner mode", onOpenProfile)
                    HorizontalDivider(color = SoftBorder)
                    SettingsRow(Icons.Rounded.Language, "Language (EN / العربية)", if (state.arabicMode) "العربية" else "English (UAE)", vm::toggleArabic)
                    HorizontalDivider(color = SoftBorder)
                    SettingsRow(Icons.Rounded.Lock, "Zero-Storage Privacy", "0 bytes saved on phone or server") {
                        openUrl("https://emirattest.com/mobile")
                    }
                    HorizontalDivider(color = SoftBorder)
                    SettingsRow(Icons.Rounded.Gavel, "UAE PDPL & Legal Terms", "DET 8299003 (8299.85) · PDPL 45/2021") {
                        openUrl("https://emirattest.com/legal/privacy")
                    }
                    HorizontalDivider(color = SoftBorder)
                    SettingsRow(Icons.Rounded.Public, "Open emirattest.com", "Live HTTPS platform") {
                        openUrl("https://emirattest.com")
                    }
                }

                FramerGlassCard(cornerRadius = 16.dp, contentPadding = PaddingValues(14.dp)) {
                    Text("Emirattest for Android v2.1.0", fontWeight = FontWeight.Bold, fontSize = 13.sp, color = InkPrimary)
                    Spacer(Modifier.height(4.dp))
                    Text(
                        "Independent private facilitator (DET 8299003 / 8299.85). We never request passwords or UAE Pass OTP codes.",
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
private fun SettingsRow(icon: ImageVector, title: String, subtitle: String, onClick: () -> Unit) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(vertical = 13.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Icon(icon, contentDescription = null, tint = CeruleanBlue, modifier = Modifier.size(20.dp))
        Column(Modifier.weight(1f)) {
            Text(title, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
            Text(subtitle, fontSize = 12.sp, color = InkSecondary)
        }
        Icon(Icons.Rounded.ChevronRight, contentDescription = null, tint = InkMuted)
    }
}

/* ============================================================================
   DUBAI DESK CALLBACK SCREEN (Framer Frosted Bento · Zero Overlap)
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
    var topic by remember { mutableStateOf("UAE MOFA attestation enquiry") }

    val pulseTransition = rememberInfiniteTransition(label = "callPulse")
    val ringScale by pulseTransition.animateFloat(
        initialValue = 0.94f,
        targetValue = 1.07f,
        animationSpec = infiniteRepeatable(tween(1500, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "scale"
    )

    Box(modifier = Modifier.fillMaxSize()) {
        FramerFloatingBackdrop()

        Column(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
        ) {
            FramerSubTopBar(
                title = "Dubai Desk",
                subtitle = "4-business-hour callback SLA",
                onBack = onBack
            )

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState())
                    .navigationBarsPadding()
                    .padding(horizontal = 18.dp, vertical = 16.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Box(modifier = Modifier.size(132.dp), contentAlignment = Alignment.Center) {
                    Box(
                        modifier = Modifier
                            .size(126.dp)
                            .scale(ringScale)
                            .clip(CircleShape)
                            .background(CeruleanBlue.copy(alpha = 0.14f))
                    )
                    Box(
                        modifier = Modifier
                            .size(96.dp)
                            .scale(ringScale * 0.97f)
                            .clip(CircleShape)
                            .background(EmirattestTeal.copy(alpha = 0.20f))
                    )
                    Box(
                        modifier = Modifier
                            .size(68.dp)
                            .clip(RoundedCornerShape(18.dp))
                            .background(SurfaceWhite)
                            .border(1.dp, SoftBorder, RoundedCornerShape(18.dp))
                            .padding(12.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Image(
                            painter = painterResource(id = R.drawable.emirattest_mark),
                            contentDescription = "Dubai Desk",
                            modifier = Modifier.fillMaxSize(),
                            contentScale = ContentScale.Fit
                        )
                    }
                }

                FramerGlassCard(cornerRadius = 18.dp, contentPadding = PaddingValues(16.dp)) {
                    Text("Request Priority Callback", fontFamily = BricolageGrotesqueFamily, fontWeight = FontWeight.Bold, fontSize = 16.5.sp, color = InkPrimary)
                    Spacer(Modifier.height(10.dp))
                    OutlinedTextField(
                        value = name,
                        onValueChange = { name = it },
                        label = { Text("Name") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(ButtonRadius),
                        colors = emirattestInputColors()
                    )
                    Spacer(Modifier.height(8.dp))
                    OutlinedTextField(
                        value = phone,
                        onValueChange = { phone = it },
                        label = { Text("UAE phone / WhatsApp") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(ButtonRadius),
                        colors = emirattestInputColors()
                    )
                    Spacer(Modifier.height(8.dp))
                    OutlinedTextField(
                        value = topic,
                        onValueChange = { topic = it },
                        label = { Text("Country & document") },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(ButtonRadius),
                        colors = emirattestInputColors()
                    )
                    state.statusBanner?.let { ok ->
                        Spacer(Modifier.height(8.dp))
                        Text(ok, color = EmirattestTeal, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
                    }
                    Spacer(Modifier.height(12.dp))
                    EmirattestButton(
                        text = if (state.busyAction) "Sending…" else "Request Callback",
                        onClick = {
                            if (name.isNotBlank() && phone.isNotBlank()) vm.submitCallback(name, phone, topic)
                        },
                        enabled = !state.busyAction && name.isNotBlank() && phone.isNotBlank(),
                        tone = EmirattestButtonTone.Teal,
                        leadingIcon = Icons.Rounded.Call,
                        modifier = Modifier.fillMaxWidth()
                    )
                }

                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    EmirattestOutlineButton(
                        text = "WhatsApp",
                        onClick = {
                            runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://emirattest.com/whatsapp-demo"))) }
                        },
                        leadingIcon = Icons.AutoMirrored.Rounded.Chat,
                        modifier = Modifier.weight(1f)
                    )
                    EmirattestButton(
                        text = "Live Chat",
                        onClick = onOpenChat,
                        tone = EmirattestButtonTone.Navy,
                        leadingIcon = Icons.Rounded.SupportAgent,
                        modifier = Modifier.weight(1f)
                    )
                }
                Text("Mon–Fri 09:00–18:00 GST · DET 8299003 (8299.85)", fontSize = 11.sp, color = InkMuted, textAlign = TextAlign.Center)
            }
        }
    }
}
