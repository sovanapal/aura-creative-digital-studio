package com.techdiscoveryhub.domain.model

data class DiscoveryProject(
    val id: String,
    val title: String,
    val tagline: String,
    val category: DiscoveryCategory,
    val description: String,
    val maintainer: String,
    val license: String,
    val repositoryUrl: String,
    val websiteUrl: String,
    val techStack: List<String>,
    val highlights: List<String>,
    val isBookmarked: Boolean,
    val isFeatured: Boolean = false,
    val isUserCreated: Boolean = false,
    val createdAtEpochMillis: Long,
    val updatedAtEpochMillis: Long
)
