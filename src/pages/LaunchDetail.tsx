import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Launch } from "../types";
import { ArrowLeft, Youtube, Calendar, Rocket as RocketIcon, Info, ExternalLink } from "lucide-react";

interface Rocket {
  name: string;
  id: string;
}

const fetchLaunchDetails = async (id: string) => {
  const launchRes = await axios.get<Launch>(`https://api.spacexdata.com/v4/launches/${id}`);
  const rocketRes = await axios.get<Rocket>(`https://api.spacexdata.com/v4/rockets/${launchRes.data.rocket}`);
  return { launch: launchRes.data, rocket: rocketRes.data };
};

export const LaunchDetail = () => {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["launch", id],
    queryFn: () => fetchLaunchDetails(id!),
    enabled: !!id,
  });

  if (isLoading) return <div className="p-20 text-center animate-pulse text-2xl font-mono">RETRIEVING MISSION DATA...</div>;
  if (isError) return <div className="p-20 text-center text-red-500">Error loading mission details.</div>;

  const { launch, rocket } = data!;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/launches" className="inline-flex items-center gap-2 text-slate-500 hover:text-brand transition-colors mb-8 group font-medium">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Missions
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          <div className="sticky top-24 space-y-8">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center justify-center">
              {launch.links.patch.large ? (
                <img src={launch.links.patch.large} alt={launch.name} className="w-full h-auto max-w-[250px]" />
              ) : (
                <RocketIcon className="w-32 h-32 text-slate-300 dark:text-slate-700" />
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Mission Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <Calendar className="w-5 h-5 text-brand" />
                  <span>{new Date(launch.date_utc).toLocaleDateString(undefined, { dateStyle: "long" })}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <RocketIcon className="w-5 h-5 text-brand" />
                  <span className="font-medium">{rocket.name}</span>
                </div>
                <div className="pt-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    launch.success ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                  }`}>
                    {launch.success ? "Successful Mission" : "Mission Failure"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {launch.links.youtube_id && (
                <a
                  href={`https://youtube.com/watch?v=${launch.links.youtube_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                  Watch Broadcast
                </a>
              )}
              {launch.links.wikipedia && (
                <a
                  href={launch.links.wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-bold transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  Wikipedia
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-12">
          <header>
            <h1 className="text-5xl font-black mb-4 tracking-tight">{launch.name}</h1>
            <p className="text-slate-500 dark:text-slate-400 font-mono">FLIGHT #{launch.flight_number}</p>
          </header>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Info className="w-6 h-6 text-brand" />
              Mission Details
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/30 p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
              {launch.details || "No official details available for this mission."}
            </p>
          </section>

          {!launch.success && launch.details && (
            <section className="bg-rose-500/5 border border-rose-500/20 p-8 rounded-3xl">
              <h2 className="text-xl font-bold text-rose-500 mb-4 uppercase tracking-wider">Failure Report</h2>
              <p className="text-rose-900 dark:text-rose-200 leading-relaxed italic">
                {/* 
                  The API v4 launch object sometimes has failure info in a failures array.
                  In v4 it is launch.failures: { time: number, altitude: number, reason: string }[]
                */}
                {(launch as any).failures?.[0]?.reason || "System anomaly during flight."}
              </p>
            </section>
          )}

          {launch.links.youtube_id && (
            <section>
              <h2 className="text-2xl font-bold mb-6">Mission Broadcast</h2>
              <div className="aspect-video rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${launch.links.youtube_id}`}
                  title="YouTube video player"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
