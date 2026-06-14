import { useTheme } from '../../hooks/useTheme';
import { ThemeToggle } from '../ui/ThemeToggle';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        isDark
          ? 'bg-[#0d0d12]/90 border-white/5 backdrop-blur-md'
          : 'bg-[#faf9f7]/90 border-black/6 backdrop-blur-md'
      }`}
    >
      <div className="page-container flex items-center justify-between px-4 py-3.5">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`text-base font-bold tracking-tight cursor-pointer border-none bg-transparent ${
            isDark ? 'text-white' : 'text-[#1a1a1a]'
          }`}
        >
          Kosi.
        </button>
        <div className="flex items-center gap-5">
          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  const el = document.querySelector(link.href);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`text-xs cursor-pointer border-none bg-transparent transition-colors duration-200 ${
                  isDark
                    ? 'text-white/40 hover:text-violet-300'
                    : 'text-[#888] hover:text-violet-500'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
