import { useTheme } from '../hooks/useTheme';
import { certifications } from '../data/certifications';

export function Education() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="education"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-6 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Education & Certifications
        </p>

        <div
          className={`mb-8 pb-8 border-b ${isDark ? 'border-white/8' : 'border-[#e5e5e5]'}`}
        >
          <p
            className={`text-sm font-semibold mb-1 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
          >
            Lagos State University
          </p>
          <p
            className={`text-xs mb-0.5 ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
          >
            BSc Computer Science
          </p>
          <p className={`text-xs ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}>
            Expected 2028
          </p>
        </div>

        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`py-3 border-b ${isDark ? 'border-white/5' : 'border-[#f0f0f0]'}`}
            >
              <p
                className={`text-xs font-semibold ${isDark ? 'text-white/80' : 'text-[#333]'}`}
              >
                {cert.title}
              </p>
              <p
                className={`text-xs mt-0.5 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
              >
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
