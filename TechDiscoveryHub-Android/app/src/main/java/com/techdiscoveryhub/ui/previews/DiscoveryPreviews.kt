package com.techdiscoveryhub.ui.previews

import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.techdiscoveryhub.data.local.SeedData
import com.techdiscoveryhub.ui.components.DiscoveryCard
import com.techdiscoveryhub.ui.theme.TechDiscoveryTheme

@Preview(name = "Discovery Card — Light", showBackground = true)
@Composable
private fun DiscoveryCardLightPreview() {
    TechDiscoveryTheme(darkTheme = false) {
        Surface(modifier = Modifier.padding(16.dp)) {
            DiscoveryCard(
                project = SeedData.sampleProjects().first(),
                onClick = {},
                onToggleBookmark = {}
            )
        }
    }
}

@Preview(name = "Discovery Card — Dark", showBackground = true)
@Composable
private fun DiscoveryCardDarkPreview() {
    TechDiscoveryTheme(darkTheme = true) {
        Surface(modifier = Modifier.padding(16.dp)) {
            DiscoveryCard(
                project = SeedData.sampleProjects().first(),
                onClick = {},
                onToggleBookmark = {}
            )
        }
    }
}
