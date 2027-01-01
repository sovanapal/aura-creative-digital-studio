import { AppTab } from '../types/discovery';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onAddDiscovery: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'Categories' },
  { id: 'search', label: 'Search' },
  { id: 'bookmarks', label: 'Bookmarks' },
  { id: 'settings', label: 'Settings' },
];

export function TopBar({ activeTab, onSelectTab, onAddDiscovery }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8]/92 dark:bg-[#161812]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8 h-16">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="font-display text-lg font-medium tracking-tight text-[#373B2C] dark:text-[#ECEAD9] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58]"
        >
          Tech Discovery Hub
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#858B58] ${
                  isActive
                    ? 'font-medium text-[#373B2C] dark:text-[#ECEAD9]'
                    : 'font-normal text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#858B58] dark:bg-[#A9B176]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onAddDiscovery}
          className="rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-4 py-2 text-xs sm:text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#858B58]"
        >
          Add Discovery
        </button>
      </div>
    </header>
  );
}
