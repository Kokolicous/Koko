import { useTheme } from '../hooks/useTheme';
import { caseStudies } from '../data/caseStudies';
import { CaseStudyCard } from '../components/ui/CaseStudyCard';

export function CaseStudies() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="case-studies"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-6 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Case Studies
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {caseStudies.map((cs) => (
            <CaseStudyCard
              key={cs.id}
              label={cs.label}
              title={cs.title}
              description={cs.description}
              tags={cs.tags}
              link={cs.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
