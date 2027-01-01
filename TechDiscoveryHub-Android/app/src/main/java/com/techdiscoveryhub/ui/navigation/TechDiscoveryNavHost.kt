package com.techdiscoveryhub.ui.navigation

import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.BookmarkBorder
import androidx.compose.material.icons.outlined.GridView
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.GridView
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.windowsizeclass.WindowWidthSizeClass
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavDestination
import androidx.navigation.NavDestination.Companion.hasRoute
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.toRoute
import com.techdiscoveryhub.di.AppContainer
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.ui.screens.bookmarks.BookmarksScreen
import com.techdiscoveryhub.ui.screens.bookmarks.BookmarksViewModel
import com.techdiscoveryhub.ui.screens.categories.CategoriesScreen
import com.techdiscoveryhub.ui.screens.categories.CategoriesViewModel
import com.techdiscoveryhub.ui.screens.detail.ProjectDetailScreen
import com.techdiscoveryhub.ui.screens.detail.ProjectDetailViewModel
import com.techdiscoveryhub.ui.screens.editor.DiscoveryEditorScreen
import com.techdiscoveryhub.ui.screens.editor.DiscoveryEditorViewModel
import com.techdiscoveryhub.ui.screens.home.HomeScreen
import com.techdiscoveryhub.ui.screens.home.HomeViewModel
import com.techdiscoveryhub.ui.screens.search.SearchScreen
import com.techdiscoveryhub.ui.screens.search.SearchViewModel
import com.techdiscoveryhub.ui.screens.settings.SettingsScreen
import com.techdiscoveryhub.ui.screens.settings.SettingsViewModel
import kotlinx.coroutines.launch

private data class TopLevelDestination(
    val label: String,
    val route: Any,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector,
    val matches: (NavDestination?) -> Boolean
)

