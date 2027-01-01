package com.techdiscoveryhub.domain.model

enum class ThemePreference(val label: String) {
    SYSTEM("System default"),
    LIGHT("Light"),
    DARK("Dark");

    companion object {
        fun fromStorageKey(value: String?): ThemePreference =
            entries.firstOrNull { it.name == value } ?: SYSTEM
    }
}

enum class SortOrder(val label: String) {
    NEWEST("Newest first"),
    TITLE("Alphabetical"),
    BOOKMARKED_FIRST("Bookmarked first")
}
