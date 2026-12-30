package com.emirattest.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.ui.components.*
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel

/**
 * Framer-Grade Bilingual Live Desk Chat (Zero Top Overlap · Zero Keyboard Overlap):
 * - Living floating gradient canvas + FramerSubTopBar
 * - Clean frosted bubbles + quick prompt pills + IME-safe composer dock
 */
@Composable
fun DeskChatScreen(
    state: AppUiState,
    vm: EmirattestViewModel,
    onBack: () -> Unit,
    onOpenCall: () -> Unit,
    onJumpVault: () -> Unit,
    onOpenProfile: () -> Unit
) {
    var draft by remember { mutableStateOf("") }
    val listState = rememberLazyListState()
    val quickPrompts = listOf(
        "India to UAE fee?",
        "UAE MOFA degree cost?",
        "Paperless digital PCC?",
        "Corporate POA cost?"
    )

    LaunchedEffect(state.chatMessages.size) {
        if (state.chatMessages.isNotEmpty()) {
            listState.animateScrollToItem(state.chatMessages.lastIndex)
        }
    }

    Box(modifier = Modifier.fillMaxSize()) {
        FramerFloatingBackdrop()

        Column(
            modifier = Modifier
                .fillMaxSize()
                .imePadding()
        ) {
            FramerSubTopBar(
                title = "emirattest.com Live Desk",
                subtitle = "Online · Bilingual EN / AR",
                onBack = onBack,
                trailingIcon = Icons.Rounded.Call,
                trailingDescription = "Call Dubai Desk",
                onTrailingClick = onOpenCall
            )

            // Message Stream
            LazyColumn(
                state = listState,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                item {
                    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(50))
                                .background(Color(0xD8FFFFFF))
                                .border(1.dp, SoftBorder, RoundedCornerShape(50))
                                .padding(horizontal = 12.dp, vertical = 4.dp)
                        ) {
                            Text("Protected by UAE PDPL 45/2021 · 0 B scan storage", fontSize = 11.sp, color = InkMuted)
                        }
                    }
                }
                items(state.chatMessages, key = { it.id }) { msg ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = if (msg.fromUser) Arrangement.End else Arrangement.Start,
                        verticalAlignment = Alignment.Bottom
                    ) {
                        if (!msg.fromUser) {
                            SquircleIconBadge(Icons.Rounded.VerifiedUser, TealSoft, EmirattestTeal, size = 30.dp)
                            Spacer(Modifier.width(8.dp))
                        }
                        Surface(
                            color = if (msg.fromUser) MidnightNavy else Color(0xF2FFFFFF),
                            shape = RoundedCornerShape(
                                topStart = 16.dp,
                                topEnd = 16.dp,
                                bottomStart = if (msg.fromUser) 16.dp else 4.dp,
                                bottomEnd = if (msg.fromUser) 4.dp else 16.dp
                            ),
                            modifier = Modifier
                                .widthIn(max = 285.dp)
                                .border(
                                    1.dp,
                                    if (msg.fromUser) MidnightNavy else SoftBorder,
                                    RoundedCornerShape(
                                        topStart = 16.dp,
                                        topEnd = 16.dp,
                                        bottomStart = if (msg.fromUser) 16.dp else 4.dp,
                                        bottomEnd = if (msg.fromUser) 4.dp else 16.dp
                                    )
                                )
                        ) {
                            Column(Modifier.padding(horizontal = 13.dp, vertical = 10.dp)) {
                                Text(
                                    text = msg.text,
                                    color = if (msg.fromUser) Color.White else InkPrimary,
                                    fontSize = 13.5.sp,
                                    lineHeight = 19.sp
                                )
                                Spacer(Modifier.height(4.dp))
                                Text(
                                    text = msg.time,
                                    color = if (msg.fromUser) Color.White.copy(alpha = 0.7f) else InkMuted,
                                    fontSize = 10.sp,
                                    modifier = Modifier.align(Alignment.End)
                                )
                            }
                        }
                    }
                }
                if (state.chatBusy) {
                    item {
                        Text("Checking verified UAE schedules…", fontSize = 12.sp, color = InkMuted, modifier = Modifier.padding(start = 38.dp))
                    }
                }
            }

            // Frosted Bottom Composer Dock (Safe above Nav Bar & IME Keyboard)
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color(0xF0FFFFFF))
                    .border(1.dp, SoftBorder)
                    .navigationBarsPadding()
                    .padding(horizontal = 14.dp, vertical = 10.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    quickPrompts.forEach { prompt ->
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(50))
                                .background(CeruleanSoft)
                                .border(1.dp, Color(0xFFBAE6FD), RoundedCornerShape(50))
                                .clickable { vm.sendChatMessage(prompt) }
                                .padding(horizontal = 11.dp, vertical = 6.dp)
                        ) {
                            Text(prompt, fontSize = 11.5.sp, fontWeight = FontWeight.SemiBold, color = InkPrimary)
                        }
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedTextField(
                        value = draft,
                        onValueChange = { draft = it },
                        placeholder = { Text("Ask about fees or steps…", fontSize = 13.5.sp, color = InkMuted) },
                        singleLine = true,
                        modifier = Modifier.weight(1f),
                        shape = RoundedCornerShape(ButtonRadius),
                        colors = emirattestInputColors()
                    )
                    Box(
                        modifier = Modifier
                            .size(48.dp)
                            .clip(RoundedCornerShape(ButtonRadius))
                            .background(if (draft.isNotBlank() && !state.chatBusy) EmirattestTeal else Color(0xFFCBD5E1))
                            .clickable(enabled = draft.isNotBlank() && !state.chatBusy) {
                                val t = draft
                                draft = ""
                                vm.sendChatMessage(t)
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.AutoMirrored.Rounded.Send, contentDescription = "Send", tint = Color.White, modifier = Modifier.size(20.dp))
                    }
                }

                // Clean Single-Row Quick Jump Pills (Zero Heavy S-Wave!)
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    QuickDockChip(Icons.Rounded.DocumentScanner, "Safe Scan", onJumpVault, Modifier.weight(1f))
                    QuickDockChip(Icons.Rounded.Person, "Account", onOpenProfile, Modifier.weight(1f))
                    QuickDockChip(Icons.Rounded.Call, "Callback", onOpenCall, Modifier.weight(1f))
                }
            }
        }
    }
}

@Composable
private fun QuickDockChip(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .clip(RoundedCornerShape(10.dp))
            .background(Color(0xFFF3F8FE))
            .border(1.dp, SoftBorder, RoundedCornerShape(10.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 8.dp, horizontal = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        Icon(icon, contentDescription = null, tint = CeruleanBlue, modifier = Modifier.size(15.dp))
        Spacer(Modifier.width(5.dp))
        Text(label, color = InkPrimary, fontSize = 11.5.sp, fontWeight = FontWeight.Bold, maxLines = 1)
    }
}
