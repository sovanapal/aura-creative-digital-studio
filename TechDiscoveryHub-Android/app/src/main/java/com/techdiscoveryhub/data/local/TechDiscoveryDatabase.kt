package com.techdiscoveryhub.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.sqlite.db.SupportSQLiteDatabase
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

@Database(
    entities = [DiscoveryEntity::class],
    version = 1,
    exportSchema = true
)
abstract class TechDiscoveryDatabase : RoomDatabase() {
    abstract fun discoveryDao(): DiscoveryDao

    companion object {
        private const val DATABASE_NAME = "tech_discovery_hub.db"

        @Volatile
        private var instance: TechDiscoveryDatabase? = null

        fun getInstance(context: Context): TechDiscoveryDatabase {
            return instance ?: synchronized(this) {
                instance ?: buildDatabase(context).also { instance = it }
            }
        }

        private fun buildDatabase(context: Context): TechDiscoveryDatabase {
            val appContext = context.applicationContext
            return Room.databaseBuilder(
                appContext,
                TechDiscoveryDatabase::class.java,
                DATABASE_NAME
            )
                .addCallback(object : Callback() {
                    override fun onCreate(db: SupportSQLiteDatabase) {
                        super.onCreate(db)
                        CoroutineScope(Dispatchers.IO).launch {
                            getInstance(appContext).discoveryDao().upsertAll(
                                SeedData.sampleProjects().map { it.toEntity() }
                            )
                        }
                    }
                })
                .fallbackToDestructiveMigration()
                .build()
        }
    }
}
