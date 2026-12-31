package app.prep2027.dahdohy

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.keyframes
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.res.stringResource
import kotlinx.coroutines.delay
import kotlin.math.roundToInt

/* ---------------- launch ---------------- */

@Composable
fun LaunchScreen(onDone: () -> Unit) {
    val orbit = remember { Animatable(0f) }
    val bounce = remember { Animatable(0f) }
    val word = remember { Animatable(0f) }
    val density = androidx.compose.ui.platform.LocalDensity.current.density

    LaunchedEffect(Unit) { orbit.animateTo(1f, tween(durationMillis = 1100, easing = Mx.standard)) }
    LaunchedEffect(Unit) {
        delay(700)
        word.snapTo(1f)
        bounce.animateTo(1f, keyframes {
            durationMillis = 400
            1f at 140
            0f at 400
        })
    }
    LaunchedEffect(Unit) { delay(2000); onDone() }

    val bg = MaterialTheme.colorScheme.background
    val primary = MaterialTheme.colorScheme.primary
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(bg)
            .clickable { onDone() },
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(modifier = Modifier.size(128.dp), contentAlignment = Alignment.Center) {
                // the dot
                Box(
                    modifier = Modifier
                        .offset { IntOffset(0, (-10f * bounce.value * density).roundToInt()) }
                        .size(46.dp)
                        .clip(CircleShape)
                        .background(Brush.linearGradient(listOf(Color(0xFF2FD6C4), primary)))
                )
                // the bar, travelling a square path around the dot
                val t = orbit.value
                val r = 44f
                val side = (t * 4f)
                val corner = side.toInt().coerceIn(0, 3)
                val f = side - corner
                val (x, y) = when (corner) {
                    0 -> (-r + 2 * r * f) to -r
                    1 -> r to (-r + 2 * r * f)
                    2 -> (r - 2 * r * f) to r
                    else -> -r to (r - 2 * r * f)
                }
                Box(
                    modifier = Modifier
                        .offset { IntOffset((x * density).roundToInt(), (y * density).roundToInt()) }
                        .size(width = 7.dp, height = 26.dp)
                        .clip(RoundedCornerShape(4.dp))
                        .background(primary)
                )
            }
            Spacer(Modifier.height(18.dp))
            if (word.value > 0f) {
                Text(
                    text = "DAHDOHY",
                    fontSize = 30.sp,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onBackground
                )
                Spacer(Modifier.height(4.dp))
                Text(
                    text = stringResource(R.string.app_name),
                    fontSize = 15.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

/* ---------------- welcome ---------------- */

@Composable
fun WelcomeScreen(onHelp: () -> Unit, onAlone: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(24.dp),
        verticalArrangement = Arrangement.Center
    ) {
        MascotSlot(size = 92.dp, mood = MascotMood.Entry, pose = MascotPose.Wave)
        Spacer(Modifier.height(14.dp))
        Text(
            text = stringResource(R.string.welcome_back),
            fontSize = 24.sp,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onBackground
        )
        Spacer(Modifier.height(10.dp))
        Text(
            text = stringResource(R.string.welcome_question),
            fontSize = 16.sp,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Spacer(Modifier.height(24.dp))
        Button(
            onClick = onHelp,
            modifier = Modifier.fillMaxWidth().height(54.dp).pressScale(),
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.primary)
        ) { Text(stringResource(R.string.help_me), fontSize = 16.sp, fontWeight = FontWeight.SemiBold) }
        Spacer(Modifier.height(12.dp))
        OutlinedButton(
            onClick = onAlone,
            modifier = Modifier.fillMaxWidth().height(54.dp).pressScale(),
            shape = RoundedCornerShape(16.dp)
        ) { Text(stringResource(R.string.on_my_own), fontSize = 16.sp) }
        Spacer(Modifier.height(18.dp))
        Text(
            text = stringResource(R.string.grade_line),
            fontSize = 13.sp,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

/* ---------------- home ---------------- */

@Composable
fun HomeScreen(snapshot: Snapshot, subjects: List<Subject>, onSubject: (String) -> Unit, onNavigate: (String) -> Unit, onHelp: () -> Unit, avatar: Int = R.drawable.stage_prep2) {
    var helpOpen by remember { mutableStateOf(false) }
    var greeted by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) {
        delay(1500)
        greeted = true
    }
    val arabic = LocalConfiguration.current.locales[0].language.startsWith("ar")
    val groupProgress = rememberGroupProgress(subjects.size, reduceMotion())
    val listState = androidx.compose.foundation.lazy.rememberLazyListState()
    val xp = Xp.total(snapshot, subjects)
    val level = Xp.level(xp)
    val inLevel = Xp.intoLevel(xp)

    Box(Modifier.fillMaxSize()) {
    LazyColumn(
        state = listState,
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background),
        contentPadding = androidx.compose.foundation.layout.PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            // scroll-linked, draw-phase only: the slider settles back as it leaves the top,
            // and because the state is read inside the layer block nothing recomposes
            Box(
                Modifier.graphicsLayer {
                    val offset = listState.firstVisibleItemScrollOffset
                    val t = (offset / 520f).coerceIn(0f, 1f)
                    val k = 1f - 0.05f * t
                    scaleX = k
                    scaleY = k
                    alpha = 1f - 0.55f * t
                }
            ) {
                PromoSlider(arabic = arabic, onAction = onNavigate, avatar = avatar)
            }
        }
        item {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer)
            ) {
                Row(Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    MascotSlot(
                        size = 50.dp,
                        avatar = avatar,
                        pose = if (greeted) MascotPose.Idle else MascotPose.Wave
                    )
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text(
                            text = (if (arabic) "المستوى " else "Level ") + "$level",
                            fontSize = 15.sp, fontWeight = FontWeight.Bold,
                            color = MaterialTheme.colorScheme.onPrimaryContainer
                        )
                        Text(
                            text = "$inLevel / ${Xp.PER_LEVEL} XP",
                            fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Spacer(Modifier.height(6.dp))
                        LinearProgressIndicator(
                            progress = { inLevel.toFloat() / Xp.PER_LEVEL },
                            modifier = Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp))
                        )
                    }
                }
            }
        }
        item {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = stringResource(R.string.my_subjects),
                    fontSize = 22.sp,
                    fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onBackground,
                    modifier = Modifier.weight(1f)
                )
                HelpButton(onClick = { helpOpen = true }, arabic = arabic)
            }
            Text(
                text = stringResource(R.string.grade_line),
                fontSize = 13.sp,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(top = 4.dp)
            )
        }
        item {
            val answered = subjects.sumOf { s -> s.units.sumOf { u -> u.lessons.sumOf { snapshot.answered(it.id) } } }
            val done = subjects.sumOf { s -> s.units.sumOf { u -> u.lessons.count { l -> l.questions.isNotEmpty() && snapshot.answered(l.id) == l.questions.size } } }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                HomeStat(if (arabic) "إجابات" else "Answers", "$answered")
                HomeStat(if (arabic) "دروس كاملة" else "Full lessons", "$done")
                HomeStat(if (arabic) "كروت" else "Cards", "${snapshot.knownCards.size}")
            }
        }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                OutlinedButton(
                    onClick = { onNavigate("subjects") },
                    modifier = Modifier.weight(1f).height(48.dp).pressScale(),
                    shape = RoundedCornerShape(14.dp)
                ) { Text(if (arabic) "المواد" else "Subjects") }
                OutlinedButton(
                    onClick = { onNavigate("plan") },
                    modifier = Modifier.weight(1f).height(48.dp).pressScale(),
                    shape = RoundedCornerShape(14.dp)
                ) { Text(if (arabic) "المخطط" else "Planner") }
                OutlinedButton(
                    onClick = { onNavigate("cards") },
                    modifier = Modifier.weight(1f).height(48.dp).pressScale(),
                    shape = RoundedCornerShape(14.dp)
                ) { Text(if (arabic) "الكروت" else "Cards") }
            }
        }
    }
    DahdohySheet(visible = helpOpen, onDismiss = { helpOpen = false }) {
        Text(
            text = if (arabic) "مساعدة" else "Help",
            fontSize = 18.sp,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurface
        )
        Spacer(Modifier.height(6.dp))
        Text(
            text = if (arabic) "تقدر تشوف جولة في التطبيق تاني، أو تكمّل لوحدك."
            else "You can walk through the tour again, or carry on on your own.",
            fontSize = 13.5.sp,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Spacer(Modifier.height(14.dp))
        Button(
            onClick = { helpOpen = false; onHelp() },
            modifier = Modifier.fillMaxWidth().height(50.dp).pressScale(),
            shape = RoundedCornerShape(14.dp)
        ) { Text(if (arabic) "شوف الجولة تاني" else "Replay the tour") }
        Spacer(Modifier.height(8.dp))
        OutlinedButton(
            onClick = { helpOpen = false },
            modifier = Modifier.fillMaxWidth().height(50.dp).pressScale(),
            shape = RoundedCornerShape(14.dp)
        ) { Text(if (arabic) "تمام" else "Got it") }
    }
    }
}

