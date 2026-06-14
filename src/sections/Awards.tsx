import { useTheme } from '../hooks/useTheme';
import { awards } from '../data/awards';
import { AwardCard } from '../components/ui/AwardCard';

export function Awards() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="awards"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-2 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Awards
        </p>
        <p
          className={`text-xs mb-6 max-w-md ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Recognised by mentors and interns across all tracks at HNG i14. Out of
          8,000+ who started, 120+ made it to the final stage.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {awards.map((award, index) => (
            <AwardCard
              key={index}
              icon={award.icon}
              title={award.title}
              description={award.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
