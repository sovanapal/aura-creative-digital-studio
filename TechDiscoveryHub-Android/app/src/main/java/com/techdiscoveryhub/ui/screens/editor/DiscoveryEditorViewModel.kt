package com.techdiscoveryhub.ui.screens.editor

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryInput
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryResult
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class DiscoveryEditorUiState(
    val isEditing: Boolean = false,
    val title: String = "",
    val tagline: String = "",
    val category: DiscoveryCategory = DiscoveryCategory.AI_GENERATIVE,
    val description: String = "",
    val maintainer: String = "",
    val license: String = "MIT",
    val repositoryUrl: String = "",
    val websiteUrl: String = "",
    val techStackRaw: String = "",
    val highlightsRaw: String = "",
    val isBookmarked: Boolean = false,
    val isFeatured: Boolean = false,
    val isUserCreated: Boolean = true,
    val existingCreatedAtEpochMillis: Long? = null,
    val fieldErrors: Map<String, String> = emptyMap(),
    val isSaving: Boolean = false
)

class DiscoveryEditorViewModel(
    private val projectId: String?,
    private val repository: DiscoveryRepository,
    private val saveDiscoveryUseCase: SaveDiscoveryUseCase
) : ViewModel() {

    private val _uiState = MutableStateFlow(DiscoveryEditorUiState(isEditing = projectId != null))
    val uiState: StateFlow<DiscoveryEditorUiState> = _uiState.asStateFlow()

    init {
        if (projectId != null) {
            viewModelScope.launch {
                repository.getDiscoveryById(projectId)?.let { existing ->
                    _uiState.update {
                        it.copy(
                            isEditing = true,
                            title = existing.title,
                            tagline = existing.tagline,
                            category = existing.category,
                            description = existing.description,
                            maintainer = existing.maintainer,
                            license = existing.license,
                            repositoryUrl = existing.repositoryUrl,
                            websiteUrl = existing.websiteUrl,
                            techStackRaw = existing.techStack.joinToString(", "),
                            highlightsRaw = existing.highlights.joinToString("\n"),
                            isBookmarked = existing.isBookmarked,
                            isFeatured = existing.isFeatured,
                            isUserCreated = existing.isUserCreated,
                            existingCreatedAtEpochMillis = existing.createdAtEpochMillis
                        )
                    }
                }
            }
        }
    }

    fun updateTitle(value: String) = _uiState.update {
        it.copy(title = value, fieldErrors = it.fieldErrors - "title")
    }

    fun updateTagline(value: String) = _uiState.update {
        it.copy(tagline = value, fieldErrors = it.fieldErrors - "tagline")
    }

    fun updateCategory(value: DiscoveryCategory) = _uiState.update {
        it.copy(category = value)
    }

    fun updateDescription(value: String) = _uiState.update {
        it.copy(description = value, fieldErrors = it.fieldErrors - "description")
    }

    fun updateMaintainer(value: String) = _uiState.update { it.copy(maintainer = value) }
    fun updateLicense(value: String) = _uiState.update { it.copy(license = value) }
    fun updateRepositoryUrl(value: String) = _uiState.update {
        it.copy(repositoryUrl = value, fieldErrors = it.fieldErrors - "repositoryUrl")
    }

    fun updateWebsiteUrl(value: String) = _uiState.update {
        it.copy(websiteUrl = value, fieldErrors = it.fieldErrors - "websiteUrl")
    }

    fun updateTechStack(value: String) = _uiState.update { it.copy(techStackRaw = value) }
    fun updateHighlights(value: String) = _uiState.update { it.copy(highlightsRaw = value) }
    fun updateBookmarked(value: Boolean) = _uiState.update { it.copy(isBookmarked = value) }

    fun save(onSaved: (String) -> Unit) {
        val current = _uiState.value
        _uiState.update { it.copy(isSaving = true) }

        viewModelScope.launch {
            val result = saveDiscoveryUseCase(
                SaveDiscoveryInput(
                    existingId = projectId,
                    title = current.title,
                    tagline = current.tagline,
                    category = current.category,
                    description = current.description,
                    maintainer = current.maintainer,
                    license = current.license,
                    repositoryUrl = current.repositoryUrl,
                    websiteUrl = current.websiteUrl,
                    techStackRaw = current.techStackRaw,
                    highlightsRaw = current.highlightsRaw,
                    isBookmarked = current.isBookmarked,
                    isFeatured = current.isFeatured,
                    isUserCreated = current.isUserCreated,
                    existingCreatedAtEpochMillis = current.existingCreatedAtEpochMillis
                )
            )

            when (result) {
                is SaveDiscoveryResult.Success -> {
                    _uiState.update { it.copy(isSaving = false, fieldErrors = emptyMap()) }
                    onSaved(result.project.id)
                }

                is SaveDiscoveryResult.ValidationError -> {
                    _uiState.update {
                        it.copy(isSaving = false, fieldErrors = result.fieldErrors)
                    }
                }
            }
        }
    }

    companion object {
        fun factory(
            projectId: String?,
            repository: DiscoveryRepository,
            saveDiscoveryUseCase: SaveDiscoveryUseCase
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T =
                DiscoveryEditorViewModel(projectId, repository, saveDiscoveryUseCase) as T
        }
    }
}
