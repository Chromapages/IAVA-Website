import React from 'react';
import { ShieldCheck, GraduationCap, Globe, CheckCircle, Award, Heart, Users } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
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
                 Our Mission
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight">
                More Than Just <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo to-brand-accent">
                    Outsourcing
                </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
                We founded IAVA to solve a specific problem: Generic virtual assistants struggle in the complex world of insurance. 
                Our mission is to build the bridge between global talent and local agencies.
            </p>
            
            {/* Quick Feature Pills */}
            <div className="flex flex-wrap justify-center gap-4">
                {[
                    { label: "Vetted Talent", icon: Award },
                    { label: "Insurance Focused", icon: ShieldCheck },
                    { label: "Remote Culture", icon: Globe },
                    { label: "Human Centric", icon: Heart }
                ].map((tag, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium">
                        <tag.icon size={16} className="text-brand-indigo" />
                        {tag.label}
                    </div>
                ))}
            </div>
         </div>

         {/* Wave Transition - Fill matches bg-slate-50 for next section */}
         <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
            <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#f8fafc"></path>
            </svg>
         </div>
      </div>

      {/* Process / Vetting */}
      <div className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-bold text-brand-dark mb-4">The Top 1% of Talent</h2>
            <p className="text-slate-600">Our recruitment funnel is rigorous so you don't have to worry about quality.</p>
          </div>

          <div className="relative">
            {/* Connector Line */}
            <div className="absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-slate-300 to-transparent -z-10 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Step 1 */}
              <div className="relative bg-white p-8 rounded-3xl shadow-xl text-center pt-16 border border-slate-100">
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-brand-indigo text-white rounded-2xl rotate-3 flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-indigo/30">1</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Vetting & English</h3>
                <p className="text-slate-600 leading-relaxed">
                  We screen hundreds of applicants for English proficiency (C1/C2 level), neutral accents, and professional aptitude.
                </p>
              </div>
              {/* Step 2 */}
              <div className="relative bg-white p-8 rounded-3xl shadow-xl text-center pt-16 border border-slate-100">
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-brand-coral text-white rounded-2xl -rotate-3 flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-coral/30">2</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Insurance Academy</h3>
                <p className="text-slate-600 leading-relaxed">
                  Candidates pass our internal "Insurance 101" course covering terminology, policy types, and common agency software.
                </p>
              </div>
              {/* Step 3 */}
              <div className="relative bg-white p-8 rounded-3xl shadow-xl text-center pt-16 border border-slate-100">
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-brand-indigo text-white rounded-2xl rotate-3 flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-indigo/30">3</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Placement & Onboarding</h3>
                <p className="text-slate-600 leading-relaxed">
                  We match the VA's personality and skills to your specific agency needs, helping set up IT and workflows for day one success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-brand-indigo text-white py-24 relative overflow-hidden">
         {/* Decoration */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-x divide-white/10">
            <div className="p-4">
              <ShieldCheck size={48} className="mx-auto mb-6 text-brand-coral" />
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-indigo-200 uppercase tracking-wider text-sm font-bold">Agencies Supported</div>
            </div>
            <div className="p-4">
              <Globe size={48} className="mx-auto mb-6 text-brand-coral" />
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-indigo-200 uppercase tracking-wider text-sm font-bold">Remote Infrastructure</div>
            </div>
            <div className="p-4">
              <GraduationCap size={48} className="mx-auto mb-6 text-brand-coral" />
              <div className="text-5xl font-bold mb-2">40h</div>
              <div className="text-indigo-200 uppercase tracking-wider text-sm font-bold">Pre-training per VA</div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-white py-24 text-center">
         <div className="max-w-3xl mx-auto px-4">
           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Meet Your New Team Member</h2>
           <p className="text-slate-600 mb-10 text-lg">
             Stop burning out and start delegating. It takes 15 minutes to see if we are a match.
           </p>
           <Link to="/book-call">
            <Button size="lg" variant="primary" className="shadow-xl shadow-brand-coral/30">Schedule Discovery Call</Button>
           </Link>
         </div>
      </div>
    </div>
  );
};

export default About;