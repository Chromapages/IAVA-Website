import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Clock, PhoneCall, Play, Shield, Activity, Headphones, Layers, BarChart3, ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Button from '../components/Button';

const testimonials = [
  {
    id: 1,
    quote: "IAVA transformed our daily operations. The VA we got was fully trained and ready to go day one. It was seamless.",
    author: "Sarah Jenkins",
    role: "Agency Owner",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    quote: "The cost savings are undeniable, but the peace of mind is what really matters. Highly recommended for any growing agency.",
    author: "Michael Ross",
    role: "Principal Agent",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    quote: "We scaled from 3 to 10 staff members using IAVA's model. Their management team is fantastic and very responsive.",
    author: "Jessica Lee",
    role: "Operations Director",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    quote: "Finally a VA service that understands insurance terms. No more explaining what a declaration page is.",
    author: "David Chen",
    role: "Independent Broker",
    image: "https://randomuser.me/api/portraits/men/85.jpg"
  },
  {
    id: 5,
    quote: "The onboarding process was incredibly detailed. They matched us with a VA who fit our culture perfectly.",
    author: "Emily Watson",
    role: "Agency Manager",
    image: "https://randomuser.me/api/portraits/women/22.jpg"
  }
];

const Home: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [itemsVisible, setItemsVisible] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsVisible(3);
      } else if (window.innerWidth >= 768) {
        setItemsVisible(2);
      } else {
        setItemsVisible(1);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - itemsVisible);

  // Ensure index doesn't go out of bounds when resizing
  useEffect(() => {
    if (currentTestimonial > maxIndex) {
      setCurrentTestimonial(maxIndex);
    }
  }, [itemsVisible, maxIndex, currentTestimonial]);

  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const setIndex = (index: number) => {
    // Clamp index
    const safeIndex = Math.min(Math.max(0, index), maxIndex);
    setCurrentTestimonial(safeIndex);
  }

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, [maxIndex, currentTestimonial]); // Depend on currentTestimonial to reset timer on change

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-white pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-brand-light rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-1/4 -z-10 w-[600px] h-[600px] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 -z-10 w-[600px] h-[600px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-indigo text-xs font-bold tracking-wide uppercase mb-6">
                 <span className="w-2 h-2 rounded-full bg-brand-coral"></span> Cloud VA + Administration
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                We Scale Your <br/>
                <span className="relative inline-block text-brand-indigo">
                  Agency.
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-coral" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                  </svg>
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                An advanced virtual assistant and call center service for insurance agents. Stop drowning in admin work.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/book-call">
                  <Button variant="primary" size="lg" className="shadow-brand-coral/40 shadow-xl">
                    Book a Strategy Call
                  </Button>
                </Link>
                <Link to="#" className="group flex items-center gap-3 px-6 py-3 rounded-lg font-semibold text-slate-700 hover:text-brand-indigo transition-colors">
                  <div className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center group-hover:border-brand-indigo group-hover:scale-110 transition-all">
                    <Play size={16} className="ml-1 fill-current" />
                  </div>
                  Watch Video
                </Link>
              </div>
              
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${30 + i}.jpg`} className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                  ))}
                </div>
                <div>
                    <p className="font-bold text-slate-900 text-lg">3,291</p>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                        Happy Customers
                        <div className="flex text-yellow-400">★★★★★</div>
                    </div>
                </div>
              </div>
            </div>

            {/* Image Collage */}
            <div className="relative hidden lg:block">
                {/* Decorative Shapes */}
                <div className="absolute top-10 right-10 w-20 h-20 bg-brand-coral rounded-full opacity-10"></div>
                <div className="absolute bottom-20 left-10 w-12 h-12 bg-brand-indigo rounded-full opacity-10"></div>
                
                <div className="relative grid grid-cols-2 gap-4">
                    <div className="space-y-4 mt-12">
                        <div className="bg-white p-2 rounded-3xl shadow-xl transform hover:-translate-y-2 transition-transform duration-300">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-2xl w-full h-64 object-cover" alt="Agent" />
                        </div>
                        <div className="bg-white p-4 rounded-3xl shadow-xl flex items-center gap-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <CheckCircle size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-800">Task Complete</p>
                                <p className="text-xs text-slate-500">Policy Renewed</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                         <div className="bg-brand-indigo p-6 rounded-3xl shadow-xl text-white mb-4 transform translate-y-4">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                    <PhoneCall size={16} />
                                </div>
                                <span className="text-sm font-medium">Incoming Call</span>
                            </div>
                            <p className="text-2xl font-bold">Active</p>
                            <p className="text-white/60 text-sm">Connecting to Agent...</p>
                        </div>
                        <div className="bg-white p-2 rounded-3xl shadow-xl transform hover:-translate-y-2 transition-transform duration-300">
                            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="rounded-2xl w-full h-56 object-cover" alt="Meeting" />
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Strip */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Headphones, title: "Hosted PBX", desc: "The Modern World is In A Continuous movement." },
                    { icon: Layers, title: "SIP Trunking", desc: "Scalable infrastructure for your agency phones." },
                    { icon: Users, title: "Enhanced Call Center", desc: "Dedicated staff managing your inbound flow." }
                ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-xl transition-colors cursor-default">
                        <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-brand-coral flex-shrink-0">
                            <item.icon size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Feature Section 1: Bring Team Together */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Bring Your Agency <br/> <span className="text-brand-indigo">Together</span></h2>
                    <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                        Voice & collaboration services that will make you feel like you are in the same office. 
                        We provide certified insurance VAs who integrate seamlessly into your network.
                    </p>
                    <ul className="space-y-4 mb-8">
                        {[
                            "It is a long established fact that a reader point",
                            "If you are going to use a passage of lorem",
                            "Contrary to popular belief, lorem ipsum is not"
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-700">
                                <Play size={12} className="text-brand-coral fill-brand-coral" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <Link to="/services">
                        <Button variant="primary">Read More</Button>
                    </Link>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-brand-light rounded-full filter blur-3xl opacity-50 transform scale-90"></div>
                    <img 
                        src="https://cdn.dribbble.com/users/3960463/screenshots/15660261/media/4d25525e802890c9f765093557652199.png?resize=1000x750&vertical=center" 
                        alt="App Dashboard" 
                        className="relative z-10 rounded-3xl shadow-2xl border-8 border-white"
                    />
                </div>
             </div>
        </div>
      </section>

      {/* Exclusive Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Our Exclusive Services</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
                Voice & collaboration Services That Will Make You Feel Like You Are In The Same Office.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: PhoneCall, title: "Unified Communications", desc: "Learn How To Generate More Leads On Your Website With Hundreds Of Proven Strategies" },
              { icon: Shield, title: "Clear, Reliable And Resilient", desc: "Secure connections and data handling for all your insurance documents." },
              { icon: Users, title: "Clever Enterprise Collaboration", desc: "Seamless integration with your existing AMS and CRM tools." },
              { icon: Activity, title: "Network Security Services", desc: "We prioritize the security of your agency's data with enterprise-grade protocols." },
              { icon: BarChart3, title: "Network & Call Quality Monitoring", desc: "Real-time reporting on VA performance and call metrics." },
              { icon: Headphones, title: "Personalized Service & Support", desc: "Dedicated managers ensuring your VA succeeds." }
            ].map((item, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-lg hover:shadow-xl hover:border-brand-indigo/20 transition-all duration-300">
                <div className="w-14 h-14 mb-6 rounded-2xl bg-brand-light group-hover:bg-brand-indigo group-hover:text-white text-brand-indigo transition-colors flex items-center justify-center">
                    <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave CTA Section */}
      <section className="relative bg-brand-indigo text-white py-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
            <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
            </svg>
        </div>
        
        {/* Background Circles */}
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-white opacity-5 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-brand-coral opacity-10 rounded-full"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Work Goes Where You Go</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">
                Voice & collaboration Services That Will Make You Feel Like You Are In The Same Office.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/pricing">
                    <Button variant="white" size="lg">See Pricing Plans <ArrowRight size={16} className="ml-2" /></Button>
                </Link>
                <span className="flex items-center justify-center text-sm text-indigo-200">15 Days Free Trial Available</span>
            </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
            <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
            </svg>
        </div>
      </section>

      {/* Get Started / Form Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left List */}
                <div className="space-y-8">
                    {[
                        { title: "You Business Goes Where You Go", desc: "We provide the tools to create efficiency and ensure your business communication is seamless." },
                        { title: "Hosted PBX – Cloud Phone System", desc: "Instead of that large box in telecom closet through your internet connection using voip technology." },
                        { title: "Put All Employees Under The Same Phone System", desc: "Employees and staff all share the same virtual pbx." }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-6">
                            <div className="w-16 h-16 bg-brand-light text-brand-coral rounded-2xl flex items-center justify-center flex-shrink-0">
                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                    <Clock size={20} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Form Card */}
                <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
                    <h3 className="text-2xl font-bold text-brand-indigo mb-2">Get Started With Cloud</h3>
                    <p className="text-slate-500 text-sm mb-8">Still running an 'on-premises' phone system, then your throwing profits away!</p>
                    
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 outline-none" />
                            <input type="text" placeholder="Company" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 outline-none" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="email" placeholder="E-mail" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 outline-none" />
                            <input type="text" placeholder="Phone" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 outline-none" />
                        </div>
                        <Button fullWidth variant="primary" className="mt-4">Check Here To Get Access Now <ArrowRight size={16} className="ml-2" /></Button>
                    </form>
                </div>
            </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl font-bold text-brand-indigo mb-4">Choose Your Best Plan</h2>
             <p className="text-slate-500 mb-16">We Have The Best Experts To Elevate Your Business.</p>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Basic */}
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                    <h3 className="font-bold text-slate-900 text-lg mb-2">Basic Plan</h3>
                    <p className="text-xs text-slate-400 mb-6">Monthly Package</p>
                    <div className="text-5xl font-bold text-slate-900 mb-1">$40</div>
                    <p className="text-sm text-slate-500 mb-8">/ Month</p>
                    <div className="space-y-3 mb-8">
                        <p className="text-sm font-medium text-slate-700">Unlimited Updates & Projects</p>
                        <p className="text-sm font-medium text-slate-700">Custom Permissions</p>
                        <p className="text-sm font-medium text-slate-700">Custom Instructors</p>
                    </div>
                    <Link to="/pricing"><Button variant="secondary" className="bg-brand-indigo text-white px-8 rounded-full text-sm">Choose Plan</Button></Link>
                </div>

                {/* Ultra (Highlighted) */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform scale-105 z-10">
                    <div className="bg-brand-indigo p-4 text-white">
                        <h3 className="font-bold text-lg">Ultra Plan</h3>
                        <p className="text-xs opacity-70">Monthly Package</p>
                    </div>
                    <div className="p-8">
                         <div className="text-5xl font-bold text-brand-indigo mb-1">$60</div>
                         <p className="text-sm text-slate-500 mb-8">/ Month</p>
                         <div className="space-y-3 mb-8">
                             <p className="text-sm font-medium text-slate-700">Unlimited Updates & Projects</p>
                             <p className="text-sm font-medium text-slate-700">Custom Permissions</p>
                             <p className="text-sm font-medium text-slate-700">Custom Instructors</p>
                             <p className="text-sm font-medium text-slate-700">Custom Designs & Features</p>
                         </div>
                         <Link to="/pricing"><Button variant="primary" className="rounded-full text-sm">Choose Plan</Button></Link>
                    </div>
                </div>

                {/* Premium */}
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                    <h3 className="font-bold text-slate-900 text-lg mb-2">Premium Plan</h3>
                    <p className="text-xs text-slate-400 mb-6">Monthly Package</p>
                    <div className="text-5xl font-bold text-slate-900 mb-1">$80</div>
                    <p className="text-sm text-slate-500 mb-8">/ Month</p>
                    <div className="space-y-3 mb-8">
                        <p className="text-sm font-medium text-slate-700">Unlimited Updates & Projects</p>
                        <p className="text-sm font-medium text-slate-700">Custom Permissions</p>
                        <p className="text-sm font-medium text-slate-700">Custom Instructors</p>
                    </div>
                    <Link to="/pricing"><Button variant="secondary" className="bg-brand-indigo text-white px-8 rounded-full text-sm">Choose Plan</Button></Link>
                </div>
             </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-brand-indigo py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                  <div>
                      <div className="text-4xl font-bold text-white mb-1">4.5k+</div>
                      <div className="text-indigo-200 text-sm">Satisfied Clients</div>
                  </div>
                  <div>
                      <div className="text-4xl font-bold text-white mb-1">100</div>
                      <div className="text-indigo-200 text-sm">Projects</div>
                  </div>
                  <div>
                      <div className="text-4xl font-bold text-white mb-1">1.5k+</div>
                      <div className="text-indigo-200 text-sm">Domain Registered</div>
                  </div>
                   <div>
                      <div className="text-4xl font-bold text-white mb-1">99</div>
                      <div className="text-indigo-200 text-sm">Up Time</div>
                  </div>
              </div>
          </div>
      </section>

      {/* Illustration Section */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                      <h2 className="text-4xl font-bold text-brand-indigo mb-6">Get Unlimited Calling For $15.95 Today!</h2>
                      <p className="text-slate-500 mb-10">Elevate Your Business To The Next Level Today!</p>
                      
                      <div className="space-y-8">
                          <div className="flex gap-4">
                              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-brand-coral flex-shrink-0">
                                  <Layers size={24} />
                              </div>
                              <div>
                                  <h4 className="font-bold text-slate-900">Cloud Communications</h4>
                                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">The modern world is in a continuous movement and people everywhere are looking for quick, safe means of accessing accurate information.</p>
                              </div>
                          </div>
                           <div className="flex gap-4">
                              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-brand-indigo flex-shrink-0">
                                  <Headphones size={24} />
                              </div>
                              <div>
                                  <h4 className="font-bold text-slate-900">Voice Services</h4>
                                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">The modern world is in a continuous movement and people everywhere are looking for quick, safe means of accessing accurate information.</p>
                              </div>
                          </div>
                      </div>
                  </div>
                  <div className="relative flex justify-center">
                        <img 
                            src="https://cdni.iconscout.com/illustration/premium/thumb/cloud-computing-network-illustration-download-in-svg-png-gif-file-formats--server-hosting-storage-data-web-technology-pack-internet-illustrations-4609165.png?f=webp" 
                            alt="Cloud Illustration" 
                            className="w-full max-w-md animate-float"
                        />
                  </div>
              </div>
          </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                    alt="Video Thumbnail" 
                    className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-brand-indigo/40 flex items-center justify-center group-hover:bg-brand-indigo/30 transition-colors">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play size={32} className="text-brand-coral ml-1 fill-brand-coral" />
                      </div>
                  </div>
                  
                  {/* Decorative Triangles */}
                  <div className="absolute bottom-10 left-10 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[30px] border-b-white opacity-50 transform rotate-12"></div>
                  <div className="absolute top-10 right-10 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-brand-coral opacity-80 transform -rotate-12"></div>
              </div>
          </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-brand-indigo mb-2">Customer's Words</h2>
              <p className="text-slate-500">We Have The Best Experts To Elevate Your Business.</p>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={prevTestimonial} 
                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-indigo hover:text-white hover:border-brand-indigo transition-all"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={nextTestimonial} 
                className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-indigo hover:text-white hover:border-brand-indigo transition-all"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden relative">
            {/* Slider Track */}
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentTestimonial * (100 / itemsVisible)}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / itemsVisible}%` }}
                >
                  <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 h-full flex flex-col relative group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 hover:border-brand-indigo/20 overflow-hidden">
                    
                    {/* Parallax Background Decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand-light to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out transform translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 rounded-full"></div>
                    
                    <div className="absolute top-8 right-8 text-slate-100 group-hover:text-brand-indigo/5 transition-all duration-700 ease-out transform group-hover:translate-x-4 group-hover:-translate-y-4 group-hover:scale-110 group-hover:rotate-12">
                       <Quote size={64} fill="currentColor" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col h-full">
                        <div className="flex items-center gap-1 text-yellow-400 mb-6 transform transition-transform duration-500 group-hover:translate-x-1">
                          {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                        </div>

                        <p className="text-slate-600 text-lg italic mb-8 flex-grow leading-relaxed transform transition-all duration-500 group-hover:translate-x-1">
                          "{testimonial.quote}"
                        </p>
                        
                        <div className="mt-auto pt-4 transform transition-all duration-500 group-hover:translate-x-1 border-t border-slate-50">
                            <h4 className="font-bold text-brand-indigo">{testimonial.author}</h4>
                            <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">{testimonial.role}</p>
                        </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Dots */}
          <div className="flex justify-center mt-8 gap-2">
             {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                     idx === currentTestimonial ? 'w-8 bg-brand-coral' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
             ))}
          </div>

        </div>
      </section>

      {/* Blog Section */}
       <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-brand-indigo mb-2">Our Latest News</h2>
                  <p className="text-slate-500">We Have The Best Experts To Elevate Your Business.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      { img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Best VOIP & Cloud Services Wordpress Theme" },
                      { img: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "How To Choose A VOIP Networks Theme" },
                      { img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Quickly Deploy Strategic With Compelling" }
                  ].map((item, i) => (
                      <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
                          <div className="relative h-48 overflow-hidden">
                              <img src={item.img} alt="Blog" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                              <div className="absolute bottom-0 right-0 bg-brand-coral text-white px-4 py-2 text-xs font-bold rounded-tl-lg">30 March</div>
                          </div>
                          <div className="p-6">
                              <div className="text-xs text-slate-400 mb-2">Conference Bridging</div>
                              <h3 className="font-bold text-slate-900 text-lg mb-4 leading-snug hover:text-brand-coral transition-colors cursor-pointer">{item.title}</h3>
                              <a href="#" className="text-brand-coral text-sm font-bold flex items-center hover:underline">Read More <ArrowRight size={14} className="ml-1" /></a>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
       </section>
    </div>
  );
};

export default Home;