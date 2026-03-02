import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { Layout } from "./layout/Layout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

// Inline pages for now - spaghetti style
const Home = () => <div className="p-8"><h1>Home</h1><p>Welcome to SpaceX Control</p></div>;
const Launches = () => <div className="p-8"><h1>Launches</h1><p>List of missions...</p></div>;
const Ships = () => <div className="p-8"><h1>Ships</h1><p>List of ships...</p></div>;
const NotFound = () => <div className="p-8"><h1>404</h1><p>Not Found</p></div>;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="launches" element={<Launches />} />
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