@Composable
fun TechDiscoveryNavHost(
    appContainer: AppContainer,
    widthSizeClass: WindowWidthSizeClass
) {
    val navController = rememberNavController()
    val backStackEntry by navController.currentBackStackEntryAsState()
    val currentDestination = backStackEntry?.destination
    val scope = rememberCoroutineScope()

    val useNavRail = widthSizeClass != WindowWidthSizeClass.Compact
    val isExpanded = widthSizeClass == WindowWidthSizeClass.Expanded

    val topLevelDestinations = listOf(
        TopLevelDestination(
            label = "Home",
            route = HomeRoute,
            selectedIcon = Icons.Rounded.Home,
            unselectedIcon = Icons.Outlined.Home,
            matches = { it?.hasRoute<HomeRoute>() == true }
        ),
        TopLevelDestination(
            label = "Categories",
            route = CategoriesRoute,
            selectedIcon = Icons.Rounded.GridView,
            unselectedIcon = Icons.Outlined.GridView,
            matches = { it?.hasRoute<CategoriesRoute>() == true }
        ),
        TopLevelDestination(
            label = "Search",
            route = SearchRoute(),
            selectedIcon = Icons.Rounded.Search,
            unselectedIcon = Icons.Outlined.Search,
            matches = { it?.hasRoute<SearchRoute>() == true }
        ),
        TopLevelDestination(
            label = "Bookmarks",
            route = BookmarksRoute,
            selectedIcon = Icons.Rounded.Bookmark,
            unselectedIcon = Icons.Outlined.BookmarkBorder,
            matches = { it?.hasRoute<BookmarksRoute>() == true }
        ),
        TopLevelDestination(
            label = "Settings",
            route = SettingsRoute,
            selectedIcon = Icons.Rounded.Settings,
            unselectedIcon = Icons.Outlined.Settings,
            matches = { it?.hasRoute<SettingsRoute>() == true }
        )
    )

    val showTopLevelChrome = topLevelDestinations.any { it.matches(currentDestination) }

    fun navigateTopLevel(route: Any) {
        navController.navigate(route) {
            popUpTo(navController.graph.findStartDestination().id) {
                saveState = true
            }
            launchSingleTop = true
            restoreState = true
        }
    }

    Row(modifier = Modifier.fillMaxSize()) {
        if (useNavRail && showTopLevelChrome) {
            NavigationRail(
                containerColor = MaterialTheme.colorScheme.surfaceContainerLow
            ) {
                topLevelDestinations.forEach { dest ->
                    val selected = dest.matches(currentDestination)
                    NavigationRailItem(
                        selected = selected,
                        onClick = { navigateTopLevel(dest.route) },
                        icon = {
                            Icon(
                                imageVector = if (selected) dest.selectedIcon else dest.unselectedIcon,
                                contentDescription = dest.label
                            )
                        },
                        label = { Text(dest.label) }
                    )
                }
            }
        }

        Scaffold(
            modifier = Modifier.weight(1f),
            containerColor = MaterialTheme.colorScheme.background,
            bottomBar = {
                if (!useNavRail && showTopLevelChrome) {
                    NavigationBar(
                        containerColor = MaterialTheme.colorScheme.surfaceContainerLow
                    ) {
                        topLevelDestinations.forEach { dest ->
                            val selected = dest.matches(currentDestination)
                            NavigationBarItem(
                                selected = selected,
                                onClick = { navigateTopLevel(dest.route) },
                                icon = {
                                    Icon(
                                        imageVector = if (selected) dest.selectedIcon else dest.unselectedIcon,
                                        contentDescription = dest.label
                                    )
                                },
                                label = { Text(dest.label) }
                            )
                        }
                    }
                }
            }
        ) { innerPadding ->
            NavHost(
                navController = navController,
                startDestination = HomeRoute,
                modifier = Modifier.padding(innerPadding)
            ) {
                composable<HomeRoute> {
                    val vm: HomeViewModel = viewModel(
                        factory = HomeViewModel.factory(appContainer.discoveryRepository)
                    )
                    val state by vm.uiState.collectAsStateWithLifecycle()

                    HomeScreen(
                        uiState = state,
                        onOpenProject = { id -> navController.navigate(ProjectDetailRoute(id)) },
                        onOpenCategory = { category ->
                            navController.navigate(SearchRoute(initialCategory = category.name))
                        },
                        onOpenExplore = { navigateTopLevel(CategoriesRoute) },
                        onAddDiscovery = { navController.navigate(DiscoveryEditorRoute()) },
                        onToggleBookmark = vm::toggleBookmark,
                        isExpanded = isExpanded
                    )
                }

                composable<CategoriesRoute> {
                    val vm: CategoriesViewModel = viewModel(
                        factory = CategoriesViewModel.factory(appContainer.discoveryRepository)
                    )
                    val state by vm.uiState.collectAsStateWithLifecycle()

                    CategoriesScreen(
                        uiState = state,
                        onSelectCategory = { category ->
                            navController.navigate(SearchRoute(initialCategory = category.name))
                        },
                        onOpenProject = { id -> navController.navigate(ProjectDetailRoute(id)) }
                    )
                }

                composable<SearchRoute> { entry ->
                    val args = entry.toRoute<SearchRoute>()
                    val initialCategory = args.initialCategory?.let {
                        DiscoveryCategory.fromStorageKey(it)
                    }
                    val vm: SearchViewModel = viewModel(
                        factory = SearchViewModel.factory(
                            repository = appContainer.discoveryRepository,
                            filterUseCase = appContainer.filterDiscoveriesUseCase,
                            initialCategory = initialCategory
                        )
                    )
                    val state by vm.uiState.collectAsStateWithLifecycle()

                    SearchScreen(
                        uiState = state,
                        onQueryChange = vm::onQueryChange,
                        onSelectCategory = vm::onSelectCategory,
                        onSelectSort = vm::onSelectSort,
                        onClearFilters = vm::clearFilters,
                        onOpenProject = { id ->
                            if (isExpanded) {
                                vm.onSelectProject(id)
                            } else {
                                navController.navigate(ProjectDetailRoute(id))
                            }
                        },
                        onAddDiscovery = { navController.navigate(DiscoveryEditorRoute()) },
                        onEditDiscovery = { id -> navController.navigate(DiscoveryEditorRoute(id)) },
                        onDeleteDiscovery = { id ->
                            scope.launch {
                                appContainer.discoveryRepository.deleteDiscovery(id)
                            }
                        },
                        onToggleBookmark = vm::toggleBookmark,
                        isExpanded = isExpanded
                    )
                }

                composable<BookmarksRoute> {
                    val vm: BookmarksViewModel = viewModel(
                        factory = BookmarksViewModel.factory(
                            repository = appContainer.discoveryRepository,
                            filterUseCase = appContainer.filterDiscoveriesUseCase
                        )
                    )
                    val state by vm.uiState.collectAsStateWithLifecycle()

                    BookmarksScreen(
                        uiState = state,
                        onSelectCategory = vm::onSelectCategory,
                        onOpenProject = { id -> navController.navigate(ProjectDetailRoute(id)) },
                        onSetBookmarked = vm::setBookmarked,
                        onBrowseExplore = { navigateTopLevel(SearchRoute()) }
                    )
                }

                composable<SettingsRoute> {
                    val vm: SettingsViewModel = viewModel(
                        factory = SettingsViewModel.factory(
                            themePreferences = appContainer.themePreferences,
                            repository = appContainer.discoveryRepository
                        )
                    )
                    val state by vm.uiState.collectAsStateWithLifecycle()

                    SettingsScreen(
                        uiState = state,
                        onSelectTheme = vm::setThemePreference,
                        onRestoreSampleData = vm::restoreSampleData
                    )
                }

                composable<ProjectDetailRoute> { entry ->
                    val args = entry.toRoute<ProjectDetailRoute>()
                    val vm: ProjectDetailViewModel = viewModel(
                        factory = ProjectDetailViewModel.factory(
                            projectId = args.projectId,
                            repository = appContainer.discoveryRepository
                        )
                    )
                    val project by vm.project.collectAsStateWithLifecycle()

                    ProjectDetailScreen(
                        project = project,
                        onBack = { navController.popBackStack() },
                        onToggleBookmark = vm::toggleBookmark,
                        onEdit = {
                            navController.navigate(DiscoveryEditorRoute(args.projectId))
                        },
                        onDelete = {
                            vm.deleteProject { navController.popBackStack() }
                        }
                    )
                }

                composable<DiscoveryEditorRoute> { entry ->
                    val args = entry.toRoute<DiscoveryEditorRoute>()
                    val vm: DiscoveryEditorViewModel = viewModel(
                        factory = DiscoveryEditorViewModel.factory(
                            projectId = args.projectId,
                            repository = appContainer.discoveryRepository,
                            saveDiscoveryUseCase = appContainer.saveDiscoveryUseCase
                        )
                    )
                    val state by vm.uiState.collectAsStateWithLifecycle()

                    DiscoveryEditorScreen(
                        uiState = state,
                        viewModel = vm,
                        onBack = { navController.popBackStack() },
                        onSaved = { _ ->
                            if (args.projectId != null) {
                                navController.popBackStack()
                            } else {
                                navController.navigate(HomeRoute) {
                                    popUpTo(navController.graph.findStartDestination().id) {
                                        inclusive = true
                                    }
                                    launchSingleTop = true
                                }
                            }
                        }
                    )
                }
            }
        }
    }
}
