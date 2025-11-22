import React, { useState } from 'react';
import Button from '../components/Button';
import { Calendar, CheckCircle, ArrowRight } from 'lucide-react';

const BookCall: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    agencyName: '',
    phone: '',
    staffSize: '1-3',
    needs: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("In a real app, this would submit to your CRM or redirect to Calendly.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white min-h-screen pt-12 pb-24 relative overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-[500px] bg-brand-light -z-10 rounded-b-[3rem]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="py-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-brand-coral text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
                 Free Consultation
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Let's Build Your <span className="text-brand-indigo">Remote Team</span></h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Book a free 30-minute strategy session. We'll discuss your current bottlenecks, 
              calculate potential savings, and map out a delegation strategy.
            </p>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 mb-8">
              <h3 className="font-bold text-slate-900 mb-6 text-lg">What to expect:</h3>
              <ul className="space-y-5">
                 {[
                   "No hard sales pressure.",
                   "Review of your current AMS/CRM setup.",
                   "Clear pricing and implementation timeline.",
                   "Matching profile examples of available VAs."
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-4">
                     <div className="w-6 h-6 rounded-full bg-brand-light text-brand-indigo flex items-center justify-center flex-shrink-0">
                        <CheckCircle size={14} />
                     </div>
                     <span className="text-slate-700 font-medium">{item}</span>
                   </li>
                 ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 text-slate-500 bg-slate-50 p-4 rounded-xl inline-flex">
               <Calendar size={24} className="text-brand-coral" />
               <span className="font-medium">Typically booking 2-3 days out.</span>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-10 rounded-[2rem] shadow-2xl border border-slate-100 lg:mt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Agency Information</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-indigo focus:border-transparent outline-none bg-slate-50 transition-all"
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-indigo focus:border-transparent outline-none bg-slate-50 transition-all"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Agency Name</label>
                <input 
                  type="text" 
                  name="agencyName"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-indigo focus:border-transparent outline-none bg-slate-50 transition-all"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Staff Size</label>
                <select 
                  name="staffSize"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-indigo focus:border-transparent outline-none bg-slate-50 transition-all appearance-none"
                  onChange={handleChange}
                  value={formData.staffSize}
                >
                  <option value="1-3">Solo / Small (1-3 staff)</option>
                  <option value="4-10">Growing (4-10 staff)</option>
                  <option value="10+">Established (10+ staff)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Primary Challenge / Need</label>
                <textarea 
                  name="needs"
                  rows={3}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-indigo focus:border-transparent outline-none bg-slate-50 transition-all"
                  placeholder="e.g., Overwhelmed with service calls, need help quoting..."
                  onChange={handleChange}
                ></textarea>
              </div>

              <Button fullWidth size="lg" type="submit" variant="primary" className="mt-4 shadow-xl shadow-brand-coral/30">
                Continue to Calendar <ArrowRight size={18} className="ml-2" />
              </Button>
              <p className="text-xs text-center text-slate-400 mt-4">
                By clicking continue, you agree to our privacy policy. Your information is secure.
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookCall;