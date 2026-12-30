package app.prep2027.dahdohy

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * The one mascot slot. Every screen that shows the character goes through this composable,
 * so replacing res/drawable-nodpi/mascot.png changes the artwork everywhere with no layout
 * change: the size is always passed in, never baked into the file.
 *
 * The asset is a square head-and-shoulders cut with a soft circular edge, so it sits on any
 * background. All motion here is honest for a single still: breathing, a slow tilt, a bob on
 * entry, a pop on a right answer and a lift for an achievement. No blink, no wave.
 */
enum class MascotMood { Idle, Entry, Pop, Raise }

/**
 * One map from a pose name to its artwork. Nothing else in the app names a file,
 * so a new or replaced drawing only touches this table.
 */
enum class MascotPose(private val res: Int) {
    Idle(R.drawable.pose_idle),
    Blink(R.drawable.pose_blink),
    Wave(R.drawable.pose_wave),
    Celebrate(R.drawable.pose_celebrate),
    Point(R.drawable.pose_point),
    Thinking(R.drawable.pose_thinking),
    Surprised(R.drawable.pose_surprised),
    Sad(R.drawable.pose_sad),
    Happy(R.drawable.pose_happy),
    Laugh(R.drawable.pose_laugh);

    companion object {
        fun art(pose: MascotPose): Int = pose.res
    }
}

/**
 * The twelve stage figures. Overlapping age bands resolve upward, so 7 goes to p2
 * and 12 goes to prep1, exactly as the sheet's own labels read.
 */
object MascotStages {
    fun forAge(age: Int): Int = when {
        age <= 4 -> R.drawable.stage_kg1
        age == 5 -> R.drawable.stage_kg2
        age == 6 -> R.drawable.stage_p1
        age == 7 -> R.drawable.stage_p2
        age == 8 -> R.drawable.stage_p3
        age == 9 -> R.drawable.stage_p4
        age == 10 -> R.drawable.stage_p5
        age == 11 -> R.drawable.stage_p6
        age == 12 -> R.drawable.stage_prep1
        age == 13 -> R.drawable.stage_prep2
        age == 14 || age == 15 -> R.drawable.stage_sec1
        else -> R.drawable.stage_sec2
    }
}


@Composable
fun MascotSlot(
    size: Dp = 96.dp,
    modifier: Modifier = Modifier,
    mood: MascotMood = MascotMood.Idle,
    pulse: Int = 0,
    pose: MascotPose = MascotPose.Idle,
    avatar: Int? = null
) {
    val reduce = reduceMotion()
    val lowEnd = lowEndDevice()
    val idle = !reduce && !lowEnd
    val loop = rememberInfiniteTransition(label = "mascot")
    val breath by loop.animateFloat(
        initialValue = 1f,
        targetValue = 1.035f,
        animationSpec = infiniteRepeatable(tween(3200, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "breath"
    )
    val tilt by loop.animateFloat(
        initialValue = -2.4f,
        targetValue = 2.4f,
        animationSpec = infiniteRepeatable(tween(4900, easing = Mx.standard), RepeatMode.Reverse),
        label = "tilt"
    )
    val pop = remember { Animatable(1f) }
    val bob = remember { Animatable(0f) }

    LaunchedEffect(pulse) {
        if (pulse > 0 && !reduce) {
            pop.snapTo(1f)
            pop.animateTo(1.22f, tween(140, easing = FastOutSlowInEasing))
            pop.animateTo(1f, spring(dampingRatio = 0.34f, stiffness = Spring.StiffnessMediumLow))
        }
    }
    LaunchedEffect(mood) {
        if (mood == MascotMood.Entry && !reduce) {
            bob.snapTo(-26f)
            bob.animateTo(0f, spring(dampingRatio = 0.45f, stiffness = Spring.StiffnessLow))
        }
    }

    val base = if (mood == MascotMood.Raise) 1.06f else 1f
    val scale = if (!idle) base * pop.value else base * breath * pop.value
    val rotate = if (idle) tilt else 0f
    val shift = if (mood == MascotMood.Raise) -10f else bob.value

    Box(
        modifier = modifier
            .size(size)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
                rotationZ = rotate
                translationY = shift
            },
        contentAlignment = Alignment.Center
    ) {
        val context = LocalContext.current
        val density = LocalDensity.current
        val artRes = avatar ?: MascotPose.art(pose)
        val px = with(density) { size.roundToPx() }
        val art = remember(artRes, px) { MascotArt.bitmap(context, artRes, px) }
        Image(
            bitmap = art,
            contentDescription = null,
            modifier = Modifier.fillMaxSize(),
            contentScale = ContentScale.Fit
        )
    }
}
