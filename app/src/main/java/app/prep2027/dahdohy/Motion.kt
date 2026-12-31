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
    val systemOff = remember {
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
    // the student's own switch wins over the system setting, and Lite counts as reduced
    return MotionPrefs.reduced(systemOff)
}

/** Press feedback: the surface dips a little while a finger is on it. */
fun Modifier.pressScale(pressedScale: Float = 0.97f): Modifier = composed {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (pressed) pressedScale else 1f,
        animationSpec = Mx.springPress<Float>(),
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
        animationSpec = Mx.tweenDelayed<Float>(Mx.card, reduce, Mx.enterMillis(index, reduce), Mx.decelerate),
        label = "enterAlpha"
    )
    return alpha
}
