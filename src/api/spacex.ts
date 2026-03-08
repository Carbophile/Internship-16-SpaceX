import axios from "axios";
import type { Launch, PaginatedResponse, Ship, Company, Rocket } from "../types";

const API_URL = "https://api.spacexdata.com/v4";

interface QueryOptions {
  page?: number;
  limit?: number;
  sort?: Record<string, "asc" | "desc">;
}

export const spacexApi = {
  getCompany: () => axios.get<Company>(`${API_URL}/company`),
  getNextLaunch: () => axios.get<Launch>(`${API_URL}/launches/next`),
  
  queryLaunches: (page: number, search: string, filter: string) => {
    const query: Record<string, unknown> = {};
    if (search) query.name = { $regex: search, $options: "i" };
    if (filter === "success") query.success = true;
    if (filter === "fail") query.success = false;
    if (filter === "upcoming") query.upcoming = true;

    const options: QueryOptions = {
      page,
      limit: 12,
      sort: { date_utc: "desc" },
    };

    return axios.post<PaginatedResponse<Launch>>(`${API_URL}/launches/query`, {
      query,
      options,
    });
  },

  getLaunch: (id: string) => axios.get<Launch>(`${API_URL}/launches/${id}`),
  
  getRocket: (id: string) => axios.get<Rocket>(`${API_URL}/rockets/${id}`),

  queryShips: (page: number, search: string) => {
    const query: Record<string, unknown> = {};
    if (search) query.name = { $regex: search, $options: "i" };

    const options: QueryOptions = {
      page,
      limit: 10,
    };

    return axios.post<PaginatedResponse<Ship>>(`${API_URL}/ships/query`, {
      query,
      options,
    });
  },

  getShip: (id: string) => axios.get<Ship>(`${API_URL}/ships/${id}`),
  
  getAllLaunches: () => axios.get<Launch[]>(`${API_URL}/launches`),
};
