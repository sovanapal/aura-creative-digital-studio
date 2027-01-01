package com.techdiscoveryhub.ui.screens.search

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.SearchOff
import androidx.compose.material.icons.rounded.Sort
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.VerticalDivider
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.model.SortOrder
import com.techdiscoveryhub.ui.components.CategoryFilterRow
import com.techdiscoveryhub.ui.components.DiscoveryCard
import com.techdiscoveryhub.ui.components.EmptyStateView
import com.techdiscoveryhub.ui.components.SearchBarField
import com.techdiscoveryhub.ui.screens.detail.ProjectDetailContent

@Composable
fun SearchScreen(
    uiState: SearchUiState,
    onQueryChange: (String) -> Unit,
    onSelectCategory: (DiscoveryCategory?) -> Unit,
    onSelectSort: (SortOrder) -> Unit,
    onClearFilters: () -> Unit,
    onOpenProject: (String) -> Unit,
    onAddDiscovery: () -> Unit,
    onEditDiscovery: (String) -> Unit,
    onDeleteDiscovery: (String) -> Unit,
    onToggleBookmark: (DiscoveryProject) -> Unit,
    isExpanded: Boolean
) {
    var sortMenuExpanded by remember { mutableStateOf(false) }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0),
        floatingActionButton = {
            FloatingActionButton(
                onClick = onAddDiscovery,
                containerColor = MaterialTheme.colorScheme.primary,
                contentColor = MaterialTheme.colorScheme.onPrimary
            ) {
                Icon(Icons.Rounded.Add, contentDescription = "Add discovery")
            }
        }
    ) { innerPadding ->
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            Column(
                modifier = Modifier
                    .weight(if (isExpanded) 0.48f else 1f)
                    .fillMaxHeight()
            ) {
                Column(
                    modifier = Modifier.padding(
                        start = 20.dp,
                        end = 20.dp,
                        top = 20.dp,
                        bottom = 12.dp
                    )
                ) {
                    Text(
                        text = "Search discoveries",
                        style = MaterialTheme.typography.headlineLarge,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Spacer(modifier = Modifier.height(12.dp))
                    SearchBarField(
                        query = uiState.query,
                        onQueryChange = onQueryChange,
                        placeholder = "Search projects, stacks, or maintainers"
                    )
                }

                CategoryFilterRow(
                    selectedCategory = uiState.selectedCategory,
                    onSelectCategory = onSelectCategory
                )

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp, vertical = 8.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "${uiState.results.size} of ${uiState.totalCount} discoveries",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )

                    Box {
                        TextButton(onClick = { sortMenuExpanded = true }) {
                            Icon(
                                imageVector = Icons.Rounded.Sort,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.primary
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(uiState.sortOrder.label)
                        }

                        DropdownMenu(
                            expanded = sortMenuExpanded,
                            onDismissRequest = { sortMenuExpanded = false }
                        ) {
                            SortOrder.entries.forEach { order ->
                                DropdownMenuItem(
                                    text = { Text(order.label) },
                                    onClick = {
                                        onSelectSort(order)
                                        sortMenuExpanded = false
                                    }
                                )
                            }
                        }
                    }
                }

                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)

                if (uiState.results.isEmpty()) {
                    EmptyStateView(
                        icon = Icons.Rounded.SearchOff,
                        title = "No matching discoveries",
                        message = "Try a different keyword or reset the active category filter.",
                        actionLabel = "Reset filters",
                        onAction = onClearFilters
                    )
                } else {
                    LazyColumn(
                        contentPadding = PaddingValues(
                            start = 20.dp,
                            end = 20.dp,
                            top = 16.dp,
                            bottom = 96.dp
                        ),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        items(uiState.results, key = { it.id }) { project ->
                            DiscoveryCard(
                                project = project,
                                isSelected = isExpanded && project.id == uiState.selectedProjectId,
                                onClick = { onOpenProject(project.id) },
                                onToggleBookmark = { onToggleBookmark(project) }
                            )
                        }
                    }
                }
            }

            if (isExpanded) {
                VerticalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                val selected = uiState.results.firstOrNull { it.id == uiState.selectedProjectId }
                Box(
                    modifier = Modifier
                        .weight(0.52f)
                        .fillMaxHeight()
                ) {
                    if (selected != null) {
                        ProjectDetailContent(
                            project = selected,
                            onToggleBookmark = { onToggleBookmark(selected) },
                            onEdit = { onEditDiscovery(selected.id) },
                            onDelete = { onDeleteDiscovery(selected.id) }
                        )
                    } else {
                        EmptyStateView(
                            icon = Icons.Rounded.SearchOff,
                            title = "Select a discovery",
                            message = "Choose a project from the list to inspect its details, highlights, and links."
                        )
                    }
                }
            }
        }
    }
}
