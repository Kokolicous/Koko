import { useParams } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const project = projects.find((p) => p.id === slug);

  if (!project) {
    return (
      <div
        className={`px-7 py-24 min-h-screen ${isDark ? 'bg-[#0d0d12] text-white' : 'bg-[#faf9f7] text-[#1a1a1a]'}`}
      >
        <p className="text-sm opacity-50">Project not found.</p>
      </div>
    );
  }

  return (
    <div
      className={`px-7 py-24 min-h-screen ${isDark ? 'bg-[#0d0d12] text-white' : 'bg-[#faf9f7] text-[#1a1a1a]'}`}
    >
      <p
        className={`text-xs tracking-widest mb-4 ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
      >
        {project.tags.join(' · ')}
      </p>
      <h1 className="text-3xl font-bold tracking-tight mb-4">
        {project.title}
      </h1>
      <p
        className={`text-sm leading-relaxed max-w-2xl mb-6 ${isDark ? 'text-white/55' : 'text-[#555]'}`}
      >
        {project.description}
      </p>
      {project.link !== undefined && (
        <button
          onClick={() => window.open(project.link, '_blank')}
          className={`text-xs px-4 py-2 rounded-full border cursor-pointer ${
            isDark
              ? 'text-violet-300 border-violet-400'
              : 'text-violet-500 border-violet-400'
          }`}
        >
          ↗ {project.linkLabel ?? project.link}
        </button>
      )}
    </div>
  );
}
