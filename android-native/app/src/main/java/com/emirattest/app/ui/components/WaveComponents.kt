package com.emirattest.app.ui.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.ui.theme.*

/**
 * Signature S-Curve Top Canopy matching the uploaded reference UI:
 * Midnight Navy header curving organically down on the right while sweeping cleanly above the FrostBg body.
 */
@Composable
fun TopWaveHeader(
    modifier: Modifier = Modifier,
    curveDepth: Dp = 38.dp,
    containerColor: Color = MidnightNavy,
    belowColor: Color = FrostBg,
    content: @Composable ColumnScope.() -> Unit
) {
    Column(modifier = modifier.fillMaxWidth().background(belowColor)) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(containerColor)
                .statusBarsPadding()
                .padding(horizontal = 20.dp, vertical = 14.dp),
            content = content
        )
        // Seamless S-curve transition (left-rounded shoulder + right sweeping overhang)
        Canvas(
            modifier = Modifier
                .fillMaxWidth()
                .height(curveDepth)
                .background(belowColor)
        ) {
            val w = size.width
            val h = size.height
            val path = Path().apply {
                moveTo(0f, 0f)
                lineTo(w, 0f)
                lineTo(w, h)
                // Right convex swoop into horizontal center, then left concave lift
                cubicTo(
                    w * 0.96f, h * 0.14f,
                    w * 0.78f, h * 0.18f,
                    w * 0.45f, h * 0.18f
                )
                cubicTo(
                    w * 0.12f, h * 0.18f,
                    0f, h * 0.12f,
                    0f, 0f
                )
                close()
            }
            // Fill upper-left corner cleanly so top left curves softly into the light body
            val leftFillet = Path().apply {
                moveTo(0f, 0f)
                lineTo(w * 0.18f, 0f)
                cubicTo(w * 0.06f, 0f, 0f, h * 0.25f, 0f, h * 0.65f)
                close()
            }
            drawPath(path, color = containerColor)
            // Soft outer curve matching reference silhouette
            val wave = Path().apply {
                moveTo(0f, 0f)
                lineTo(w, 0f)
                lineTo(w, h)
                cubicTo(w * 0.98f, h * 0.34f, w * 0.84f, h * 0.22f, w * 0.42f, h * 0.22f)
                cubicTo(w * 0.12f, h * 0.22f, w * 0.02f, h * 0.14f, 0f, 0f)
                close()
            }
            drawPath(wave, color = containerColor)
            // Subtle inner light fillet on left side
            drawPath(leftFillet, color = containerColor.copy(alpha = 0f))
        }
    }
}

/**
 * Signature Inverted S-Curve Bottom Canopy matching Screen 1 (Welcome) & Screen 4 (Chat Dock).
 */
@Composable
fun BottomWavePanel(
    modifier: Modifier = Modifier,
    curveHeight: Dp = 40.dp,
    aboveColor: Color = SurfaceWhite,
    containerColor: Color = MidnightNavy,
    content: @Composable ColumnScope.() -> Unit
) {
    Column(modifier = modifier.fillMaxWidth()) {
        Canvas(
            modifier = Modifier
                .fillMaxWidth()
                .height(curveHeight)
                .background(aboveColor)
        ) {
            val w = size.width
            val h = size.height
            val path = Path().apply {
                moveTo(0f, h)
                lineTo(0f, h * 0.28f)
                cubicTo(
                    w * 0.08f, 0f,
                    w * 0.22f, 0f,
                    w * 0.56f, h * 0.18f
                )
                cubicTo(
                    w * 0.86f, h * 0.34f,
                    w * 0.96f, h * 0.22f,
                    w, 0f
                )
                lineTo(w, h)
                close()
            }
            drawPath(path, color = containerColor)
        }
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(containerColor)
                .navigationBarsPadding()
                .padding(horizontal = 24.dp, vertical = 18.dp),
            content = content
        )
    }
}

/**
 * Dark Pill Segmented Tab Bar inside the Navy S-Curve Canopy (Matches "Chats | Status | Calls").
 */
@Composable
fun NavySegmentedTabs(
    tabs: List<String>,
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(Color.White.copy(alpha = 0.08f))
            .padding(4.dp),
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        tabs.forEachIndexed { idx, label ->
            val selected = idx == selectedIndex
            val bg by animateColorAsState(
                if (selected) NavyElevated else Color.Transparent,
                label = "tabBg"
            )
            val txt by animateColorAsState(
                if (selected) Color.White else Color.White.copy(alpha = 0.62f),
                label = "tabTxt"
            )
            Box(
                modifier = Modifier
                    .weight(1f)
                    .clip(RoundedCornerShape(12.dp))
                    .background(bg)
                    .clickable { onSelect(idx) }
                    .padding(vertical = 10.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = label,
                    color = txt,
                    fontSize = 13.5.sp,
                    fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium
                )
            }
        }
    }
}

/**
 * Rounded Squircle Icon / Avatar Badge (14dp radius) matching the reference chat/call/status list items.
 */
@Composable
fun SquircleIconBadge(
    icon: ImageVector,
    bgColor: Color,
    tintColor: Color,
    size: Dp = 48.dp,
    badgeDotColor: Color? = null,
    badgeCount: String? = null
) {
    Box(modifier = Modifier.size(size)) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .clip(RoundedCornerShape(14.dp))
                .background(bgColor),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = tintColor,
                modifier = Modifier.size(size * 0.48f)
            )
        }
        if (badgeCount != null) {
            Box(
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .offset(x = 4.dp, y = (-4).dp)
                    .clip(CircleShape)
                    .background(CoralAction)
                    .padding(horizontal = 5.dp, vertical = 1.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(badgeCount, color = Color.White, fontSize = 10.sp, fontWeight = FontWeight.Bold)
            }
        } else if (badgeDotColor != null) {
            Box(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .size(12.dp)
                    .clip(CircleShape)
                    .background(SurfaceWhite)
                    .padding(2.dp)
                    .clip(CircleShape)
                    .background(badgeDotColor)
            )
        }
    }
}

/**
 * Rounded-Square Floating Action Button matching the coral & navy FABs in the uploaded reference.
 */
@Composable
fun SquircleFab(
    icon: ImageVector,
    contentDescription: String,
    containerColor: Color = CoralAction,
    iconTint: Color = Color.White,
    onClick: () -> Unit
) {
    Surface(
        modifier = Modifier
            .size(54.dp)
            .shadow(10.dp, RoundedCornerShape(16.dp), ambientColor = containerColor, spotColor = containerColor)
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick),
        color = containerColor,
        shape = RoundedCornerShape(16.dp)
    ) {
        Box(contentAlignment = Alignment.Center) {
            Icon(icon, contentDescription = contentDescription, tint = iconTint, modifier = Modifier.size(24.dp))
        }
    }
}

/**
 * 4-Color Emirattest Brand Hairline Strip (Navy -> Cobalt -> Teal -> Gold).
 */
@Composable
fun BrandHairline() {
    Row(modifier = Modifier.fillMaxWidth().height(3.dp)) {
        Box(Modifier.weight(1f).fillMaxHeight().background(Color(0xFF0F2544)))
        Box(Modifier.weight(1f).fillMaxHeight().background(CobaltBlue))
        Box(Modifier.weight(1f).fillMaxHeight().background(EmirattestTeal))
        Box(Modifier.weight(1f).fillMaxHeight().background(AmberGold))
    }
}
