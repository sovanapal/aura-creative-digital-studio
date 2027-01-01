package com.techdiscoveryhub

import android.app.Application
import com.techdiscoveryhub.di.AppContainer

class TechDiscoveryApp : Application() {
    lateinit var container: AppContainer
        private set

    override fun onCreate() {
        super.onCreate()
        container = AppContainer(this)
    }
}
