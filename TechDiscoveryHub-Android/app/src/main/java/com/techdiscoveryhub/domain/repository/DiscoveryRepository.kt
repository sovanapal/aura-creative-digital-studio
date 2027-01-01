package com.techdiscoveryhub.domain.repository

import com.techdiscoveryhub.domain.model.DiscoveryProject
import kotlinx.coroutines.flow.Flow

interface DiscoveryRepository {
    fun observeAllDiscoveries(): Flow<List<DiscoveryProject>>
    fun observeBookmarkedDiscoveries(): Flow<List<DiscoveryProject>>
    fun observeDiscoveryById(id: String): Flow<DiscoveryProject?>
    suspend fun getDiscoveryById(id: String): DiscoveryProject?
    suspend fun upsertDiscovery(project: DiscoveryProject)
    suspend fun toggleBookmark(id: String, bookmarked: Boolean)
    suspend fun deleteDiscovery(id: String)
    suspend fun restoreSampleData()
}
