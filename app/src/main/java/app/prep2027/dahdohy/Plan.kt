package app.prep2027.dahdohy

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.ui.graphics.graphicsLayer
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.util.Calendar

private data class DayPlan(val dayLabel: String, val lessons: List<Pair<Subject, Lesson>>)

/**
 * Planner built from the student's own progress: the lessons still to start, spread over
 * the pace they pick. No dates beyond the next days, no invented deadlines.
 */
@Composable
fun PlannerScreen(subjects: List<Subject>, snapshot: Snapshot, arabic: Boolean) {
    var pace by remember { mutableStateOf(2) }
    var openDay by remember { mutableStateOf(0) }
    val reduce = reduceMotion()

    val remaining = ArrayList<Pair<Subject, Lesson>>()
    subjects.forEach { s ->
        s.units.forEach { u ->
            u.lessons.forEach { l ->
                if (snapshot.answered(l.id) == 0) remaining.add(s to l)
            }
        }
    }
    val days = ArrayList<DayPlan>()
    var i = 0
    var d = 0
    val cal = Calendar.getInstance()
    while (i < remaining.size && d < 7) {
        val chunk = remaining.drop(i).take(pace)
        if (chunk.isEmpty()) break
        val label = when (d) {
            0 -> if (arabic) "النهاردة" else "Today"
            1 -> if (arabic) "بكرة" else "Tomorrow"
            else -> {
                cal.add(Calendar.DAY_OF_YEAR, 1)
                val fmt = java.text.SimpleDateFormat(if (arabic) "EEEE d MMM" else "EEE d MMM", java.util.Locale.getDefault())
                fmt.format(cal.time)
            }
        }
        if (d >= 2) cal.add(Calendar.DAY_OF_YEAR, 0)
        days.add(DayPlan(label, chunk))
        i += pace
        d += 1
        if (d == 2) cal.add(Calendar.DAY_OF_YEAR, 1)
    }

    if (days.isEmpty()) {
        Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background), contentAlignment = Alignment.Center) {
            MxEmpty(
                title = if (arabic) "مفيش دروس فاضلة" else "Nothing left to plan",
                body = if (arabic) "كل الدروس اتقفلت. افتح أي درس تراجعه تاني."
                else "Every lesson is answered. Open any lesson to go over it again.",
                actionLabel = if (arabic) "روح لبيتي" else "Go home"
            ) { }
        }
        return
    }

    val dayProgress = rememberGroupProgress(days.size, reduce, resetKey = pace)

    LazyColumn(
        modifier = Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text(
                text = if (arabic) "خطتك" else "Your plan",
                fontSize = 22.sp, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.onBackground
            )
            Text(
                text = if (arabic) "${remaining.size} درس فاضل · بمعدل $pace في اليوم"
                else "${remaining.size} lessons left · at $pace a day",
                fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(1, 2, 3).forEach { n ->
                    FilterChip(
                        selected = pace == n,
                        onClick = { pace = n },
                        label = { Text(if (arabic) "$n في اليوم" else "$n a day") }
                    )
                }
            }
        }
        items(days.size) { di ->
            val day = days[di]
            val open = openDay == di
            val turn by androidx.compose.animation.core.animateFloatAsState(
                targetValue = if (open) 180f else 0f,
                animationSpec = Mx.tween(Mx.feedback, reduce),
                label = "dayChevron"
            )
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .groupEnter(dayProgress, di, days.size, rise = 16f),
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(Modifier.padding(14.dp)) {
                    Row(
                        Modifier.fillMaxWidth().pressScale().clickable { openDay = if (open) -1 else di },
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text(day.dayLabel, fontSize = 13.sp, fontWeight = FontWeight.SemiBold,
                                color = MaterialTheme.colorScheme.onSurfaceVariant)
                            Text(
                                if (arabic) "${day.lessons.size} دروس" else "${day.lessons.size} lessons",
                                fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Text("⌄", fontSize = 16.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            modifier = Modifier.graphicsLayer { rotationZ = turn })
                    }
                    AnimatedVisibility(
                        visible = open,
                        enter = fadeIn(Mx.tween(Mx.feedback, reduce)) +
                            expandVertically(Mx.tween(Mx.card, reduce, Mx.decelerate)),
                        exit = fadeOut(Mx.tween(Mx.feedback, reduce)) +
                            shrinkVertically(Mx.tween(Mx.feedback, reduce, Mx.accelerate))
                    ) {
                        Column {
                            Spacer(Modifier.height(8.dp))
                            day.lessons.forEach { (s, l) ->
                                Text(
                                    text = l.titleFor(arabic),
                                    fontSize = 15.sp, fontWeight = FontWeight.Medium,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Text(
                                    text = s.nameFor(arabic),
                                    fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                                Spacer(Modifier.height(6.dp))
                            }
                        }
                    }
                }
            }
        }
    }
}