@Composable
fun SubjectCard(
    s: Subject,
    arabic: Boolean,
    snapshot: Snapshot,
    index: Int,
    progress: androidx.compose.runtime.State<Float>,
    count: Int,
    onClick: () -> Unit
) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .groupEnter(progress, index, count, rise = 18f)
            .clickable { onClick() },
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(46.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(Brush.linearGradient(listOf(parseColor(s.accent), parseColor(s.accent2)))),
                contentAlignment = Alignment.Center
            ) {
                Text(text = s.glyph, fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color.White)
            }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                val total = s.questionCount
                val done = snapshot.subjectAnswered(s)
                val frac = if (total > 0) done.toFloat() / total else 0f
                val animatedFrac by androidx.compose.animation.core.animateFloatAsState(
                    targetValue = frac,
                    animationSpec = androidx.compose.animation.core.tween(durationMillis = 420),
                    label = "bar"
                )
                Text(
                    text = s.nameFor(arabic),
                    fontSize = 16.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = "${s.units.size} ${stringResource(R.string.units)} · ${s.lessonCount} ${stringResource(R.string.lessons)} · $done / ${s.questionCount} ${stringResource(R.string.questions)}",
                    fontSize = 12.5.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Spacer(Modifier.height(8.dp))
                // real progress: answered questions over the real total for this subject,
                // with the percentage beside it so the first answer visibly moves a number
                Row(verticalAlignment = Alignment.CenterVertically) {
                    LinearProgressIndicator(
                        progress = { animatedFrac },
                        modifier = Modifier.weight(1f).height(6.dp).clip(RoundedCornerShape(3.dp)),
                        color = parseColor(s.accent),
                        trackColor = MaterialTheme.colorScheme.surfaceVariant
                    )
                    Spacer(Modifier.width(8.dp))
                    Text(
                        text = "${(frac * 100).toInt()}%",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }
    }
}

