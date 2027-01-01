package com.techdiscoveryhub.data.local

import androidx.room.Dao
import androidx.room.Query
import androidx.room.Upsert
import kotlinx.coroutines.flow.Flow

@Dao
interface DiscoveryDao {
    @Query("SELECT * FROM discoveries ORDER BY updatedAtEpochMillis DESC")
    fun observeAll(): Flow<List<DiscoveryEntity>>

    @Query("SELECT * FROM discoveries WHERE isBookmarked = 1 ORDER BY updatedAtEpochMillis DESC")
    fun observeBookmarked(): Flow<List<DiscoveryEntity>>

    @Query("SELECT * FROM discoveries WHERE id = :id LIMIT 1")
    fun observeById(id: String): Flow<DiscoveryEntity?>

    @Query("SELECT * FROM discoveries WHERE id = :id LIMIT 1")
    suspend fun getById(id: String): DiscoveryEntity?

    @Upsert
    suspend fun upsert(entity: DiscoveryEntity)

    @Upsert
    suspend fun upsertAll(entities: List<DiscoveryEntity>)

    @Query("UPDATE discoveries SET isBookmarked = :bookmarked WHERE id = :id")
    suspend fun updateBookmark(id: String, bookmarked: Boolean)

    @Query("DELETE FROM discoveries WHERE id = :id")
    suspend fun deleteById(id: String)

    @Query("DELETE FROM discoveries")
    suspend fun deleteAll()

    @Query("SELECT COUNT(*) FROM discoveries")
    suspend fun count(): Int
}
