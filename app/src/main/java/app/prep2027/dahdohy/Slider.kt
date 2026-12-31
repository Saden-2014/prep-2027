@file:OptIn(ExperimentalFoundationApi::class)

package app.prep2027.dahdohy

import androidx.compose.foundation.ExperimentalFoundationApi

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private data class Slide(
    val titleAr: String, val titleEn: String,
    val subAr: String, val subEn: String,
    val actionAr: String?, val actionEn: String?,
    val target: String?,
    val from: Color, val to: Color
)

private val SLIDES = listOf(
    Slide("كمّل رحلتك", "Continue your journey", "آخر درس وقف عنده مستني رجوعك", "Pick up the lesson you left",
        "افتح المخطط", "Open planner", "plan", Color(0xFF12356B), Color(0xFF1D5FC4)),
    Slide("تحدي اليوم", "Today's challenge", "أسئلة حقيقية من موادك، عشوائية كل مرة", "Real questions from your subjects, random each time",
        "ابدأ الاختبار", "Start exam", "exams", Color(0xFF0E2A57), Color(0xFF2B7BE4)),
    Slide("إنجاز جديد", "New achievement", "كل درس تخلّصه بيديك نقاط وخبرة", "Every lesson you finish earns XP",
        "شوف تقدّمك", "See progress", "home", Color(0xFF10305F), Color(0xFF3B6FD4)),
    Slide("مذاكرة أذكى", "Study smarter", "كروت من مصطلحات الدروس، عرفت ولا لسه", "Cards from the lesson terms, known or not",
        "افتح الكروت", "Open cards", "cards", Color(0xFF0B2450), Color(0xFF2A64C9)),
    Slide("دروس كاملة", "Full lessons", "شرح ومصطلحات وأسئلة، عربي وإنجليزي", "Explanations, terms and questions, both languages",
        "افتح المواد", "Open subjects", "home", Color(0xFF123B72), Color(0xFF1E71D8))
)

/** Home promo slider: five real slides, auto-advance that pauses on touch and in background. */
@Composable
fun PromoSlider(arabic: Boolean, onAction: (String) -> Unit, avatar: Int? = null) {
    val state = rememberPagerState(initialPage = 5000) { Int.MAX_VALUE }
    val scope = rememberCoroutineScope()
    var resumed by remember { mutableStateOf(true) }
    var touching by remember { mutableStateOf(false) }
    val reduce = reduceMotion()

    val owner = LocalLifecycleOwner.current
    DisposableEffect(owner) {
        val obs = LifecycleEventObserver { _, event ->
            resumed = event == Lifecycle.Event.ON_RESUME
        }
        owner.lifecycle.addObserver(obs)
        onDispose { owner.lifecycle.removeObserver(obs) }
    }

    LaunchedEffect(state.currentPage, touching, resumed) {
        if (reduce || touching || !resumed) return@LaunchedEffect
        delay(4800)
        // Lite fades between slides instead of sliding them
        if (MotionPrefs.lite()) state.scrollToPage(state.currentPage + 1)
        else state.animateScrollToPage(state.currentPage + 1)
    }

    Column(Modifier.fillMaxWidth()) {
        Box {
            HorizontalPager(
                state = state,
                pageSpacing = 12.dp,
                modifier = Modifier.fillMaxWidth().height(150.dp)
            ) { page ->
                val slide = SLIDES[page % SLIDES.size]
                val offset = ((state.currentPage - page) + (state.currentPageOffsetFraction)).coerceIn(-1f, 1f)
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .graphicsLayer {
                            val d = kotlin.math.abs(offset)
                            alpha = 1f - 0.35f * d
                            val k = if (MotionPrefs.lite()) 1f else 1f - 0.04f * d
                            scaleX = k
                            scaleY = k
                        }
                        .clip(RoundedCornerShape(22.dp))
                        .background(Brush.linearGradient(listOf(slide.from, slide.to)))
                        .clickable(enabled = slide.target != null && slide.actionAr != null) {
                            slide.target?.let(onAction)
                        }
                        .padding(16.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(
                                text = if (arabic) slide.titleAr else slide.titleEn,
                                color = Color(0xFFEAF3FF), fontSize = 19.sp, fontWeight = FontWeight.Bold
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = if (arabic) slide.subAr else slide.subEn,
                                color = Color(0xFFBFD8FF), fontSize = 12.5.sp
                            )
                            Spacer(Modifier.height(10.dp))
                            val label = if (arabic) slide.actionAr else slide.actionEn
                            if (label != null) {
                                Text(
                                    text = label + " →",
                                    color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.SemiBold,
                                    modifier = Modifier
                                        .clip(RoundedCornerShape(10.dp))
                                        .background(Color(0x33FFFFFF))
                                        .padding(horizontal = 10.dp, vertical = 6.dp)
                                        .clickable { slide.target?.let(onAction) }
                                )
                            }
                        }
                        MascotSlot(size = 72.dp, avatar = avatar)
                    }
                }
            }
        }
        Spacer(Modifier.height(8.dp))
        Row(
            Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically
        ) {
            val current = state.currentPage % SLIDES.size
            SLIDES.indices.forEach { i ->
                val w by animateDpAsState(
                    targetValue = if (i == current) 18.dp else 6.dp,
                    animationSpec = tween(if (reduce) 0 else 220),
                    label = "dot"
                )
                Box(
                    Modifier
                        .padding(horizontal = 3.dp)
                        .size(width = w, height = 6.dp)
                        .clip(CircleShape)
                        .background(if (i == current) Color(0xFF1685F8) else Color(0x33000000))
                )
            }
            Spacer(Modifier.width(10.dp))
            Text(
                text = "‹",
                fontSize = 18.sp,
                color = Color(0xFF666B73),
                modifier = Modifier.padding(horizontal = 8.dp).clickable {
                    scope.launch { state.animateScrollToPage(state.currentPage - 1) }
                }
            )
            Text(
                text = "›",
                fontSize = 18.sp,
                color = Color(0xFF666B73),
                modifier = Modifier.padding(horizontal = 8.dp).clickable {
                    scope.launch { state.animateScrollToPage(state.currentPage + 1) }
                }
            )
        }
    }
}
