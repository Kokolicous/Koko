import { useTheme } from '../../hooks/useTheme';

export function Footer() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const year = new Date().getFullYear();

  return (
    <footer
      className={`border-t transition-colors duration-300 ${
        isDark ? 'bg-[#0d0d12] border-white/5' : 'bg-[#faf9f7] border-black/6'
      }`}
    >
      <div className="page-container px-4 py-6">
        <span className={`text-xs ${isDark ? 'text-white/25' : 'text-[#bbb]'}`}>
          © {year} Koko. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
