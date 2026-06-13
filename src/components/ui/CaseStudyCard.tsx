interface CaseStudyCardProps {
  label: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export function CaseStudyCard({ label, title, description, tags, link }: CaseStudyCardProps) {
  return (
    <div className="cs-card rounded-xl p-4 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5">
      <p className="text-[10px] tracking-wide mb-1.5 text-violet-400">
        {label} · {tags.join(' · ')}
      </p>
      <p className="text-sm font-semibold mb-1.5">{title}</p>
      <p className="text-xs leading-relaxed opacity-60">{description}</p>
      {link !== undefined && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] mt-2 inline-block text-violet-400"
        >
          ↗ View case study
        </a>
      )}
    </div>
  );
}