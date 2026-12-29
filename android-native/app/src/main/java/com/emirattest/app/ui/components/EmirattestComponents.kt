package com.emirattest.app.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.ui.theme.*

/**
 * Unified Corporate Button & Input System — 100% Consistent with emirattest.com Web CSS:
 * - Radius: 12.dp (matches web --radius: 12px)
 * - Height: 48.dp minimum tap target (matches web 46-48px primary CTAs)
 * - Font:   Hanken Grotesk SemiBold/Bold 14.5.sp
 * - Colors: Certified Teal (#0B877D), Cerulean Blue (#0481C4), Midnight Navy (#0F2544)
 */
enum class EmirattestButtonTone {
    Teal,
    Cerulean,
    Navy,
    VibrantOnDark
}

@Composable
fun EmirattestButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    tone: EmirattestButtonTone = EmirattestButtonTone.Teal,
    enabled: Boolean = true,
    leadingIcon: ImageVector? = null,
    trailingIcon: ImageVector? = null
) {
    val (bg, fg) = when (tone) {
        EmirattestButtonTone.Teal -> EmirattestTeal to Color.White
        EmirattestButtonTone.Cerulean -> CeruleanBlue to Color.White
        EmirattestButtonTone.Navy -> MidnightNavy to Color.White
        EmirattestButtonTone.VibrantOnDark -> EmeraldBright to MidnightNavyDeep
    }

    Button(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier.heightIn(min = 48.dp),
        shape = RoundedCornerShape(ButtonRadius),
        colors = ButtonDefaults.buttonColors(
            containerColor = bg,
            contentColor = fg,
            disabledContainerColor = bg.copy(alpha = 0.45f),
            disabledContentColor = fg.copy(alpha = 0.7f)
        ),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp)
    ) {
        if (leadingIcon != null) {
            Icon(leadingIcon, contentDescription = null, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(7.dp))
        }
        Text(
            text = text,
            fontFamily = HankenGroteskFamily,
            fontSize = 14.sp,
            fontWeight = FontWeight.Bold,
            maxLines = 1
        )
        if (trailingIcon != null) {
            Spacer(Modifier.width(7.dp))
            Icon(trailingIcon, contentDescription = null, modifier = Modifier.size(18.dp))
        }
    }
}

@Composable
fun EmirattestOutlineButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    onDark: Boolean = false,
    enabled: Boolean = true,
    leadingIcon: ImageVector? = null
) {
    val borderColor = if (onDark) Color.White.copy(alpha = 0.42f) else Color(0xFFCBD5E1)
    val contentColor = if (onDark) Color.White else InkPrimary
    val containerColor = if (onDark) Color.White.copy(alpha = 0.08f) else SurfaceWhite

    OutlinedButton(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier.heightIn(min = 48.dp),
        shape = RoundedCornerShape(ButtonRadius),
        border = BorderStroke(1.5.dp, borderColor),
        colors = ButtonDefaults.outlinedButtonColors(
            containerColor = containerColor,
            contentColor = contentColor
        ),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp)
    ) {
        if (leadingIcon != null) {
            Icon(leadingIcon, contentDescription = null, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(7.dp))
        }
        Text(
            text = text,
            fontFamily = HankenGroteskFamily,
            fontSize = 14.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1
        )
    }
}

@Composable
fun emirattestInputColors() = OutlinedTextFieldDefaults.colors(
    focusedContainerColor = SurfaceWhite,
    unfocusedContainerColor = SurfaceWhite,
    focusedBorderColor = CeruleanBlue,
    unfocusedBorderColor = SoftBorder,
    focusedLabelColor = CeruleanBlue,
    unfocusedLabelColor = InkMuted,
    cursorColor = EmirattestTeal
)
