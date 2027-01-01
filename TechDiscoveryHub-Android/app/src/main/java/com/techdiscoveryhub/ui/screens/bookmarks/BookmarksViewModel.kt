package com.techdiscoveryhub.ui.screens.bookmarks

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import com.techdiscoveryhub.domain.usecase.FilterDiscoveriesUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class BookmarksUiState(
    val selectedCategory: DiscoveryCategory? = null,
    val projects: List<DiscoveryProject> = emptyList(),
    val totalBookmarks: Int = 0
)

class BookmarksViewModel(
    private val repository: DiscoveryRepository,
    private val filterUseCase: FilterDiscoveriesUseCase
) : ViewModel() {

    private val selectedCategory = MutableStateFlow<DiscoveryCategory?>(null)

    val uiState: StateFlow<BookmarksUiState> = combine(
        repository.observeBookmarkedDiscoveries(),
        selectedCategory
    ) { bookmarked, category ->
        BookmarksUiState(
            selectedCategory = category,
            projects = filterUseCase(
                projects = bookmarked,
                query = "",
                selectedCategory = category,
                onlyBookmarked = true
            ),
            totalBookmarks = bookmarked.size
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = BookmarksUiState()
    )

    fun onSelectCategory(category: DiscoveryCategory?) {
        selectedCategory.value = category
    }

    fun setBookmarked(id: String, bookmarked: Boolean) {
        viewModelScope.launch {
            repository.toggleBookmark(id, bookmarked)
        }
    }

    companion object {
        fun factory(
            repository: DiscoveryRepository,
            filterUseCase: FilterDiscoveriesUseCase
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T =
                BookmarksViewModel(repository, filterUseCase) as T
        }
    }
}
