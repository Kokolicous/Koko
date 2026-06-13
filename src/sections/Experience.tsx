import { useTheme } from '../hooks/useTheme';
import { experience } from '../data/experience';
import { ExperienceItem } from '../components/ui/ExperienceItem';

export function Experience() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="experience"
      className={`px-7 py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <p
        className={`text-xs tracking-widest mb-6 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
      >
        Experience
      </p>

      <div>
        {experience.map((item, index) => (
          <ExperienceItem
            key={index}
            title={item.title}
            company={item.company}
            date={item.date}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
