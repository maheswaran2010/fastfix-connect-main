import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection from "./pages/RoleSelection";
import UserAuth from "./pages/auth/UserAuth";
import ShopAuth from "./pages/auth/ShopAuth";
import AdminAuth from "./pages/auth/AdminAuth";
import UserDashboard from "./pages/dashboards/UserDashboard";
import ShopDashboard from "./pages/dashboards/ShopDashboard";
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RoleSelection />} />
          
          {/* Auth Routes */}
          <Route path="/user/auth" element={<UserAuth />} />
          <Route path="/shop/auth" element={<ShopAuth />} />
          <Route path="/admin/auth" element={<AdminAuth />} />
          
          {/* Dashboard Routes */}
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/shop/dashboard" element={<ShopDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
