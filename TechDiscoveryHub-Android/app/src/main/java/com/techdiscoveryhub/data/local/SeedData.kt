package com.techdiscoveryhub.data.local

import com.techdiscoveryhub.domain.model.DiscoveryCategory
import com.techdiscoveryhub.domain.model.DiscoveryProject

object SeedData {
    private const val DAY_MS = 86_400_000L
    private const val BASE_EPOCH = 1_767_000_000_000L

    fun sampleProjects(): List<DiscoveryProject> = listOf(
        DiscoveryProject(
            id = "ollama",
            title = "Ollama",
            tagline = "Run open-weight language and vision models locally with one command.",
            category = DiscoveryCategory.AI_GENERATIVE,
            description = "Ollama packages model weights, quantization configs, and runtime optimizations into a single local service. Developers can pull models, customize system prompts with a Modelfile, and integrate offline inference directly into desktop or mobile companion tools.",
            maintainer = "Ollama Maintainers",
            license = "MIT",
            repositoryUrl = "https://github.com/ollama/ollama",
            websiteUrl = "https://ollama.com",
            techStack = listOf("Go", "C++", "llama.cpp", "Metal", "CUDA"),
            highlights = listOf(
                "Zero-config local model library with automatic hardware acceleration",
                "OpenAI-compatible REST endpoint for straightforward prototyping",
                "Portable Modelfiles for reproducible prompt and parameter presets"
            ),
            isBookmarked = true,
            isFeatured = true,
            createdAtEpochMillis = BASE_EPOCH - (12 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (1 * DAY_MS)
        ),
        DiscoveryProject(
            id = "godot-engine",
            title = "Godot Engine",
            tagline = "Lightweight, node-based 2D and 3D creative engine with zero royalties.",
            category = DiscoveryCategory.CREATIVE_TECHNOLOGY,
            description = "Godot provides a dedicated 2D renderer, a modern Vulkan-powered 3D pipeline, and a flexible scene tree architecture. Artists and engineers collaborate comfortably through readable text scene files that diff cleanly in Git.",
            maintainer = "Godot Foundation",
            license = "MIT",
            repositoryUrl = "https://github.com/godotengine/godot",
            websiteUrl = "https://godotengine.org",
            techStack = listOf("C++", "GDScript", "Vulkan", "C#"),
            highlights = listOf(
                "Tiny self-contained editor binary that launches in seconds",
                "Clean scene composition model ideal for interactive prototypes",
                "Native Android, Linux, macOS, Windows, and Web export templates"
            ),
            isBookmarked = true,
            createdAtEpochMillis = BASE_EPOCH - (18 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (2 * DAY_MS)
        ),
        DiscoveryProject(
            id = "sqlite-vec",
            title = "sqlite-vec",
            tagline = "Dependency-free vector search extension built directly inside SQLite.",
            category = DiscoveryCategory.OPEN_SOURCE,
            description = "sqlite-vec brings fast nearest-neighbor similarity search to embedded databases everywhere — from Android apps to CLI notebooks — without standing up a separate vector server. It compiles cleanly across ARM, x86, and WebAssembly targets.",
            maintainer = "Alex Garcia",
            license = "Apache-2.0 / MIT",
            repositoryUrl = "https://github.com/asg017/sqlite-vec",
            websiteUrl = "https://alexgarcia.xyz/sqlite-vec/",
            techStack = listOf("C", "SQLite", "ARM NEON", "WebAssembly"),
            highlights = listOf(
                "Single C extension with zero external runtime dependencies",
                "Supports float32, int8, and binary quantized embeddings",
                "Ideal for offline semantic search inside mobile apps"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (20 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (3 * DAY_MS)
        ),
        DiscoveryProject(
            id = "astro",
            title = "Astro",
            tagline = "Content-driven web framework delivering zero JavaScript by default.",
            category = DiscoveryCategory.WEB_DEVELOPMENT,
            description = "Astro renders fast static and server-driven pages using an islands architecture that ships JavaScript only for interactive components. Teams can bring React, Vue, Svelte, or vanilla HTML into one cohesive build pipeline.",
            maintainer = "Astro Technology Company",
            license = "MIT",
            repositoryUrl = "https://github.com/withastro/astro",
            websiteUrl = "https://astro.build",
            techStack = listOf("TypeScript", "Vite", "HTML", "CSS"),
            highlights = listOf(
                "Zero client-side JS shipped for static content by default",
                "Component islands mix UI frameworks in the same project",
                "First-class Markdown collections with type-safe schemas"
            ),
            isBookmarked = true,
            createdAtEpochMillis = BASE_EPOCH - (9 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (4 * DAY_MS)
        ),
        DiscoveryProject(
            id = "zed-editor",
            title = "Zed",
            tagline = "GPU-accelerated collaborative code editor crafted in Rust.",
            category = DiscoveryCategory.DEVELOPER_TOOLS,
            description = "Zed renders every glyph directly on the GPU for crisp 120Hz scrolling and minimal input latency. It combines tree-sitter syntax trees, language server protocol integration, and built-in multiplayer editing channels.",
            maintainer = "Zed Industries",
            license = "GPL-3.0 / Apache-2.0",
            repositoryUrl = "https://github.com/zed-industries/zed",
            websiteUrl = "https://zed.dev",
            techStack = listOf("Rust", "GPUI", "Tree-sitter", "LSP"),
            highlights = listOf(
                "Ultra-responsive editor frame times on high-refresh displays",
                "First-class keyboard navigation and vim editing mode",
                "Integrated shared workspaces for live code pairing"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (15 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (5 * DAY_MS)
        ),
        DiscoveryProject(
            id = "ghostty",
            title = "Ghostty",
            tagline = "Fast, native, standards-compliant terminal emulator with calm defaults.",
            category = DiscoveryCategory.DEVELOPER_TOOLS,
            description = "Ghostty uses platform-native UI toolkits (SwiftUI on macOS, GTK on Linux) paired with a shared Zig terminal core. It delivers hardware-accelerated rendering, accurate typography, and a clean plain-text configuration file.",
            maintainer = "Mitchell Hashimoto",
            license = "MIT",
            repositoryUrl = "https://github.com/ghostty-org/ghostty",
            websiteUrl = "https://ghostty.org",
            techStack = listOf("Zig", "SwiftUI", "GTK4", "Metal"),
            highlights = listOf(
                "Native window chrome and accessibility on every platform",
                "Built-in support for ligatures, Kitty graphics protocol, and splits",
                "Sensible defaults that work cleanly out of the box"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (14 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (6 * DAY_MS)
        ),
        DiscoveryProject(
            id = "llama-cpp",
            title = "llama.cpp",
            tagline = "Lean C/C++ inference engine powering on-device language models.",
            category = DiscoveryCategory.AI_GENERATIVE,
            description = "llama.cpp pioneered portable GGUF quantization so large models can run smoothly on consumer CPUs, Apple Silicon, Vulkan GPUs, and modern Android NPUs with predictable memory usage.",
            maintainer = "ggml-org",
            license = "MIT",
            repositoryUrl = "https://github.com/ggml-org/llama.cpp",
            websiteUrl = "https://github.com/ggml-org/llama.cpp",
            techStack = listOf("C++", "ggml", "Vulkan", "ARM64"),
            highlights = listOf(
                "Minimal build footprint easy to embed in Android NDK projects",
                "Broad quantization support from 2-bit through 8-bit formats",
                "Grammar-constrained sampling for reliable structured outputs"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (22 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (7 * DAY_MS)
        ),
        DiscoveryProject(
            id = "p5-js",
            title = "p5.js",
            tagline = "Expressive creative coding library for sketching, motion, and typography.",
            category = DiscoveryCategory.CREATIVE_TECHNOLOGY,
            description = "Inspired by Processing, p5.js turns code into an approachable studio sketchbook for generative posters, interactive simulations, kinetic type, and audio-visual installations.",
            maintainer = "Processing Foundation",
            license = "LGPL-2.1",
            repositoryUrl = "https://github.com/processing/p5.js",
            websiteUrl = "https://p5js.org",
            techStack = listOf("JavaScript", "WebGL", "Canvas 2D", "Web Audio"),
            highlights = listOf(
                "Welcoming API designed for artists, educators, and designers",
                "Rich ecosystem of shader, sound, and plotting extensions",
                "Thriving community archive of open creative sketches"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (25 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (8 * DAY_MS)
        ),
        DiscoveryProject(
            id = "vite",
            title = "Vite",
            tagline = "Instant dev server and optimized bundler powering modern web apps.",
            category = DiscoveryCategory.WEB_DEVELOPMENT,
            description = "Vite leverages native ES modules for sub-second startup and hot updates while pairing with Rollup-based production builds across React, Vue, Svelte, and TypeScript applications.",
            maintainer = "Vite Team",
            license = "MIT",
            repositoryUrl = "https://github.com/vitejs/vite",
            websiteUrl = "https://vite.dev",
            techStack = listOf("TypeScript", "ESBuild", "Rollup", "ESM"),
            highlights = listOf(
                "Near-instant cold server boot even on large workspaces",
                "Clean plugin API shared across major frontend frameworks",
                "Optimized chunking and asset handling for production builds"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (27 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (9 * DAY_MS)
        ),
        DiscoveryProject(
            id = "syncthing",
            title = "Syncthing",
            tagline = "Continuous, encrypted peer-to-peer file sync with no central cloud.",
            category = DiscoveryCategory.OPEN_SOURCE,
            description = "Syncthing keeps notes, drafts, and project archives synchronized directly between your own laptops and phones over TLS without routing personal files through third-party servers.",
            maintainer = "Syncthing Contributors",
            license = "MPL-2.0",
            repositoryUrl = "https://github.com/syncthing/syncthing",
            websiteUrl = "https://syncthing.net",
            techStack = listOf("Go", "TLS", "QUIC", "Android"),
            highlights = listOf(
                "Zero accounts, subscriptions, or central metadata servers",
                "Cryptographic device identity verification on every connection",
                "Proven reliability across desktop, NAS, and mobile nodes"
            ),
            isBookmarked = false,
            createdAtEpochMillis = BASE_EPOCH - (30 * DAY_MS),
            updatedAtEpochMillis = BASE_EPOCH - (10 * DAY_MS)
        )
    )
}
