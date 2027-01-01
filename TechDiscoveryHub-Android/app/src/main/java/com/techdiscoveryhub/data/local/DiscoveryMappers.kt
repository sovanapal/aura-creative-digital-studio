package com.techdiscoveryhub.data.local

import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject

private const val HIGHLIGHT_DELIMITER = "\u001F"

fun DiscoveryEntity.toDomain(): DiscoveryProject = DiscoveryProject(
    id = id,
    title = title,
    tagline = tagline,
    category = DiscoveryCategory.fromStorageKey(category),
    description = description,
    maintainer = maintainer,
    license = license,
    repositoryUrl = repositoryUrl,
    websiteUrl = websiteUrl,
    techStack = techStackCsv
        .split(",")
        .map { it.trim() }
        .filter { it.isNotEmpty() },
    highlights = highlightsDelimited
        .split(HIGHLIGHT_DELIMITER)
        .map { it.trim() }
        .filter { it.isNotEmpty() },
    isBookmarked = isBookmarked,
    isFeatured = isFeatured,
    isUserCreated = isUserCreated,
    createdAtEpochMillis = createdAtEpochMillis,
    updatedAtEpochMillis = updatedAtEpochMillis
)

fun DiscoveryProject.toEntity(): DiscoveryEntity = DiscoveryEntity(
    id = id,
    title = title,
    tagline = tagline,
    category = category.name,
    description = description,
    maintainer = maintainer,
    license = license,
    repositoryUrl = repositoryUrl,
    websiteUrl = websiteUrl,
    techStackCsv = techStack.joinToString(", "),
    highlightsDelimited = highlights.joinToString(HIGHLIGHT_DELIMITER),
    isBookmarked = isBookmarked,
    isFeatured = isFeatured,
    isUserCreated = isUserCreated,
    createdAtEpochMillis = createdAtEpochMillis,
    updatedAtEpochMillis = updatedAtEpochMillis
)
