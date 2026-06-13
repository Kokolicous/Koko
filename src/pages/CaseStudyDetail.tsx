import { useParams } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { caseStudies } from '../data/caseStudies';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const cs = caseStudies.find((c) => c.id === slug);

  if (!cs) {
    return (
      <div
        className={`px-7 py-24 min-h-screen ${isDark ? 'bg-[#0d0d12] text-white' : 'bg-[#faf9f7] text-[#1a1a1a]'}`}
      >
        <p className="text-sm opacity-50">Case study not found.</p>
      </div>
    );
  }

  return (
    <div
      className={`px-7 py-24 min-h-screen ${isDark ? 'bg-[#0d0d12] text-white' : 'bg-[#1a1a1a]'}`}
    >
      <p
        className={`text-xs tracking-widest mb-4 ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
      >
        {cs.label} · {cs.tags.join(' · ')}
      </p>
      <h1 className="text-3xl font-bold tracking-tight mb-4">{cs.title}</h1>
      <p
        className={`text-sm leading-relaxed max-w-2xl mb-6 ${isDark ? 'text-white/55' : 'text-[#555]'}`}
      >
        {cs.description}
      </p>
      {cs.link !== undefined && (
        <button
          onClick={() => window.open(cs.link, '_blank')}
          className={`text-xs px-4 py-2 rounded-full border cursor-pointer ${
            isDark
              ? 'text-violet-300 border-violet-400'
              : 'text-violet-500 border-violet-400'
          }`}
        >
          ↗ View full case study
        </button>
      )}
    </div>
  );
}
