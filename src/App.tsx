import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ConceptProvider } from './context/ConceptContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ManufacturingPage } from './pages/industries/ManufacturingPage';
import { RetailTextilePage } from './pages/industries/RetailTextilePage';
import { OilGasPage } from './pages/industries/OilGasPage';
import { AgroChemicalPage } from './pages/industries/AgroChemicalPage';
import { SteelMetallurgyPage } from './pages/industries/SteelMetallurgyPage';
import { PharmaLifeSciencesPage } from './pages/industries/PharmaLifeSciencesPage';
import { TrainingPage } from './pages/TrainingPage';
import { TrainingDetailPage } from './pages/TrainingDetailPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { CareerPage } from './pages/CareerPage';
import { PaymentPage } from './pages/PaymentPage';
import { GalleryPage } from './pages/GalleryPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';

// Admin Modules
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProtectedRoute } from './admin/ProtectedRoute';

// Scroll to top & show brief spinning loader on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 480);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!loading) return null;
  return (
    <div className="fixed inset-0 z-[9999] bg-white/85 backdrop-blur-sm flex items-center justify-center pointer-events-none">
      <div className="relative w-14 h-14 flex items-center justify-center">
        <div className="w-14 h-14 rounded-full border-4 border-blue-100 border-t-[#087FE5] border-r-[#38BDF8] animate-spin shadow-lg" />
        <div className="absolute w-3 h-3 rounded-full bg-[#087FE5] animate-pulse" />
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-[#087FE5] selection:text-white">
      {/* Hide public website navigation on admin routes */}
      {!isAdmin && <Navbar />}

      {/* Page Routing */}
      <main className="flex-grow">
        <Routes>
          {/* Homepage */}
          <Route path="/" element={<HomePage />} />

          {/* Core Information Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/why-choose-zisantech" element={<WhyChooseUsPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Services: Dedicated Slugs, Listing & Detail routes */}
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicesPage />} />
          <Route path="/services1/:category/:id" element={<ServicesPage />} />

          {/* Industries: "We Serve Industries" Landing & 6 Dedicated Sub-Pages */}
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/manufacturing" element={<ManufacturingPage />} />
          <Route path="/industries/retail-textile" element={<RetailTextilePage />} />
          <Route path="/industries/retail" element={<RetailTextilePage />} />
          <Route path="/industries/oil-gas" element={<OilGasPage />} />
          <Route path="/industries/oil-and-gas" element={<OilGasPage />} />
          <Route path="/industries/agro-chemical" element={<AgroChemicalPage />} />
          <Route path="/industries/steel" element={<SteelMetallurgyPage />} />
          <Route path="/industries/steel-metallurgy" element={<SteelMetallurgyPage />} />
          <Route path="/industries/pharma" element={<PharmaLifeSciencesPage />} />
          <Route path="/industries/pharma-life-sciences" element={<PharmaLifeSciencesPage />} />
          <Route path="/industries/:industryId" element={<IndustriesPage />} />

          {/* Training: 10 Functional + 5 Technical Modules */}
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/trainings" element={<TrainingPage />} />
          <Route path="/training-programmes" element={<TrainingPage />} />
          <Route path="/training/:slug" element={<TrainingDetailPage />} />
          <Route path="/training/:category/:id" element={<TrainingDetailPage />} />
          <Route path="/trainingprogrammes/:category/:id" element={<TrainingDetailPage />} />

          {/* Blogs: Listing & Individual Detail Pages */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blogs" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPage />} />

          {/* Public Custom Gallery Showcase */}
          <Route path="/gallery" element={<GalleryPage />} />

          {/* Admin Authentication & Management Dashboard */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Payment UI Workflow (Checkout, Success, Failure) */}
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment/checkout" element={<PaymentPage />} />
          <Route path="/payment/success" element={<PaymentPage />} />
          <Route path="/payment/failure" element={<PaymentPage />} />

          {/* Fallback to home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {/* Hide public website footer on admin routes */}
      {!isAdmin && <Footer />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ConceptProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppLayout />
      </BrowserRouter>
    </ConceptProvider>
  );
};

export default App;
