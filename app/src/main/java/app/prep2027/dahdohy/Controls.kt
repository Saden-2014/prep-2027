package app.prep2027.dahdohy

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathMeasure
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/**
 * The controls the app needs everywhere, all on the motion tokens: a thumb that travels,
 * a tick that draws itself, a dot that grows, a list that expands, a label that moves and a
 * border that lights up on focus.
 */

@Composable
fun MxSwitch(checked: Boolean, onCheckedChange: (Boolean) -> Unit, label: String? = null, enabled: Boolean = true) {
    val reduce = reduceMotion()
    val track by animateColorAsState(
        targetValue = if (checked) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant,
        animationSpec = Mx.tween(Mx.feedback, reduce),
        label = "track"
    )
    val travel by animateDpAsState(
        targetValue = if (checked) 20.dp else 2.dp,
        animationSpec = if (reduce) Mx.tween(0, true) else Mx.springSettle(),
        label = "thumb"
    )
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(enabled = enabled) { onCheckedChange(!checked) }
            .padding(vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (label != null) {
            Text(
                label,
                fontSize = 14.sp,
                color = MaterialTheme.colorScheme.onSurface,
                modifier = Modifier.weight(1f)
            )
        }
        Box(
            Modifier
                .width(44.dp)
                .height(24.dp)
                .clip(CircleShape)
                .background(track)
        ) {
            Box(
                Modifier
                    .offset(x = travel, y = 2.dp)
                    .size(20.dp)
                    .clip(CircleShape)
                    .background(Color.White)
            )
        }
    }
}

@Composable
fun MxCheck(checked: Boolean, onCheckedChange: (Boolean) -> Unit, label: String? = null, enabled: Boolean = true) {
    val reduce = reduceMotion()
    val draw by animateFloatAsState(
        targetValue = if (checked) 1f else 0f,
        animationSpec = Mx.tween(Mx.feedback, reduce, Mx.emphasized),
        label = "check"
    )
    val tint = if (checked) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outline
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(enabled = enabled) { onCheckedChange(!checked) }
            .padding(vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            Modifier
                .size(24.dp)
                .clip(RoundedCornerShape(7.dp))
                .border(1.5.dp, tint, RoundedCornerShape(7.dp))
                .background(if (checked) tint.copy(alpha = 0.14f) else Color.Transparent),
            contentAlignment = Alignment.Center
        ) {
            Canvas(Modifier.size(16.dp)) {
                if (draw <= 0.01f) return@Canvas
                val w = size.width
                val h = size.height
                val p = Path().apply {
                    moveTo(w * 0.1f, h * 0.55f)
                    lineTo(w * 0.42f, h * 0.84f)
                    lineTo(w * 0.95f, h * 0.2f)
                }
                val measure = PathMeasure().apply { setPath(p, false) }
                val partial = Path()
                measure.getSegment(0f, measure.length * draw, partial, true)
                drawPath(partial, color = tint, style = Stroke(width = w * 0.16f, cap = StrokeCap.Round))
            }
        }
        if (label != null) {
            Spacer(Modifier.width(10.dp))
            Text(label, fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurface)
        }
    }
}

@Composable
fun MxRadio(selected: Boolean, onClick: () -> Unit, label: String? = null) {
    val reduce = reduceMotion()
    val dot by animateFloatAsState(
        targetValue = if (selected) 1f else 0f,
        animationSpec = if (reduce) Mx.tween(0, true) else Mx.springPop(),
        label = "dot"
    )
    val ring by animateColorAsState(
        targetValue = if (selected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outline,
        animationSpec = Mx.tween(Mx.feedback, reduce),
        label = "ring"
    )
    Row(
        Modifier.fillMaxWidth().clickable { onClick() }.padding(vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            Modifier.size(22.dp).clip(CircleShape).border(1.6.dp, ring, CircleShape),
            contentAlignment = Alignment.Center
        ) {
            Box(
                Modifier
                    .size(11.dp)
                    .graphicsLayer { scaleX = dot; scaleY = dot; alpha = dot }
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.primary)
            )
        }
        if (label != null) {
            Spacer(Modifier.width(10.dp))
            Text(label, fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurface)
        }
    }
}

