import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-colors duration-300 ${
        isDark
          ? 'bg-white/5 border-white/10 text-violet-300 hover:border-violet-400'
          : 'bg-purple-50 border-purple-200 text-violet-500 hover:border-violet-400'
      }`}
    >
      {isDark ? (
        <>
          <Sun size={12} />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon size={12} />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
