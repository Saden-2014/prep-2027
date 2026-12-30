package app.prep2027.dahdohy

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.withFrameNanos
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

/**
 * Cinematic cold start. The bar reflects real work only: reading the curriculum off the
 * asset, then the first frame actually being drawn. There is no timer pretending to be
 * progress, and nothing here loops.
 */
@Composable
fun CinematicLaunch(onReady: () -> Unit) {
    val context = LocalContext.current
    val reduce = reduceMotion()
    val lowEnd = lowEndDevice()
    var progress by remember { mutableFloatStateOf(0f) }
    var loaded by remember { mutableFloatStateOf(0f) }
    val wordScale = remember { Animatable(if (reduce) 1f else 0.86f) }
    val wordAlpha = remember { Animatable(if (reduce) 1f else 0f) }
    val sweep = remember { Animatable(0f) }

    LaunchedEffect(Unit) {
        wordAlpha.animateTo(1f, tween(if (reduce) 0 else 620))
    }
    LaunchedEffect(Unit) {
        wordScale.animateTo(1f, tween(if (reduce) 0 else 720))
    }
    LaunchedEffect(Unit) {
        if (!reduce && !lowEnd) sweep.animateTo(1f, tween(durationMillis = 1800, easing = Mx.standard))
    }
    // real step 1: the curriculum really is read here
    LaunchedEffect(Unit) {
        Content.subjects(context)
        loaded = 1f
        progress = 0.6f
    }
    // real step 2: wait for an actual frame, then we are ready
    LaunchedEffect(loaded) {
        if (loaded >= 1f) {
            withFrameNanos { }
            progress = 1f
            delay(if (reduce) 200 else 520)
            onReady()
        }
    }

    val deep = Brush.verticalGradient(listOf(Color(0xFF06102B), Color(0xFF0B2350), Color(0xFF081634)))
    Box(
        modifier = Modifier.fillMaxSize().background(deep),
        contentAlignment = Alignment.Center
    ) {
        // one finite sweep of light across the deep blue; it stops, it does not loop
        Box(
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer { translationX = (sweep.value - 0.5f) * 900f; alpha = 0.35f * (1f - sweep.value) }
                .background(
                    Brush.verticalGradient(listOf(Color(0x332FD6C4), Color(0x00000000)))
                )
        )
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            MascotSlot(size = 104.dp, mood = MascotMood.Entry)
            Spacer(Modifier.height(18.dp))
            Text(
                text = "DAHDOHY",
                fontSize = 34.sp,
                fontWeight = FontWeight.Black,
                color = Color(0xFFEAF3FF),
                modifier = Modifier.graphicsLayer {
                    scaleX = wordScale.value
                    scaleY = wordScale.value
                    alpha = wordAlpha.value
                }
            )
            Text(
                text = "دحدوحي",
                fontSize = 16.sp,
                color = Color(0xFFA9C6F2),
                modifier = Modifier.graphicsLayer { alpha = wordAlpha.value }
            )
            Spacer(Modifier.height(26.dp))
            LinearProgressIndicator(
                progress = { progress },
                modifier = Modifier.width(180.dp).height(6.dp).clip(RoundedCornerShape(3.dp)),
                color = Color(0xFF55A5FF),
                trackColor = Color(0x332FD6C4)
            )
            Spacer(Modifier.height(8.dp))
            Text(
                text = if (progress >= 1f) "جاهز" else "بنجهّز المحتوى",
                fontSize = 12.sp,
                color = Color(0xFF8FAFD8)
            )
        }
    }
}
