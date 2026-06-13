interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  link?: string;
  linkLabel?: string;
  accent?: string;
}

export function ProjectCard({ title, tags, description, link, linkLabel, accent }: ProjectCardProps) {
  const accentClass = accent === 'peach' ? 'text-rose-300' : 'text-violet-400';
  const dotClass = accent === 'peach' ? 'bg-rose-300' : 'bg-violet-400';

  return (
    <div className="proj-item py-3 relative">
      <div className={`absolute -left-6 top-4 w-2 h-2 rounded-full ${dotClass}`} />
      <p className={`text-[10px] mb-1 tracking-wide ${accentClass}`}>
        {tags.join(' · ')}
      </p>
      <p className="proj-title text-sm font-semibold mb-1">{title}</p>
      <p className="proj-desc text-xs leading-relaxed opacity-60 max-w-lg">{description}</p>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-[10px] mt-1.5 inline-block ${accentClass}`}
        >
          ↗ {linkLabel ?? link}
        </a>
      )}
    </div>
  );
}