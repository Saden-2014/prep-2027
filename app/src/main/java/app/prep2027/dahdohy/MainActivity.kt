package app.prep2027.dahdohy

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalContext
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            DahdohyTheme {
                App()
            }
        }
    }
}

@Composable
private fun App(nav: NavHostController = rememberNavController()) {
    val context = LocalContext.current
    val repo = remember { ProgressRepo(context.applicationContext) }
    val snapshot by repo.state.collectAsState(initial = Snapshot.Empty)
    NavHost(navController = nav, startDestination = "launch") {
        composable("launch") {
            LaunchScreen(onDone = {
                nav.navigate("welcome") { popUpTo("launch") { inclusive = true } }
            })
        }
        composable("welcome") {
            WelcomeScreen(
                onHelp = { nav.navigate("home") { popUpTo("welcome") { inclusive = true } } },
                onAlone = { nav.navigate("home") { popUpTo("welcome") { inclusive = true } } }
            )
        }
        composable("home") {
            HomeScreen(snapshot = snapshot, onSubject = { id -> nav.navigate("subject/$id") })
        }
        composable("subject/{id}") { entry ->
            val sid = entry.arguments?.getString("id") ?: ""
            SubjectScreen(
                id = sid,
                onBack = { nav.popBackStack() },
                onLesson = { subjectId, lessonId -> nav.navigate("lesson/$subjectId/$lessonId") }
            )
        }
        composable("lesson/{sid}/{lid}") { entry ->
            val sid = entry.arguments?.getString("sid") ?: ""
            val lid = entry.arguments?.getString("lid") ?: ""
            val subjects = Content.subjects(context)
            val subject = subjects.firstOrNull { it.id == sid }
            val lesson = subject?.units?.flatMap { it.lessons }?.firstOrNull { it.id == lid }
            if (subject != null && lesson != null) {
                LessonScreen(
                    lesson = lesson,
                    subject = subject,
                    arabic = java.util.Locale.getDefault().language.startsWith("ar"),
                    snapshot = snapshot,
                    repo = repo,
                    onBack = { nav.popBackStack() }
                )
            }
        }
    }
}
