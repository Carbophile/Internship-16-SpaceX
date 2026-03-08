export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  upcoming: boolean;
  details: string | null;
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
    youtube_id: string | null;
    article: string | null;
    wikipedia: string | null;
  };
  rocket: string;
  flight_number: number;
  failures: Array<{
    time: number;
    altitude: number | null;
    reason: string;
  }>;
}

export interface PaginatedResponse<T> {
  docs: T[];
  totalDocs: number;
  offset: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface Ship {
  id: string;
  name: string;
  active: boolean;
  type: string;
  image: string | null;
  home_port: string;
  status: string | null;
  mmsi: number | null;
  mass_kg: number | null;
  year_built: number | null;
  roles: string[];
  imo: number | null;
  abs: number | null;
  class: number | null;
}

export interface Rocket {
  id: string;
  name: string;
}

export interface Company {
  name: string;
  founder: string;
  valuation: number;
  employees: number;
  summary: string;
  headquarters: {
    address: string;
    city: string;
    state: string;
  };
}
