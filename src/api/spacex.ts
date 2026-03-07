import axios from "axios";
import type { Launch, PaginatedResponse, Ship } from "../types";

const API_URL = "https://api.spacexdata.com/v4";

export const spacexApi = {
  getCompany: () => axios.get(`${API_URL}/company`),
  getNextLaunch: () => axios.get(`${API_URL}/launches/next`),
  
  queryLaunches: (page: number, search: string, filter: string) => {
    const query: any = {};
    if (search) query.name = { $regex: search, $options: "i" };
    if (filter === "success") query.success = true;
    if (filter === "fail") query.success = false;
    if (filter === "upcoming") query.upcoming = true;

    return axios.post<PaginatedResponse<Launch>>(`${API_URL}/launches/query`, {
      query,
      options: {
        page,
        limit: 12,
        sort: { date_utc: "desc" },
      },
    });
  },

  getLaunch: (id: string) => axios.get<Launch>(`${API_URL}/launches/${id}`),
  
  getRocket: (id: string) => axios.get(`${API_URL}/rockets/${id}`),

  queryShips: (page: number, search: string) => {
    const query: any = {};
    if (search) query.name = { $regex: search, $options: "i" };

    return axios.post<PaginatedResponse<Ship>>(`${API_URL}/ships/query`, {
      query,
      options: {
        page,
        limit: 10,
      },
    });
  },

  getShip: (id: string) => axios.get<Ship>(`${API_URL}/ships/${id}`),
  
  getAllLaunches: () => axios.get<Launch[]>(`${API_URL}/launches`),
};
