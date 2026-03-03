import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { Layout } from "./layout/Layout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Home } from "./pages/Home";
import { Launches } from "./pages/Launches";
import { LaunchDetail } from "./pages/LaunchDetail";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

const Ships = () => <div className="p-20 text-center"><h1>Ships Page</h1><p>Under construction...</p></div>;
const NotFound = () => <div className="p-20 text-center"><h1>404</h1><p>Not Found</p></div>;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="launches" element={<Launches />} />
              <Route path="launches/:id" element={<LaunchDetail />} />
              <Route path="ships" element={<Ships />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
