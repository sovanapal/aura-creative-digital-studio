package com.techdiscoveryhub.data.repository

import com.techdiscoveryhub.data.local.DiscoveryDao
import com.techdiscoveryhub.data.local.SeedData
import com.techdiscoveryhub.data.local.toDomain
import com.techdiscoveryhub.data.local.toEntity
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

class OfflineDiscoveryRepository(
    private val dao: DiscoveryDao
) : DiscoveryRepository {
    override fun observeAllDiscoveries(): Flow<List<DiscoveryProject>> =
        dao.observeAll().map { entities -> entities.map { it.toDomain() } }

    override fun observeBookmarkedDiscoveries(): Flow<List<DiscoveryProject>> =
        dao.observeBookmarked().map { entities -> entities.map { it.toDomain() } }

    override fun observeDiscoveryById(id: String): Flow<DiscoveryProject?> =
        dao.observeById(id).map { it?.toDomain() }

    override suspend fun getDiscoveryById(id: String): DiscoveryProject? =
        dao.getById(id)?.toDomain()

    override suspend fun upsertDiscovery(project: DiscoveryProject) {
        dao.upsert(project.toEntity())
    }

    override suspend fun toggleBookmark(id: String, bookmarked: Boolean) {
        dao.updateBookmark(id, bookmarked)
    }

    override suspend fun deleteDiscovery(id: String) {
        dao.deleteById(id)
    }

    override suspend fun restoreSampleData() {
        dao.deleteAll()
        dao.upsertAll(SeedData.sampleProjects().map { it.toEntity() })
    }
}
