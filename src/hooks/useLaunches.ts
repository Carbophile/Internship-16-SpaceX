import { useQuery } from "@tanstack/react-query";
import { spacexApi } from "../api/spacex";
import type { Rocket } from "../types";

export const useLaunches = (page: number, search: string, filter: string) => {
  return useQuery({
    queryKey: ["launches", page, search, filter],
    queryFn: async () => {
      const { data } = await spacexApi.queryLaunches(page, search, filter);
      return data;
    },
  });
};

export const useLaunch = (id: string) => {
  return useQuery({
    queryKey: ["launch", id],
    queryFn: async () => {
      const { data: launch } = await spacexApi.getLaunch(id);
      const { data: rocket } = await spacexApi.getRocket(launch.rocket);
      return { launch, rocket: rocket as Rocket };
    },
    enabled: !!id,
  });
};

export const useAllLaunches = () => {
  return useQuery({
    queryKey: ["all-launches"],
    queryFn: async () => {
      const { data } = await spacexApi.getAllLaunches();
      return data;
    },
  });
};
