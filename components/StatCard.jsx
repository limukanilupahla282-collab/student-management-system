
export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBackground,
}) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="text-3xl font-bold text-slate-800 mt-3">
            {value}
          </h3>

          <p className="text-xs text-slate-500 mt-2">
            {description}
          </p>
        </div>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBackground}`}
        >
          <Icon size={24} className={iconColor} />
        </div>

      </div>
    </div>
  );
}
