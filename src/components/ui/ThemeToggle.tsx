import { useTheme } from '../../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`w-8 h-5 rounded-full border flex items-center px-0.5 cursor-pointer transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-white/10 border-white/20 justify-end'
          : 'bg-purple-100 border-purple-200 justify-start'
      }`}
    >
      <span
        className={`w-3 h-3 rounded-full block transition-colors duration-300 ${
          theme === 'dark' ? 'bg-violet-300' : 'bg-violet-500'
        }`}
      />
    </button>
  );
}
