package app.prep2027.dahdohy

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.Easing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.TweenSpec
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.keyframes
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.fadeIn
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

/**
 * One motion system for the whole app. Every duration, curve and spring in the app comes
 * from here, so a change to the feel is a change to this file and nothing else.
 *
 * Nothing here is linear: linear motion reads mechanical, so even the longest runs use a
 * curve. Everything collapses to zero duration when the system animation scale is off.
 */
object Mx {
    // his timing table, one place
    const val press = 130          // button press, 100-160
    const val feedback = 180       // small feedback, 150-220
    const val card = 280           // card entrance, 220-350
    const val page = 320           // page transition, 250-380
    const val sheet = 300          // bottom sheet, 250-350
    const val slider = 550         // slider, 450-650
    const val avatar = 600         // avatar reaction, 350-800
    const val achievement = 950    // achievement reveal, 700-1200
    const val stagger = 45         // between list items
    const val maxStaggerIndex = 8

    val standard: Easing = CubicBezierEasing(0.2f, 0f, 0f, 1f)
    val decelerate: Easing = CubicBezierEasing(0f, 0f, 0.15f, 1f)
    val accelerate: Easing = CubicBezierEasing(0.3f, 0f, 1f, 1f)
    val emphasized: Easing = CubicBezierEasing(0.05f, 0.7f, 0.1f, 1f)

    fun dur(ms: Int, reduce: Boolean): Int = if (reduce) 0 else ms

    fun <T> tween(ms: Int, reduce: Boolean, easing: Easing = standard): TweenSpec<T> =
        TweenSpec(durationMillis = dur(ms, reduce), delay = 0, easing = easing)

    fun <T> tweenDelayed(ms: Int, reduce: Boolean, delay: Int, easing: Easing = standard): TweenSpec<T> =
        TweenSpec(durationMillis = dur(ms, reduce), delay = if (reduce) 0 else delay, easing = easing)

    fun <T> springPress() = spring<T>(dampingRatio = 0.55f, stiffness = 700f)
    fun <T> springSettle() = spring<T>(dampingRatio = 0.8f, stiffness = 380f)
    fun <T> springPop() = spring<T>(dampingRatio = 0.45f, stiffness = 320f)

    fun enterMillis(index: Int, reduce: Boolean): Int =
        if (reduce) 0 else index.coerceIn(0, maxStaggerIndex) * stagger
}

/* ---------------- enter and exit ---------------- */

/** The one entrance: rise a little and fade in, staggered by position. */
@Composable
fun MxEnter(
    visible: Boolean = true,
    index: Int = 0,
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit
) {
    val reduce = reduceMotion()
    AnimatedVisibility(
        visible = visible,
        modifier = modifier,
        enter = fadeIn(
            Mx.tweenDelayed<Float>(Mx.card, reduce, Mx.enterMillis(index, reduce), Mx.decelerate)
        ) + slideInVertically(
            Mx.tweenDelayed<androidx.compose.ui.unit.IntOffset>(Mx.card, reduce, Mx.enterMillis(index, reduce), Mx.decelerate)
        ) { full -> full / 6 },
        exit = fadeOut(Mx.tween<Float>(Mx.feedback, reduce, Mx.accelerate))
    ) { content() }
}

/** Page-level slide, used by the navigation graph. */
@Composable
fun mxPageEnter() = fadeIn(Mx.tween(Mx.page, reduceMotion(), Mx.decelerate))

/* ---------------- states ---------------- */

/** A shimmering placeholder. Finite by construction: it only exists while data is missing. */
@Composable
fun Skeleton(width: Dp = Dp.Unspecified, height: Dp = 14.dp, radius: Dp = 8.dp, modifier: Modifier = Modifier) {
    val reduce = reduceMotion()
    val base = MaterialTheme.colorScheme.surfaceVariant
    val loop = rememberInfiniteTransition(label = "skeleton")
    val shift by loop.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            Mx.tween(1100, reduce, Mx.standard),
            RepeatMode.Reverse
        ),
        label = "shimmer"
    )
    val brush = Brush.horizontalGradient(
        listOf(base.copy(alpha = 0.55f), base.copy(alpha = 0.95f), base.copy(alpha = 0.55f)),
        startX = 0f,
        endX = 600f * (0.4f + shift)
    )
    Box(
        (if (width == Dp.Unspecified) modifier.fillMaxWidth() else modifier.width(width))
            .height(height)
            .clip(RoundedCornerShape(radius))
            .background(brush)
    )
}

