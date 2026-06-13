interface AwardCardProps {
  icon: string;
  title: string;
  description: string;
}

export function AwardCard({ icon, title, description }: AwardCardProps) {
  return (
    <div className="award-card rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5">
      <p className="text-lg mb-2">{icon}</p>
      <p className="award-title text-xs font-semibold mb-1">{title}</p>
      <p className="award-desc text-xs leading-relaxed">{description}</p>
    </div>
  );
}
