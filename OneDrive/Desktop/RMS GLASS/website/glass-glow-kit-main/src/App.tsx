import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import OurWork from "./pages/OurWork";
import Windows from "./pages/Windows";
import Showers from "./pages/Showers";
import CustomMirrors from "./pages/services/CustomMirrors";
import GlassTabletops from "./pages/services/GlassTabletops";
import DoorGlass from "./pages/services/DoorGlass";
import About from "./pages/About";
import Testimonials from "./pages/about/Testimonials";
import FAQs from "./pages/about/FAQs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/windows" element={<Windows />} />
          <Route path="/showers" element={<Showers />} />
          <Route path="/services/custom-mirrors" element={<CustomMirrors />} />
          <Route path="/services/glass-tabletops" element={<GlassTabletops />} />
          <Route path="/services/door-glass" element={<DoorGlass />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/testimonials" element={<Testimonials />} />
          <Route path="/about/faqs" element={<FAQs />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
