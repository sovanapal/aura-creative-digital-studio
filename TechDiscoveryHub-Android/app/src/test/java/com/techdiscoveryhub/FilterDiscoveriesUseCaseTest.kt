package com.techdiscoveryhub

import com.techdiscoveryhub.data.local.SeedData
import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.SortOrder
import com.techdiscoveryhub.domain.usecase.FilterDiscoveriesUseCase
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class FilterDiscoveriesUseCaseTest {

    private val useCase = FilterDiscoveriesUseCase()
    private val sample = SeedData.sampleProjects()

    @Test
    fun filtersByCategory() {
        val aiProjects = useCase(
            projects = sample,
            query = "",
            selectedCategory = DiscoveryCategory.AI_GENERATIVE
        )
        assertTrue(aiProjects.isNotEmpty())
        assertTrue(aiProjects.all { it.category == DiscoveryCategory.AI_GENERATIVE })
    }

    @Test
    fun searchesByNameDescriptionAndTags() {
        val byTag = useCase(sample, query = "rust", selectedCategory = null)
        assertEquals(listOf("Zed"), byTag.map { it.title })

        val byDescription = useCase(sample, query = "islands architecture", selectedCategory = null)
        assertEquals(listOf("Astro"), byDescription.map { it.title })

        val byName = useCase(sample, query = "syncthing", selectedCategory = null)
        assertEquals(listOf("Syncthing"), byName.map { it.title })
    }

    @Test
    fun searchesByCategoryDisplayName() {
        val webResults = useCase(sample, query = "web development", selectedCategory = null)
        assertTrue(webResults.isNotEmpty())
        assertTrue(webResults.all { it.category == DiscoveryCategory.WEB_DEVELOPMENT })
    }

    @Test
    fun filtersBookmarkedOnly() {
        val saved = useCase(
            projects = sample,
            query = "",
            selectedCategory = null,
            onlyBookmarked = true
        )
        assertTrue(saved.isNotEmpty())
        assertTrue(saved.all { it.isBookmarked })
    }

    @Test
    fun sortsAlphabeticallyAndBookmarkedFirst() {
        val alpha = useCase(sample, query = "", selectedCategory = null, sortOrder = SortOrder.TITLE)
        val titles = alpha.map { it.title.lowercase() }
        assertEquals(titles.sorted(), titles)

        val bookmarkedFirst = useCase(
            sample,
            query = "",
            selectedCategory = null,
            sortOrder = SortOrder.BOOKMARKED_FIRST
        )
        assertTrue(bookmarkedFirst.first().isBookmarked)
    }
}
