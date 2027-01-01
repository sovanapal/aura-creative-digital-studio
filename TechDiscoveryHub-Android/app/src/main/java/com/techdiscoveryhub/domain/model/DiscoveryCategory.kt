package com.techdiscoveryhub.domain.model

enum class DiscoveryCategory(
    val displayName: String,
    val shortDescription: String
) {
    AI_GENERATIVE(
        displayName = "AI & Generative AI",
        shortDescription = "Local inference, generative models, and evaluation tooling"
    ),
    OPEN_SOURCE(
        displayName = "Open Source",
        shortDescription = "Community-maintained libraries, kernels, and standards"
    ),
    WEB_DEVELOPMENT(
        displayName = "Web Development",
        shortDescription = "Modern web frameworks, runtimes, and frontend architecture"
    ),
    CREATIVE_TECHNOLOGY(
        displayName = "Creative Technology",
        shortDescription = "Shaders, generative media, audio synthesis, and spatial graphics"
    ),
    DEVELOPER_TOOLS(
        displayName = "Developer Tools",
        shortDescription = "Fast compilers, terminals, editors, and workflow utilities"
    );

    companion object {
        fun fromStorageKey(value: String): DiscoveryCategory = when (value) {
            "AI" -> AI_GENERATIVE
            "DEVELOPMENT" -> WEB_DEVELOPMENT
            "CREATIVE_TECH" -> CREATIVE_TECHNOLOGY
            else -> entries.firstOrNull { it.name == value } ?: OPEN_SOURCE
        }
    }
}
