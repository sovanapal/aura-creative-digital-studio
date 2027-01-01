package com.techdiscoveryhub.domain.usecase

import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.model.SortOrder

class FilterDiscoveriesUseCase {
    operator fun invoke(
        projects: List<DiscoveryProject>,
        query: String,
        selectedCategory: DiscoveryCategory?,
        sortOrder: SortOrder = SortOrder.NEWEST,
        onlyBookmarked: Boolean = false
    ): List<DiscoveryProject> {
        val normalizedQuery = query.trim().lowercase()

        val filtered = projects.filter { project ->
            val matchesBookmark = !onlyBookmarked || project.isBookmarked
            val matchesCategory = selectedCategory == null || project.category == selectedCategory
            val matchesQuery = normalizedQuery.isEmpty() ||
                project.title.lowercase().contains(normalizedQuery) ||
                project.tagline.lowercase().contains(normalizedQuery) ||
                project.description.lowercase().contains(normalizedQuery) ||
                project.maintainer.lowercase().contains(normalizedQuery) ||
                project.category.displayName.lowercase().contains(normalizedQuery) ||
                project.techStack.any { it.lowercase().contains(normalizedQuery) }

            matchesBookmark && matchesCategory && matchesQuery
        }

        return when (sortOrder) {
            SortOrder.NEWEST -> filtered.sortedByDescending { it.updatedAtEpochMillis }
            SortOrder.TITLE -> filtered.sortedBy { it.title.lowercase() }
            SortOrder.BOOKMARKED_FIRST -> filtered.sortedWith(
                compareByDescending<DiscoveryProject> { it.isBookmarked }
                    .thenByDescending { it.updatedAtEpochMillis }
            )
        }
    }
}
