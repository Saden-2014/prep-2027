package app.prep2027.dahdohy

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import kotlinx.coroutines.launch
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.sp
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import java.util.Locale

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

private data class Tab(val route: String, val labelAr: String, val labelEn: String, val glyph: String)

private val TABS = listOf(
    Tab("home", "بيتي", "Home", "⌂"),
    Tab("plan", "المخطط", "Planner", "▦"),
    Tab("cards", "الكروت", "Cards", "▤"),
    Tab("exams", "امتحانات", "Exams", "◈")
)

@Composable
private fun App(nav: NavHostController = rememberNavController()) {
    val context = LocalContext.current
    val repo = remember { ProgressRepo(context.applicationContext) }
    val snapshot by repo.state.collectAsState(initial = Snapshot.Empty)
    val subjects = remember { Content.subjects(context) }
    val arabic = Locale.getDefault().language.startsWith("ar")
    val scope = rememberCoroutineScope()
    val mode by produceState<String?>(initialValue = null) { value = repo.onboardingMode() }
    var tourStep by remember { mutableStateOf(-1) }
    val backStack by nav.currentBackStackEntryAsState()
    val route = backStack?.destination?.route
    val showBar = TABS.any { it.route == route }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        bottomBar = {
            if (showBar) {
                NavigationBar(containerColor = MaterialTheme.colorScheme.surface) {
                    TABS.forEach { tab ->
                        NavigationBarItem(
                            selected = route == tab.route,
                            onClick = {
                                if (route != tab.route) {
                                    nav.navigate(tab.route) {
                                        popUpTo("home")
                                        launchSingleTop = true
                                    }
                                }
                            },
                            icon = { Text(tab.glyph, fontSize = 17.sp) },
                            label = { Text(if (arabic) tab.labelAr else tab.labelEn, fontSize = 11.sp) }
                        )
                    }
                }
            }
        }
    ) { pad ->
        Box(Modifier.fillMaxSize().padding(pad)) {
            NavHost(
                navController = nav,
                startDestination = "launch",
                enterTransition = {
                    fadeIn(tween(220)) + slideInHorizontally(tween(260)) { full -> full / 8 }
                },
                exitTransition = { fadeOut(tween(160)) },
                popEnterTransition = { fadeIn(tween(200)) },
                popExitTransition = {
                    fadeOut(tween(160)) + slideOutHorizontally(tween(220)) { full -> full / 10 }
                }
            ) {
                composable("launch") {
                    CinematicLaunch(onReady = {
                        val next = when {
                            mode == null -> "welcome"
                            snapshot.age == null -> "age"
                            else -> "home"
                        }
                        nav.navigate(next) { popUpTo("launch") { inclusive = true } }
                    })
                }
                composable("welcome") {
                    WelcomeScreen(
                        onHelp = {
                            scope.launch { repo.setOnboarding("help") }
                            nav.navigate("age") { popUpTo("welcome") { inclusive = true } }
                            tourStep = 0
                        },
                        onAlone = {
                            scope.launch { repo.setOnboarding("alone") }
                            nav.navigate("age") { popUpTo("welcome") { inclusive = true } }
                        }
                    )
                }
                composable("age") {
                    AgeScreen(arabic = arabic, onDone = { picked ->
                        scope.launch { repo.setAge(picked) }
                        nav.navigate("home") { popUpTo("age") { inclusive = true } }
                    })
                }
                composable("home") {
                    HomeScreen(
                        snapshot = snapshot,
                        subjects = subjects,
                        onSubject = { id -> nav.navigate("subject/$id") },
                        onNavigate = { route -> if (TABS.any { it.route == route }) nav.navigate(route) { launchSingleTop = true } },
                        onHelp = { tourStep = 0 },
                        avatar = MascotStages.forAge(snapshot.age ?: 12)
                    )
                }
                composable("plan") {
                    PlannerScreen(subjects = subjects, snapshot = snapshot, arabic = arabic)
                }
                composable("cards") {
                    CardsScreen(subjects = subjects, snapshot = snapshot, repo = repo, arabic = arabic)
                }
                composable("exams") {
                    ExamsScreen(subjects = subjects, arabic = arabic)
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
                    val subject = subjects.firstOrNull { it.id == sid }
                    val lesson = subject?.units?.flatMap { it.lessons }?.firstOrNull { it.id == lid }
                    if (subject != null && lesson != null) {
                        LessonScreen(
                            lesson = lesson,
                            subject = subject,
                            arabic = arabic,
                            snapshot = snapshot,
                            repo = repo,
                            onBack = { nav.popBackStack() }
                        )
                    }
                }
            }
            if (tourStep in 0..(TOUR.size - 1)) {
                Box(Modifier.fillMaxSize()) {
                    TourOverlay(
                        step = tourStep,
                        arabic = arabic,
                        onNext = {
                            if (tourStep >= TOUR.lastIndex) {
                                tourStep = -1
                            } else {
                                tourStep += 1
                                val r = TOUR[tourStep].route
                                nav.navigate(r) { launchSingleTop = true }
                            }
                        },
                        onPrev = {
                            if (tourStep > 0) {
                                tourStep -= 1
                                nav.navigate(TOUR[tourStep].route) { launchSingleTop = true }
                            }
                        },
                        onSkip = { tourStep = -1 }
                    )
                }
            }
        }
    }
}
