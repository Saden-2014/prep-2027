package app.prep2027.dahdohy

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import kotlinx.coroutines.launch
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.pointer.pointerInput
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
        enableEdgeToEdge()
        setContent {
            DahdohyTheme {
                App()
            }
        }
    }
}

data class Tab(
    val route: String,
    val labelAr: String,
    val labelEn: String,
    val glyph: String,
    val raised: Boolean = false
)

val TABS = listOf(
    Tab("profile", "حسابي", "Profile", "☺"),
    Tab("exams", "الامتحانات", "Exams", "◈"),
    Tab("home", "الرئيسية", "Home", "⌂", raised = true),
    Tab("study", "المذاكرة", "Study", "✎"),
    Tab("subjects", "المواد", "Subjects", "▤")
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
    var menuOpen by remember { mutableStateOf(false) }
    val showBar = TABS.any { it.route == route } || route == "more"
    val onMenuPage = route == "more" || menuOpen
    val reduceMotionNow = reduceMotion()
    LaunchedEffect(snapshot.quality, snapshot.reduceOverride) {
        MotionPrefs.quality = snapshot.quality
        MotionPrefs.reduceOverride = snapshot.reduceOverride
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0, 0, 0, 0),
        bottomBar = {
            if (showBar) {
                DahdohyBottomBar(
                    tabs = TABS,
                    route = route,
                    arabic = arabic,
                    menuOpen = onMenuPage,
                    onToggleMenu = {
                        if (onMenuPage) {
                            menuOpen = false
                            nav.navigate("home") {
                                popUpTo("home") { inclusive = false }
                                launchSingleTop = true
                            }
                        } else {
                            menuOpen = true
                            nav.navigate("more") { launchSingleTop = true }
                        }
                    },
                    onSelect = { target ->
                        if (route != target) {
                            menuOpen = false
                            nav.navigate(target) {
                                popUpTo("home") { saveState = true }
                                launchSingleTop = true
                                restoreState = true
                            }
                        }
                    }
                )
            }
        }
    ) { pad ->
        Box(
            Modifier
                .fillMaxSize()
                .padding(pad)
                .windowInsetsPadding(WindowInsets.systemBars)
                .imePadding()
                .pointerInput(route) {
                    var total = 0f
                    detectHorizontalDragGestures(
                        onDragStart = { total = 0f },
                        onDragEnd = {
                            if (total < -140f && route != "more") {
                                menuOpen = true
                                nav.navigate("more") { launchSingleTop = true }
                            } else if (total > 140f && route == "more") {
                                menuOpen = false
                                nav.navigate("home") { launchSingleTop = true }
                            }
                            total = 0f
                        },
                        onHorizontalDrag = { _, delta -> total += delta }
                    )
                }
        ) {
            NavHost(
                navController = nav,
                startDestination = "launch",
                enterTransition = {
                    fadeIn(Mx.tween<Float>(Mx.page, reduceMotionNow, Mx.decelerate)) +
                        slideInHorizontally(
                            Mx.tween<androidx.compose.ui.unit.IntOffset>(Mx.page, reduceMotionNow, Mx.decelerate)
                        ) { full -> full / 8 }
                },
                exitTransition = {
                    fadeOut(Mx.tween<Float>(Mx.feedback, reduceMotionNow, Mx.accelerate))
                },
                popEnterTransition = {
                    fadeIn(Mx.tween<Float>(Mx.page, reduceMotionNow, Mx.decelerate))
                },
                popExitTransition = {
                    fadeOut(Mx.tween<Float>(Mx.feedback, reduceMotionNow, Mx.accelerate)) +
                        slideOutHorizontally(
                            Mx.tween<androidx.compose.ui.unit.IntOffset>(Mx.feedback, reduceMotionNow, Mx.accelerate)
                        ) { full -> full / 10 }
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
                composable("more") {
                    MoreScreen(arabic = arabic) { target ->
                        menuOpen = false
                        nav.navigate(target) { launchSingleTop = true }
                    }
                }
                composable("subjects") {
                    SubjectsScreen(
                        snapshot = snapshot,
                        subjects = subjects,
                        arabic = arabic,
                        onSubject = { id -> nav.navigate("subject/$id") }
                    )
                }
                composable("study") {
                    StudyScreen(
                        subjects = subjects,
                        snapshot = snapshot,
                        arabic = arabic,
                        onLesson = { sid, lid -> nav.navigate("lesson/$sid/$lid") }
                    )
                }
                composable("profile") {
                    ProfileScreen(
                        snapshot = snapshot,
                        subjects = subjects,
                        arabic = arabic,
                        onSettings = { nav.navigate("settings") }
                    )
                }
                composable("achievements") {
                    AchievementsScreen(snapshot = snapshot, subjects = subjects, arabic = arabic)
                }
                composable("settings") {
                    SettingsScreen(
                        snapshot = snapshot,
                        arabic = arabic,
                        onQuality = { q -> scope.launch { repo.setQuality(q) } },
                        onReduce = { on -> scope.launch { repo.setReduceMotion(on) } },
                        onReplayTour = { tourStep = 0 }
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
