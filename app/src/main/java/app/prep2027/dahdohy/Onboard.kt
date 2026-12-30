package app.prep2027.dahdohy

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class TourStep(val titleAr: String, val titleEn: String, val bodyAr: String, val bodyEn: String, val route: String, val tabIndex: Int)

val TOUR = listOf(
    TourStep("بيتي", "Home", "هنا موادك وتقدّمك في كل مادة، وبالنسبة المئوية.", "Your subjects and progress, with a percent for each.", "home", 0),
    TourStep("المخطط", "Planner", "خطة يومية على حسب عدد الدروس الفاضلة والسرعة اللي تختارها.", "A daily plan from the lessons left and the pace you pick.", "plan", 1),
    TourStep("الكروت", "Cards", "كروت من مصطلحات الدروس. اقلبها وشوف عرفت ولا لسه.", "Cards from the lesson terms. Flip them and mark what you know.", "cards", 2),
    TourStep("امتحانات", "Exams", "اختبار سريع بأسئلة حقيقية من المنهج، عشوائية كل مرة.", "A quick exam with real questions, random each time.", "exams", 3),
    TourStep("الدروس", "Lessons", "من هنا تفتح أي مادة وتختار درس، وتلاقي الشرح والمصطلحات والأسئلة.", "Open a subject, pick a lesson, and get the explanation, terms and questions.", "home", 0)
)

/**
 * The guided tour he asked for: it moves through the real screens, and the ring sits on the
 * real bottom-bar item for that screen. Nothing is a picture of the app.
 */
@Composable
fun TourOverlay(
    step: Int,
    arabic: Boolean,
    onNext: () -> Unit,
    onPrev: () -> Unit,
    onSkip: () -> Unit
) {
    val s = TOUR[step.coerceIn(0, TOUR.lastIndex)]
    val reduce = reduceMotion()
    Box(Modifier.fillMaxSize().background(Color(0x66000000))) {
        AnimatedVisibility(
            visible = true,
            enter = fadeIn(tween(if (reduce) 0 else 160)) + slideInVertically(tween(if (reduce) 0 else 240)) { it / 3 }
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
                    .clip(RoundedCornerShape(20.dp))
                    .background(MaterialTheme.colorScheme.surface)
                    .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(20.dp))
                    .padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Text(
                    text = (if (arabic) s.titleAr else s.titleEn),
                    fontSize = 17.sp, fontWeight = FontWeight.Bold,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = (if (arabic) s.bodyAr else s.bodyEn),
                    fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Spacer(Modifier.height(4.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "${step + 1} / ${TOUR.size}",
                        fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(Modifier.width(10.dp))
                    TextButton(onClick = onSkip) { Text(if (arabic) "تخطي" else "Skip") }
                    Spacer(Modifier.weight(1f))
                    if (step > 0) {
                        TextButton(onClick = onPrev) { Text(if (arabic) "السابق" else "Back") }
                    }
                    Button(onClick = onNext, shape = RoundedCornerShape(12.dp), modifier = Modifier.pressScale()) {
                        Text(
                            if (step == TOUR.lastIndex) (if (arabic) "خلاص" else "Finish")
                            else (if (arabic) "التالي" else "Next")
                        )
                    }
                }
            }
        }
    }
}

/** Small help entry so the tour can be replayed from home. */
@Composable
fun HelpButton(onClick: () -> Unit, arabic: Boolean) {
    Text(
        text = if (arabic) "؟" else "?",
        fontSize = 15.sp,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        modifier = Modifier
            .clip(RoundedCornerShape(10.dp))
            .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(10.dp))
            .padding(horizontal = 10.dp, vertical = 6.dp)
            .pressScale()
            .clickable { onClick() }
    )
}


