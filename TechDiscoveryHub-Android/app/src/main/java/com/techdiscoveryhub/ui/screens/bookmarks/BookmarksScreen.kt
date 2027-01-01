package com.techdiscoveryhub.ui.screens.bookmarks

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.BookmarkBorder
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarDuration
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.SnackbarResult
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.ui.components.CategoryFilterRow
import com.techdiscoveryhub.ui.components.DiscoveryCard
import com.techdiscoveryhub.ui.components.EmptyStateView
import kotlinx.coroutines.launch

@Composable
fun BookmarksScreen(
    uiState: BookmarksUiState,
    onSelectCategory: (DiscoveryCategory?) -> Unit,
    onOpenProject: (String) -> Unit,
    onSetBookmarked: (String, Boolean) -> Unit,
    onBrowseExplore: () -> Unit
) {
    val snackbarHostState = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0),
        snackbarHost = { SnackbarHost(snackbarHostState) }
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            Column(modifier = Modifier.padding(horizontal = 20.dp, vertical = 20.dp)) {
                Text(
                    text = "Bookmarks",
                    style = MaterialTheme.typography.headlineLarge,
                    color = MaterialTheme.colorScheme.onBackground
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = "${uiState.totalBookmarks} saved offline for quick reference",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }

            if (uiState.totalBookmarks > 0) {
                CategoryFilterRow(
                    selectedCategory = uiState.selectedCategory,
                    onSelectCategory = onSelectCategory
                )
                Spacer(modifier = Modifier.height(12.dp))
            }

            if (uiState.projects.isEmpty()) {
                EmptyStateView(
                    icon = Icons.Outlined.BookmarkBorder,
                    title = if (uiState.totalBookmarks == 0) {
                        "No bookmarks yet"
                    } else {
                        "Nothing saved in this category"
                    },
                    message = if (uiState.totalBookmarks == 0) {
                        "Save any AI tool, open-source library, or creative project to keep it close."
                    } else {
                        "Choose another filter to view your remaining bookmarked discoveries."
                    },
                    actionLabel = if (uiState.totalBookmarks == 0) "Explore discoveries" else "Show all",
                    onAction = {
                        if (uiState.totalBookmarks == 0) {
                            onBrowseExplore()
                        } else {
                            onSelectCategory(null)
                        }
                    }
                )
            } else {
                LazyColumn(
                    contentPadding = PaddingValues(horizontal = 20.dp, vertical = 8.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    items(uiState.projects, key = { it.id }) { project ->
                        DiscoveryCard(
                            project = project,
                            onClick = { onOpenProject(project.id) },
                            onToggleBookmark = {
                                onSetBookmarked(project.id, false)
                                scope.launch {
                                    val result = snackbarHostState.showSnackbar(
                                        message = "Removed ${project.title} from bookmarks",
                                        actionLabel = "Undo",
                                        duration = SnackbarDuration.Short
                                    )
                                    if (result == SnackbarResult.ActionPerformed) {
                                        onSetBookmarked(project.id, true)
                                    }
                                }
                            }
                        )
                    }
                }
            }
        }
    }
}
