interface SkillPillProps {
  skill: string;
}

export function SkillPill({ skill }: SkillPillProps) {
  return (
    <span className="skill-pill text-xs px-2.5 py-1 rounded cursor-pointer transition-transform duration-150 hover:-rotate-1 hover:scale-105 inline-block">
      {skill}
    </span>
  );
}
