import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Factory,
  ShoppingBag,
  Fuel,
  Sprout,
  Workflow,
  FlaskConical,
  Award,
  GraduationCap,
  Cpu,
  Layers,
  BookOpen,
  Briefcase,
  Users,
  Building2
} from 'lucide-react';
import { SERVICES, TRAINING_MODULES, INDUSTRIES, COMPANY_INFO } from '../data/siteData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileTrainingOpen, setMobileTrainingOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const [showUtilityBar, setShowUtilityBar] = useState(true);
  const lastScrollYRef = useRef(0);
  const isTogglingRef = useRef(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (isTogglingRef.current) {
        lastScrollYRef.current = window.scrollY;
        return;
      }

      const currentY = window.scrollY;
      const diff = currentY - lastScrollYRef.current;

      if (currentY <= 20) {
        setShowUtilityBar((prev) => {
          if (!prev) {
            isTogglingRef.current = true;
            setTimeout(() => { isTogglingRef.current = false; }, 350);
          }
          return true;
        });
        lastScrollYRef.current = currentY;
      } else if (diff > 15 && currentY > 120) {
        setShowUtilityBar((prev) => {
          if (prev) {
            isTogglingRef.current = true;
            setTimeout(() => { isTogglingRef.current = false; }, 350);
          }
          return false;
        });
        lastScrollYRef.current = currentY;
      } else if (diff < -15) {
        setShowUtilityBar((prev) => {
          if (!prev) {
            isTogglingRef.current = true;
            setTimeout(() => { isTogglingRef.current = false; }, 350);
          }
          return true;
        });
        lastScrollYRef.current = currentY;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeActive = location.pathname === '/';
  const isServicesActive = location.pathname.startsWith('/services') || location.pathname.startsWith('/services1');
  const isTrainingActive = location.pathname.startsWith('/training');
  const isIndustriesActive = location.pathname.startsWith('/industries');
  const isCompanyActive = location.pathname === '/about' || location.pathname === '/career';
  const isContactActive = location.pathname === '/contact';

  // Dedicated consultation navigation handler (responsive across desktop, tablet, and mobile)
  const handleRequestConsultation = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    if (location.pathname === '/contact') {
      const el = document.getElementById('inquiry-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      navigate('/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Smooth scroll handler to stay on the Homepage, or navigate to Homepage first if on another route
  const scrollToSection = (sectionId: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      if (sectionId === 'top') {
        navigate('/');
        return;
      }
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return;
    }

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Robust hover bridge: generous 450ms timeout ensures dropdown never vanishes unexpectedly
  const handleMouseEnter = (menuName: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 450);
  };

  const handleDropdownClick = (menuName: string, sectionId: string) => {
    if (activeDropdown === menuName) {
      if (menuName === 'services') {
        navigate('/services');
      } else if (menuName === 'training') {
        navigate('/training');
      } else {
        scrollToSection(sectionId);
      }
    } else {
      setActiveDropdown(menuName);
    }
  };

  const TRAINING_PATH_MAP: Record<string, string> = {
    'SAP-SD': '/training/sap-sd',
    'SAP-MM': '/training/sap-mm',
    'SAP-PP': '/training/sap-pp',
    'SAP-QM': '/training/sap-qm',
    'SAP-FICO': '/training/sap-fico',
    'SAP-HCM': '/training/sap-hcm',
    'SAP-CCM': '/training/sap-ccm',
    'SAP-LE': '/training/sap-le',
    'SAP-TM': '/training/sap-tm',
    'SAP-EWM': '/training/sap-ewm',
    'SAP-ARIBA': '/training/sap-ariba',
    'SAP-ABAP': '/training/sap-abap',
    'SAP-BASIS': '/training/sap-basis',
    'SAP-PI-PO': '/training/sap-pi-po',
    'SAP-CPI': '/training/sap-cpi',
    'SAP-CIDS': '/training/sap-cids',
  };

  const industryIcons: Record<string, React.ReactNode> = {
    'manufacturing': <Factory className="w-4 h-4 text-[#063B83]" />,
    'retail-textile': <ShoppingBag className="w-4 h-4 text-[#087FE5]" />,
    'oil-gas': <Fuel className="w-4 h-4 text-[#063B83]" />,
    'agro-chemical': <Sprout className="w-4 h-4 text-[#087FE5]" />,
    'steel': <Workflow className="w-4 h-4 text-[#063B83]" />,
    'pharma': <FlaskConical className="w-4 h-4 text-[#087FE5]" />
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm font-sans">
      {/* 0. PREMIUM ANNOUNCEMENT TICKER BAR */}
      <div className="bg-[#087FE5] text-white text-[11px] sm:text-xs py-1.5 overflow-hidden border-b border-white/15 relative">
        <div
          className="flex whitespace-nowrap items-center gap-10 animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused] w-max"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 sm:gap-12 px-4">
              <Link
                to="/training"
                className="inline-flex items-center gap-2 font-medium text-white hover:text-blue-100 transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse flex-shrink-0" />
                <span className="font-bold tracking-wide uppercase text-white">New Batch Alert:</span>
                <span>SAP S/4HANA Functional &amp; Technical Live Batches Starting Soon — Limited Seats!</span>
              </Link>
              <span className="text-white/40">•</span>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-blue-100 transition-colors cursor-pointer"
              >
                <span>24/7 Dedicated S/4HANA Sandbox Access Included</span>
                <span className="underline underline-offset-2 text-white font-bold">Book Free Demo →</span>
              </Link>
              <span className="text-white/40">•</span>
              <Link
                to="/training"
                className="inline-flex items-center gap-2 font-medium text-white hover:text-blue-100 transition-colors cursor-pointer"
              >
                <span>Weekend &amp; Weekday Evening Batches Available (SD, MM, FICO, HCM, EWM, ABAP, CPI)</span>
              </Link>
              <span className="text-white/40">•</span>
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* 1. TOP MICRO-BAR: Smart Sticky Utility Bar (Hides on scroll down, shows on scroll up/top) */}
      <div
        className={`bg-[#f5f8fc] text-xs text-slate-600 hidden md:block overflow-hidden transition-all duration-300 ease-in-out ${
          showUtilityBar
            ? 'max-h-14 opacity-100 py-2 border-b border-slate-200'
            : 'max-h-0 opacity-0 py-0 border-b-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-3 lg:space-x-5">
            <a
              href={`mailto:${COMPANY_INFO.primaryEmail}`}
              className="flex items-center gap-1.5 text-slate-700 hover:text-[#063B83] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#087FE5]" />
              <span className="hidden xl:inline">{COMPANY_INFO.primaryEmail}</span>
              <span className="xl:hidden">{COMPANY_INFO.primaryEmail.split('@')[0]}@...</span>
            </a>
            <span className="text-slate-300">|</span>
            <a
              href={`tel:${COMPANY_INFO.primaryPhone}`}
              className="flex items-center gap-1.5 text-slate-700 hover:text-[#063B83] transition-colors font-medium whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#087FE5]" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>

          {/* Quick links & Consultation button */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={() => navigate('/career')}
              className="hover:text-[#087FE5] text-[11px] font-semibold text-slate-600 transition-colors cursor-pointer"
            >
              Careers
            </button>
            <span className="text-slate-300">|</span>
            <a
              href={COMPANY_INFO.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-6 h-6 rounded-full bg-white border border-slate-200 hover:bg-[#087FE5] hover:text-white hover:border-[#087FE5] flex items-center justify-center text-slate-600 font-bold text-[10px] transition-all"
              aria-label="LinkedIn"
            >
              in
            </a>
            <button
              onClick={handleRequestConsultation}
              className="px-4 py-1.5 bg-[#063B83] hover:bg-[#087FE5] text-white text-xs font-bold rounded shadow-sm transition-colors cursor-pointer"
            >
              Request Consultation
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER: Brand Logo (Left), Navigation (Center), Authentic SAP Gold Partner (Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-1.5 flex items-center justify-between relative">
        {/* Left: Official ZisanTech Brand Logo (Restored original clean vector logo) */}
        <button
          onClick={() => {
            if (location.pathname === '/') {
              scrollToSection('top');
            } else {
              navigate('/');
            }
          }}
          className="flex items-center gap-2 flex-shrink-0 cursor-pointer text-left navbar-logo-btn !transform-none !shadow-none"
          aria-label="ZisanTech Home"
        >
          <img
            src="/zisantech_enterprise_logo.png"
            alt="ZisanTech - INNOVATE • DEVELOP • GROW"
            className="h-9 sm:h-11 w-auto object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/zisantech_logo_transparent.png';
            }}
          />
        </button>

        {/* Center: Desktop Navigation Bar with Rich Interactive Preview Mega-Menus */}
        <nav className="hidden lg:flex items-center space-x-1 font-sans flex-nowrap whitespace-nowrap lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <button
            onClick={() => {
              if (location.pathname === '/') {
                scrollToSection('top');
              } else {
                navigate('/');
              }
            }}
            className={`px-3.5 py-2 text-sm tracking-wide whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer ${isHomeActive
              ? 'font-bold text-[#063B83] border-b-2 border-[#063B83]'
              : 'font-semibold text-slate-700 hover:text-[#063B83] border-b-2 border-transparent'
              }`}
          >
            Home
          </button>

          {/* 1. Services Dropdown (Preview Catalog - Stays on Homepage) */}
          <div
            className="relative py-2 flex-shrink-0"
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => handleDropdownClick('services', 'services')}
              className={`px-3.5 py-2 text-sm tracking-wide whitespace-nowrap flex-shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${isServicesActive
                ? 'font-bold text-[#063B83] border-b-2 border-[#063B83]'
                : 'font-semibold text-slate-700 hover:text-[#063B83] border-b-2 border-transparent'
                }`}
            >
              Services
              <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
            </button>

            {activeDropdown === 'services' && (
              <div
                className="absolute left-0 top-full pt-2 z-50 animate-fade-in whitespace-normal"
                onMouseEnter={() => handleMouseEnter('services')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-[660px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-2xl p-6 grid grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                      <Cpu className="w-4 h-4 text-[#063B83]" />
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#063B83]">SAP Services</h4>
                    </div>
                    <ul className="space-y-1">
                      {SERVICES.filter(s => s.category === 'SAP Services').map((s) => (
                        <li key={s.id}>
                          <Link
                            to={`/services/${s.slug}`}
                            onClick={() => setActiveDropdown(null)}
                            className="w-full text-left p-2 rounded hover:bg-[#f5f8fc] text-xs transition-colors group cursor-pointer block"
                          >
                            <span className="font-bold text-slate-900 group-hover:text-[#063B83] block">{s.title}</span>
                            <span className="text-[11px] font-semibold text-slate-600 line-clamp-1">{s.shortDesc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                      <Layers className="w-4 h-4 text-[#087FE5]" />
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#087FE5]">Enterprise & Cloud Solutions</h4>
                    </div>
                    <ul className="space-y-1">
                      {SERVICES.filter(s => s.category === 'Enterprise & Cloud Solutions').map((s) => (
                        <li key={s.id}>
                          <Link
                            to={`/services/${s.slug}`}
                            onClick={() => setActiveDropdown(null)}
                            className="w-full text-left p-2 rounded hover:bg-[#f5f8fc] text-xs transition-colors group cursor-pointer block"
                          >
                            <span className="font-bold text-slate-900 group-hover:text-[#087FE5] block">{s.title}</span>
                            <span className="text-[11px] font-semibold text-slate-600 line-clamp-1">{s.shortDesc}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to="/services"
                        onClick={() => setActiveDropdown(null)}
                        className="text-xs font-extrabold text-[#063B83] hover:text-[#087FE5] flex items-center gap-1 cursor-pointer"
                      >
                        Explore All 13 Services <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Training Dropdown (Preview Catalog - Stays on Homepage) */}
          <div
            className="relative py-2 flex-shrink-0"
            onMouseEnter={() => handleMouseEnter('training')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => handleDropdownClick('training', 'training')}
              className={`px-3.5 py-2 text-sm tracking-wide whitespace-nowrap flex-shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${isTrainingActive
                ? 'font-bold text-[#063B83] border-b-2 border-[#063B83]'
                : 'font-semibold text-slate-700 hover:text-[#063B83] border-b-2 border-transparent'
                }`}
            >
              SAP Training
              <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${activeDropdown === 'training' ? 'rotate-180' : ''}`} />
            </button>

            {activeDropdown === 'training' && (
              <div
                className="absolute left-1/2 -translate-x-[48%] top-full pt-2 z-50 animate-fade-in whitespace-normal"
                onMouseEnter={() => handleMouseEnter('training')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-[680px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-2xl p-6 grid grid-cols-2 gap-6 overflow-hidden">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                      <GraduationCap className="w-4 h-4 text-[#063B83]" />
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#063B83]">Functional Modules Preview</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-1 max-h-[280px] overflow-y-auto pr-1">
                      {TRAINING_MODULES.filter(t => t.type === 'functional').map((t) => {
                        const code = t.code;
                        const title = t.title;
                        const path = TRAINING_PATH_MAP[code] || `/training/${t.slug}`;
                        return (
                          <button
                            key={t.id}
                            onClick={() => {
                              setActiveDropdown(null);
                              navigate(path);
                            }}
                            className="w-full text-left p-1.5 rounded hover:bg-[#f5f8fc] text-xs group block cursor-pointer min-w-0"
                          >
                            <span className="font-extrabold text-[#087FE5] block text-[10px]">{code}</span>
                            <span className="text-slate-900 group-hover:text-[#063B83] font-bold truncate block">{title.split(' (')[0]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                      <Cpu className="w-4 h-4 text-[#087FE5]" />
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#087FE5]">Technical Modules Preview</h4>
                    </div>
                    <ul className="space-y-1">
                      {TRAINING_MODULES.filter(t => t.type === 'technical').map((t) => {
                        const path = TRAINING_PATH_MAP[t.code] || `/training/${t.slug}`;
                        return (
                          <li key={t.id}>
                            <button
                              onClick={() => {
                                setActiveDropdown(null);
                                navigate(path);
                              }}
                              className="w-full text-left flex items-center gap-1.5 p-1.5 rounded hover:bg-[#f5f8fc] text-xs group cursor-pointer min-w-0"
                            >
                              <span className="font-extrabold text-[#063B83] text-[10px] flex-shrink-0">{t.code}</span>
                              <span className="text-slate-900 group-hover:text-[#087FE5] font-bold truncate block flex-1" title={t.title}>{t.title}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-4 p-3 rounded-lg bg-[#f5f8fc] border border-slate-200">
                      <p className="text-xs font-extrabold text-[#063B83]">100% Placement & Live Sandbox</p>
                      <p className="text-[10px] font-bold text-slate-700 mt-0.5">Hands-on real enterprise scenarios</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Industries Dropdown (Preview Catalog - Stays on Homepage) */}
          <div
            className="relative py-2 flex-shrink-0"
            onMouseEnter={() => handleMouseEnter('industries')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => handleDropdownClick('industries', 'industries')}
              className={`px-3.5 py-2 text-sm tracking-wide whitespace-nowrap flex-shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${isIndustriesActive
                ? 'font-bold text-[#063B83] border-b-2 border-[#063B83]'
                : 'font-semibold text-slate-700 hover:text-[#063B83] border-b-2 border-transparent'
                }`}
            >
              Industries
              <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${activeDropdown === 'industries' ? 'rotate-180' : ''}`} />
            </button>

            {activeDropdown === 'industries' && (
              <div
                className="absolute left-1/2 -translate-x-[62%] top-full pt-2 z-50 animate-fade-in whitespace-normal"
                onMouseEnter={() => handleMouseEnter('industries')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-[600px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-2xl p-6 overflow-hidden">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#063B83]">
                      We Serve Industries
                    </h4>
                    <button
                      onClick={() => {
                        setActiveDropdown(null);
                        navigate('/industries');
                      }}
                      className="text-xs text-[#087FE5] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                    >
                      View All 6 Industries <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {INDUSTRIES.map((ind) => (
                      <button
                        key={ind.id}
                        onClick={() => {
                          setActiveDropdown(null);
                          navigate(`/industries/${ind.id}`);
                        }}
                        className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#f5f8fc] border border-transparent hover:border-slate-200 transition-all group cursor-pointer min-w-0"
                      >
                        <div className="p-2 rounded-md bg-slate-100 group-hover:bg-[#063B83] group-hover:text-white transition-colors flex-shrink-0">
                          {industryIcons[ind.id] || <Building2 className="w-4 h-4 text-[#063B83]" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-extrabold text-slate-900 group-hover:text-[#063B83] transition-colors truncate">
                            {ind.name}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-600 truncate mt-0.5" title={ind.tagline}>
                            {ind.tagline}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Company Dropdown (Preview & Scroll to Homepage Sections) */}
          <div
            className="relative py-2 flex-shrink-0"
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => handleDropdownClick('company', 'about')}
              className={`px-3.5 py-2 text-sm tracking-wide whitespace-nowrap flex-shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${isCompanyActive
                ? 'font-bold text-[#063B83] border-b-2 border-[#063B83]'
                : 'font-semibold text-slate-700 hover:text-[#063B83] border-b-2 border-transparent'
                }`}
            >
              Company
              <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
            </button>

            {activeDropdown === 'company' && (
              <div
                className="absolute right-0 top-full pt-2 z-50 animate-fade-in whitespace-normal"
                onMouseEnter={() => handleMouseEnter('company')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-[380px] bg-white border border-slate-200 rounded-xl shadow-2xl p-4 space-y-2">
                  <button
                    onClick={() => {
                      setActiveDropdown(null);
                      navigate('/about');
                    }}
                    className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#f5f8fc] transition-colors group cursor-pointer"
                  >
                    <div className="p-2 rounded bg-blue-50 text-[#063B83] group-hover:bg-[#063B83] group-hover:text-white transition-colors">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-slate-900 group-hover:text-[#063B83]">About ZisanTech</p>
                      <p className="text-[11px] font-semibold text-slate-600">Global enterprise technology & SAP practice</p>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setActiveDropdown(null);
                      navigate('/blog');
                    }}
                    className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#f5f8fc] transition-colors group cursor-pointer"
                  >
                    <div className="p-2 rounded bg-sky-50 text-[#087FE5] group-hover:bg-[#087FE5] group-hover:text-white transition-colors">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-extrabold text-slate-900 group-hover:text-[#087FE5]">Blogs & Insights</p>
                        <span className="px-1.5 py-0.5 rounded bg-sky-100 text-[#087FE5] text-[9px] font-extrabold">New</span>
                      </div>
                      <p className="text-[11px] font-semibold text-slate-600">SAP S/4HANA migration & tech articles</p>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setActiveDropdown(null);
                      navigate('/why-choose-us');
                    }}
                    className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#f5f8fc] transition-colors group cursor-pointer"
                  >
                    <div className="p-2 rounded bg-blue-50 text-[#063B83] group-hover:bg-[#063B83] group-hover:text-white transition-colors">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-slate-900 group-hover:text-[#063B83]">Why Choose Us</p>
                      <p className="text-[11px] font-semibold text-slate-600">Expert consultants & 24/7 delivery</p>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              navigate('/contact');
            }}
            className={`px-3.5 py-2 text-sm tracking-wide whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer ${isContactActive
              ? 'font-bold text-[#063B83] border-b-2 border-[#063B83]'
              : 'font-semibold text-slate-700 hover:text-[#063B83] border-b-2 border-transparent'
              }`}
          >
            Contact
          </button>
        </nav>

        {/* Mobile / Tablet: Active Request Consultation Button + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={handleRequestConsultation}
            className="px-3 py-1.5 bg-[#063B83] hover:bg-[#087FE5] text-white text-xs font-bold rounded shadow-sm transition-colors cursor-pointer"
          >
            <span>Request Consultation</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded text-slate-700 hover:text-[#063B83] hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-[#063B83] tracking-wider uppercase font-mono">
              ZisanTech Solutions
            </span>
            <button
              onClick={handleRequestConsultation}
              className="px-3.5 py-1.5 bg-[#063B83] hover:bg-[#087FE5] text-white text-xs font-bold rounded shadow-sm transition-colors cursor-pointer"
            >
              <span>Request Consultation</span>
            </button>
          </div>

          <div className="space-y-1">
            <button
              onClick={() => {
                if (location.pathname === '/') {
                  scrollToSection('top');
                } else {
                  navigate('/');
                  setMobileMenuOpen(false);
                }
              }}
              className={`w-full text-left block px-3 py-2 text-sm rounded ${isHomeActive
                ? 'font-bold text-[#063B83] bg-[#f5f8fc]'
                : 'font-semibold text-slate-700 hover:bg-[#f5f8fc]'
                }`}
            >
              Home
            </button>

            {/* Mobile Services Accordion Dropdown */}
            <div className="rounded-lg overflow-hidden">
              <div className="flex items-center justify-between w-full px-3 py-2 text-sm rounded hover:bg-[#f5f8fc]">
                <button
                  onClick={() => {
                    navigate('/services');
                    setMobileMenuOpen(false);
                  }}
                  className={`flex-1 text-left ${isServicesActive
                    ? 'text-[#063B83] font-bold'
                    : 'text-slate-800 font-semibold'
                    }`}
                >
                  Services
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setMobileServicesOpen(!mobileServicesOpen);
                  }}
                  className="p-1 rounded text-slate-500 hover:text-[#063B83]"
                  aria-label="Toggle Services Submenu"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#087FE5]' : ''
                      }`}
                  />
                </button>
              </div>

              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-2 bg-[#f8fafc] border-l-2 border-[#087FE5] my-1 space-y-3 text-xs">
                  {/* SAP Services Category */}
                  <div>
                    <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-[#063B83] mb-1.5">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>SAP Services</span>
                    </div>
                    <div className="space-y-1 pl-1">
                      {SERVICES.filter((s) => s.category === 'SAP Services').map((s) => (
                        <Link
                          key={s.id}
                          to={`/services/${s.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="w-full text-left py-1 text-slate-900 hover:text-[#063B83] block truncate font-bold text-xs"
                        >
                          • {s.title}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Enterprise & Cloud Category */}
                  <div>
                    <div className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[11px] text-[#087FE5] mb-1.5 pt-1 border-t border-slate-200/60">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Enterprise & Cloud</span>
                    </div>
                    <div className="space-y-1 pl-1">
                      {SERVICES.filter((s) => s.category === 'Enterprise & Cloud Solutions').map((s) => (
                        <Link
                          key={s.id}
                          to={`/services/${s.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="w-full text-left py-1 text-slate-900 hover:text-[#087FE5] block truncate font-bold text-xs"
                        >
                          • {s.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile SAP Training Accordion Dropdown */}
            <div className="rounded-lg overflow-hidden">
              <button
                onClick={() => setMobileTrainingOpen(!mobileTrainingOpen)}
                className="flex items-center justify-between w-full px-3 py-2.5 text-sm rounded hover:bg-[#f5f8fc] transition-colors"
              >
                <span
                  className={`text-left ${isTrainingActive
                    ? 'text-[#063B83] font-bold'
                    : 'text-slate-800 font-semibold'
                    }`}
                >
                  SAP Training
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${mobileTrainingOpen ? 'rotate-180 text-[#087FE5]' : 'text-slate-500'
                    }`}
                />
              </button>

              {mobileTrainingOpen && (
                <div className="pl-3 pr-2 py-2.5 bg-[#f8fafc] border-l-2 border-[#087FE5] my-1 space-y-3 text-xs animate-fade-in">
                  {/* Top Link to Main Training Page */}
                  <button
                    onClick={() => {
                      navigate('/training');
                      setMobileMenuOpen(false);
                      setMobileTrainingOpen(false);
                    }}
                    className="w-full text-center py-2 px-3 rounded-lg bg-[#E0F2FE] text-[#0369A1] font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs hover:bg-[#BAE6FD] transition-colors mb-2"
                  >
                    <span>View All 15 SAP Training Programs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {/* Functional Modules (10) */}
                  <div>
                    <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-[#063B83] mb-1.5 pb-1 border-b border-slate-200/60">
                      <GraduationCap className="w-3.5 h-3.5 text-[#063B83]" />
                      <span>Functional Modules (10)</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
                      {TRAINING_MODULES.filter((t) => t.type === 'functional').map((t) => {
                        const code = t.code;
                        const title = t.title.split(' (')[0];
                        const path = TRAINING_PATH_MAP[code] || `/training/${t.slug}`;
                        return (
                          <button
                            key={t.id}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileTrainingOpen(false);
                              navigate(path);
                            }}
                            className="text-left p-1.5 rounded-lg bg-white border border-slate-200/80 hover:border-[#087FE5] hover:bg-[#edf5fd] transition-colors block shadow-xs"
                          >
                            <span className="font-extrabold text-[#087FE5] block text-[10px] leading-tight">{code}</span>
                            <span className="text-slate-900 font-bold truncate block text-[11px] leading-snug">{title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Technical Modules (5) */}
                  <div>
                    <div className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[11px] text-[#087FE5] mb-1.5 pt-2 pb-1 border-b border-slate-200/60">
                      <Cpu className="w-3.5 h-3.5 text-[#087FE5]" />
                      <span>Technical Modules (5)</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 pr-1">
                      {TRAINING_MODULES.filter((t) => t.type === 'technical').map((t) => {
                        const path = TRAINING_PATH_MAP[t.code] || `/training/${t.slug}`;
                        return (
                          <button
                            key={t.id}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileTrainingOpen(false);
                              navigate(path);
                            }}
                            className="text-left p-1.5 rounded-lg bg-white border border-slate-200/80 hover:border-[#087FE5] hover:bg-[#edf5fd] transition-colors block shadow-xs"
                          >
                            <span className="font-extrabold text-[#063B83] block text-[10px] leading-tight">{t.code}</span>
                            <span className="text-slate-900 font-bold truncate block text-[11px] leading-snug">{t.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Academy Link */}
                  <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between">
                    <Link
                      to="/training"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileTrainingOpen(false);
                      }}
                      className="text-xs font-bold text-[#087FE5] hover:text-[#063B83] flex items-center gap-1 transition-colors"
                    >
                      <span>Explore All 15 Training Modules</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
            {/* Mobile Industries Dropdown */}
            <div className="space-y-1">
              <button
                onClick={() => setMobileIndustriesOpen(!mobileIndustriesOpen)}
                className="w-full text-left flex items-center justify-between px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-[#f5f8fc] rounded"
              >
                <span>Industries</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileIndustriesOpen ? 'rotate-180 text-[#087FE5]' : ''}`} />
              </button>

              {mobileIndustriesOpen && (
                <div className="bg-[#f5f8fc] rounded-xl p-3 space-y-2 border border-slate-200/80 mx-1">
                  <div className="grid grid-cols-1 gap-1.5">
                    {INDUSTRIES.map((ind) => (
                      <button
                        key={ind.id}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setMobileIndustriesOpen(false);
                          navigate(`/industries/${ind.id}`);
                        }}
                        className="text-left p-2 rounded-lg bg-white border border-slate-200/80 hover:border-[#087FE5] hover:bg-[#edf5fd] transition-colors flex items-center gap-2.5 shadow-xs"
                      >
                        <span className="text-[#087FE5]">{industryIcons[ind.id]}</span>
                        <span className="text-xs font-bold text-slate-900">{ind.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-slate-200/70">
                    <Link
                      to="/industries"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileIndustriesOpen(false);
                      }}
                      className="text-xs font-bold text-[#087FE5] hover:text-[#063B83] flex items-center gap-1"
                    >
                      <span>Explore All Industries</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Company Dropdown */}
            <div className="space-y-1">
              <button
                onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                className="w-full text-left flex items-center justify-between px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-[#f5f8fc] rounded"
              >
                <span>Company</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileCompanyOpen ? 'rotate-180 text-[#087FE5]' : ''}`} />
              </button>

              {mobileCompanyOpen && (
                <div className="bg-[#f5f8fc] rounded-xl p-3 space-y-1.5 border border-slate-200/80 mx-1">
                  {[
                    { label: 'About ZisanTech', path: '/about' },
                    { label: 'Why Choose Us', path: '/why-choose-us' },
                    { label: 'Blogs & Insights', path: '/blog' },
                    { label: 'Careers', path: '/career' }
                  ].map((item) => (
                    <button
                      key={item.path}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileCompanyOpen(false);
                        navigate(item.path);
                      }}
                      className="w-full text-left p-2 rounded-lg bg-white border border-slate-200/80 hover:border-[#087FE5] hover:bg-[#edf5fd] transition-colors text-xs font-bold text-slate-900 block shadow-xs"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => {
                navigate('/contact');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-[#f5f8fc] rounded"
            >
              Contact Us
            </button>
            <div className="pt-2">
              <button
                onClick={handleRequestConsultation}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-[#063B83] to-[#087FE5] hover:from-[#087FE5] hover:to-[#063B83] text-white text-xs font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
              >
                <span>Request Enterprise Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
