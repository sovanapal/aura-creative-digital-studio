package com.techdiscoveryhub.di

import android.content.Context
import com.techdiscoveryhub.data.local.TechDiscoveryDatabase
import com.techdiscoveryhub.data.local.ThemePreferencesDataStore
import com.techdiscoveryhub.data.repository.OfflineDiscoveryRepository
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import com.techdiscoveryhub.domain.usecase.FilterDiscoveriesUseCase
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryUseCase

class AppContainer(context: Context) {
    private val database: TechDiscoveryDatabase by lazy {
        TechDiscoveryDatabase.getInstance(context)
    }

    val themePreferences: ThemePreferencesDataStore by lazy {
        ThemePreferencesDataStore(context)
    }

    val discoveryRepository: DiscoveryRepository by lazy {
        OfflineDiscoveryRepository(database.discoveryDao())
    }

    val filterDiscoveriesUseCase: FilterDiscoveriesUseCase by lazy {
        FilterDiscoveriesUseCase()
    }

    val saveDiscoveryUseCase: SaveDiscoveryUseCase by lazy {
        SaveDiscoveryUseCase(discoveryRepository)
    }
}
