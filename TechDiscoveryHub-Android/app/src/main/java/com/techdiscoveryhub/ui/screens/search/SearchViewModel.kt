package com.techdiscoveryhub.ui.screens.search

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.model.SortOrder
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import com.techdiscoveryhub.domain.usecase.FilterDiscoveriesUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class SearchUiState(
    val query: String = "",
    val selectedCategory: DiscoveryCategory? = null,
    val sortOrder: SortOrder = SortOrder.NEWEST,
    val results: List<DiscoveryProject> = emptyList(),
    val selectedProjectId: String? = null,
    val totalCount: Int = 0
)

class SearchViewModel(
    private val repository: DiscoveryRepository,
    private val filterUseCase: FilterDiscoveriesUseCase,
    initialCategory: DiscoveryCategory? = null
) : ViewModel() {

    private val query = MutableStateFlow("")
    private val selectedCategory = MutableStateFlow(initialCategory)
    private val sortOrder = MutableStateFlow(SortOrder.NEWEST)
    private val selectedProjectId = MutableStateFlow<String?>(null)

    val uiState: StateFlow<SearchUiState> = combine(
        repository.observeAllDiscoveries(),
        query,
        selectedCategory,
        sortOrder,
        selectedProjectId
    ) { allProjects, q, category, sort, selectedId ->
        val filtered = filterUseCase(
            projects = allProjects,
            query = q,
            selectedCategory = category,
            sortOrder = sort
        )
        SearchUiState(
            query = q,
            selectedCategory = category,
            sortOrder = sort,
            results = filtered,
            selectedProjectId = selectedId ?: filtered.firstOrNull()?.id,
            totalCount = allProjects.size
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = SearchUiState(selectedCategory = initialCategory)
    )

    fun onQueryChange(value: String) {
        query.value = value
    }

    fun onSelectCategory(category: DiscoveryCategory?) {
        selectedCategory.value = category
    }

    fun onSelectSort(order: SortOrder) {
        sortOrder.value = order
    }

    fun onSelectProject(projectId: String) {
        selectedProjectId.value = projectId
    }

    fun clearFilters() {
        query.value = ""
        selectedCategory.value = null
    }

    fun toggleBookmark(project: DiscoveryProject) {
        viewModelScope.launch {
            repository.toggleBookmark(project.id, !project.isBookmarked)
        }
    }

    companion object {
        fun factory(
            repository: DiscoveryRepository,
            filterUseCase: FilterDiscoveriesUseCase,
            initialCategory: DiscoveryCategory? = null
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T =
                SearchViewModel(repository, filterUseCase, initialCategory) as T
        }
    }
}
