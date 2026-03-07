import { useSearchParams, Link } from "react-router-dom";
import { useLaunches } from "../hooks/useLaunches";
import { Search, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Clock, Rocket as RocketIcon } from "lucide-react";

export const Launches = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";
  const filter = searchParams.get("filter") || "all";

  const { data, isLoading, isError } = useLaunches(page, search, filter);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams({ search: e.target.value, filter, page: "1" });
  };

  const handleFilter = (newFilter: string) => {
    setSearchParams({ search, filter: newFilter, page: "1" });
  };

  const handlePage = (newPage: number) => {
    setSearchParams({ search, filter, page: String(newPage) });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-8">Missions</h1>
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search missions..."
              value={search}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-brand outline-none"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
            {["all", "success", "fail", "upcoming"].map((f) => (
              <button
                key={f}
                onClick={() => handleFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors whitespace-nowrap ${
                  filter === f
                    ? "bg-brand text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="text-center py-20 text-red-500">Failed to load missions.</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {data?.docs.map((launch) => (
              <Link
                key={launch.id}
                to={`/launches/${launch.id}`}
                className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden hover:border-brand transition-all hover:shadow-xl dark:hover:shadow-brand/5"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    {launch.links.patch.small ? (
                      <img src={launch.links.patch.small} alt={launch.name} className="w-16 h-16 object-contain" />
                    ) : (
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                        <RocketIcon className="w-8 h-8 text-slate-400" />
                      </div>
                    )}
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-mono text-slate-400 mb-1">#{launch.flight_number}</span>
                      {launch.upcoming ? (
                        <div className="flex items-center gap-1 text-blue-500 text-xs font-bold uppercase">
                          <Clock className="w-3 h-3" /> Upcoming
                        </div>
                      ) : launch.success ? (
                        <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold uppercase">
                          <CheckCircle2 className="w-3 h-3" /> Success
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-rose-500 text-xs font-bold uppercase">
                          <XCircle className="w-3 h-3" /> Failed
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand transition-colors">{launch.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
                    {launch.details || "No mission details available."}
                  </p>
                  <div className="text-xs font-mono text-slate-400">
                    {new Date(launch.date_utc).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => handlePage(page - 1)}
              disabled={!data?.hasPrevPage}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-mono">
              Page {data?.page} of {data?.totalPages}
            </span>
            <button
              onClick={() => handlePage(page + 1)}
              disabled={!data?.hasNextPage}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
