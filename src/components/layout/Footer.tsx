import { useTheme } from '../../hooks/useTheme';

export function Footer() {
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer
      className={`px-7 py-6 border-t text-xs transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-[#0d0d12] border-white/5 text-white/25'
          : 'bg-[#faf9f7] border-black/6 text-[#bbb]'
      }`}
    >
      <span>© {year} Koko. All rights reserved.</span>
    </footer>
  );
}
