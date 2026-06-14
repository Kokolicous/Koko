import { useTheme } from '../hooks/useTheme';
import { skills } from '../data/skills';
import { SkillPill } from '../components/ui/SkillPill';

export function Skills() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="skills"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-6 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Skills
        </p>
        <div className="space-y-8">
          {skills.map((group) => (
            <div key={group.title}>
              <p
                className={`text-xs font-semibold mb-3 ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
              >
                {group.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillPill key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
