package app.prep2027.dahdohy

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.runtime.Composable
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
            HomeScreen(onSubject = { id -> nav.navigate("subject/$id") })
        }
        composable("subject/{id}") { entry ->
            SubjectScreen(id = entry.arguments?.getString("id") ?: "", onBack = { nav.popBackStack() })
        }
    }
}
