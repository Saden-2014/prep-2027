package app.prep2027.dahdohy

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch

private data class Card(val key: String, val front: String, val back: String, val source: String)

private fun buildCards(subjects: List<Subject>, arabic: Boolean): List<Card> {
    val out = ArrayList<Card>()
    subjects.forEach { s ->
        s.units.forEach { u ->
            u.lessons.forEach { l ->
                l.terms.forEachIndexed { ti, t ->
                    val front = t.term
                    val back = t.definition ?: return@forEachIndexed
                    out.add(Card("${l.id}:$ti", front, back, s.nameFor(arabic) + " · " + l.titleFor(arabic)))
                }
            }
        }
    }
    return out
}

/** Flashcards built from the real lesson terms, with a flip and a "knew it" that sticks. */
@Composable
fun CardsScreen(subjects: List<Subject>, snapshot: Snapshot, repo: ProgressRepo, arabic: Boolean) {
    val cards = remember(subjects, arabic) { buildCards(subjects, arabic) }
    var index by remember { mutableStateOf(0) }
    var toast by remember { mutableStateOf<String?>(null) }
    var flipped by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    val reduce = reduceMotion()
    val enter by animateFloatAsState(
        targetValue = 1f,
        animationSpec = Mx.tween(Mx.card, reduce),
        label = "cardEnter"
    )
    val rotation by animateFloatAsState(
        targetValue = if (flipped) 180f else 0f,
        animationSpec = Mx.tween(Mx.slider, reduce),
        label = "flip"
    )

    if (cards.isEmpty()) {
        Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background), contentAlignment = Alignment.Center) {
            MxEmpty(
                title = if (arabic) "مفيش كروت لسه" else "No cards yet",
                body = if (arabic) "الكروت بتتبني من مصطلحات الدروس. افتح درس فيه مصطلحات وهتلاقيها هنا."
                else "Cards come from the lesson terms. Open a lesson with terms and they show up here.",
                actionLabel = if (arabic) "روح لبيتي" else "Go home"
            ) { }
        }
        return
    }
    val card = cards[index.coerceIn(0, cards.lastIndex)]
    val knownCount = cards.count { snapshot.isKnown(it.key) }

    Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)) {
    Column(
        modifier = Modifier.fillMaxSize().padding(16.dp)
    ) {
        Text(
            text = if (arabic) "الفلاش كاردز" else "Flashcards",
            fontSize = 22.sp, fontWeight = FontWeight.Bold, color = MaterialTheme.colorScheme.onBackground
        )
        Text(
            text = if (arabic) "كارت ${index + 1} من ${cards.size} · عرفت $knownCount"
            else "Card ${index + 1} of ${cards.size} · $knownCount known",
            fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
        )
        Spacer(Modifier.height(12.dp))
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .height(240.dp)
                .graphicsLayer {
                    rotationY = rotation
                    cameraDistance = 12f * density
                    alpha = enter
                    translationY = (1f - enter) * 16f
                }
                .clickable { flipped = !flipped },
            shape = RoundedCornerShape(22.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
        ) {
            Box(Modifier.fillMaxSize().padding(20.dp), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    if (rotation <= 90f) {
                        Text(card.front, fontSize = 20.sp, fontWeight = FontWeight.Bold,
                            textAlign = TextAlign.Center, color = MaterialTheme.colorScheme.onSurface)
                        Spacer(Modifier.height(8.dp))
                        Text(if (arabic) "دوس تشوف التعريف" else "Tap to see the definition",
                            fontSize = 12.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    } else {
                        Text(card.back, fontSize = 16.sp, textAlign = TextAlign.Center,
                            modifier = Modifier.graphicsLayer { rotationY = 180f },
                            color = MaterialTheme.colorScheme.onSurface)
                        Spacer(Modifier.height(8.dp))
                        Text(card.source, fontSize = 12.sp,
                            modifier = Modifier.graphicsLayer { rotationY = 180f },
                            color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }
        Spacer(Modifier.height(14.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedButton(
                onClick = { if (index > 0) { index -= 1; flipped = false } },
                shape = RoundedCornerShape(14.dp)
            ) { Text(if (arabic) "السابق" else "Previous") }
            OutlinedButton(
                onClick = { if (index < cards.size - 1) { index += 1; flipped = false } },
                shape = RoundedCornerShape(14.dp)
            ) { Text(if (arabic) "التالي" else "Next") }
        }
        Spacer(Modifier.height(10.dp))
        Button(
            onClick = {
                scope.launch { repo.markKnown(card.key, true) }
                toast = if (arabic) "اتحفظت" else "Saved as known"
                if (index < cards.size - 1) { index += 1; flipped = false }
            },
            modifier = Modifier.fillMaxWidth().height(50.dp).pressScale(),
            shape = RoundedCornerShape(14.dp)
        ) { Text(if (arabic) "عرفتها ✓" else "I knew it ✓") }
    }
    MxToast(message = toast, bottomPadding = 24.dp) { toast = null }
    }
}
