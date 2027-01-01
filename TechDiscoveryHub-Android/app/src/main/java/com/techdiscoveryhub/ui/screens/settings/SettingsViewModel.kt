package com.techdiscoveryhub.ui.screens.settings

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.techdiscoveryhub.data.local.ThemePreferencesDataStore
import com.techdiscoveryhub.domain.model.ThemePreference
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class SettingsUiState(
    val themePreference: ThemePreference = ThemePreference.SYSTEM,
    val totalDiscoveries: Int = 0,
    val bookmarkedCount: Int = 0
)

class SettingsViewModel(
    private val themePreferences: ThemePreferencesDataStore,
    private val repository: DiscoveryRepository
) : ViewModel() {

    val uiState: StateFlow<SettingsUiState> = combine(
        themePreferences.themePreference,
        repository.observeAllDiscoveries()
    ) { preference, projects ->
        SettingsUiState(
            themePreference = preference,
            totalDiscoveries = projects.size,
            bookmarkedCount = projects.count { it.isBookmarked }
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = SettingsUiState()
    )

    fun setThemePreference(preference: ThemePreference) {
        viewModelScope.launch {
            themePreferences.setThemePreference(preference)
        }
    }

    fun restoreSampleData() {
        viewModelScope.launch {
            repository.restoreSampleData()
        }
    }

    companion object {
        fun factory(
            themePreferences: ThemePreferencesDataStore,
            repository: DiscoveryRepository
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T =
                SettingsViewModel(themePreferences, repository) as T
        }
    }
}
