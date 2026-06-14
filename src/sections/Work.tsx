import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/ui/ProjectCard';

const tabs = [
  { label: 'Product Management', value: 'pm' },
  { label: 'Business Analysis', value: 'ba' },
  { label: 'Software Engineering', value: 'se' },
];

export function Work() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState('pm');

  const filtered = projects.filter((p) => p.category === activeTab);

  return (
    <section
      id="work"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-6 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          Work
        </p>

        <div className="flex gap-2 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`text-xs px-4 py-2 rounded-full border cursor-pointer transition-colors duration-200 ${
                activeTab === tab.value
                  ? isDark
                    ? 'bg-violet-400 text-[#0d0d12] border-violet-400'
                    : 'bg-violet-500 text-white border-violet-500'
                  : isDark
                    ? 'text-white/40 border-white/10 hover:border-white/20'
                    : 'text-[#888] border-[#ddd] hover:border-[#bbb]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className={`relative pl-6 border-l ${isDark ? 'border-white/8' : 'border-[#e5e5e5]'}`}
        >
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              tags={project.tags}
              description={project.description}
              link={project.link}
              linkLabel={project.linkLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
