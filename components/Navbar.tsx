import React, { useState, useEffect } from 'react';
    import { Link, useLocation } from 'react-router-dom';
    import { Menu, X, Shield } from 'lucide-react';
    import Button from './Button';
    import { NavItem } from '../types';
    
    const navItems: NavItem[] = [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'About', path: '/about' },
      { label: 'FAQ', path: '/faq' },
    ];
    
    const Navbar: React.FC = () => {
      const [isOpen, setIsOpen] = useState(false);
      const [scrolled, setScrolled] = useState(false);
      const location = useLocation();
    
      const toggleMenu = () => setIsOpen(!isOpen);
    
      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);
    
      return (
        <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center cursor-pointer">
                <Link to="/" className="flex items-center gap-2 group">
                  <div className="w-10 h-10 bg-brand-indigo rounded-xl flex items-center justify-center text-white transform group-hover:rotate-6 transition-transform">
                    <Shield size={20} fill="currentColor" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-2xl tracking-tight text-brand-dark leading-none">IAVA</span>
                    <span className="text-[10px] text-brand-indigo font-bold uppercase tracking-widest">Solutions</span>
                  </div>
                </Link>
              </div>
    
              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-sm font-medium transition-colors hover:text-brand-coral ${
                      location.pathname === item.path ? 'text-brand-indigo font-bold' : 'text-slate-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link to="/book-call">
                    <Button variant="primary" size="sm">
                    Book a Call
                    </Button>
                </Link>
              </div>
    
              {/* Mobile Menu Button */}
              <div className="flex items-center md:hidden">
                <button
                  onClick={toggleMenu}
                  className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-brand-indigo focus:outline-none"
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
    
          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-base font-medium hover:bg-brand-light ${
                       location.pathname === item.path ? 'text-brand-indigo bg-brand-light' : 'text-slate-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                 <div className="pt-4">
                    <Link to="/book-call" onClick={() => setIsOpen(false)}>
                        <Button fullWidth variant="primary">Book a Call</Button>
                    </Link>
                 </div>
              </div>
            </div>
          )}
        </nav>
      );
    };
    
    export default Navbar;