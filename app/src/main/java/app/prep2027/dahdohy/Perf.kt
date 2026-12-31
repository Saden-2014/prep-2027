package app.prep2027.dahdohy

import android.app.ActivityManager
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.os.Build
import androidx.compose.animation.core.Animatable
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.State
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import kotlin.math.max
import kotlin.math.min

/**
 * What this device can afford. The signals come from the platform itself, never from the
 * model name: a low-RAM device or a small memory class turns the expensive extras off.
 */
/** The student's own choice, kept in one place so every component sees it without plumbing. */
object MotionPrefs {
    @Volatile var quality: String? = null
    @Volatile var reduceOverride: Boolean? = null

    fun lite(): Boolean = quality == "lite"
    fun reduced(systemScaleZero: Boolean): Boolean = reduceOverride ?: (systemScaleZero || lite())
}

@Composable
fun lowEndDevice(): Boolean {
    val context = LocalContext.current
    return remember {
        if (MotionPrefs.lite()) {
            true
        } else try {
            val am = context.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
            am.isLowRamDevice || am.memoryClass <= 128
        } catch (e: Exception) {
            Build.VERSION.SDK_INT <= 27
        }
    }
}

/**
 * The mascot artwork decoded once per (drawable, display size) and reused. Nothing is scaled
 * in the draw path, and a screen showing the same character twice shares one bitmap.
 */
object MascotArt {
    private val cache = LinkedHashMap<String, ImageBitmap>()

    fun bitmap(context: Context, res: Int, targetPx: Int): ImageBitmap {
        val key = "$res@$targetPx"
        cache[key]?.let { return it }
        val opts = BitmapFactory.Options().apply { inScaled = false }
        val raw: Bitmap = try {
            BitmapFactory.decodeResource(context.resources, res, opts)
        } catch (e: Exception) {
            Bitmap.createBitmap(max(targetPx, 1), max(targetPx, 1), Bitmap.Config.ARGB_8888)
        }
        val w = raw.width
        val scaled = if (targetPx > 0 && w > targetPx) {
            val h = (raw.height.toFloat() * targetPx / w).toInt().coerceAtLeast(1)
            Bitmap.createScaledBitmap(raw, targetPx, h, true)
        } else raw
        val out = scaled.asImageBitmap()
        if (cache.size > 24) cache.clear()
        cache[key] = out
        return out
    }
}

/**
 * One clock for a whole group of entrances. Every item derives its own progress from this
 * single animation, so ten cards cost one animation object, not ten.
 */
@Composable
fun rememberGroupProgress(count: Int, reduce: Boolean, resetKey: Any? = null): State<Float> {
    val anim = remember { Animatable(0f) }
    LaunchedEffect(count, reduce, resetKey) {
        anim.snapTo(0f)
        if (count > 0) {
            val total = Mx.card + Mx.stagger * min(count, Mx.maxStaggerIndex)
            anim.animateTo(1f, Mx.tween(total, reduce, Mx.decelerate))
        } else {
            anim.snapTo(1f)
        }
    }
    return anim.asState()
}

/**
 * Cheap staggered entrance: reads the shared clock inside the layer block, so a frame only
 * touches the draw phase and nothing re-measures.
 */
fun Modifier.groupEnter(progress: State<Float>, index: Int, count: Int, rise: Float = 22f): Modifier =
    this.graphicsLayer {
        val n = max(count, 1)
        val span = 0.45f
        val start = (index.coerceIn(0, Mx.maxStaggerIndex).toFloat() / n) * (1f - span)
        val t = ((progress.value - start) / span).coerceIn(0f, 1f)
        alpha = t
        translationY = (1f - t) * rise * density
    }
