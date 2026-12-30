package com.emirattest.app

import android.graphics.Color
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.emirattest.app.ui.screens.*
import com.emirattest.app.ui.theme.EmirattestTheme
import com.emirattest.app.viewmodel.EmirattestViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        // Sunlit light edge-to-edge system bars: dark readable icons on transparent frosted canvas
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT)
        )
        setContent {
            EmirattestTheme {
                val vm: EmirattestViewModel = viewModel()
                val state by vm.state.collectAsState()
                val nav = rememberNavController()
                val startRoute = if (state.onboarded) "home" else "onboarding"

                NavHost(
                    navController = nav,
                    startDestination = startRoute,
                    enterTransition = { fadeIn(tween(220)) },
                    exitTransition = { fadeOut(tween(180)) }
                ) {
                    composable("onboarding") {
                        OnboardingScreen(
                            arabicMode = state.arabicMode,
                            onStart = {
                                vm.completeOnboarding()
                                nav.navigate("home") {
                                    popUpTo("onboarding") { inclusive = true }
                                }
                            }
                        )
                    }
                    composable("home") {
                        HomeHubScreen(
                            state = state,
                            vm = vm,
                            onOpenChat = { nav.navigate("chat") },
                            onOpenProfile = { nav.navigate("profile") },
                            onOpenSettings = { nav.navigate("settings") },
                            onOpenCall = { nav.navigate("call") }
                        )
                    }
                    composable("chat") {
                        DeskChatScreen(
                            state = state,
                            vm = vm,
                            onBack = { nav.popBackStack() },
                            onOpenCall = { nav.navigate("call") },
                            onJumpVault = {
                                vm.selectHubTab(1)
                                nav.popBackStack("home", inclusive = false)
                            },
                            onOpenProfile = { nav.navigate("profile") }
                        )
                    }
                    composable("profile") {
                        ProfileScreen(
                            state = state,
                            vm = vm,
                            onBack = { nav.popBackStack() },
                            onOpenSettings = { nav.navigate("settings") }
                        )
                    }
                    composable("settings") {
                        SettingsScreen(
                            state = state,
                            vm = vm,
                            onBack = { nav.popBackStack() },
                            onOpenProfile = { nav.navigate("profile") }
                        )
                    }
                    composable("call") {
                        DeskCallScreen(
                            state = state,
                            vm = vm,
                            onBack = { nav.popBackStack() },
                            onOpenChat = { nav.navigate("chat") }
                        )
                    }
                }
            }
        }
    }
}
