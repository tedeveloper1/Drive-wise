import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { VehicleProvider } from "@/contexts/VehicleContext";
import { AdminProvider } from "@/contexts/AdminContext";
import Index from "./pages/Index";
import Vehicles from "./pages/Vehicles";
import VehicleDetail from "./pages/VehicleDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyVehicles from "./pages/dashboard/MyVehicles";
import AddVehicle from "./pages/dashboard/AddVehicle";
import EditVehicle from "./pages/dashboard/EditVehicle";
import Favorites from "./pages/dashboard/Favorites";
import Notifications from "./pages/dashboard/Notifications";
import Settings from "./pages/dashboard/Settings";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVehicles from "./pages/admin/AdminVehicles";
import AdminBrands from "./pages/admin/AdminBrands";
import AdminBodyTypes from "./pages/admin/AdminBodyTypes";
import AdminEngineTypes from "./pages/admin/AdminEngineTypes";
import AdminTransmissions from "./pages/admin/AdminTransmissions";
import AdminDriveTypes from "./pages/admin/AdminDriveTypes";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminPlans from "./pages/admin/AdminPlans";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminSettings from "./pages/admin/AdminSettings";
import Brands from "./pages/Brands";
import SellYourCar from "./pages/SellYourCar";
import Pricing from "./pages/Pricing";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AdminProvider>
        <VehicleProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/vehicles" element={<Vehicles />} />
              <Route path="/vehicles/:id" element={<VehicleDetail />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/sell" element={<SellYourCar />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />}>
                <Route path="vehicles" element={<MyVehicles />} />
                <Route path="vehicles/:id/edit" element={<EditVehicle />} />
                <Route path="add-vehicle" element={<AddVehicle />} />
                <Route path="favorites" element={<Favorites />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="settings" element={<Settings />} />
              </Route>
              <Route path="/admin" element={<AdminDashboard />}>
                <Route path="vehicles" element={<AdminVehicles />} />
                <Route path="brands" element={<AdminBrands />} />
                <Route path="body-types" element={<AdminBodyTypes />} />
                <Route path="engine-types" element={<AdminEngineTypes />} />
                <Route path="transmissions" element={<AdminTransmissions />} />
                <Route path="drive-types" element={<AdminDriveTypes />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="plans" element={<AdminPlans />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </VehicleProvider>
      </AdminProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
