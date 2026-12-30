package app.prep2027.dahdohy

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

/** The XP rule, in one place. Every point is earned by real work on the student's device. */
object Xp {
    const val PER_CORRECT = 10
    const val PER_LESSON_DONE = 50
    const val PER_EXAM = 100
    const val PER_LEVEL = 250

    fun total(snapshot: Snapshot, subjects: List<Subject>): Int {
        var correct = 0
        var lessonsDone = 0
        subjects.forEach { s ->
            s.units.forEach { u ->
                u.lessons.forEach { l ->
                    val total = l.questions.size
                    val done = (0 until total).count { snapshot.locked.contains("${l.id}:$it") }
                    val right = (0 until total).count { snapshot.grades["${l.id}:$it"]?.let { g -> g >= 1f } == true }
                    correct += right
                    if (total > 0 && done == total) lessonsDone += 1
                }
            }
        }
        return correct * PER_CORRECT + lessonsDone * PER_LESSON_DONE
    }

    fun level(xp: Int): Int = 1 + xp / PER_LEVEL
    fun intoLevel(xp: Int): Int = xp % PER_LEVEL
}

/** Achievement unlock card: trophy, name, the XP it carries, one button to dismiss. */
@Composable
fun AchievementReveal(
    visible: Boolean,
    title: String,
    subtitle: String,
    xp: Int,
    arabic: Boolean,
    onDismiss: () -> Unit
) {
    val reduce = reduceMotion()
    var shown by remember { mutableStateOf(visible) }
    LaunchedEffect(visible) { shown = visible }
    AnimatedVisibility(
        visible = shown,
        enter = fadeIn(tween(if (reduce) 0 else 180)) + scaleIn(tween(if (reduce) 0 else 260), initialScale = 0.9f),
        exit = fadeOut(tween(if (reduce) 0 else 160))
    ) {
        Box(
            Modifier.fillMaxSize().background(Color(0x99000000)),
            contentAlignment = Alignment.Center
        ) {
            Card(
                modifier = Modifier.fillMaxWidth().padding(28.dp),
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(
                    Modifier.padding(22.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Box(
                        Modifier.size(74.dp).clip(CircleShape)
                            .background(Brush.linearGradient(listOf(Color(0xFFFFD36B), Color(0xFFFFA726)))),
                        contentAlignment = Alignment.Center
                    ) { Text("🏆", fontSize = 34.sp) }
                    Spacer(Modifier.height(12.dp))
                    Text(
                        text = if (arabic) "إنجاز جديد" else "New achievement",
                        fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Text(
                        text = title,
                        fontSize = 20.sp, fontWeight = FontWeight.Bold,
                        textAlign = TextAlign.Center,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = subtitle,
                        fontSize = 13.sp, textAlign = TextAlign.Center,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(Modifier.height(14.dp))
                    Text(
                        text = "+$xp XP",
                        fontSize = 17.sp, fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Spacer(Modifier.height(16.dp))
                    Button(
                        onClick = { shown = false; onDismiss() },
                        modifier = Modifier.fillMaxWidth().height(48.dp).pressScale(),
                        shape = RoundedCornerShape(14.dp)
                    ) { Text(if (arabic) "رائع!" else "Great!") }
                }
            }
        }
    }
}

/** A short, finite celebration used on a correct answer. Nothing loops. */
@Composable
fun CorrectBurst(pulse: Int) {
    val reduce = reduceMotion()
    var playing by remember { mutableStateOf(false) }
    val progress by animateFloatAsState(
        targetValue = if (playing) 1f else 0f,
        animationSpec = tween(if (reduce) 0 else 620),
        label = "burst"
    )
    LaunchedEffect(pulse) {
        if (pulse > 0 && !reduce) {
            playing = true
            delay(700)
            playing = false
        }
    }
    if (progress > 0f && progress < 1f) {
        Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            val dots = 10
            repeat(dots) { i ->
                val angle = (i.toFloat() / dots) * 6.2832f
                val radius = 60f * progress
                Box(
                    Modifier
                        .graphicsLayer {
                            translationX = kotlin.math.cos(angle) * radius * density
                            translationY = kotlin.math.sin(angle) * radius * density
                            alpha = 1f - progress
                            scaleX = 1f - 0.4f * progress
                            scaleY = 1f - 0.4f * progress
                        }
                        .size(8.dp)
                        .clip(CircleShape)
                        .background(if (i % 2 == 0) Color(0xFF18875D) else Color(0xFFFFC857))
                )
            }
        }
    }
}
