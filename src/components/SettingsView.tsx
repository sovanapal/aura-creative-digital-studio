import { useState } from 'react';
import { Code2, Download, Mail, Monitor, Moon, RotateCcw, Sun } from 'lucide-react';
import { DiscoveryProject, ThemePreference } from '../types/discovery';

interface SettingsViewProps {
  themePreference: ThemePreference;
  projects: DiscoveryProject[];
  onChangeTheme: (pref: ThemePreference) => void;
  onRestoreDefaults: () => void;
  onOpenAndroidCode: () => void;
  onOpenGmail: () => void;
}

const THEME_OPTIONS: { id: ThemePreference; label: string; description: string; icon: typeof Sun }[] = [
  { id: ThemePreference.SYSTEM, label: 'System default', description: 'Follow device light or dark preference', icon: Monitor },
  { id: ThemePreference.LIGHT, label: 'Light', description: 'Warm cream canvas (#F7F5E8) with olive accents', icon: Sun },
  { id: ThemePreference.DARK, label: 'Dark', description: 'Deep olive-charcoal canvas (#161812) for low light', icon: Moon },
];

export function SettingsView({
  themePreference,
  projects,
  onChangeTheme,
  onRestoreDefaults,
  onOpenAndroidCode,
  onOpenGmail,
}: SettingsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const bookmarkedCount = projects.filter((p) => p.isBookmarked).length;

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(projects, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'tech-discovery-hub-export.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-8 sm:pt-10 pb-24 md:pb-16 space-y-10">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#5C614D] dark:text-[#B6B5A3]">
          Theme appearance, offline library management, and palette tokens.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
          Appearance
        </h2>
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] divide-y divide-[#D5D7C6] dark:divide-[#383C2E]">
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const selected = themePreference === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChangeTheme(option.id)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#EFECE0]/60 dark:hover:bg-[#282B21]/60 transition-colors cursor-pointer first:rounded-t-2xl last:rounded-b-2xl"
              >
                <div className="flex items-center gap-3.5">
                  <Icon className="h-[18px] w-[18px] text-[#6D7344] dark:text-[#A9B176]" />
                  <div>
                    <p className="text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]">
                      {option.label}
                    </p>
                    <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
                      {option.description}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    selected
                      ? 'border-[#858B58] dark:border-[#A9B176]'
                      : 'border-[#BDC0AD] dark:border-[#555947]'
                  }`}
                >
                  {selected && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#858B58] dark:bg-[#A9B176]" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
          Color tokens
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: 'Primary', hex: '#858B58', swatch: 'bg-[#858B58]' },
            { name: 'Background', hex: '#F7F5E8', swatch: 'bg-[#F7F5E8] border border-[#D5D7C6]' },
            { name: 'Text', hex: '#373B2C', swatch: 'bg-[#373B2C]' },
            { name: 'Soft olive', hex: '#DDE2C8', swatch: 'bg-[#DDE2C8]' },
          ].map((token) => (
            <div
              key={token.name}
              className="rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-3 space-y-2.5"
            >
              <div className={`h-10 w-full rounded-lg ${token.swatch}`} />
              <div>
                <p className="text-xs font-medium text-[#373B2C] dark:text-[#ECEAD9]">
                  {token.name}
                </p>
                <p className="font-mono text-xs tabular-nums text-[#5C614D] dark:text-[#B6B5A3]">
                  {token.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
          Offline library
        </h2>
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-6 space-y-4">
          <div>
            <p className="text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] tabular-nums">
              {projects.length} discoveries · {bookmarkedCount} bookmarked
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5C614D] dark:text-[#B6B5A3]">
              The native Android project persists data offline with Room SQLite and Jetpack DataStore. This browser preview mirrors those changes locally in your browser storage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export JSON
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onRestoreDefaults();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-4 py-2 text-sm font-medium text-white dark:text-[#1D2011] cursor-pointer"
                >
                  Confirm restore
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-3 py-2 text-sm text-[#373B2C] dark:text-[#ECEAD9] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Restore sample entries
              </button>
            )}
          </div>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
          Gmail integration
        </h2>
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              Connected Gmail inbox
            </p>
            <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
              Sign in with Google to search messages, save links as discoveries, and send or draft shares with explicit confirmation.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGmail}
            className="inline-flex items-center gap-2 rounded-lg border border-[#373B2C]/25 dark:border-[#ECEAD9]/25 px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="h-4 w-4" />
            Open Gmail
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#373B2C] dark:text-[#ECEAD9]">
          Native Android project
        </h2>
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              TechDiscoveryHub-Android (Kotlin & Jetpack Compose)
            </p>
            <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
              Inspect all Room, ViewModel, Navigation, and Compose files or download the Gradle ZIP for Android Studio.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAndroidCode}
            className="inline-flex items-center gap-2 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-4 py-2 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Code2 className="h-4 w-4" />
            Browse Android code
          </button>
        </div>
      </section>
    </div>
  );
}
