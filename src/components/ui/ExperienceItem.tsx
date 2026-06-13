interface ExperienceItemProps {
  title: string;
  company: string;
  date: string;
  description: string;
}

export function ExperienceItem({
  title,
  company,
  date,
  description,
}: ExperienceItemProps) {
  return (
    <div className="flex gap-4 py-4 border-t border-white/10">
      <div className="w-2 h-2 min-w-2 rounded-full bg-violet-400 mt-1 shrink-0" />
      <div>
        <p className="text-sm font-semibold mb-0.5">{title}</p>
        <p className="text-xs mb-0.5 text-violet-400">{company}</p>
        <p className="text-xs mb-1.5 opacity-50">{date}</p>
        <p className="text-xs leading-relaxed opacity-60">{description}</p>
      </div>
    </div>
  );
}
