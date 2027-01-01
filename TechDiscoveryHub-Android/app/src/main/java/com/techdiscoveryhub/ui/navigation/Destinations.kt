package com.techdiscoveryhub.ui.navigation

import kotlinx.serialization.Serializable

@Serializable
data object HomeRoute

@Serializable
data object CategoriesRoute

@Serializable
data class SearchRoute(val initialCategory: String? = null)

@Serializable
data object BookmarksRoute

@Serializable
data object SettingsRoute

@Serializable
data class ProjectDetailRoute(val projectId: String)

@Serializable
data class DiscoveryEditorRoute(val projectId: String? = null)
