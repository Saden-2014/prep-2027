package app.prep2027.dahdohy

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.animateIntAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.random.Random

private data class ExamQ(val subjectId: String, val lessonId: String, val q: Question)

private fun poolFor(subjects: List<Subject>, subjectId: String?): List<ExamQ> {
    val chosen = if (subjectId == null) subjects else subjects.filter { it.id == subjectId }
    val out = ArrayList<ExamQ>()
    chosen.forEach { s ->
        s.units.forEach { u ->
            u.lessons.forEach { l ->
                l.questions.forEach { q ->
                    if (q.options.isNotEmpty() && q.answerIndex >= 0) out.add(ExamQ(s.id, l.id, q))
                }
            }
        }
    }
    return out
}

/**
 * Quick exam: real questions drawn at random from the curriculum that ships with the
 * app. Nothing is generated; every question and its answer key come from content.json.
 */
@Composable
fun ExamsScreen(subjects: List<Subject>, arabic: Boolean) {
    var subjectId by remember { mutableStateOf<String?>(null) }
    var count by remember { mutableStateOf(5) }
    var running by remember { mutableStateOf(false) }
    val items = remember { mutableStateListOf<ExamQ>() }
    var index by remember { mutableStateOf(0) }
    var picked by remember { mutableStateOf<Int?>(null) }
    var score by remember { mutableStateOf(0) }
    var finished by remember { mutableStateOf(false) }

    if (!running) {
        LazyColumn(
            modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            item {
                Text(
                    text = if (arabic) "اختبار سريع" else "Quick exam",
                    fontSize = 22.sp, fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onBackground
                )
                Text(
                    text = if (arabic) "أسئلة حقيقية من المنهج، عشوائية في كل مرة."
                    else "Real questions from the curriculum, random each time.",
                    fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            item {
                Text(if (arabic) "المادة" else "Subject", fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                Row(Modifier.fillMaxWidth().padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    FilterChip(selected = subjectId == null, onClick = { subjectId = null },
                        label = { Text(if (arabic) "الكل" else "All") })
                }
            }
            items(subjects.size) { i ->
                val s = subjects[i]
                FilterChip(
                    selected = subjectId == s.id,
                    onClick = { subjectId = s.id },
                    label = { Text(s.nameFor(arabic)) }
                )
            }
            item {
                Spacer(Modifier.height(6.dp))
                Text(if (arabic) "عدد الأسئلة" else "Questions", fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                Row(Modifier.padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(5, 10, 15).forEach { n ->
                        FilterChip(selected = count == n, onClick = { count = n }, label = { Text("$n") })
                    }
                }
            }
            item {
                Spacer(Modifier.height(10.dp))
                Button(
                    onClick = {
                        val pool = poolFor(subjects, subjectId)
                        if (pool.isNotEmpty()) {
                            items.clear()
                            items.addAll(pool.shuffled(Random(System.currentTimeMillis())).take(count))
                            index = 0; picked = null; score = 0; finished = false; running = true
                        }
                    },
                    modifier = Modifier.fillMaxWidth().height(52.dp).pressScale(),
                    shape = RoundedCornerShape(14.dp)
                ) { Text(if (arabic) "ابدأ" else "Start") }
            }
        }
        return
    }

    if (finished) {
        Column(
            modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            val reduce = reduceMotion()
            val pct = if (items.isNotEmpty()) score * 100 / items.size else 0
            MascotSlot(
                size = 110.dp,
                mood = MascotMood.Raise,
                pose = when {
                    pct >= 90 -> MascotPose.Laugh
                    pct >= 50 -> MascotPose.Happy
                    else -> MascotPose.Sad
                }
            )
            Spacer(Modifier.height(6.dp))
            val shown by animateIntAsState(
                targetValue = score,
                animationSpec = if (reduce) tween(0) else tween(durationMillis = 700),
                label = "countUp"
            )
            val pop by animateFloatAsState(
                targetValue = 1f,
                animationSpec = if (reduce) tween(0) else spring(dampingRatio = 0.45f, stiffness = 300f),
                label = "pop"
            )
            Text(
                text = (if (arabic) "نتيجتك: " else "Score: ") + "$shown / ${items.size}",
                modifier = Modifier.graphicsLayer { scaleX = 0.9f + 0.1f * pop; scaleY = 0.9f + 0.1f * pop },
                fontSize = 24.sp, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.onBackground
            )
            Text(
                text = (if (arabic) "النسبة " else "Percent ") + (if (items.isNotEmpty()) score * 100 / items.size else 0) + "%",
                fontSize = 15.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(Modifier.height(18.dp))
            var askNew by remember { mutableStateOf(false) }
            Button(onClick = { askNew = true }, shape = RoundedCornerShape(14.dp)) {
                Text(if (arabic) "اختبار تاني" else "Another exam")
            }
            DahdohyDialog(
                visible = askNew,
                title = if (arabic) "اختبار جديد؟" else "New exam?",
                body = if (arabic) "النتيجة اللي ظهرت هتتقفل وتبدأ من الأول."
                else "This result closes and you start again from the top.",
                confirmLabel = if (arabic) "يلا" else "Start",
                dismissLabel = if (arabic) "سيبها" else "Keep it",
                onConfirm = { askNew = false; running = false },
                onDismiss = { askNew = false }
            )
        }
        return
    }

    val q = items.getOrNull(index)
    if (q == null) { running = false; return }
    val answered = picked != null
    val correct = picked == q.q.answerIndex

    Column(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(16.dp)
    ) {
        Text(
            text = "${index + 1} / ${items.size}",
            fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Spacer(Modifier.height(8.dp))
        Text(q.q.text, fontSize = 17.sp, fontWeight = FontWeight.SemiBold, color = MaterialTheme.colorScheme.onBackground)
        Spacer(Modifier.height(14.dp))
        q.q.options.forEachIndexed { oi, option ->
            val isRight = answered && oi == q.q.answerIndex
            val isWrong = answered && oi == picked && !isRight
            val bgTarget = when {
                isRight -> Color(0xFF18875D).copy(alpha = 0.14f)
                isWrong -> Color(0xFFD64545).copy(alpha = 0.12f)
                else -> MaterialTheme.colorScheme.surface
            }
            val bg by androidx.compose.animation.animateColorAsState(
                targetValue = bgTarget,
                animationSpec = androidx.compose.animation.core.tween(durationMillis = 240),
                label = "examOpt"
            )
            val edge = when {
                isRight -> Color(0xFF18875D)
                isWrong -> Color(0xFFD64545)
                else -> MaterialTheme.colorScheme.outline
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 5.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(bg)
                    .border(1.dp, edge, RoundedCornerShape(14.dp))
                    .clickable(enabled = !answered) { picked = oi }
                    .padding(14.dp),
                verticalAlignment = Alignment.CenterVertically
            ) { Text(option, fontSize = 15.sp, color = MaterialTheme.colorScheme.onSurface) }
        }
        Spacer(Modifier.height(16.dp))
        if (answered) {
            Text(
                text = if (correct) (if (arabic) "إجابة صحيحة" else "Correct")
                else (if (arabic) "الإجابة الصح: " else "Correct answer: ") + q.q.options.getOrNull(q.q.answerIndex).orEmpty(),
                fontSize = 14.sp, fontWeight = FontWeight.SemiBold,
                color = if (correct) Color(0xFF18875D) else Color(0xFFD64545)
            )
            Spacer(Modifier.height(10.dp))
            Button(
                onClick = {
                    if (correct) score += 1
                    if (index + 1 >= items.size) finished = true else { index += 1; picked = null }
                },
                modifier = Modifier.fillMaxWidth().height(50.dp).pressScale(),
                shape = RoundedCornerShape(14.dp)
            ) { Text(if (index + 1 >= items.size) (if (arabic) "النتيجة" else "See score") else (if (arabic) "التالي" else "Next")) }
        } else {
            OutlinedButton(
                onClick = { picked = -1 },
                modifier = Modifier.fillMaxWidth().height(50.dp),
                shape = RoundedCornerShape(14.dp)
            ) { Text(if (arabic) "شوف الإجابة" else "Show answer") }
        }
    }
}
