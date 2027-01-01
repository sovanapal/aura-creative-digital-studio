package com.techdiscoveryhub

import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryInput
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryResult
import com.techdiscoveryhub.domain.usecase.SaveDiscoveryUseCase
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.test.runTest
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

private class FakeDiscoveryRepository : DiscoveryRepository {
    private val items = MutableStateFlow<List<DiscoveryProject>>(emptyList())

    override fun observeAllDiscoveries(): Flow<List<DiscoveryProject>> = items

    override fun observeBookmarkedDiscoveries(): Flow<List<DiscoveryProject>> =
        items.map { list -> list.filter { it.isBookmarked } }

    override fun observeDiscoveryById(id: String): Flow<DiscoveryProject?> =
        items.map { list -> list.firstOrNull { it.id == id } }

    override suspend fun getDiscoveryById(id: String): DiscoveryProject? =
        items.value.firstOrNull { it.id == id }

    override suspend fun upsertDiscovery(project: DiscoveryProject) {
        items.value = items.value.filterNot { it.id == project.id } + project
    }

    override suspend fun toggleBookmark(id: String, bookmarked: Boolean) {
        items.value = items.value.map {
            if (it.id == id) it.copy(isBookmarked = bookmarked) else it
        }
    }

    override suspend fun deleteDiscovery(id: String) {
        items.value = items.value.filterNot { it.id == id }
    }

    override suspend fun restoreSampleData() {
        items.value = emptyList()
    }
}

class SaveDiscoveryUseCaseTest {

    @Test
    fun returnsValidationErrorsForInvalidInput() = runTest {
        val repository = FakeDiscoveryRepository()
        val useCase = SaveDiscoveryUseCase(repository)

        val result = useCase(
            SaveDiscoveryInput(
                title = "A",
                tagline = "",
                category = DiscoveryCategory.AI_GENERATIVE,
                description = "Too brief",
                maintainer = "",
                license = "",
                repositoryUrl = "not a url",
                websiteUrl = "ftp://bad-scheme",
                techStackRaw = "",
                highlightsRaw = "",
                isBookmarked = false
            )
        )

        assertTrue(result is SaveDiscoveryResult.ValidationError)
        val errors = (result as SaveDiscoveryResult.ValidationError).fieldErrors
        assertTrue(errors.containsKey("title"))
        assertTrue(errors.containsKey("description"))
        assertTrue(errors.containsKey("repositoryUrl"))
        assertTrue(errors.containsKey("websiteUrl"))
    }

    @Test
    fun createsEditsBookmarksAndDeletesUserCreatedDiscovery() = runTest {
        val repository = FakeDiscoveryRepository()
        val useCase = SaveDiscoveryUseCase(repository)

        val created = useCase(
            SaveDiscoveryInput(
                title = "  DuckDB  ",
                tagline = "Fast in-process analytical SQL database.",
                category = DiscoveryCategory.OPEN_SOURCE,
                description = "An embeddable columnar database built for rapid analytical queries on local datasets.",
                maintainer = "DuckDB Labs",
                license = "MIT",
                repositoryUrl = "https://github.com/duckdb/duckdb",
                websiteUrl = "",
                techStackRaw = "C++, SQL, C++, Python",
                highlightsRaw = "- Zero external dependencies\n• Runs smoothly on mobile and desktop",
                isBookmarked = false
            )
        )

        assertTrue(created is SaveDiscoveryResult.Success)
        val project = (created as SaveDiscoveryResult.Success).project
        assertEquals("DuckDB", project.title)
        assertTrue(project.isUserCreated)
        assertEquals(listOf("C++", "SQL", "Python"), project.techStack)
        assertEquals(2, project.highlights.size)

        // Toggle bookmark
        repository.toggleBookmark(project.id, true)
        assertTrue(repository.getDiscoveryById(project.id)!!.isBookmarked)

        // Edit existing user-created project
        val edited = useCase(
            SaveDiscoveryInput(
                existingId = project.id,
                title = "DuckDB 1.x",
                tagline = "Fast embedded SQL analytics engine.",
                category = DiscoveryCategory.DEVELOPER_TOOLS,
                description = "An embeddable columnar analytical database updated with improved Parquet support.",
                maintainer = "DuckDB Foundation",
                license = "MIT",
                repositoryUrl = "https://github.com/duckdb/duckdb",
                websiteUrl = "https://duckdb.org",
                techStackRaw = "C++, SQL",
                highlightsRaw = "Fast Parquet scanning",
                isBookmarked = true,
                isUserCreated = project.isUserCreated,
                existingCreatedAtEpochMillis = project.createdAtEpochMillis
            )
        )
        assertTrue(edited is SaveDiscoveryResult.Success)
        val updated = repository.getDiscoveryById(project.id)!!
        assertEquals("DuckDB 1.x", updated.title)
        assertTrue(updated.isUserCreated)
        assertEquals(DiscoveryCategory.DEVELOPER_TOOLS, updated.category)

        // Delete user-created project
        repository.deleteDiscovery(project.id)
        assertNull(repository.getDiscoveryById(project.id))
    }
}
