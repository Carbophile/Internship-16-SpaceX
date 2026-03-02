import { useState, useEffect } from "react";
import axios from "axios";

export const Home = () => {
  const [company, setCompany] = useState<any>(null);
  const [nextLaunch, setNextLaunch] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [companyRes, launchRes] = await Promise.all([
          axios.get("https://api.spacexdata.com/v4/company"),
          axios.get("https://api.spacexdata.com/v4/launches/next")
        ]);
        setCompany(companyRes.data);
        setNextLaunch(launchRes.data);
      } catch (e) {
        console.error("Error fetching home data:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-900 text-white">
        <div className="text-2xl font-mono animate-pulse">INITIALIZING SYSTEMS...</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center p-6 bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        <header className="mb-16">
          <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter uppercase italic">
            SpaceX
          </h1>
          <div className="h-1 w-24 bg-brand mx-auto mb-8" />
        </header>
        
        {nextLaunch && (
          <section className="mb-16">
            <h2 className="text-sm font-mono text-brand mb-4 uppercase tracking-[0.3em]">Next Mission</h2>
            <p className="text-3xl md:text-5xl font-bold mb-4">{nextLaunch.name}</p>
            <div className="text-5xl md:text-7xl font-black font-mono tracking-tight text-slate-200">
              {new Date(nextLaunch.date_utc).toLocaleDateString()}
            </div>
          </section>
        )}

        {company && (
          <section className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 text-left max-w-2xl mx-auto">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand rounded-full" />
              Company Overview
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              {company.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              <div className="flex flex-col">
                <span className="text-slate-300 mb-1">Founder</span>
                {company.founder}
              </div>
              <div className="flex flex-col">
                <span className="text-slate-300 mb-1">Valuation</span>
                ${company.valuation.toLocaleString()}
              </div>
              <div className="flex flex-col">
                <span className="text-slate-300 mb-1">Employees</span>
                {company.employees}
              </div>
              <div className="flex flex-col">
                <span className="text-slate-300 mb-1">HQ</span>
                {company.headquarters.city}, {company.headquarters.state}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
