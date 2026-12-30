package app.prep2027.dahdohy

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * The bottom bar. One sliding indicator behind the tabs, one scale per icon, one label fade.
 * Nothing loops: every animation here starts on a selection change and settles.
 */
@Composable
fun DahdohyBottomBar(
    tabs: List<Tab>,
    route: String?,
    arabic: Boolean,
    onSelect: (String) -> Unit
) {
    val reduce = reduceMotion()
    val haptic = LocalHapticFeedback.current
    val selectedIndex = tabs.indexOfFirst { it.route == route }.coerceAtLeast(0)
    val indexFloat by animateFloatAsState(
        targetValue = selectedIndex.toFloat(),
        animationSpec = if (reduce) Mx.tween(0, true) else Mx.springSettle(),
        label = "indicator"
    )

    BoxWithConstraints(
        Modifier
            .fillMaxWidth()
            .background(MaterialTheme.colorScheme.surface)
            .windowInsetsPadding(WindowInsets.navigationBars)
            .padding(horizontal = 10.dp, vertical = 6.dp)
    ) {
        val slot = maxWidth / tabs.size
        // the indicator: a soft pill that slides, drawn once
        Box(
            Modifier
                .offset(x = slot * indexFloat)
                .width(slot)
                .height(44.dp)
                .padding(horizontal = 6.dp)
                .clip(RoundedCornerShape(14.dp))
                .background(MaterialTheme.colorScheme.primary.copy(alpha = 0.12f))
        )
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceEvenly) {
            tabs.forEachIndexed { i, tab ->
                val selected = i == selectedIndex
                val interaction = remember { MutableInteractionSource() }
                val pressed by interaction.collectIsPressedAsState()
                val press by animateFloatAsState(
                    targetValue = if (pressed) 0.92f else 1f,
                    animationSpec = if (reduce) Mx.tween(0, true) else Mx.springPress(),
                    label = "tabPress"
                )
                val scale by animateFloatAsState(
                    targetValue = if (selected) 1.12f else 1f,
                    animationSpec = if (reduce) Mx.tween(0, true) else Mx.springSettle(),
                    label = "tabScale"
                )
                val tint by animateColorAsState(
                    targetValue = if (selected) MaterialTheme.colorScheme.primary
                    else MaterialTheme.colorScheme.onSurfaceVariant,
                    animationSpec = Mx.tween(Mx.feedback, reduce),
                    label = "tabTint"
                )
                val labelAlpha by animateFloatAsState(
                    targetValue = if (selected) 1f else 0.62f,
                    animationSpec = Mx.tween(Mx.feedback, reduce),
                    label = "tabLabel"
                )
                val lift by animateFloatAsState(
                    targetValue = if (selected) -1.5f else 0f,
                    animationSpec = if (reduce) Mx.tween(0, true) else Mx.springSettle(),
                    label = "tabLift"
                )

                Column(
                    modifier = Modifier
                        .width(slot)
                        .height(52.dp)
                        .selectable(
                            selected = selected,
                            role = Role.Tab,
                            interactionSource = interaction,
                            indication = null,
                            onClick = {
                                if (!selected) {
                                    try {
                                        haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                                    } catch (e: Exception) {
                                        // a device without a supported haptic just stays quiet
                                    }
                                    onSelect(tab.route)
                                }
                            }
                        ),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Text(
                        text = tab.glyph,
                        fontSize = 18.sp,
                        color = tint,
                        modifier = Modifier.graphicsLayer {
                            scaleX = scale * press
                            scaleY = scale * press
                        }
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        text = if (arabic) tab.labelAr else tab.labelEn,
                        fontSize = 10.5.sp,
                        fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
                        color = tint,
                        modifier = Modifier.graphicsLayer {
                            alpha = labelAlpha
                            translationY = lift * density
                        }
                    )
                }
            }
        }
    }
}
