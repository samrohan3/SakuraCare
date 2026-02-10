import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import PeriodTracker from "./pages/PeriodTracker";
import MoodDiary from "./pages/MoodDiary";
import HealthMonitor from "./pages/HealthMonitor";
import PregnancyCare from "./pages/PregnancyCare";
import NotFound from "./pages/NotFound";
import VoiceMail from "./pages/VoiceMail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/period-tracker" element={<PeriodTracker />} />
          <Route path="/mood-diary" element={<MoodDiary />} />
          <Route path="/health" element={<HealthMonitor />} />
          <Route path="/voicemail" element={<VoiceMail />} />
          <Route path="/pregnancy" element={<PregnancyCare />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
