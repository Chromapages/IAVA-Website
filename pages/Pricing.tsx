import React from 'react';
import { Check, HelpCircle, CreditCard, Zap, ShieldCheck, Calendar, Star } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { PricingTier } from '../types';

const tiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$950',
    period: '/month',
    description: 'Perfect for scratch agencies or solo producers needing part-time admin help.',
    features: [
      '20 Hours / Week',
      'General Admin & Data Entry',
      'Email Management',
      'Basic Quoting Assistance',
      'Weekly Activity Report',
      'Shared Success Manager'
    ],
    buttonText: 'Get Started',
    keyBenefit: 'Ideal for clearing inbox clutter and handling data entry backlogs.'
  },
  {
    name: 'Pro',
    price: '$1,800',
    period: '/month',
    description: 'Our most popular plan. A dedicated full-time professional for growing agencies.',
    features: [
      '40 Hours / Week (Full Time)',
      'Dedicated Virtual Assistant',
      'Inbound & Outbound Calls',
      'Advanced CRM/AMS Tasks',
      'Policy Checking & Renewals',
      'Claims Intake',
      'Bi-Weekly QA Coaching',
      'Replacement Guarantee'
    ],
    highlighted: true,
    buttonText: 'Choose Pro',
    keyBenefit: 'Functions like a local employee, but with zero payroll taxes or overhead.'
  },
  {
    name: 'Agency Elite',
    price: 'Custom',
    period: '',
    description: 'For established agencies needing a scalable team with management oversight.',
    features: [
      'Multiple Dedicated VAs',
      'Dedicated Team Lead / Manager',
      'Custom SOP Development',
      'Advanced KPI Reporting Dashboard',
      'After-Hours Coverage Options',
      'Volume Discounts',
      'Quarterly Strategy Reviews'
    ],
    buttonText: 'Contact Sales',
    keyBenefit: 'Turnkey department scaling with managed oversight included.'
  },
];

const Pricing: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-24">
        {/* New Header Design */}
        <div className="relative bg-brand-light pt-32 pb-48 overflow-hidden">
             {/* Background Blobs */}
             <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-50 animate-blob"></div>
             <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
             
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 text-brand-indigo text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
                     <span className="w-2 h-2 rounded-full bg-brand-coral"></span> 
                     Simple Pricing
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight">
                    Transparent, <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo to-brand-accent">
                        Flat-Rate Plans
                    </span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
                    No hidden fees, no long-term contracts, and no payroll taxes. 
                    Just a simple monthly subscription to grow your team.
                </p>
                
                {/* Quick Feature Pills */}
                <div className="flex flex-wrap justify-center gap-4">
                    {[
                        { label: "No Setup Fees", icon: Zap },
                        { label: "Month-to-Month", icon: Calendar },
                        { label: "Secure Payment", icon: ShieldCheck },
                        { label: "Cancel Anytime", icon: CreditCard }
                    ].map((tag, i) => (
                        <div key={i} className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium">
                            <tag.icon size={16} className="text-brand-indigo" />
                            {tag.label}
                        </div>
                    ))}
                </div>
             </div>

             {/* Wave Transition - Fill matches bg-slate-50 */}
             <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
                <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#f8fafc"></path>
                </svg>
             </div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={`relative bg-white rounded-3xl shadow-xl flex flex-col transition-transform duration-300 ${
                tier.highlighted ? 'transform scale-105 z-10 border-2 border-brand-coral' : 'border border-slate-100 hover:-translate-y-2'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-brand-coral text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg shadow-brand-coral/40">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="p-10 flex-1 flex flex-col">
                <h3 className={`text-xl font-bold mb-2 ${tier.highlighted ? 'text-brand-coral' : 'text-slate-900'}`}>{tier.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-5xl font-bold text-slate-900 tracking-tight">{tier.price}</span>
                  <span className="text-slate-500 ml-1 font-medium">{tier.period}</span>
                </div>
                <p className="text-slate-500 mb-8 text-sm min-h-[40px] leading-relaxed">{tier.description}</p>
                
                <div className="w-full h-px bg-slate-100 mb-8"></div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-0.5 ${tier.highlighted ? 'bg-brand-coral text-white' : 'bg-slate-100 text-slate-500'}`}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-slate-700 text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                {tier.keyBenefit && (
                  <div className={`mt-auto p-4 rounded-xl border ${tier.highlighted ? 'bg-brand-coral/5 border-brand-coral/20' : 'bg-slate-50 border-slate-100'}`}>
                    <p className={`text-xs font-bold uppercase tracking-wide mb-1 flex items-center gap-2 ${tier.highlighted ? 'text-brand-coral' : 'text-slate-400'}`}>
                       <Star size={12} fill="currentColor" /> Key Benefit
                    </p>
                    <p className={`text-sm font-semibold leading-snug ${tier.highlighted ? 'text-brand-dark' : 'text-slate-700'}`}>
                      {tier.keyBenefit}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="p-10 pt-0 mt-auto">
                <Link to="/book-call" className="block w-full">
                  <Button 
                    fullWidth 
                    variant={tier.highlighted ? 'primary' : 'outline'}
                    size="lg"
                    className={tier.highlighted ? 'shadow-xl shadow-brand-coral/20' : ''}
                  >
                    {tier.buttonText}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Snippet */}
        <div className="mt-24 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-brand-dark mb-10 text-center">Common Pricing Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 flex items-center gap-3 mb-3">
                <div className="p-2 bg-brand-light rounded-lg text-brand-indigo"><HelpCircle size={18} /></div>
                Is there a setup fee?
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed pl-11">
                Yes, there is a one-time implementation fee of $299 which covers the recruitment, vetting, 
                IT setup, and initial onboarding of your dedicated VA.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 flex items-center gap-3 mb-3">
                 <div className="p-2 bg-brand-light rounded-lg text-brand-indigo"><HelpCircle size={18} /></div>
                What if it doesn't work out?
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed pl-11">
                We offer a replacement guarantee. If your VA isn't a fit within the first 30 days, 
                we will match you with a new one at no additional cost. No long term contracts.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link to="/faq" className="text-brand-indigo hover:text-brand-dark font-bold flex items-center justify-center gap-2">View full FAQ <Check size={16} /></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;