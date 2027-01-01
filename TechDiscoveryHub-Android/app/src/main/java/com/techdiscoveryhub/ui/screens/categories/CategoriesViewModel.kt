package com.techdiscoveryhub.ui.screens.categories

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

data class CategoryCollection(
    val category: DiscoveryCategory,
    val projects: List<DiscoveryProject>
)

data class CategoriesUiState(
    val collections: List<CategoryCollection> = emptyList(),
    val totalProjects: Int = 0
)

class CategoriesViewModel(
    repository: DiscoveryRepository
) : ViewModel() {

    val uiState: StateFlow<CategoriesUiState> = repository.observeAllDiscoveries()
        .map { projects ->
            val grouped = projects.groupBy { it.category }
            CategoriesUiState(
                collections = DiscoveryCategory.entries.map { category ->
                    CategoryCollection(
                        category = category,
                        projects = grouped[category].orEmpty()
                    )
                },
                totalProjects = projects.size
            )
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = CategoriesUiState()
        )

    companion object {
        fun factory(repository: DiscoveryRepository): ViewModelProvider.Factory =
            object : ViewModelProvider.Factory {
                @Suppress("UNCHECKED_CAST")
                override fun <T : ViewModel> create(modelClass: Class<T>): T =
                    CategoriesViewModel(repository) as T
            }
    }
}
