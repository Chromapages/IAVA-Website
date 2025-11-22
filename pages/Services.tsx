import React from 'react';
import { Briefcase, Phone, Rocket, Check, ArrowRight, Shield, Users, Activity } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* New Header Design */}
      <div className="relative bg-brand-light pt-32 pb-48 overflow-hidden">
         {/* Background Blobs */}
         <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-50 animate-blob"></div>
         <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 text-brand-indigo text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
                 <span className="w-2 h-2 rounded-full bg-brand-coral"></span> 
                 Our Expertise
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight">
                Solutions That <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo to-brand-accent">
                    Scale With You
                </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
                Flexible virtual assistant and call center services designed to support every stage of your agency's growth cycle.
            </p>
            
            {/* Quick Feature Pills */}
            <div className="flex flex-wrap justify-center gap-4">
                {[
                    { label: "Dedicated VAs", icon: Users },
                    { label: "Inbound Support", icon: Phone },
                    { label: "Data Security", icon: Shield },
                    { label: "CRM Mgmt", icon: Activity }
                ].map((tag, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium">
                        <tag.icon size={16} className="text-brand-indigo" />
                        {tag.label}
                    </div>
                ))}
            </div>
         </div>

         {/* Wave Transition */}
         <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
            <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
            </svg>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
        
        {/* Service Block 1: Virtual Assistants */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-indigo text-xs font-bold tracking-wide uppercase mb-4">
                 Dedicated Support
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Virtual Insurance Assistants</h2>
            
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Our core offering. A dedicated remote team member who works exclusively for your agency. 
              They log into your systems, use your email domain, and follow your SOPs.
            </p>
            <h3 className="font-bold text-slate-900 mb-4">What they handle:</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Quoting Assistance", 
                "Policy Checking", 
                "Certificates of Insurance",
                "Endorsements",
                "Renewal Reviews",
                "Data Entry & CRM Mgmt"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                    <Check size={14} />
                  </div> 
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/pricing"><Button variant="primary" size="lg" className="shadow-lg shadow-brand-coral/30">View VA Pricing</Button></Link>
          </div>
          <div className="order-1 lg:order-2 relative">
             <div className="absolute -top-10 -right-10 w-full h-full bg-brand-light rounded-[3rem] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Team meeting" 
              className="rounded-[2rem] shadow-2xl"
            />
          </div>
        </div>

        {/* Service Block 2: Call Center */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="order-1 relative">
            <div className="absolute -bottom-10 -left-10 w-full h-full bg-brand-light rounded-[3rem] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Call center agent" 
              className="rounded-[2rem] shadow-2xl"
            />
          </div>
          <div className="order-2">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-indigo text-xs font-bold tracking-wide uppercase mb-4">
                 Scalable Voice
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Call Center Capabilities</h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Need more than a single assistant? Our call center solutions provide scalable inbound and outbound support 
              to ensure you never miss a lead or a client call.
            </p>
            
            <div className="space-y-6 mb-10">
                {[
                    { title: "Inbound Routing", desc: "Overflow support or primary reception line." },
                    { title: "Outbound Campaigns", desc: "Lead reactivation, renewal reminders, and cross-sell appointments." },
                    { title: "QA & Reporting", desc: "Weekly detailed reports on call volume, duration, and outcomes." }
                ].map((item, i) => (
                     <div key={i} className="flex gap-4">
                         <div className="w-10 h-10 rounded-xl bg-brand-indigo text-white flex items-center justify-center flex-shrink-0 shadow-lg shadow-brand-indigo/30">
                             <Phone size={20} />
                         </div>
                         <div>
                             <h4 className="font-bold text-slate-900">{item.title}</h4>
                             <p className="text-slate-500 text-sm">{item.desc}</p>
                         </div>
                     </div>
                ))}
            </div>
            <Link to="/book-call"><Button variant="outline" size="lg">Discuss Call Center Needs</Button></Link>
          </div>
        </div>

        {/* Service Block 3: New Agency Launch - UPDATED TO DARK THEME FOR CONTRAST */}
        <div className="bg-brand-indigo text-white p-10 md:p-16 rounded-[3rem] relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-coral opacity-20 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
             
             <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                <div className="w-24 h-24 bg-white/10 rounded-3xl backdrop-blur-md border border-white/20 flex items-center justify-center flex-shrink-0 text-brand-coral shadow-xl">
                  <Rocket size={48} />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">New Agency Launch Support</h2>
                  <p className="text-indigo-100 text-lg leading-relaxed">
                    Starting scratch? Don't burn your capital on a full-time local hire before you have the cash flow. 
                    Our 'Starter' plan is designed for new agency owners who need part-time help.
                  </p>
                </div>
                <div>
                  <Link to="/pricing">
                    <Button variant="white" size="lg" className="shadow-xl">Check Starter Plan</Button>
                  </Link>
                </div>
             </div>
        </div>

      </div>
    </div>
  );
};

export default Services;