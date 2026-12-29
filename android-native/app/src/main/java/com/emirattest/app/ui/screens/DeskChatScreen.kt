package com.emirattest.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.ui.components.BottomWavePanel
import com.emirattest.app.ui.components.SquircleIconBadge
import com.emirattest.app.ui.theme.*
import com.emirattest.app.viewmodel.AppUiState
import com.emirattest.app.viewmodel.EmirattestViewModel

/**
 * Screen 5 — Live Case Chat / AI Assistant matching the top-right reference screen:
 * Clean frost-white header + incoming light bubbles & outgoing vibrant Coral bubbles +
 * Message composer + Sweeping Bottom Midnight Navy S-Curve Dock with the 4 colorful rounded-square tiles.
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
        "UAE MOFA fee for degree?",
        "Does UAE accept Apostille?",
        "Corporate POA cost?",
        "Golden Visa Bank NOC?"
    )

    LaunchedEffect(state.chatMessages.size) {
        if (state.chatMessages.isNotEmpty()) {
            listState.animateScrollToItem(state.chatMessages.lastIndex)
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(FrostBg)
            .imePadding()
    ) {
        // Light Header matching Screen 4 in reference
        Surface(color = SurfaceWhite, shadowElevation = 1.dp) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .statusBarsPadding()
                    .padding(horizontal = 12.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                IconButton(onClick = onBack) {
                    Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = InkPrimary)
                }
                SquircleIconBadge(
                    icon = Icons.Rounded.SupportAgent,
                    bgColor = CoralSoft,
                    tintColor = CoralAction,
                    size = 42.dp,
                    badgeDotColor = EmirattestTeal
                )
                Column(Modifier.weight(1f)) {
                    Text("Emirattest Live Desk", fontWeight = FontWeight.Bold, fontSize = 15.5.sp, color = InkPrimary)
                    Text("Online · Bilingual EN / AR", fontSize = 12.sp, color = EmirattestTeal, fontWeight = FontWeight.Medium)
                }
                IconButton(onClick = onOpenCall) {
                    Icon(Icons.Rounded.Videocam, contentDescription = "Consult", tint = InkSecondary)
                }
                IconButton(onClick = onOpenCall) {
                    Icon(Icons.Rounded.Call, contentDescription = "Call Dubai Desk", tint = InkSecondary)
                }
            }
        }

        // Message Stream
        LazyColumn(
            state = listState,
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth(),
            contentPadding = PaddingValues(horizontal = 18.dp, vertical = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                    Text("Today · Protected by UAE PDPL 45/2021", fontSize = 11.5.sp, color = InkMuted)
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
                        color = if (msg.fromUser) CoralAction else SurfaceWhite,
                        shape = RoundedCornerShape(
                            topStart = 18.dp,
                            topEnd = 18.dp,
                            bottomStart = if (msg.fromUser) 18.dp else 4.dp,
                            bottomEnd = if (msg.fromUser) 4.dp else 18.dp
                        ),
                        modifier = Modifier.widthIn(max = 280.dp)
                    ) {
                        Column(Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) {
                            Text(
                                text = msg.text,
                                color = if (msg.fromUser) Color.White else InkPrimary,
                                fontSize = 13.5.sp,
                                lineHeight = 19.sp
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = msg.time,
                                color = if (msg.fromUser) Color.White.copy(alpha = 0.72f) else InkMuted,
                                fontSize = 10.5.sp,
                                modifier = Modifier.align(Alignment.End)
                            )
                        }
                    }
                }
            }
            if (state.chatBusy) {
                item {
                    Text("Emirattest desk is checking verified schedules…", fontSize = 12.sp, color = InkMuted, modifier = Modifier.padding(start = 38.dp))
                }
            }
        }

        // Quick Prompts Row
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            quickPrompts.forEach { prompt ->
                AssistChip(
                    onClick = { vm.sendChatMessage(prompt) },
                    label = { Text(prompt, fontSize = 12.sp) },
                    shape = RoundedCornerShape(20.dp)
                )
            }
        }

        // Message Composer Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(FrostBg)
                .padding(horizontal = 16.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            OutlinedTextField(
                value = draft,
                onValueChange = { draft = it },
                placeholder = { Text("Write a message...", fontSize = 13.5.sp, color = InkMuted) },
                singleLine = true,
                modifier = Modifier.weight(1f),
                shape = RoundedCornerShape(22.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = SurfaceWhite,
                    unfocusedContainerColor = SurfaceWhite,
                    focusedBorderColor = CoralAction,
                    unfocusedBorderColor = SoftBorder
                )
            )
            IconButton(
                onClick = {
                    val t = draft
                    draft = ""
                    vm.sendChatMessage(t)
                },
                enabled = draft.isNotBlank() && !state.chatBusy,
                modifier = Modifier
                    .size(46.dp)
                    .clip(CircleShape)
                    .background(CoralAction)
            ) {
                Icon(Icons.AutoMirrored.Rounded.Send, contentDescription = "Send", tint = Color.White, modifier = Modifier.size(20.dp))
            }
        }

        // Signature Bottom Navy S-Curve Action Dock with 4 Colorful Rounded-Square Tiles (Matches Reference!)
        BottomWavePanel(
            curveHeight = 28.dp,
            aboveColor = FrostBg,
            containerColor = MidnightNavy
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                DockActionTile(Icons.Rounded.CameraAlt, "Safe Scan", CoralAction, onJumpVault)
                DockActionTile(Icons.Rounded.Calculate, "Fees", RoyalPurple, onJumpVault)
                DockActionTile(Icons.Rounded.Person, "Account", CobaltBlue, onOpenProfile)
                DockActionTile(Icons.Rounded.Call, "Dubai Desk", AmberGold, onOpenCall)
            }
        }
    }
}

@Composable
private fun DockActionTile(
    icon: ImageVector,
    label: String,
    color: Color,
    onClick: () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.clickable(onClick = onClick)
    ) {
        Box(
            modifier = Modifier
                .size(50.dp)
                .clip(RoundedCornerShape(15.dp))
                .background(color),
            contentAlignment = Alignment.Center
        ) {
            Icon(icon, contentDescription = label, tint = Color.White, modifier = Modifier.size(24.dp))
        }
        Spacer(Modifier.height(6.dp))
        Text(label, color = Color.White.copy(alpha = 0.8f), fontSize = 11.sp, fontWeight = FontWeight.Medium)
    }
}
