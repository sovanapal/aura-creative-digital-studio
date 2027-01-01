# Tech Discovery Hub (Native Android)

A complete native Android application built with **Kotlin**, **Jetpack Compose**, **Material 3**, **Room**, **DataStore**, and **Clean Architecture**, styled in a minimalist olive and cream palette.

## Design Tokens

| Role | Light Mode | Dark Mode |
| --- | --- | --- |
| Primary | `#858B58` | `#A9B176` |
| Background | `#F7F5E8` | `#161812` |
| Surface | `#FFFFFF` | `#1F221A` |
| Soft Olive Container | `#DDE2C8` | `#313626` |
| Text / On Background | `#373B2C` | `#ECEAD9` |

## Screens (7)

1. **Home Dashboard**: Curated spotlight project, quick stats, category tiles, and recently curated entries.
2. **Explore Categories**: Dedicated overview of **AI & Generative AI**, **Open Source**, **Web Development**, **Creative Technology**, and **Developer Tools** with counts and project previews.
3. **Search Discoveries**: Live search across titles, descriptions, maintainers, and tech stacks with category filter chips, sorting, and dual-pane tablet layout.
4. **Project Details**: Full description, key highlights, tech stack, repository/website intents, bookmarking, editing, and delete confirmation.
5. **Bookmarks**: Dedicated favourites collection with category filtering and instant undo snackbar.
6. **Add / Edit Discovery**: Full validated form persisted locally in Room SQLite.
7. **Settings**: Light, Dark, and System theme selector persisted in DataStore plus offline storage management.

## Features

- **Offline Persistence**: Room SQLite database pre-seeded on first launch plus Jetpack DataStore for theme preferences.
- **Dark & Light Themes**: Follows system setting by default or can be explicitly set to Light or Dark mode.
- **Responsive Material 3 Navigation**: Bottom `NavigationBar` on phones, `NavigationRail` on tablets/foldables, and dual-pane Search detail layout on expanded screens.

## Architecture

```
com.techdiscoveryhub
├── data
│   ├── local          # Room Entity, DAO, Database, SeedData, DataStore
│   └── repository     # OfflineDiscoveryRepository implementation
├── di                 # AppContainer manual dependency injection
├── domain
│   ├── model          # DiscoveryProject, DiscoveryCategory, ThemePreference
│   ├── repository     # DiscoveryRepository interface
│   └── usecase        # FilterDiscoveriesUseCase, SaveDiscoveryUseCase
└── ui
    ├── components     # Reusable Material 3 cards, filters, search bar, empty state
    ├── navigation     # Type-safe Compose Navigation routes & adaptive scaffold
    ├── screens        # Home, Explore, Bookmarks, Detail, Editor, Settings
    └── theme          # Olive & Cream Material 3 ColorScheme, Typography, Shapes
```

## Opening in Android Studio

1. Open **Android Studio Ladybug (2024.2+)** or newer.
2. Select **Open** and choose the `TechDiscoveryHub-Android` folder.
3. Let Gradle sync (JDK 17, `compileSdk = 35`, `minSdk = 26`).
4. Run the `app` configuration on an emulator or physical Android device.

## Running Unit Tests

```bash
./gradlew testDebugUnitTest
```
