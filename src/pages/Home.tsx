import { useQuery } from "@tanstack/react-query";
import { spacexApi } from "../api/spacex";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useAllLaunches } from "../hooks/useLaunches";
import type { Launch } from "../types";

export const Home = () => {
  const { data: company, isLoading: companyLoading } = useQuery({
    queryKey: ["company"],
    queryFn: async () => {
      const { data } = await spacexApi.getCompany();
      return data;
    },
  });

  const { data: nextLaunch, isLoading: nextLoading } = useQuery({
    queryKey: ["next-launch"],
    queryFn: async () => {
      const { data } = await spacexApi.getNextLaunch();
      return data;
    },
  });

  const { data: allLaunches } = useAllLaunches();

  const chartData = allLaunches ? Object.entries(
    allLaunches.reduce((acc: Record<string, number>, launch: Launch) => {
      const year = new Date(launch.date_utc).getFullYear().toString();
      acc[year] = (acc[year] || 0) + 1;
      return acc;
    }, {})
  ).map(([year, count]) => ({ year, count })).slice(-10) : [];

  const loading = companyLoading || nextLoading;

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-2xl font-mono animate-pulse">ESTABLISHING CONNECTION...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="relative h-[80vh] flex flex-col items-center justify-center text-center p-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative z-10 max-w-4xl w-full">
          <header className="mb-12">
            <h1 className="text-7xl md:text-9xl font-black mb-4 tracking-tighter uppercase italic text-slate-900 dark:text-white">
              SpaceX
            </h1>
            <div className="h-1.5 w-32 bg-brand mx-auto mb-8" />
          </header>
          
          {nextLaunch && (
            <section className="mb-12">
              <h2 className="text-xs font-mono text-brand mb-4 uppercase tracking-[0.5em]">T-Minus Next Mission</h2>
              <p className="text-4xl md:text-6xl font-bold mb-4 text-slate-800 dark:text-slate-200">{nextLaunch.name}</p>
              <div className="text-5xl md:text-8xl font-black font-mono tracking-tighter text-slate-900 dark:text-slate-100">
                {new Date(nextLaunch.date_utc).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </section>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24 space-y-24">
        {company && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <section className="bg-slate-50 dark:bg-white/5 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-2xl">
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="w-3 h-3 bg-brand rounded-full animate-pulse" />
                Fleet Operations
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg mb-10">
                {company.summary}
              </p>
              <div className="grid grid-cols-2 gap-8 text-[11px] font-mono text-slate-500 uppercase tracking-widest">
                <Stat label="Founder" value={company.founder} />
                <Stat label="Valuation" value={`$${(company.valuation / 1e9).toFixed(0)}B`} />
                <Stat label="Staff" value={company.employees} />
                <Stat label="Base" value={company.headquarters.city} />
              </div>
            </section>

            <section className="h-[400px] bg-slate-50 dark:bg-white/5 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/10">
              <h2 className="text-sm font-mono text-slate-400 uppercase tracking-widest mb-8">Mission Frequency</h2>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="year" 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ 
                      backgroundColor: 'var(--tooltip-bg, #0f172a)', 
                      border: 'none', 
                      borderRadius: '12px', 
                      fontSize: '12px',
                      color: '#fff'
                    }}
                    itemStyle={{ color: '#fff' }}
                    labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 4, 4]}>
                    {chartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#06b6d4' : '#94a3b8'} className="opacity-40 dark:opacity-100" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

const Stat = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex flex-col gap-1">
    <span className="text-slate-400 dark:text-slate-300">{label}</span>
    <span className="text-slate-900 dark:text-white text-base font-bold">{value}</span>
  </div>
);
