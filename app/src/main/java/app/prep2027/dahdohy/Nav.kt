package app.prep2027.dahdohy

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * One bar, five destinations, and the middle one grows out of it.
 *
 * The row is laid out left to right whatever the app language is, so the order he asked for
 * holds in Arabic: حسابي, الامتحانات, الرئيسية, المذاكرة, المواد.
 */
@Composable
fun DahdohyBottomBar(
    tabs: List<Tab>,
    route: String?,
    arabic: Boolean,
    menuOpen: Boolean,
    onSelect: (String) -> Unit,
    onToggleMenu: () -> Unit
) {
    val reduce = reduceMotion()
    val haptic = LocalHapticFeedback.current

    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
        BoxWithConstraints(
            Modifier
                .fillMaxWidth()
                .background(MaterialTheme.colorScheme.surface)
                .windowInsetsPadding(WindowInsets.navigationBars)
                .padding(top = 14.dp, bottom = 4.dp)
        ) {
            val slot = maxWidth / tabs.size
            Row(
                Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.Bottom
            ) {
                tabs.forEach { tab ->
                    val selected = if (tab.raised) menuOpen else (!menuOpen && tab.route == route)
                    val centreLabel = if (menuOpen) {
                        if (arabic) "المزيد" else "More"
                    } else {
                        if (arabic) tab.labelAr else tab.labelEn
                    }
                    val centreGlyph = if (menuOpen) "⁘" else tab.glyph
                    val interaction = remember { MutableInteractionSource() }
                    val pressed by interaction.collectIsPressedAsState()
                    val press by animateFloatAsState(
                        targetValue = if (pressed) 0.92f else 1f,
                        animationSpec = if (reduce) Mx.tween(0, true) else Mx.springPress(),
                        label = "press"
                    )
                    val tint by animateColorAsState(
                        targetValue = if (selected) MaterialTheme.colorScheme.primary
                        else MaterialTheme.colorScheme.onSurfaceVariant,
                        animationSpec = Mx.tween(Mx.feedback, reduce),
                        label = "tint"
                    )
                    val labelAlpha by animateFloatAsState(
                        targetValue = if (selected) 1f else 0.62f,
                        animationSpec = Mx.tween(Mx.feedback, reduce),
                        label = "label"
                    )
                    val iconScale by animateFloatAsState(
                        targetValue = if (selected) 1.14f else 1f,
                        animationSpec = if (reduce) Mx.tween(0, true) else Mx.springSettle(),
                        label = "icon"
                    )
                    val lift by animateDpAsState(
                        targetValue = if (tab.raised && selected) (-6).dp else 0.dp,
                        animationSpec = if (reduce) Mx.tween(0, true) else Mx.springSettle(),
                        label = "lift"
                    )

                    val click = {
                        if (tab.raised) {
                            try {
                                haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            } catch (e: Exception) {
                            }
                            onToggleMenu()
                        } else if (!selected) {
                            try {
                                haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            } catch (e: Exception) {
                                // a device without a supported haptic just stays quiet
                            }
                            onSelect(tab.route)
                        }
                    }

                    Column(
                        modifier = Modifier
                            .width(slot)
                            .offset(y = lift)
                            .selectable(
                                selected = selected,
                                role = Role.Tab,
                                interactionSource = interaction,
                                indication = null,
                                onClick = click
                            )
                            .padding(bottom = 6.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Bottom
                    ) {
                        if (tab.raised) {
                            // the raised platform: rounded top, joined to the bar at its bottom
                            Box(
                                modifier = Modifier
                                    .size(width = 62.dp, height = 52.dp)
                                    .clip(RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp))
                                    .background(
                                        Brush.verticalGradient(
                                            listOf(
                                                if (selected) MaterialTheme.colorScheme.primary
                                                else MaterialTheme.colorScheme.primary.copy(alpha = 0.16f),
                                                if (selected) MaterialTheme.colorScheme.primary.copy(alpha = 0.86f)
                                                else MaterialTheme.colorScheme.surfaceVariant
                                            )
                                        )
                                    ),
                                contentAlignment = Alignment.Center
                            ) {
                                // a soft glow behind the active icon, no shadow layer
                                if (selected) {
                                    Box(
                                        Modifier
                                            .size(40.dp)
                                            .clip(RoundedCornerShape(20.dp))
                                            .background(
                                                Brush.radialGradient(
                                                    listOf(Color.White.copy(alpha = 0.22f), Color.Transparent)
                                                )
                                            )
                                    )
                                }
                                Text(
                                    text = centreGlyph,
                                    fontSize = 20.sp,
                                    color = if (selected) MaterialTheme.colorScheme.onPrimary
                                    else MaterialTheme.colorScheme.onSurfaceVariant,
                                    modifier = Modifier.graphicsLayer {
                                        scaleX = iconScale * press
                                        scaleY = iconScale * press
                                    }
                                )
                            }
                            Spacer(Modifier.height(2.dp))
                            Text(
                                text = centreLabel,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.SemiBold,
                                textAlign = TextAlign.Center,
                                color = tint,
                                modifier = Modifier.graphicsLayer { alpha = labelAlpha }
                            )
                        } else {
                            Text(
                                text = tab.glyph,
                                fontSize = 18.sp,
                                color = tint,
                                modifier = Modifier.graphicsLayer {
                                    scaleX = iconScale * press
                                    scaleY = iconScale * press
                                }
                            )
                            Spacer(Modifier.height(3.dp))
                            Text(
                                text = if (arabic) tab.labelAr else tab.labelEn,
                                fontSize = 10.5.sp,
                                fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
                                textAlign = TextAlign.Center,
                                color = tint,
                                modifier = Modifier.graphicsLayer { alpha = labelAlpha }
                            )
                        }
                    }
                }
            }
        }
    }
}