/** A select that expands in place, no popup window, so it never leaves the layout. */
@Composable
fun MxDropdown(
    label: String,
    options: List<String>,
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    enabled: Boolean = true
) {
    val reduce = reduceMotion()
    var open by remember { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth()) {
        Row(
            Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(12.dp))
                .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(12.dp))
                .clickable(enabled = enabled) { open = !open }
                .padding(horizontal = 12.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(label, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.width(8.dp))
            Text(
                options.getOrElse(selectedIndex) { options.firstOrNull() ?: "" },
                fontSize = 14.sp,
                fontWeight = FontWeight.Medium,
                color = MaterialTheme.colorScheme.onSurface,
                modifier = Modifier.weight(1f)
            )
            val turn by animateFloatAsState(
                targetValue = if (open) 180f else 0f,
                animationSpec = Mx.tween(Mx.feedback, reduce),
                label = "chevron"
            )
            Text("⌄", fontSize = 16.sp, modifier = Modifier.graphicsLayer { rotationZ = turn })
        }
        AnimatedVisibility(
            visible = open,
            enter = fadeIn(Mx.tween(Mx.feedback, reduce)) +
                expandVertically(Mx.tween(Mx.card, reduce, Mx.decelerate)),
            exit = fadeOut(Mx.tween(Mx.feedback, reduce)) +
                shrinkVertically(Mx.tween(Mx.feedback, reduce, Mx.accelerate))
        ) {
            Column(
                Modifier
                    .fillMaxWidth()
                    .padding(top = 6.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(MaterialTheme.colorScheme.surface)
            ) {
                options.forEachIndexed { i, option ->
                    MxRadio(selected = i == selectedIndex, onClick = { onSelect(i); open = false }, label = option)
                }
            }
        }
    }
}

/**
 * Text field with a label that moves up and a border that lights on focus. One text node,
 * no nested measure passes, so typing stays cheap on a weak phone.
 */
@Composable
fun MxTextField(
    value: String,
    onValueChange: (String) -> Unit,
    label: String,
    enabled: Boolean = true,
    imeAction: ImeAction = ImeAction.Done,
    modifier: Modifier = Modifier
) {
    val reduce = reduceMotion()
    var focused by remember { mutableStateOf(false) }
    val floated = focused || value.isNotEmpty()
    val border by animateColorAsState(
        targetValue = if (focused) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outline,
        animationSpec = Mx.tween(Mx.feedback, reduce),
        label = "fieldBorder"
    )
    val labelScale by animateFloatAsState(
        targetValue = if (floated) 0.78f else 1f,
        animationSpec = Mx.tween(Mx.feedback, reduce),
        label = "labelScale"
    )
    val labelShift by animateDpAsState(
        targetValue = if (floated) (-10).dp else 0.dp,
        animationSpec = Mx.tween(Mx.feedback, reduce),
        label = "labelShift"
    )
    Box(
        modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .border(1.5.dp, border, RoundedCornerShape(12.dp))
            .padding(horizontal = 12.dp, vertical = 10.dp)
    ) {
        Column {
            Text(
                text = label,
                fontSize = 13.sp,
                color = if (focused) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier
                    .offset(y = labelShift)
                    .graphicsLayer { scaleX = labelScale; scaleY = labelScale; transformOrigin = androidx.compose.ui.graphics.TransformOrigin(0f, 0f) }
            )
            BasicTextField(
                value = value,
                onValueChange = onValueChange,
                enabled = enabled,
                singleLine = true,
                textStyle = TextStyle(fontSize = 15.sp, color = MaterialTheme.colorScheme.onSurface),
                keyboardOptions = KeyboardOptions(imeAction = imeAction),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 4.dp)
                    .onFocusChanged { focused = it.isFocused }
            )
        }
    }
}
