import { useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { portfolioConfig, type NavItem } from '../../config/portfolio';

interface FloatingNavbarProps {
  activeSection: NavItem['id'];
  onNavigate: (id: NavItem['id']) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function FloatingNavbar({
  activeSection,
  onNavigate,
  soundEnabled,
  onToggleSound,
}: FloatingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: NavItem['id']) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 h-[74px] pointer-events-none">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-3.5 flex items-center justify-between gap-6">
        {/* Left Brand Pill */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="pointer-events-auto header-pill inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 hover:bg-white transition-colors cursor-pointer"
        >
          <img
            src={portfolioConfig.media.avatarUrl}
            alt={portfolioConfig.brand.displayName}
            width={32}
            height={32}
            className="w-8 h-8 rounded-full object-cover object-top border-[1.5px] border-white shadow-[0_2px_8px_rgba(29,35,42,0.14)] shrink-0"
          />
          <span className="font-display text-[17px] font-bold tracking-tight text-[#141320] leading-none">
            {portfolioConfig.brand.displayName}
          </span>
        </button>

        {/* Right Desktop Navigation Pill */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto header-pill hidden md:flex items-center gap-0.5 px-2.5 py-1.5"
        >
          {portfolioConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#7c3aed] text-white shadow-sm'
                    : 'text-[#4b495f] hover:text-[#141320] hover:bg-[#f7f4ef]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="w-px h-4 bg-[#1d232a]/12 mx-1" />

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound On' : 'Sound Off'}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#3b4252] hover:text-[#1d232a] hover:bg-white/80 transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#7c3aed]" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="pointer-events-auto flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="header-pill w-10 h-10 flex items-center justify-center text-[#1d232a] cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#7c3aed]" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="header-pill w-10 h-10 flex items-center justify-center text-[#1d232a] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-2.5 mx-4 p-3 rounded-3xl bg-[#f7f4ef]/95 backdrop-blur-md border border-[#141320]/10 shadow-xl flex flex-col gap-1">
          {portfolioConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#7c3aed] text-white'
                    : 'text-[#4b495f] hover:bg-white hover:text-[#141320]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
