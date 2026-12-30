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
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.emirattest.app.ui.theme.*

/**
 * Unified Framer-Grade Button & Input System (100% consistent with emirattest.com Web):
 * - Radius: 12.dp, Height: >=48.dp, zero text clipping or overlap on compact phones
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
        contentPadding = PaddingValues(horizontal = 14.dp, vertical = 12.dp)
    ) {
        if (leadingIcon != null) {
            Icon(leadingIcon, contentDescription = null, modifier = Modifier.size(17.dp))
            Spacer(Modifier.width(6.dp))
        }
        Text(
            text = text,
            fontFamily = HankenGroteskFamily,
            fontSize = 13.5.sp,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            softWrap = false,
            overflow = TextOverflow.Ellipsis
        )
        if (trailingIcon != null) {
            Spacer(Modifier.width(6.dp))
            Icon(trailingIcon, contentDescription = null, modifier = Modifier.size(17.dp))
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
    val borderColor = if (onDark) Color.White.copy(alpha = 0.42f) else Color(0xFFBFD7EC)
    val contentColor = if (onDark) Color.White else InkPrimary
    val containerColor = if (onDark) Color.White.copy(alpha = 0.10f) else Color(0xEBFFFFFF)

    OutlinedButton(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier.heightIn(min = 48.dp),
        shape = RoundedCornerShape(ButtonRadius),
        border = BorderStroke(1.2.dp, borderColor),
        colors = ButtonDefaults.outlinedButtonColors(
            containerColor = containerColor,
            contentColor = contentColor
        ),
        contentPadding = PaddingValues(horizontal = 14.dp, vertical = 12.dp)
    ) {
        if (leadingIcon != null) {
            Icon(leadingIcon, contentDescription = null, modifier = Modifier.size(17.dp))
            Spacer(Modifier.width(6.dp))
        }
        Text(
            text = text,
            fontFamily = HankenGroteskFamily,
            fontSize = 13.5.sp,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
            softWrap = false,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
fun emirattestInputColors() = OutlinedTextFieldDefaults.colors(
    focusedContainerColor = Color(0xF5FFFFFF),
    unfocusedContainerColor = Color(0xEBFFFFFF),
    focusedBorderColor = CeruleanBlue,
    unfocusedBorderColor = SoftBorder,
    focusedLabelColor = CeruleanBlue,
    unfocusedLabelColor = InkMuted,
    cursorColor = EmirattestTeal
)
