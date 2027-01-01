package com.techdiscoveryhub.data.local

import android.content.Context
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.techdiscoveryhub.domain.model.ThemePreference
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore by preferencesDataStore(name = "tech_discovery_preferences")

class ThemePreferencesDataStore(
    private val context: Context
) {
    private val themeModeKey = stringPreferencesKey("theme_mode")

    val themePreference: Flow<ThemePreference> = context.dataStore.data
        .map { preferences ->
            ThemePreference.fromStorageKey(preferences[themeModeKey])
        }

    suspend fun setThemePreference(preference: ThemePreference) {
        context.dataStore.edit { preferences ->
            preferences[themeModeKey] = preference.name
        }
    }
}
