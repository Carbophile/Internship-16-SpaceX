import { useEffect, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import { Ship, PaginatedResponse } from "../types";
import { Search, Anchor, Activity, Info } from "lucide-react";

const fetchShips = async ({ pageParam = 1, queryKey }: any) => {
  const [_key, search] = queryKey;
  const query: any = {};
  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  const response = await axios.post<PaginatedResponse<Ship>>("https://api.spacexdata.com/v4/ships/query", {
    query,
    options: {
      page: pageParam,
      limit: 10,
    },
  });
  return response.data;
};

export const Ships = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["ships", search],
    queryFn: fetchShips,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.nextPage : undefined),
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams({ search: e.target.value });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-8">Fleet</h1>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search ships..."
            value={search}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-brand outline-none"
          />
        </div>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="text-center py-20 text-red-500">Failed to load ships.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {data?.pages.map((page) =>
            page.docs.map((ship) => (
              <Link
                key={ship.id}
                to={`/ships/${ship.id}`}
                className="group flex flex-col sm:flex-row bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-brand transition-all hover:shadow-2xl"
              >
                <div className="w-full sm:w-48 h-48 sm:h-auto bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                  {ship.image ? (
                    <img
                      src={ship.image}
                      alt={ship.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Anchor className="w-12 h-12 text-slate-300 dark:text-slate-700" />
                    </div>
                  )}
                  {ship.active && (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded uppercase">
                      Active
                    </div>
                  )}
                </div>
                
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1">{ship.type}</div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-brand transition-colors">{ship.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                      <Activity className="w-4 h-4" />
                      {ship.home_port}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-brand group-hover:gap-3 transition-all uppercase tracking-tighter">
                    <Info className="w-4 h-4" />
                    Details
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      )}

      <div ref={loadMoreRef} className="py-10 text-center">
        {isFetchingNextPage ? (
          <div className="inline-block w-8 h-8 border-4 border-brand border-t-transparent rounded-full animate-spin" />
        ) : hasNextPage ? (
          <div className="text-slate-400 font-mono text-sm uppercase tracking-widest">Scroll for more fleet</div>
        ) : !isLoading && (
          <div className="text-slate-400 font-mono text-sm uppercase tracking-widest">End of fleet registry</div>
        )}
      </div>
    </div>
  );
};