@Composable
private fun HomeStat(label: String, value: String) {
    Card(
        shape = RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
    ) {
        Column(Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) {
            Text(value, fontSize = 17.sp, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.onSurface)
            Text(label, fontSize = 11.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

/* ---------------- subject ---------------- */

@Composable
fun SubjectScreen(id: String, onBack: () -> Unit, onLesson: (String, String) -> Unit) {
    val context = LocalContext.current
    val arabic = LocalConfiguration.current.locales[0].language.startsWith("ar")
    val subject = remember(id) { Content.subjects(context).firstOrNull { it.id == id } }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            OutlinedButton(onClick = onBack, shape = RoundedCornerShape(12.dp)) {
                Text(stringResource(R.string.back))
            }
            Spacer(Modifier.width(12.dp))
            Text(
                text = subject?.nameFor(arabic) ?: stringResource(R.string.all_subjects),
                fontSize = 20.sp,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground
            )
        }
        if (subject == null) {
            Text(
                text = stringResource(R.string.all_subjects),
                modifier = Modifier.fillMaxWidth().padding(24.dp),
                textAlign = TextAlign.Center
            )
            return@Column
        }
        LazyColumn(
            contentPadding = androidx.compose.foundation.layout.PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            subject.units.forEach { u ->
                item(key = "u${u.n}") {
                    Text(
                        text = (if (arabic) u.titleAr else u.title) ?: u.title,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 8.dp)
                    )
                }
                items(u.lessons, key = { it.id }) { l ->
                    Card(
                        modifier = Modifier.fillMaxWidth().clickable { onLesson(subject.id, l.id) },
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                    ) {
                        Column(Modifier.padding(14.dp)) {
                            Text(
                                text = l.titleFor(arabic),
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Medium,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                            Text(
                                text = "${l.terms.size} · ${l.questions.size} ${stringResource(R.string.questions)}",
                                fontSize = 12.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }
        }
    }
}

private fun parseColor(hex: String): Color = try {
    Color(android.graphics.Color.parseColor(hex))
} catch (e: Exception) {
    Color(0xFF1685F8)
}
