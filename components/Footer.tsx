import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, MapPin, Linkedin, Twitter, Facebook, ArrowRight } from 'lucide-react';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-brand-dark text-slate-300 mt-32">
      
      {/* Floating CTA Box */}
      <div className="absolute -top-24 left-0 w-full px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-brand-indigo to-brand-accent rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
            {/* Background decoration for CTA */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-coral opacity-20 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Still Need Our Support?</h2>
                <p className="text-indigo-100">Don't wait. Make a smart & logical quote here. Its pretty easy.</p>
            </div>
            
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <div className="relative">
                    <input 
                        type="email" 
                        placeholder="Enter Your Email" 
                        className="w-full md:w-64 pl-4 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-brand-coral"
                    />
                </div>
                <Button variant="primary" className="shadow-xl">Subscribe Now</Button>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 text-white">
              <div className="w-8 h-8 bg-brand-coral rounded-lg flex items-center justify-center">
                <Shield size={16} className="text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-xl">IAVA</span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Specialized virtual assistant solutions tailored for insurance agencies. Scale efficiently, reduce overhead, and focus on growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-brand-coral hover:text-white transition-all"><Linkedin size={18} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-brand-coral hover:text-white transition-all"><Twitter size={18} /></a>
              <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-brand-coral hover:text-white transition-all"><Facebook size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> Services</Link></li>
              <li><Link to="/pricing" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> Pricing</Link></li>
              <li><Link to="/careers" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> Careers</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-6">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/faq" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> FAQ</Link></li>
              <li><Link to="/blog" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> Blog</Link></li>
              <li><Link to="/case-studies" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> Case Studies</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-coral transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-brand-coral rounded-full"></span> Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-coral">
                    <Mail size={14} />
                </div>
                <span>support@iava.com</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-coral flex-shrink-0">
                    <MapPin size={14} />
                </div>
                <span>123 Insurance Row,<br />Business District, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-sm flex flex-col md:flex-row justify-between items-center text-slate-500">
          <div>&copy; {new Date().getFullYear()} IAVA Solutions. All rights reserved.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;