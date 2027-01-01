package com.techdiscoveryhub.ui.screens.home

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class CategorySummary(
    val category: DiscoveryCategory,
    val count: Int
)

data class HomeUiState(
    val featuredProject: DiscoveryProject? = null,
    val recentProjects: List<DiscoveryProject> = emptyList(),
    val categorySummaries: List<CategorySummary> = emptyList(),
    val totalCount: Int = 0,
    val bookmarkedCount: Int = 0,
    val isLoading: Boolean = true
)

class HomeViewModel(
    private val repository: DiscoveryRepository
) : ViewModel() {

    val uiState: StateFlow<HomeUiState> = repository.observeAllDiscoveries()
        .map { projects ->
            val featured = projects.firstOrNull { it.isFeatured } ?: projects.firstOrNull()
            val recent = projects
                .filter { it.id != featured?.id }
                .take(4)
            val countsByCategory = projects.groupingBy { it.category }.eachCount()

            HomeUiState(
                featuredProject = featured,
                recentProjects = recent,
                categorySummaries = DiscoveryCategory.entries.map { category ->
                    CategorySummary(
                        category = category,
                        count = countsByCategory[category] ?: 0
                    )
                },
                totalCount = projects.size,
                bookmarkedCount = projects.count { it.isBookmarked },
                isLoading = false
            )
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = HomeUiState()
        )

    fun toggleBookmark(project: DiscoveryProject) {
        viewModelScope.launch {
            repository.toggleBookmark(project.id, !project.isBookmarked)
        }
    }

    companion object {
        fun factory(repository: DiscoveryRepository): ViewModelProvider.Factory =
            object : ViewModelProvider.Factory {
                @Suppress("UNCHECKED_CAST")
                override fun <T : ViewModel> create(modelClass: Class<T>): T =
                    HomeViewModel(repository) as T
            }
    }
}
