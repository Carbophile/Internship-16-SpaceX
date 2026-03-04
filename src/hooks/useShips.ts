import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { spacexApi } from "../api/spacex";

export const useShips = (search: string) => {
  return useInfiniteQuery({
    queryKey: ["ships", search],
    queryFn: async ({ pageParam = 1 }) => {
      const { data } = await spacexApi.queryShips(pageParam, search);
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.nextPage : undefined),
  });
};

export const useShip = (id: string) => {
  return useQuery({
    queryKey: ["ship", id],
    queryFn: async () => {
      const { data } = await spacexApi.getShip(id);
      return data;
    },
    enabled: !!id,
  });
};
