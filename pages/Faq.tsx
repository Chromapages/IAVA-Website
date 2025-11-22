import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, ShieldCheck, Clock, CreditCard, MessageCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Where are your Virtual Assistants located?",
    answer: "Our VAs are primarily located in the Philippines. We specifically recruit from regions with high English proficiency and reliable internet infrastructure. We also have options for nearshore talent in Latin America upon request."
  },
  {
    question: "How do you ensure data security?",
    answer: "Security is paramount. We use secure VDI (Virtual Desktop Infrastructure) or secure VPNs to access your systems. VAs do not store PII on their local machines. We also sign NDAs and Business Associate Agreements (BAA) to ensure HIPAA compliance where necessary."
  },
  {
    question: "Do I need to train them from scratch?",
    answer: "No. IAVA VAs graduate from our internal 'Insurance Foundation' training where they learn the basics of insurance (Dec pages, endorsements, COIs) and common tools like EZLynx or AMS360. You will only need to train them on your specific agency nuances and workflows."
  },
  {
    question: "What are the working hours?",
    answer: "You set the schedule. Most agencies have their VAs work typically 9 AM - 5 PM in their local US time zone (EST/CST/PST). Our VAs work the night shift locally to align with your business hours."
  },
  {
    question: "Is there a long-term contract?",
    answer: "No. All our plans are month-to-month. We require a 30-day notice for cancellation to be fair to the VA, but we do not lock you into annual agreements."
  }
];

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* New Header Design */}
      <div className="relative bg-brand-light pt-32 pb-48 overflow-hidden">
         {/* Background Blobs */}
         <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-50 animate-blob"></div>
         <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-indigo-100 text-brand-indigo text-xs font-bold tracking-wide uppercase mb-6 shadow-sm">
                 <span className="w-2 h-2 rounded-full bg-brand-coral"></span> 
                 Support Center
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight">
                Questions? <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo to-brand-accent">
                    We Have Answers.
                </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
                Everything you need to know about hiring your first remote team member, security, and onboarding.
            </p>
            
            {/* Quick Feature Pills */}
            <div className="flex flex-wrap justify-center gap-4">
                {[
                    { label: "General Info", icon: HelpCircle },
                    { label: "Security", icon: ShieldCheck },
                    { label: "Billing", icon: CreditCard },
                    { label: "Support", icon: MessageCircle }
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

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'bg-white border-brand-indigo shadow-lg' : 'bg-slate-50 border-transparent hover:bg-white hover:shadow-md'
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-brand-indigo' : 'text-slate-800'}`}>{faq.question}</span>
                {openIndex === index ? (
                  <div className="bg-brand-indigo text-white p-1 rounded-full flex-shrink-0"><ChevronUp size={16} /></div>
                ) : (
                  <div className="bg-slate-200 text-slate-500 p-1 rounded-full flex-shrink-0"><ChevronDown size={16} /></div>
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-8 text-slate-600 leading-relaxed animate-fadeIn">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;