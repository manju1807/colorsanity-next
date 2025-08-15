// Extracted TestimonialCard component for better readability
export default function TestimonialCard({
  quote,
  name,
  initials,
  role,
  gradient,
}: {
  quote: string;
  name: string;
  initials: string;
  role: string;
  gradient: string;
}) {
  return (
    <div
      className="bg-card border border-border/40 hover:border-border p-6 rounded-lg hover:shadow-xl transition-all relative overflow-hidden group card cursor-pointer"
      style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
    >
      <div className={`absolute top-0 left-0 w-full h-1 ${gradient}`}></div>
      <p className="text-sm md:text-md text-muted-foreground mb-4 italic">"{quote}"</p>
      <div className="flex items-center space-x-4">
        <div
          className={`h-10 w-10 ${gradient} rounded-full flex items-center justify-center text-white font-bold`}
        >
          {initials}
        </div>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
}
