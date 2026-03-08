import { useParams, Link } from "react-router-dom";
import { useShip } from "../hooks/useShips";
import { withLoading } from "../hoc/withLoading";
import type { Ship } from "../types";
import { ArrowLeft, Anchor, MapPin, Hash, Weight, Activity, Calendar } from "lucide-react";

interface Props {
  data: Ship;
}

const ShipDetailView = ({ data: ship }: Props) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/ships" className="inline-flex items-center gap-2 text-slate-500 hover:text-brand transition-colors mb-8 group font-medium">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Fleet
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 aspect-square lg:aspect-auto relative shadow-2xl">
          {ship?.image ? (
            <img src={ship.image} alt={ship.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Anchor className="w-32 h-32 text-slate-300 dark:text-slate-700" />
            </div>
          )}
          {ship?.active && (
            <div className="absolute top-6 left-6 px-4 py-2 bg-emerald-500 text-white font-black rounded-full uppercase tracking-tighter shadow-lg">
              Operational
            </div>
          )}
        </div>

        <div className="space-y-10">
          <header>
            <div className="text-sm font-mono text-brand mb-2 uppercase tracking-[0.3em]">{ship?.type}</div>
            <h1 className="text-5xl font-black tracking-tight">{ship?.name}</h1>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <InfoCard icon={<MapPin />} label="Home Port" value={ship?.home_port} />
            <InfoCard icon={<Activity />} label="Status" value={ship?.status || "Unknown"} />
            <InfoCard icon={<Hash />} label="MMSI" value={ship?.mmsi?.toString() || "N/A"} />
            <InfoCard icon={<Weight />} label="Mass" value={ship?.mass_kg ? `${ship.mass_kg.toLocaleString()} kg` : "N/A"} />
            <InfoCard icon={<Calendar />} label="Built" value={ship?.year_built?.toString() || "N/A"} />
            <InfoCard icon={<Anchor />} label="Roles" value={ship?.roles?.join(", ") || "N/A"} />
          </div>

          <div className="bg-slate-50 dark:bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-slate-200 dark:border-white/10">
            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-slate-400">Technical Registry</h3>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500">IMO</span>
                <span className="font-bold text-slate-900 dark:text-white">{ship?.imo || "---"}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500">ABS</span>
                <span className="font-bold text-slate-900 dark:text-white">{ship?.abs || "---"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Class</span>
                <span className="font-bold text-slate-900 dark:text-white">{ship?.class || "---"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const InfoCard = ({ icon, label, value }: InfoCardProps) => (
  <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="p-3 bg-brand/10 rounded-xl text-brand">
      {icon}
    </div>
    <div>
      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1">{label}</div>
      <div className="font-bold text-slate-900 dark:text-white">{value}</div>
    </div>
  </div>
);

const ShipDetailWithLoading = withLoading(ShipDetailView);

export const ShipDetail = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useShip(id!);

  return <ShipDetailWithLoading data={data as Ship} isLoading={isLoading} error={error} />;
};
