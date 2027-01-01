package com.techdiscoveryhub.domain.usecase

import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject
import com.techdiscoveryhub.domain.repository.DiscoveryRepository
import java.util.UUID

data class SaveDiscoveryInput(
    val existingId: String? = null,
    val title: String,
    val tagline: String = "",
    val category: DiscoveryCategory,
    val description: String,
    val maintainer: String = "",
    val license: String = "MIT",
    val repositoryUrl: String = "",
    val websiteUrl: String = "",
    val techStackRaw: String = "",
    val highlightsRaw: String = "",
    val isBookmarked: Boolean = false,
    val isFeatured: Boolean = false,
    val isUserCreated: Boolean = true,
    val existingCreatedAtEpochMillis: Long? = null
)

sealed interface SaveDiscoveryResult {
    data class Success(val project: DiscoveryProject) : SaveDiscoveryResult
    data class ValidationError(val fieldErrors: Map<String, String>) : SaveDiscoveryResult
}

class SaveDiscoveryUseCase(
    private val repository: DiscoveryRepository
) {
    suspend operator fun invoke(input: SaveDiscoveryInput): SaveDiscoveryResult {
        val errors = mutableMapOf<String, String>()

        val cleanTitle = input.title.trim()
        val cleanDescription = input.description.trim()
        val cleanWebsite = normalizeUrl(input.websiteUrl)
        val cleanRepo = normalizeUrl(input.repositoryUrl)

        if (cleanTitle.length < 2) {
            errors["title"] = "Enter a project name (at least 2 characters)."
        }
        if (cleanDescription.length < 10) {
            errors["description"] = "Add a description (at least 10 characters)."
        }
        if (cleanWebsite.isNotEmpty() && !isValidUrl(cleanWebsite)) {
            errors["websiteUrl"] = "Enter a valid website URL (e.g. https://example.com)."
        }
        if (cleanRepo.isNotEmpty() && !isValidUrl(cleanRepo)) {
            errors["repositoryUrl"] = "Enter a valid repository URL (e.g. https://github.com/org/repo)."
        }

        if (errors.isNotEmpty()) {
            return SaveDiscoveryResult.ValidationError(errors)
        }

        val derivedTagline = input.tagline.trim().ifEmpty {
            val firstSentence = cleanDescription
                .replace(Regex("\\s+"), " ")
                .split(Regex("(?<=[.!?])\\s+"))
                .firstOrNull()
                .orEmpty()
            if (firstSentence.length > 110) {
                firstSentence.take(107).trimEnd() + "..."
            } else {
                firstSentence
            }
        }

        val now = System.currentTimeMillis()
        val project = DiscoveryProject(
            id = input.existingId ?: UUID.randomUUID().toString(),
            title = cleanTitle,
            tagline = derivedTagline,
            category = input.category,
            description = cleanDescription,
            maintainer = input.maintainer.trim().ifEmpty { "Independent" },
            license = input.license.trim().ifEmpty { "Apache-2.0" },
            repositoryUrl = cleanRepo,
            websiteUrl = cleanWebsite,
            techStack = input.techStackRaw
                .split(",")
                .map { it.trim() }
                .filter { it.isNotEmpty() }
                .distinct(),
            highlights = input.highlightsRaw
                .lines()
                .map { it.trim().removePrefix("-").removePrefix("•").trim() }
                .filter { it.isNotEmpty() },
            isBookmarked = input.isBookmarked,
            isFeatured = input.isFeatured,
            isUserCreated = if (input.existingId == null) true else input.isUserCreated,
            createdAtEpochMillis = input.existingCreatedAtEpochMillis ?: now,
            updatedAtEpochMillis = now
        )

        repository.upsertDiscovery(project)
        return SaveDiscoveryResult.Success(project)
    }

    private fun normalizeUrl(value: String): String {
        val trimmed = value.trim()
        if (trimmed.isEmpty()) return ""
        if (trimmed.startsWith("https://", ignoreCase = true) ||
            trimmed.startsWith("http://", ignoreCase = true)
        ) {
            return trimmed
        }
        return if (Regex("^[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)+").containsMatchIn(trimmed)) {
            "https://$trimmed"
        } else {
            trimmed
        }
    }

    private fun isValidUrl(value: String): Boolean =
        value.startsWith("https://", ignoreCase = true) ||
            value.startsWith("http://", ignoreCase = true)
}
