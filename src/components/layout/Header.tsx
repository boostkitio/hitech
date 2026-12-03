import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, Mail, MapPin } from 'lucide-react';
import Instagram from '../common/InstagramIcon';
import Logo from '../common/Logo';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPriceMenuOpen, setIsPriceMenuOpen] = useState(false);
  const [isTreatmentsMenuOpen, setIsTreatmentsMenuOpen] = useState(false);
  const location = useLocation();
  const priceMenuTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const treatmentsMenuTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Check if we're on a page that has a white background from the top
  const isOnWhiteBackgroundPage = location.pathname.startsWith('/treatments/') || location.pathname === '/booking';
  
  // Close mobile menu and scroll to top when route changes
  // Using a layout effect approach to avoid the cascading render warning
  const locationKey = location.key;
  useEffect(() => {
    // Scroll to top when route changes
    window.scrollTo(0, 0);
  }, [locationKey]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handlePriceMenuEnter = () => {
    if (priceMenuTimer.current) {
      clearTimeout(priceMenuTimer.current);
    }
    setIsPriceMenuOpen(true);
  };

  const handlePriceMenuLeave = () => {
    priceMenuTimer.current = setTimeout(() => {
      setIsPriceMenuOpen(false);
    }, 200); // 200ms delay to allow mouse to travel to menu
  };

  const handleTreatmentsMenuEnter = () => {
    if (treatmentsMenuTimer.current) {
      clearTimeout(treatmentsMenuTimer.current);
    }
    setIsTreatmentsMenuOpen(true);
  };

  const handleTreatmentsMenuLeave = () => {
    treatmentsMenuTimer.current = setTimeout(() => setIsTreatmentsMenuOpen(false), 200);
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) => {
    const onLight = isScrolled || isOnWhiteBackgroundPage;
    if (isActive) {
      if (onLight) {
        return 'relative px-3 py-2 text-sm font-bold text-primary-800 after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-800';
      } else {
        return 'relative px-3 py-2 text-sm font-bold text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white';
      }
    }
    return onLight
      ? 'relative px-3 py-2 text-sm font-medium text-neutral-800 hover:text-primary-600 transition-colors duration-300'
      : 'relative px-3 py-2 text-sm font-medium text-white hover:text-primary-200 transition-colors duration-300';
  };

  const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? 'text-2xl font-bold text-white visited:text-white bg-white/10 rounded-full px-6 py-2 underline underline-offset-8'
      : 'text-2xl font-bold text-white visited:text-white hover:bg-white/10 rounded-full px-6 py-2 transition-colors duration-200';
  };
  
  const priceListMenu = [
    { id: 'sofwave', name: 'Sofwave Skin Tightening' },
    { id: 'soprano-ice-platinum', name: 'Soprano Laser Hair Removal' },
    { id: 'electrolysis', name: 'Apilus xCell Pro Electrolysis' },
    { id: 'lynton-3juve', name: 'Lynton IPL & Laser Resurfacing' },
    { id: 'hydrafacial', name: 'Syndeo HydraFacial' },
    { id: 'skinpen', name: 'SkinPen Microneedling' },
    { id: 'dermalux', name: 'Dermalux LED Therapy' },
    { id: 'prp', name: 'PRP Restoration' },
    { id: 'botox', name: 'Anti-Wrinkle Injections' },
    { id: 'chemical-peels', name: 'Chemical Peels' },
    { id: 'facials', name: 'Facials' },
    { id: 'skin-boosters', name: 'Skin Boosters' },
    { id: 'fat-dissolving', name: 'Fat Dissolving' },
    { id: 'polynucleotides', name: 'Vitaran Polynucleotides' },
    { id: 'permanent-makeup', name: 'Permanent Makeup' },
    { id: 'gift-cards', name: 'Gift Cards' },
  ];
  
  const treatmentsMenu: { id: string; name: string; link?: string }[] = [
    { id: 'sofwave', name: 'Sofwave Skin Tightening', link: '/treatments/sofwave' },
    { id: 'hairremoval', name: 'Hair Removal Treatments' },
    { id: 'injectables', name: 'Injectable Treatments' },
    { id: 'skinrejuvenation', name: 'Skin Rejuvenation' },
    { id: 'advancedtherapies', name: 'Advanced Therapies' },
  ];
  
  return (
    <>
      {/* Top Menu Bar */}
      <div className="bg-primary-950 py-2.5 hidden md:block shadow-xs">
        <div className="container-custom">
          <div className="flex justify-end items-center sib:ml-6 sib:mr-0 text-sm font-medium">
            <a
              href="mailto:info@hitechaesthetics.com"
              className="flex items-center sib:ml-1.5 sib:mr-0 text-white hover:text-neutral-200 transition-colors duration-200"
            >
              <Mail size={15} />
              <span>info@hitechaesthetics.com</span>
            </a>
            <a
              href="tel:+441892338157"
              className="flex items-center sib:ml-1.5 sib:mr-0 text-white hover:text-neutral-200 transition-colors duration-200"
            >
              <Phone size={15} />
              <span>01892 338157</span>
            </a>
            <a
              href="https://maps.app.goo.gl/vH8fydk778fYzAus9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center sib:ml-1.5 sib:mr-0 text-white hover:text-neutral-200 transition-colors duration-200"
            >
              <MapPin size={15} />
              <span>Find Us</span>
            </a>
            <a
              href="https://www.instagram.com/hitechaesthetics/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center sib:ml-1.5 sib:mr-0 text-white hover:text-neutral-200 transition-colors duration-200"
            >
              <Instagram size={15} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Main Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        (isScrolled || isOnWhiteBackgroundPage) ? 'bg-white shadow-md py-3 top-0' : 'bg-transparent py-5 top-8'
      }`}>
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="relative z-10">
              <Logo color={(isScrolled || isOnWhiteBackgroundPage) ? '#A8A5A0' : '#ffffff'} />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center sib:ml-8 sib:mr-0">
              <NavLink to="/" className={navLinkClasses}>Home</NavLink>
              <NavLink to="/about" className={navLinkClasses}>About</NavLink>
              <div
                className="relative"
                onMouseEnter={handleTreatmentsMenuEnter}
                onMouseLeave={handleTreatmentsMenuLeave}
                onFocus={handleTreatmentsMenuEnter}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    if (treatmentsMenuTimer.current) {
                      clearTimeout(treatmentsMenuTimer.current);
                    }
                    setIsTreatmentsMenuOpen(false);
                  }
                }}
              >
                <NavLink to="/treatments" className={navLinkClasses}>
                  <span className="flex items-center">
                    Treatments
                    <ChevronDown
                      className={`ml-1 transition-transform duration-200 ${isTreatmentsMenuOpen ? 'rotate-180' : ''}`}
                      size={16}
                    />
                  </span>
                </NavLink>
                {isTreatmentsMenuOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-xl py-2 z-10 fade-in-fast">
                    {treatmentsMenu.map((item) => (
                      <Link
                        key={item.id}
                        to={item.link || `/treatments#${item.id}`}
                        onClick={() => setIsTreatmentsMenuOpen(false)}
                        className="block w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-primary-50 hover:text-primary-800 transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={handlePriceMenuEnter}
                onMouseLeave={handlePriceMenuLeave}
                onFocus={handlePriceMenuEnter}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    if (priceMenuTimer.current) {
                      clearTimeout(priceMenuTimer.current);
                    }
                    setIsPriceMenuOpen(false);
                  }
                }}
              >
                <NavLink to="/price-list" className={navLinkClasses}>
                  <span className="flex items-center">
                    Price List
                    <ChevronDown
                      className={`ml-1 transition-transform duration-200 ${isPriceMenuOpen ? 'rotate-180' : ''}`}
                      size={16}
                    />
                  </span>
                </NavLink>
                {isPriceMenuOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-xl py-2 z-10 fade-in-fast"
                  >
                    {priceListMenu.map((item) => (
                      <Link
                        key={item.id}
                        to={`/price-list#${item.id}`}
                        onClick={() => setIsPriceMenuOpen(false)}
                        className="block w-full text-left px-4 py-2.5 text-neutral-700 hover:bg-primary-50 hover:text-primary-800 transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <NavLink to="/skin-membership" className={navLinkClasses}>Skin Membership</NavLink>
              <NavLink to="/contact" className={navLinkClasses}>Contact</NavLink>
              <Link to="/booking" className="btn btn-primary btn-sm">Book Now</Link>
            </nav>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden z-10"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className={`h-6 w-6 ${(isScrolled || isOnWhiteBackgroundPage) ? 'text-primary-800' : 'text-white'}`} />
              ) : (
                <Menu className={`h-6 w-6 ${(isScrolled || isOnWhiteBackgroundPage) ? 'text-primary-800' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        <div 
          className={`fixed inset-0 bg-primary-900 shadow-2xl border-l-4 border-primary-800 z-40 transform transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          } md:hidden`}
          onClick={() => setIsOpen(false)}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 z-50 text-white bg-primary-800 rounded-full p-2 shadow-lg focus:outline-hidden"
            onClick={e => { e.stopPropagation(); setIsOpen(false); }}
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          <div className="h-full overflow-y-auto overscroll-contain" onClick={e => e.stopPropagation()}>
            <nav className="flex flex-col items-center sib:mt-6 sib:mb-0 min-h-full justify-center py-24">
              <NavLink 
                to="/" 
                className={mobileNavLinkClasses}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>
              <NavLink 
                to="/about" 
                className={mobileNavLinkClasses}
                onClick={() => setIsOpen(false)}
              >
                About
              </NavLink>
              <div>
                <button
                  onClick={() => setIsTreatmentsMenuOpen(!isTreatmentsMenuOpen)}
                  className={`block py-3 text-2xl font-bold text-white hover:bg-white/10 rounded-full px-6 transition-colors duration-200 w-full text-left`}
                >
                  Treatments
                </button>
                {isTreatmentsMenuOpen && (
                  <div className="pl-4 pt-2 pb-2 border-l-2 border-white/30">
                    {treatmentsMenu.map(item => (
                      <Link
                        key={item.id}
                        to={item.link || `/treatments#${item.id}`}
                        onClick={() => {
                          setIsTreatmentsMenuOpen(false);
                          setIsOpen(false);
                        }}
                        className="block py-2 text-lg font-bold text-white visited:text-white active:bg-white/10 rounded-sm px-4 transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <button
                  onClick={() => setIsPriceMenuOpen(!isPriceMenuOpen)}
                  className={`block py-3 text-2xl font-bold text-white hover:bg-white/10 rounded-full px-6 transition-colors duration-200 w-full text-left`}
                >
                  Price List
                </button>
                {isPriceMenuOpen && (
                  <div className="pl-4 pt-2 pb-2 border-l-2 border-white/30">
                    {priceListMenu.map(item => (
                      <Link
                        key={item.id}
                        to={`/price-list#${item.id}`}
                        onClick={() => {
                          setIsPriceMenuOpen(false);
                          setIsOpen(false);
                        }}
                        className="block py-2 text-lg font-bold text-white visited:text-white active:bg-white/10 rounded-sm px-4 transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <NavLink
                to="/skin-membership"
                className={mobileNavLinkClasses}
                onClick={() => setIsOpen(false)}
              >
                Skin Membership
              </NavLink>
              <NavLink
                to="/contact"
                className={mobileNavLinkClasses}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </NavLink>
              <Link
                to="/booking"
                className="btn btn-primary mt-4"
                onClick={() => setIsOpen(false)}
              >
                Book Now
              </Link>
              <div className="pt-8 flex flex-col items-center sib:mt-4 sib:mb-0">
                <a 
                  href="tel:+441892338157" 
                  className="flex items-center text-white sib:ml-2 sib:mr-0"
                >
                  <Phone size={20} />
                  <span className="text-lg">01892 338157</span>
                </a>
                <a
                  href="https://www.instagram.com/hitechaesthetics/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-white sib:ml-2 sib:mr-0"
                >
                  <Instagram size={20} />
                  <span className="text-lg">Instagram</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;