package com.techdiscoveryhub.ui.screens.detail

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class ProjectDetailViewModel(
    private val projectId: String,
    private val repository: DiscoveryRepository
) : ViewModel() {

    val project: StateFlow<DiscoveryProject?> = repository.observeDiscoveryById(projectId)
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = null
        )

    fun toggleBookmark() {
        val current = project.value ?: return
        viewModelScope.launch {
            repository.toggleBookmark(current.id, !current.isBookmarked)
        }
    }

    fun deleteProject(onDeleted: () -> Unit) {
        viewModelScope.launch {
            repository.deleteDiscovery(projectId)
            onDeleted()
        }
    }

    companion object {
        fun factory(
            projectId: String,
            repository: DiscoveryRepository
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T =
                ProjectDetailViewModel(projectId, repository) as T
        }
    }
}
