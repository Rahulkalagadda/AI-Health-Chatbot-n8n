import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Index from "./pages/Index";
import Chat from "./pages/Chat";
import HealthHub from "./pages/HealthHub";
import Appointment from "./pages/Appointment";
import PreventiveCare from "./pages/PreventiveCare";
import VaccinationSchedules from "./pages/VaccinationSchedules";
import HygieneTips from "./pages/HygieneTips";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/appointment" element={<Appointment />} />
              <Route path="/health-hub" element={<HealthHub />} />
              <Route path="/health-content/preventive-care" element={<PreventiveCare />} />
              <Route path="/health-content/vaccination-schedules" element={<VaccinationSchedules />} />
              <Route path="/health-content/hygiene-tips" element={<HygieneTips />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
