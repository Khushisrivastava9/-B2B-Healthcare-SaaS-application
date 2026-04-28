interface MetricsCardProps {
  icon: string;
  label: string;
  value: number | string;
  color: string;
}

export default function MetricsCard({ icon, label, value, color }: MetricsCardProps) {
  return (
    <div className={`${color} rounded-lg shadow-md p-6 text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-90">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="text-5xl opacity-20">{icon}</div>
      </div>
    </div>
  );
}