/** Loading with no spinner and no invented percentage. */
@Composable
fun MxLoading(label: String? = null, rows: Int = 3) {
    Column(Modifier.fillMaxWidth().padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        repeat(rows) { i -> Skeleton(height = if (i == 0) 20.dp else 14.dp) }
        if (label != null) {
            Spacer(Modifier.height(4.dp))
            Text(label, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Composable
fun MxEmpty(title: String, body: String, actionLabel: String? = null, onAction: (() -> Unit)? = null) {
    Column(
        Modifier.fillMaxWidth().padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        MascotSlot(size = 84.dp, pose = MascotPose.Thinking)
        Spacer(Modifier.height(10.dp))
        Text(title, fontSize = 16.sp, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center, color = MaterialTheme.colorScheme.onBackground)
        Spacer(Modifier.height(4.dp))
        Text(body, fontSize = 13.sp, textAlign = TextAlign.Center, color = MaterialTheme.colorScheme.onSurfaceVariant)
        if (actionLabel != null && onAction != null) {
            Spacer(Modifier.height(14.dp))
            Button(onClick = onAction, modifier = Modifier.pressScale(), shape = RoundedCornerShape(14.dp)) {
                Text(actionLabel)
            }
        }
    }
}

/** A failure always offers the way out of itself. */
@Composable
fun MxError(title: String, body: String, retryLabel: String, onRetry: () -> Unit) {
    Column(
        Modifier.fillMaxWidth().padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        MascotSlot(size = 84.dp, pose = MascotPose.Sad)
        Spacer(Modifier.height(10.dp))
        Text(title, fontSize = 16.sp, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center, color = MaterialTheme.colorScheme.onBackground)
        Spacer(Modifier.height(4.dp))
        Text(body, fontSize = 13.sp, textAlign = TextAlign.Center, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(14.dp))
        Button(onClick = onRetry, modifier = Modifier.pressScale(), shape = RoundedCornerShape(14.dp)) {
            Text(retryLabel)
        }
    }
}

/** Offline strip: sits at the top, says what is wrong, offers retry, never blocks the screen. */
@Composable
fun MxOffline(visible: Boolean, label: String, retryLabel: String, onRetry: () -> Unit) {
    val reduce = reduceMotion()
    AnimatedVisibility(
        visible = visible,
        enter = fadeIn(Mx.tween(Mx.feedback, reduce)) + slideInVertically(Mx.tween(Mx.sheet, reduce, Mx.decelerate)) { -it },
        exit = fadeOut(Mx.tween(Mx.feedback, reduce)) + slideOutVertically(Mx.tween(Mx.sheet, reduce, Mx.accelerate)) { -it }
    ) {
        Row(
            Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(12.dp))
                .background(MaterialTheme.colorScheme.errorContainer)
                .padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                label,
                fontSize = 12.5.sp,
                color = MaterialTheme.colorScheme.onErrorContainer,
                modifier = Modifier.weight(1f)
            )
            OutlinedButton(onClick = onRetry, modifier = Modifier.pressScale()) {
                Text(retryLabel, fontSize = 12.sp)
            }
        }
    }
}

/* ---------------- feedback ---------------- */

/** A drawn tick that fills in. Fires once, then stays. */
@Composable
fun MxTick(visible: Boolean, size: Dp = 44.dp, tint: Color = Color(0xFF18875D)) {
    val reduce = reduceMotion()
    val draw = remember { Animatable(0f) }
    LaunchedEffect(visible) {
        if (visible) {
            draw.snapTo(0f)
            draw.animateTo(1f, Mx.tween(Mx.feedback + 120, reduce, Mx.emphasized))
        } else {
            draw.snapTo(0f)
        }
    }
    if (visible) {
        Box(
            Modifier
                .size(size)
                .clip(RoundedCornerShape(size / 2))
                .background(tint.copy(alpha = 0.14f)),
            contentAlignment = Alignment.Center
        ) {
            androidx.compose.foundation.Canvas(Modifier.size(size * 0.55f)) {
                val w = this.size.width
                val h = this.size.height
                val p = draw.value
                val path = androidx.compose.ui.graphics.Path().apply {
                    moveTo(w * 0.12f, h * 0.55f)
                    lineTo(w * 0.42f, h * 0.82f)
                    lineTo(w * 0.92f, h * 0.22f)
                }
                val measure = androidx.compose.ui.graphics.PathMeasure().apply { setPath(path, false) }
                val partial = androidx.compose.ui.graphics.Path()
                measure.getSegment(0f, measure.length * p, partial, true)
                drawPath(
                    partial,
                    color = tint,
                    style = androidx.compose.ui.graphics.drawscope.Stroke(
                        width = w * 0.13f,
                        cap = androidx.compose.ui.graphics.StrokeCap.Round
                    )
                )
            }
        }
    }
}

/** A short sideways nudge for a wrong answer. Fires on a new pulse, never loops. */
fun Modifier.errorShake(pulse: Int): Modifier = composed {
    val reduce = reduceMotion()
    val x by animateFloatAsState(
        targetValue = 0f,
        animationSpec = if (reduce || pulse == 0) {
            Mx.tween<Float>(0, true)
        } else {
            keyframes {
                durationMillis = 320
                0f at 0
                -10f at 60
                9f at 130
                -6f at 200
                3f at 260
                0f at 320
            }
        },
        label = "shake"
    )
    this.graphicsLayer { translationX = x }
}

/* ---------------- toast ---------------- */

/** One short message, above the bottom bar, gone by itself. */
@Composable
fun MxToast(message: String?, bottomPadding: Dp = 96.dp, onGone: () -> Unit = {}) {
    val reduce = reduceMotion()
    val shown = message != null
    LaunchedEffect(message) {
        if (shown) {
            delay(2600)
            onGone()
        }
    }
    AnimatedVisibility(
        visible = shown,
        enter = fadeIn(Mx.tween(Mx.feedback, reduce)) + slideInVertically(Mx.tween(Mx.sheet, reduce, Mx.decelerate)) { it / 2 },
        exit = fadeOut(Mx.tween(Mx.feedback, reduce, Mx.accelerate)) + slideOutVertically(Mx.tween(Mx.feedback, reduce, Mx.accelerate)) { it / 2 }
    ) {
        Box(Modifier.fillMaxSize(), contentAlignment = Alignment.BottomCenter) {
            Box(
                Modifier
                    .padding(bottom = bottomPadding, start = 24.dp, end = 24.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(MaterialTheme.colorScheme.inverseSurface)
                    .padding(horizontal = 16.dp, vertical = 10.dp)
            ) {
                Text(message ?: "", fontSize = 13.sp, color = MaterialTheme.colorScheme.inverseOnSurface)
            }
        }
    }
}
