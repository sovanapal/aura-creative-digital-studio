package com.techdiscoveryhub.data.local

import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(
    tableName = "discoveries",
    indices = [
        Index(value = ["category"]),
        Index(value = ["isBookmarked"]),
        Index(value = ["updatedAtEpochMillis"])
    ]
)
data class DiscoveryEntity(
    @PrimaryKey val id: String,
    val title: String,
    val tagline: String,
    val category: String,
    val description: String,
    val maintainer: String,
    val license: String,
    val repositoryUrl: String,
    val websiteUrl: String,
    val techStackCsv: String,
    val highlightsDelimited: String,
    val isBookmarked: Boolean,
    val isFeatured: Boolean,
    val isUserCreated: Boolean = false,
    val createdAtEpochMillis: Long,
    val updatedAtEpochMillis: Long
)
