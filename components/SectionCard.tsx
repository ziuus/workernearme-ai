interface SectionCardProps {
  number?: string;
  title: string;
  description: string;
  icon?: string;
}

export default function SectionCard({ number, title, description, icon }: SectionCardProps) {
  return (
    <div className="group relative bg-white rounded-xl border border-gray-100 p-6 sm:p-8 hover:border-emerald-100 hover:shadow-lg hover:shadow-emerald-50/50 transition-all duration-300">
      {number && (
        <div className="text-3xl font-bold text-emerald-100 mb-3">
          {number}
        </div>
      )}
      <div className="flex items-start gap-3 mb-3">
        {icon && <span className="text-2xl">{icon}</span>}
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}
