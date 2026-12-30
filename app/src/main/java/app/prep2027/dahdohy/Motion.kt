package app.prep2027.dahdohy

import android.provider.Settings
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext

/**
 * The system's "remove animations" setting. When it is on, motion collapses to a short
 * fade so nothing moves on screen.
 */
@Composable
fun reduceMotion(): Boolean {
    val context = LocalContext.current
    return remember {
        try {
            Settings.Global.getFloat(
                context.contentResolver,
                Settings.Global.ANIMATOR_DURATION_SCALE,
                1f
            ) == 0f
        } catch (e: Exception) {
            false
        }
    }
}

/** Press feedback: the surface dips a little while a finger is on it. */
fun Modifier.pressScale(pressedScale: Float = 0.97f): Modifier = composed {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (pressed) pressedScale else 1f,
        animationSpec = spring(dampingRatio = 0.6f, stiffness = 900f),
        label = "press"
    )
    this
        .graphicsLayer { scaleX = scale; scaleY = scale }
}

/** A card's entrance: rises and fades in, staggered by its position. */
@Composable
fun enterAlpha(index: Int, reduce: Boolean): Float {
    val target = 1f
    val alpha by animateFloatAsState(
        targetValue = target,
        animationSpec = if (reduce) tween(120) else tween(durationMillis = 260, delayMillis = (index.coerceAtMost(8)) * 45),
        label = "enterAlpha"
    )
    return alpha
}
