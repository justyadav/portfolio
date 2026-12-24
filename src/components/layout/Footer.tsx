import { portfolioConfig, type NavItem } from '../../config/portfolio';

interface FooterProps {
  onNavigate: (id: NavItem['id']) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0e1116] border-t border-white/10 py-8 text-slate-400">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-script text-2xl font-bold text-white">
            {portfolioConfig.brand.displayName}
          </span>
          <span className="text-xs text-slate-500">·</span>
          <span className="text-xs text-slate-400">
            &copy; {CURRENT_YEAR} {portfolioConfig.brand.displayName}. Built with React &amp; Three.js.
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4">
          {portfolioConfig.navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
