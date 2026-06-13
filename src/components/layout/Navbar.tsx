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

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-7 py-3.5 border-b transition-colors duration-300 ${
      theme === 'dark'
        ? 'bg-[#0d0d12]/90 border-white/5 backdrop-blur-md'
        : 'bg-[#faf9f7]/90 border-black/6 backdrop-blur-md'
    }`}>
      <a
        href="#"
        className={`text-[15px] font-bold tracking-tight ${
          theme === 'dark' ? 'text-white' : 'text-[#1a1a1a]'
        }`}
      >
        Kosi.
      </a>
      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-xs transition-colors duration-200 ${
                theme === 'dark'
                  ? 'text-white/40 hover:text-violet-300'
                  : 'text-[#888] hover:text-violet-500'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}