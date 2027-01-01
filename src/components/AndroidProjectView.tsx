import { useMemo, useState } from 'react';
import JSZip from 'jszip';
import { Check, Copy, Download, FileCode2, Search } from 'lucide-react';
import {
  ANDROID_PROJECT_FILES,
  ANDROID_PROJECT_GROUPS,
} from '../data/androidProjectFiles';

export function AndroidProjectView() {
  const [selectedPath, setSelectedPath] = useState<string>(
    ANDROID_PROJECT_FILES.find((f) => f.fileName === 'MainActivity.kt')?.path ??
      ANDROID_PROJECT_FILES[0]?.path ??
      ''
  );
  const [fileFilter, setFileFilter] = useState('');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const visibleFiles = useMemo(() => {
    const q = fileFilter.trim().toLowerCase();
    if (!q) return ANDROID_PROJECT_FILES;
    return ANDROID_PROJECT_FILES.filter(
      (f) =>
        f.fileName.toLowerCase().includes(q) ||
        f.path.toLowerCase().includes(q) ||
        f.group.toLowerCase().includes(q)
    );
  }, [fileFilter]);

  const activeFile =
    ANDROID_PROJECT_FILES.find((f) => f.path === selectedPath) ??
    visibleFiles[0] ??
    null;

  async function handleDownloadZip() {
    if (downloading) return;
    setDownloading(true);
    try {
      const zip = new JSZip();
      const rootFolder = zip.folder('TechDiscoveryHub-Android');
      if (rootFolder) {
        ANDROID_PROJECT_FILES.forEach((file) => {
          rootFolder.file(file.path, file.content);
        });
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'TechDiscoveryHub-Android.zip';
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }

  async function handleCopy() {
    if (!activeFile) return;
    await navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const lineCount = activeFile ? activeFile.content.split('\n').length : 0;

  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-8 sm:pt-10 pb-24 md:pb-16 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#5C614D] dark:text-[#B6B5A3] tabular-nums">
            Native Android project · {ANDROID_PROJECT_FILES.length} source & config files · Room + Compose + Material 3
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            Kotlin & Jetpack Compose source
          </h1>
          <p className="text-sm leading-relaxed text-[#5C614D] dark:text-[#B6B5A3]">
            This browser preview lets you test every workflow immediately. Download the full Gradle project below and open the extracted folder directly in Android Studio Ladybug (2024.2+) to build and run the native Android app.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadZip}
          disabled={downloading || ANDROID_PROJECT_FILES.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-5 py-2.5 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" />
          {downloading ? 'Packaging zip…' : 'Download Android Project'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="lg:col-span-4 rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] overflow-hidden">
          <div className="p-3 border-b border-[#D5D7C6] dark:border-[#383C2E]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C614D] dark:text-[#B6B5A3]" />
              <input
                type="search"
                value={fileFilter}
                onChange={(e) => setFileFilter(e.target.value)}
                placeholder="Filter Kotlin or Gradle files…"
                aria-label="Filter Android project files"
                className="w-full rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] py-2 pl-9 pr-3 text-xs text-[#373B2C] dark:text-[#ECEAD9] placeholder:text-[#5C614D]/75 dark:placeholder:text-[#B6B5A3]/65 focus:border-[#858B58] focus:outline-none"
              />
            </div>
          </div>

          <div className="max-h-[560px] overflow-y-auto p-3 space-y-4">
            {ANDROID_PROJECT_GROUPS.map((group) => {
              const items = visibleFiles.filter((f) => f.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <p className="px-2 text-[11px] font-semibold text-[#5C614D] dark:text-[#B6B5A3]">
                    {group}
                  </p>
                  {items.map((file) => {
                    const selected = activeFile?.path === file.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setSelectedPath(file.path)}
                        className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#DDE2C8] dark:bg-[#313626] font-medium text-[#373B2C] dark:text-[#ECEAD9]'
                            : 'text-[#5C614D] dark:text-[#B6B5A3] hover:bg-[#EFECE0]/70 dark:hover:bg-[#282B21]/70 hover:text-[#373B2C] dark:hover:text-[#ECEAD9]'
                        }`}
                      >
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                        <span className="truncate">{file.fileName}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
            {visibleFiles.length === 0 && (
              <p className="px-2 py-6 text-center text-xs text-[#5C614D] dark:text-[#B6B5A3]">
                No files match “{fileFilter}”.
              </p>
            )}
          </div>
        </aside>

        <section className="lg:col-span-8 rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-[#23261C] text-[#ECEAD9] overflow-hidden">
          {activeFile ? (
            <>
              <div className="flex items-center justify-between gap-3 border-b border-[#383C2E] bg-[#1B1E16] px-4 py-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-[#ECEAD9] truncate">
                    {activeFile.path}
                  </p>
                  <p className="text-[11px] text-[#B6B5A3] tabular-nums">
                    {activeFile.language} · {lineCount} lines
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#474C3A] bg-[#282B21] px-3 py-1.5 text-xs font-medium text-[#ECEAD9] hover:bg-[#313626] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A9B176]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy file
                    </>
                  )}
                </button>
              </div>

              <div className="max-h-[560px] overflow-auto">
                <pre className="p-4 text-xs leading-relaxed font-mono">
                  <code>{activeFile.content}</code>
                </pre>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-sm text-[#B6B5A3]">
              Select a file to inspect the native Android source.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
