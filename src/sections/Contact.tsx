import { useTheme } from '../hooks/useTheme';

const contactItems = [
  {
    label: 'Email',
    value: 'kosiamamchukwu@gmail.com',
    action: () => window.open('mailto:kosiamamchukwu@gmail.com', '_blank'),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kosisoamamchukwu',
    action: () =>
      window.open('https://www.linkedin.com/in/kosisoamamchukwu/', '_blank'),
  },
  {
    label: 'GitHub',
    value: 'github.com/KosiAmam',
    action: () => window.open('https://github.com/KosiAmam', '_blank'),
  },
  {
    label: 'Resume',
    value: 'View resume',
    action: () =>
      window.open(
        'https://drive.google.com/file/d/1LNvqzO6zoHbcYcEBqM7H6rJUNThRHayT/view?usp=drive_link',
        '_blank'
      ),
  },
];

export function Contact() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="contact"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-2 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Contact
        </p>
        <p
          className={`text-sm mb-8 max-w-md ${isDark ? 'text-white/40' : 'text-[#888]'}`}
        >
          Open to TPM roles, product consulting, and interesting collaborations.
        </p>
        <div className="flex flex-wrap gap-3">
          {contactItems.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs cursor-pointer transition-colors duration-200 ${
                isDark
                  ? 'text-white/50 border-white/10 hover:border-violet-400 hover:text-violet-300'
                  : 'text-[#555] border-[#ddd] hover:border-violet-400 hover:text-violet-500'
              }`}
            >
              <span
                className={`text-xs font-semibold ${isDark ? 'text-white/25' : 'text-[#bbb]'}`}
              >
                {item.label}
              </span>
              {item.value}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
