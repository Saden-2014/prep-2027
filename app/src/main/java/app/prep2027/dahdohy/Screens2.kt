package app.prep2027.dahdohy

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/* ---------------- subjects ---------------- */

@Composable
fun SubjectsScreen(
    snapshot: Snapshot,
    subjects: List<Subject>,
    arabic: Boolean,
    onSubject: (String) -> Unit
) {
    val progress = rememberGroupProgress(subjects.size, reduceMotion())
    LazyColumn(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text(
                text = if (arabic) "المواد" else "Subjects",
                fontSize = 22.sp,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground
            )
            Text(
                text = if (arabic) "${subjects.size} مواد · ${subjects.sumOf { it.lessonCount }} درس"
                else "${subjects.size} subjects · ${subjects.sumOf { it.lessonCount }} lessons",
                fontSize = 13.sp,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
        items(subjects.size) { i ->
            val s = subjects[i]
            Box(Modifier.groupEnter(progress, i, subjects.size, rise = 18f)) {
                SubjectCard(s, arabic, snapshot, i, progress, subjects.size) { onSubject(s.id) }
            }
        }
    }
}

/* ---------------- study ---------------- */

@Composable
fun StudyScreen(
    subjects: List<Subject>,
    snapshot: Snapshot,
    arabic: Boolean,
    onLesson: (String, String) -> Unit
) {
    val open = remember(subjects, snapshot) {
        val list = ArrayList<Triple<Subject, Lesson, Int>>()
        subjects.forEach { s ->
            s.units.forEach { u ->
                u.lessons.forEach { l ->
                    val answered = snapshot.answered(l.id)
                    if (answered < l.questions.size) list.add(Triple(s, l, answered))
                }
            }
        }
        list
    }
    val progress = rememberGroupProgress(open.size, reduceMotion())
    if (open.isEmpty()) {
        Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background), contentAlignment = Alignment.Center) {
            MxEmpty(
                title = if (arabic) "خلصت كل الدروس" else "Every lesson is answered",
                body = if (arabic) "تقدر ترجع لأي درس من المواد." else "You can open any lesson again from Subjects."
            )
        }
        return
    }
    LazyColumn(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        item {
            Text(
                text = if (arabic) "المذاكرة" else "Study",
                fontSize = 22.sp, fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground
            )
            Text(
                text = if (arabic) "${open.size} درس لسه فيه أسئلة" else "${open.size} lessons with questions left",
                fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
        items(open.size) { i ->
            val (s, l, answered) = open[i]
            val frac = if (l.questions.isNotEmpty()) answered.toFloat() / l.questions.size else 0f
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .groupEnter(progress, i, open.size, rise = 14f)
                    .clickable { onLesson(s.id, l.id) },
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(Modifier.padding(14.dp)) {
                    Text(l.titleFor(arabic), fontSize = 15.sp, fontWeight = FontWeight.Medium, color = MaterialTheme.colorScheme.onSurface)
                    Text(s.nameFor(arabic), fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Spacer(Modifier.height(8.dp))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        LinearProgressIndicator(
                            progress = { frac },
                            modifier = Modifier.weight(1f).height(6.dp).clip(RoundedCornerShape(3.dp)),
                            color = MaterialTheme.colorScheme.primary,
                            trackColor = MaterialTheme.colorScheme.surfaceVariant
                        )
                        Spacer(Modifier.width(8.dp))
                        Text(
                            "$answered / ${l.questions.size}",
                            fontSize = 12.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }
    }
}

/* ---------------- profile ---------------- */

@Composable
fun ProfileScreen(
    snapshot: Snapshot,
    subjects: List<Subject>,
    arabic: Boolean,
    onSettings: () -> Unit
) {
    val xp = Xp.total(snapshot, subjects)
    val level = Xp.level(xp)
    val inLevel = Xp.intoLevel(xp)
    val answered = subjects.sumOf { s -> s.units.sumOf { u -> u.lessons.sumOf { snapshot.answered(it.id) } } }
    val correct = subjects.sumOf { s ->
        s.units.sumOf { u -> u.lessons.sumOf { l -> (0 until l.questions.size).count { (snapshot.grades["${l.id}:$it"] ?: 0f) >= 1f } } }
    }
    val done = subjects.sumOf { s -> s.units.sumOf { u -> u.lessons.count { l -> l.questions.isNotEmpty() && snapshot.answered(l.id) == l.questions.size } } }

    Column(
        Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(18.dp)
    ) {
        Text(
            text = if (arabic) "حسابي" else "Profile",
            fontSize = 22.sp, fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onBackground
        )
        Spacer(Modifier.height(12.dp))
        Row(verticalAlignment = Alignment.CenterVertically) {
            MascotSlot(size = 96.dp, avatar = MascotStages.forAge(snapshot.age ?: 12), mood = MascotMood.Entry)
            Spacer(Modifier.width(14.dp))
            Column {
                Text(
                    text = if (arabic) "المستوى $level" else "Level $level",
                    fontSize = 18.sp, fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text("$inLevel / ${Xp.PER_LEVEL} XP", fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                snapshot.age?.let {
                    Text(
                        text = if (arabic) "سنك $it" else "Age $it",
                        fontSize = 12.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Spacer(Modifier.height(6.dp))
                LinearProgressIndicator(
                    progress = { inLevel.toFloat() / Xp.PER_LEVEL },
                    modifier = Modifier.width(160.dp).height(6.dp).clip(RoundedCornerShape(3.dp))
                )
            }
        }
        Spacer(Modifier.height(16.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            StatPill(if (arabic) "إجابات" else "Answers", "$answered")
            StatPill(if (arabic) "صح" else "Correct", "$correct")
            StatPill(if (arabic) "دروس" else "Lessons", "$done")
        }
        Spacer(Modifier.height(16.dp))
        OutlinedButton(
            onClick = onSettings,
            modifier = Modifier.fillMaxWidth().height(50.dp).pressScale(),
            shape = RoundedCornerShape(14.dp)
        ) { Text(if (arabic) "الإعدادات" else "Settings") }
    }
}

@Composable
private fun StatPill(label: String, value: String) {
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

/* ---------------- achievements ---------------- */

private data class Ach(val ar: String, val en: String, val have: Int, val need: Int)

@Composable
fun AchievementsScreen(snapshot: Snapshot, subjects: List<Subject>, arabic: Boolean) {
    val answered = subjects.sumOf { s -> s.units.sumOf { u -> u.lessons.sumOf { snapshot.answered(it.id) } } }
    val correct = subjects.sumOf { s ->
        s.units.sumOf { u -> u.lessons.sumOf { l -> (0 until l.questions.size).count { (snapshot.grades["${l.id}:$it"] ?: 0f) >= 1f } } }
    }
    val lessonsDone = subjects.sumOf { s -> s.units.sumOf { u -> u.lessons.count { l -> l.questions.isNotEmpty() && snapshot.answered(l.id) == l.questions.size } } }
    val known = snapshot.knownCards.size
    val list = listOf(
        Ach("أول إجابة", "First answer", answered, 1),
        Ach("أول درس كامل", "First full lesson", lessonsDone, 1),
        Ach("١٠ إجابات صح", "10 correct", correct, 10),
        Ach("٥٠ إجابة صح", "50 correct", correct, 50),
        Ach("١٠٠ إجابة صح", "100 correct", correct, 100),
        Ach("١٠ كروت محفوظة", "10 cards known", known, 10),
        Ach("٥ دروس كاملة", "5 full lessons", lessonsDone, 5)
    )
    val progress = rememberGroupProgress(list.size, reduceMotion())
    LazyColumn(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        item {
            Text(
                text = if (arabic) "الإنجازات" else "Achievements",
                fontSize = 22.sp, fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground
            )
            Text(
                text = if (arabic) "${list.count { it.have >= it.need }} من ${list.size}"
                else "${list.count { it.have >= it.need }} of ${list.size}",
                fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
        items(list.size) { i ->
            val a = list[i]
            val done = a.have >= a.need
            Card(
                modifier = Modifier.fillMaxWidth().groupEnter(progress, i, list.size, rise = 12f),
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(
                    containerColor = if (done) MaterialTheme.colorScheme.primaryContainer
                    else MaterialTheme.colorScheme.surface
                )
            ) {
                Row(Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        Modifier.size(36.dp).clip(CircleShape)
                            .background(if (done) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(if (done) "✓" else "•", color = if (done) MaterialTheme.colorScheme.onPrimary else MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(
                            text = if (arabic) a.ar else a.en,
                            fontSize = 14.5.sp, fontWeight = FontWeight.Medium,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        Text(
                            text = if (done) (if (arabic) "تم" else "Earned")
                            else "${a.have.coerceAtMost(a.need)} / ${a.need}",
                            fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }
    }
}

/* ---------------- settings ---------------- */

@Composable
fun SettingsScreen(
    snapshot: Snapshot,
    arabic: Boolean,
    onQuality: (String) -> Unit,
    onReduce: (Boolean) -> Unit,
    onReplayTour: () -> Unit
) {
    val quality = snapshot.quality ?: if (MotionPrefs.lite()) "lite" else "standard"
    Column(
        Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(18.dp)
    ) {
        Text(
            text = if (arabic) "الإعدادات" else "Settings",
            fontSize = 22.sp, fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onBackground
        )
        Spacer(Modifier.height(16.dp))
        Text(
            text = if (arabic) "جودة الحركة" else "Motion quality",
            fontSize = 15.sp, fontWeight = FontWeight.SemiBold,
            color = MaterialTheme.colorScheme.onSurface
        )
        Spacer(Modifier.height(8.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            FilterChip(
                selected = quality == "standard",
                onClick = { onQuality("standard") },
                label = { Text(if (arabic) "كاملة" else "Standard") }
            )
            FilterChip(
                selected = quality == "lite",
                onClick = { onQuality("lite") },
                label = { Text(if (arabic) "خفيفة" else "Lite") }
            )
        }
        Text(
            text = if (arabic) "الخفيفة بتشيل الجزيئات والتكبير، وبتسيب فتح وقفل بسيط."
            else "Lite drops particles and scaling and keeps simple fades.",
            fontSize = 12.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.padding(top = 6.dp)
        )
        Spacer(Modifier.height(18.dp))
        MxSwitch(
            checked = snapshot.reduceOverride ?: false,
            onCheckedChange = { onReduce(it) },
            label = if (arabic) "تقليل الحركة" else "Reduce motion"
        )
        Spacer(Modifier.height(10.dp))
        OutlinedButton(
            onClick = onReplayTour,
            modifier = Modifier.fillMaxWidth().height(50.dp).pressScale(),
            shape = RoundedCornerShape(14.dp)
        ) { Text(if (arabic) "شوف الجولة تاني" else "Replay the tour") }
    }
}

/* ---------------- second menu page ---------------- */

private data class MenuTile(val route: String, val ar: String, val en: String, val glyph: String)

private val MENU_TILES = listOf(
    MenuTile("plan", "المخطط", "Planner", "▦"),
    MenuTile("cards", "الكروت", "Cards", "▤"),
    MenuTile("achievements", "الإنجازات", "Achievements", "★"),
    MenuTile("settings", "الإعدادات", "Settings", "⚙")
)

/** Page two of the bar: only screens that exist, nothing invented. */
@Composable
fun MoreScreen(arabic: Boolean, onOpen: (String) -> Unit) {
    val progress = rememberGroupProgress(MENU_TILES.size, reduceMotion())
    Column(
        Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).padding(18.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(
                text = if (arabic) "القائمة الثانية" else "Second menu",
                fontSize = 22.sp, fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onBackground,
                modifier = Modifier.weight(1f)
            )
            Row(horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                Box(Modifier.size(6.dp).clip(CircleShape).background(MaterialTheme.colorScheme.outline))
                Box(Modifier.size(6.dp).clip(CircleShape).background(MaterialTheme.colorScheme.primary))
            }
        }
        Spacer(Modifier.height(14.dp))
        MENU_TILES.chunked(2).forEachIndexed { rowIndex, row ->
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                row.forEachIndexed { colIndex, tile ->
                    val i = rowIndex * 2 + colIndex
                    Card(
                        modifier = Modifier
                            .weight(1f)
                            .height(104.dp)
                            .groupEnter(progress, i, MENU_TILES.size, rise = 14f)
                            .pressScale()
                            .clickable { onOpen(tile.route) },
                        shape = RoundedCornerShape(20.dp),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                    ) {
                        Column(
                            Modifier.fillMaxSize().padding(14.dp),
                            verticalArrangement = Arrangement.Center
                        ) {
                            Text(tile.glyph, fontSize = 22.sp, color = MaterialTheme.colorScheme.primary)
                            Spacer(Modifier.height(6.dp))
                            Text(
                                text = if (arabic) tile.ar else tile.en,
                                fontSize = 15.sp, fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.onSurface
                            )
                        }
                    }
                }
            }
            Spacer(Modifier.height(10.dp))
        }
    }
}
