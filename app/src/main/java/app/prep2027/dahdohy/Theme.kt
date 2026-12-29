package app.prep2027.dahdohy

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val Light = lightColorScheme(
    primary = Color(0xFF1685F8),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFEAF3FF),
    onPrimaryContainer = Color(0xFF191B1F),
    background = Color(0xFFF5F6F8),
    onBackground = Color(0xFF191B1F),
    surface = Color.White,
    onSurface = Color(0xFF191B1F),
    surfaceVariant = Color(0xFFEAF3FF),
    onSurfaceVariant = Color(0xFF666B73),
    outline = Color(0xFFE5E8ED),
    error = Color(0xFFD64545)
)

private val Dark = darkColorScheme(
    primary = Color(0xFF55A5FF),
    onPrimary = Color(0xFF04121A),
    primaryContainer = Color(0xFF242B35),
    onPrimaryContainer = Color(0xFFF4F6F8),
    background = Color(0xFF101318),
    onBackground = Color(0xFFF4F6F8),
    surface = Color(0xFF1B2028),
    onSurface = Color(0xFFF4F6F8),
    surfaceVariant = Color(0xFF242B35),
    onSurfaceVariant = Color(0xFFAAB2BE),
    outline = Color(0xFF303945),
    error = Color(0xFFD64545)
)

/** Follows the system light/dark setting; the app keeps its own palette in both. */
@Composable
fun DahdohyTheme(dark: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    val scheme = if (dark) Dark else Light
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = scheme.background.toArgb()
            window.navigationBarColor = scheme.background.toArgb()
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = !dark
        }
    }
    MaterialTheme(colorScheme = scheme, content = content)
}
