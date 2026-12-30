package app.prep2027.dahdohy

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.animateColorAsState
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch

private val GREEN = Color(0xFF18875D)
private val RED = Color(0xFFD64545)

@Composable
fun LessonScreen(
    lesson: Lesson,
    subject: Subject,
    arabic: Boolean,
    snapshot: Snapshot,
    repo: ProgressRepo,
    onBack: () -> Unit
) {
    val scope = rememberCoroutineScope()
    val picked = remember { mutableStateMapOf<Int, Int>() }
    val typed = remember { mutableStateMapOf<Int, String>() }
    var showTerms by remember { mutableStateOf(true) }
    var burst by remember { mutableStateOf(0) }
    var showAch by remember { mutableStateOf(false) }
    var lastGrade by remember { mutableStateOf<Float?>(null) }
    var wrongPhase by remember { mutableStateOf(0) }
    val allLocked = lesson.questions.indices.all { snapshot.locked.contains("${lesson.id}:$it") }
    LaunchedEffect(allLocked) { if (allLocked) showAch = true }
    val allCorrect = lesson.questions.indices.all { (snapshot.grades["${lesson.id}:$it"] ?: 0f) >= 1f }
    LaunchedEffect(lastGrade) {
        val g = lastGrade ?: return@LaunchedEffect
        if (g < 1f) {
            wrongPhase = 0
            kotlinx.coroutines.delay(750)
            wrongPhase = 1
        }
    }

    Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Row(verticalAlignment = Alignment.CenterVertically) {
                OutlinedButton(onClick = onBack, shape = RoundedCornerShape(12.dp)) {
                    Text(if (arabic) "رجوع" else "Back")
                }
                Spacer(Modifier.width(10.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        text = lesson.titleFor(arabic),
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = "${subject.nameFor(arabic)} · ${lesson.terms.size} · ${lesson.questions.size} " +
                            (if (arabic) "سؤال" else "questions"),
                        fontSize = 12.5.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                MascotSlot(
                    size = 54.dp,
                    pose = when {
                        allLocked -> if (allCorrect) MascotPose.Laugh else MascotPose.Happy
                        lastGrade == null -> MascotPose.Thinking
                        (lastGrade ?: 0f) >= 1f -> MascotPose.Celebrate
                        wrongPhase == 0 -> MascotPose.Surprised
                        else -> MascotPose.Sad
                    }
                )
            }
        }

        item {
            Card(
                modifier = Modifier.fillMaxWidth().clickable { showTerms = !showTerms },
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(Modifier.padding(14.dp)) {
                    Text(
                        text = (if (arabic) "المصطلحات" else "Terms") + " (${lesson.terms.size})",
                        fontWeight = FontWeight.SemiBold,
                        fontSize = 15.sp,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    if (showTerms) {
                        lesson.terms.forEach { term ->
                            Column(Modifier.padding(top = 8.dp)) {
                                Text(term.term, fontSize = 14.sp, fontWeight = FontWeight.Medium, color = MaterialTheme.colorScheme.onSurface)
                                term.definition?.let {
                                    Text(it, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                }
                            }
                        }
                    }
                }
            }
        }

        lesson.questions.forEachIndexed { i, q ->
            item(key = "${lesson.id}:$i") {
                QuestionCard(
                    lessonId = lesson.id,
                    index = i,
                    question = q,
                    arabic = arabic,
                    snapshot = snapshot,
                    picked = picked[i],
                    typed = typed[i] ?: "",
                    onPick = { picked[i] = it },
                    onType = { typed[i] = it },
                    onCheck = {
                        val key = "${lesson.id}:$i"
                        val grade: Float = if (q.options.isNotEmpty()) {
                            if (Grade.choice(picked[i] ?: -1, q.answerIndex)) 1f else 0f
                        } else {
                            Grade.written(typed[i] ?: "", q.answerText)
                        }
                        lastGrade = grade
                        if (grade >= 1f) burst += 1
                        scope.launch {
                            repo.setAnswer(key, if (q.options.isNotEmpty()) (picked[i] ?: -1).toString() else (typed[i] ?: ""))
                            repo.lock(key, grade)
                        }
                    }
                )
            }
        }
    }
    CorrectBurst(pulse = burst)
    AchievementReveal(
        visible = showAch,
        title = if (arabic) "خلصت الدرس" else "Lesson complete",
        subtitle = if (arabic) "كل الأسئلة اتقفلت، وده شغل حقيقي" else "Every question answered, real work done",
        xp = Xp.PER_LESSON_DONE,
        arabic = arabic,
        onDismiss = { showAch = false }
    )
    }
}

@Composable
private fun QuestionCard(
    lessonId: String,
    index: Int,
    question: Question,
    arabic: Boolean,
    snapshot: Snapshot,
    picked: Int?,
    typed: String,
    onPick: (Int) -> Unit,
    onType: (String) -> Unit,
    onCheck: () -> Unit
) {
    val key = "$lessonId:$index"
    val locked = snapshot.locked.contains(key)
    val grade = snapshot.grades[key] ?: 0f
    val isChoice = question.options.isNotEmpty()

    val reduce = reduceMotion()
    val appear = enterAlpha(index, reduce)
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .graphicsLayer { alpha = appear; translationY = (1f - appear) * 22f },
        shape = RoundedCornerShape(18.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
    ) {
        Column(Modifier.padding(14.dp)) {
            Text(
                text = "${index + 1}. ${question.text}",
                fontSize = 14.5.sp,
                fontWeight = FontWeight.Medium,
                color = MaterialTheme.colorScheme.onSurface
            )
            Spacer(Modifier.height(10.dp))
            if (isChoice) {
                question.options.forEachIndexed { oi, option ->
                    val chosen = picked == oi
                    val correctOne = locked && oi == question.answerIndex
                    val wrongPick = locked && chosen && oi != question.answerIndex
                    val bgTarget = when {
                        correctOne -> GREEN.copy(alpha = 0.14f)
                        wrongPick -> RED.copy(alpha = 0.12f)
                        chosen -> MaterialTheme.colorScheme.primary.copy(alpha = 0.12f)
                        else -> Color.Transparent
                    }
                    val bg by animateColorAsState(
                        targetValue = bgTarget,
                        animationSpec = tween(durationMillis = if (reduce) 0 else 260),
                        label = "optBg"
                    )
                    val edge = when {
                        correctOne -> GREEN
                        wrongPick -> RED
                        chosen -> MaterialTheme.colorScheme.primary
                        else -> MaterialTheme.colorScheme.outline
                    }
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 4.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(bg)
                            .border(1.dp, edge, RoundedCornerShape(12.dp))
                            .clickable(enabled = !locked) { onPick(oi) }
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(option, fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurface)
                    }
                }
            } else {
                OutlinedTextField(
                    value = typed,
                    onValueChange = onType,
                    enabled = !locked,
                    modifier = Modifier.fillMaxWidth(),
                    label = { Text(if (arabic) "اكتب إجابتك" else "Your answer") },
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                    shape = RoundedCornerShape(12.dp)
                )
            }

            Spacer(Modifier.height(10.dp))
            if (!locked) {
                Button(
                    onClick = onCheck,
                    enabled = if (isChoice) picked != null else typed.trim().length > 2,
                    modifier = Modifier.pressScale(),
                    shape = RoundedCornerShape(12.dp)
                ) { Text(if (arabic) "تحقّق" else "Check") }
            } else {
                val line = when {
                    grade >= 1f -> if (arabic) "إجابة صحيحة" else "Correct"
                    grade <= 0f -> if (arabic) "إجابة غلط" else "Not correct"
                    else -> (if (arabic) "درجة جزئية " else "Partial ") + "${(grade * 100).toInt()}%"
                }
                val col = when {
                    grade >= 1f -> GREEN
                    grade <= 0f -> RED
                    else -> MaterialTheme.colorScheme.primary
                }
                AnimatedVisibility(
                    visible = locked,
                    enter = fadeIn(tween(if (reduce) 0 else 220)) + slideInVertically(tween(if (reduce) 0 else 240)) { it / 3 }
                ) {
                    Text(line, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold, color = col)
                }
                if (!isChoice && grade < 1f) {
                    val miss = Grade.missing(typed, question.answerText)
                    if (miss.isNotEmpty()) {
                        Text(
                            text = (if (arabic) "ناقص: " else "Missing: ") + miss.take(6).joinToString("، "),
                            fontSize = 12.5.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
                question.explanation?.let {
                    Text(it, fontSize = 12.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Text(
                    text = if (arabic) "الإجابة اتقفلت" else "Answer locked",
                    fontSize = 11.5.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}
