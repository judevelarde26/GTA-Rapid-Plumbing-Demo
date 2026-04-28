/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Phone, 
  Clock, 
  ShieldCheck, 
  Wrench, 
  Droplet, 
  Flame, 
  CheckCircle2, 
  Star, 
  MapPin, 
  ArrowRight,
  Menu,
  X,
  Zap,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';



const SERVICES = [
  {
    id: 'leaks',
    title: 'Burst Pipes & Leaks',
    description: 'We stop water damage in its tracks. 24/7 emergency leak detection and repair.',
    icon: Droplet,
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?w=800&q=80'
  },
  {
    id: 'clogs',
    title: 'Drain & Sewer Clogs',
    description: 'Main line backups or sink clogs—we have the high-pressure water jets to clear anything.',
    icon: Wrench,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80'
  },
  {
    id: 'heaters',
    title: 'Water Heater Install',
    description: 'No hot water? We install tankless and traditional heaters same-day.',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1543674892-7d64d45df18b?w=800&q=80'
  }
];

const REVIEWS = [
  { name: 'Michael R.', location: 'Etobicoke', comment: 'Called at 9 PM on a Sunday for a burst pipe. They were here in 40 minutes and fixed it for exactly what they quoted.', rating: 5 },
  { name: 'Sarah L.', location: 'North York', comment: 'Best plumbing experience in Toronto. Totally transparent pricing and left the place cleaner than they found it.', rating: 5 },
  { name: 'David W.', location: 'Mississauga', comment: 'Rapid response is an understatement. If you have a real emergency, these are the guys to call.', rating: 5 }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] selection:bg-[#ffcc00] selection:text-black">
      {/* Top Emergency Bar */}
      <div className="bg-[#004aad] text-white py-2 px-4 text-center text-sm font-bold tracking-wide uppercase">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Zap className="w-4 h-4 text-[#ffcc00] animate-pulse" />
          <span>Plumbing Emergency? We're 47 minutes away in the GTA</span>
          <Zap className="w-4 h-4 text-[#ffcc00] animate-pulse" />
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-xl py-3' : 'bg-white/95 py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#004aad] p-2 rounded-lg">
              <Wrench className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-[#004aad]">RAPID<span className="text-gray-900">PLUMBING</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-8 font-bold text-sm uppercase tracking-wider text-gray-600">
            <a href="#services" className="hover:text-[#004aad] transition-colors">Services</a>
            <a href="#reviews" className="hover:text-[#004aad] transition-colors">Reviews</a>
            <a href="#pricing" className="hover:text-[#004aad] transition-colors">Flat Rate Pricing</a>
            <div className="h-6 w-px bg-gray-200"></div>
            <a href="tel:4165550199" className="flex items-center gap-3 text-[#004aad] hover:scale-105 transition-transform">
              <div className="bg-[#004aad]/10 p-2 rounded-full">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-xl">416-555-0199</span>
            </a>
          </div>

          <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="p-4 flex flex-col gap-4 font-bold uppercase tracking-wide">
                <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Reviews</a>
                <a href="tel:4165550199" className="bg-[#004aad] text-white p-4 rounded-xl flex items-center justify-center gap-3">
                  <Phone /> 416-555-0199
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gray-50 pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#ffcc00] text-black px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <Clock className="w-4 h-4" />
              Guaranteed 60-Min Arrival
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-8 text-gray-900">
              Most plumbers don't pick up after 5pm. <span className="text-[#004aad]">We do.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              Serving the GTA for 15 years. No dispatch fees. No overtime charges. Fast, expert plumbing — at a flat rate you approve before we start.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:4165550199" 
                className="group bg-[#004aad] text-white px-8 py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-[#003a8c] transition-all shadow-2xl shadow-[#004aad]/30 hover:-translate-y-1"
                id="cta-emergency"
              >
                CALL 416-555-0199
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </a>
              <div className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-white border border-gray-200">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-[#ffcc00] text-[#ffcc00]" />)}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">Trusted by 1,400+ GTA Homeowners</p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 grayscale opacity-50">
              <div className="flex flex-col items-center">
                <ShieldCheck className="w-8 h-8 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-center">Licensed & Insured</span>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-8 h-8 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-center">TSSA Certified</span>
              </div>
              <div className="flex flex-col items-center">
                <Star className="w-8 h-8 mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-center">Google Guaranteed</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-[#004aad]/10 rounded-[4rem] rotate-3 scale-105"></div>
            <div className="relative rounded-[3.5rem] overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&q=80" 
                alt="Toronto Plumber in Action" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur shadow-xl p-6 rounded-3xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#ffcc00] flex items-center justify-center font-black">
                    4.9
                  </div>
                  <div>
                    <h4 className="font-black text-lg">Top Rated in Toronto</h4>
                    <p className="text-sm text-gray-500">Based on 240+ Real Google Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Ticker */}
      <div className="bg-[#004aad] py-8 text-white overflow-hidden whitespace-nowrap">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-24 text-2xl font-black uppercase tracking-tighter opacity-80">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="flex gap-24 shrink-0">
              <span>Etobicoke</span>
              <span>North York</span>
              <span>Scarborough</span>
              <span>Mississauga</span>
              <span>Oakville</span>
              <span>Vaughan</span>
              <span>Brampton</span>
              <span>Markham</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Exactly what we fix.</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Straightforward solutions for the most common (and annoying) household plumbing disasters.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-3 gap-8">
          {SERVICES.map((s, idx) => (
            <motion.div 
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2.5rem] border border-gray-100 p-2 pb-10 hover:border-[#004aad] transition-all group overflow-hidden shadow-sm hover:shadow-2xl"
            >
              <div className="rounded-[2.25rem] overflow-hidden mb-8 relative aspect-[4/3]">
                <img 
                  src={s.image} 
                  alt={s.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                  <s.icon className="w-8 h-8 text-[#004aad]" />
                </div>
              </div>
              <div className="px-6">
                <h3 className="text-2xl font-black mb-4 tracking-tight">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{s.description}</p>
                <div className="flex gap-2 flex-wrap">
                  {['24/7 Service', 'Flat Rate', 'Certified'].map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-gray-100 rounded-full text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us / Speed Section */}
      <section id="pricing" className="bg-[#004aad] py-24 md:py-40 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[-20deg] translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-block border-2 border-[#ffcc00] text-[#ffcc00] px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-8">
              The "No-Headache" Guarantee
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-12">
              We answer in 30s.<br />
              Arrive in 60m.<br />
              Charge a flat rate.
            </h2>
            <div className="space-y-8">
              {[
                { title: 'No "Window" Wait Time', desc: 'No "we will be there between 8am and 6pm." We give you a exact time and text you when we are 15 minutes away.' },
                { title: 'Flat Rate Pricing', desc: 'You see the price on a screen before we touch a wrench. If it takes longer than expected, you pay the same.' },
                { title: 'Clean Job Guarantee', desc: 'We wear shoe covers and lay down mats. If we leave a mess, your service is free.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center font-black text-[#ffcc00]">
                    0{i+1}
                  </div>
                  <div>
                    <h4 className="text-xl font-black mb-2">{item.title}</h4>
                    <p className="text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white text-gray-900 rounded-[3rem] p-8 md:p-12 shadow-2xl relative">
            <div className="absolute -top-10 -right-6 bg-[#ffcc00] text-black p-8 rounded-full font-black text-center rotate-12 shadow-xl">
              <span className="block text-3xl">$0</span>
              <span className="block text-xs uppercase tracking-tighter leading-none">Diagnostic<br/>with repair</span>
            </div>
            <h3 className="text-3xl font-black tracking-tighter mb-8">Get a quick quote.</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">What's the issue?</label>
                <select className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-[#004aad] transition-colors appearance-none">
                  <option>Kitchen Sink Clog</option>
                  <option>Toilet Backup</option>
                  <option>Burst Pipe / Leak</option>
                  <option>No Hot Water</option>
                  <option>Other / Not Sure</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Your Name</label>
                  <input type="text" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-[#004aad] transition-colors" placeholder="John D." />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Phone</label>
                  <input type="tel" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-[#004aad] transition-colors" placeholder="416-..." />
                </div>
              </div>
              <button className="w-full bg-[#004aad] text-white py-6 rounded-2xl font-black text-xl hover:bg-[#003a8c] transition-all shadow-lg active:scale-95">
                SUBMIT & WE'LL CALL IN 30s
              </button>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-gray-400">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Secure Encryption</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> No Spam Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Real jobs. Real results.</h2>
            <p className="text-xl text-gray-600">We don't use stock photos of our work. These are actual photos from jobs across the GTA this week.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-gray-50 rounded-[3rem] overflow-hidden p-4">
              <div className="relative rounded-[2.5rem] overflow-hidden">
                <div className="grid grid-cols-2 gap-1 h-[400px]">
                  <div className="relative">
                    <img src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&q=80" className="w-full h-full object-cover grayscale" alt="Before" referrerPolicy="no-referrer" />
                    <span className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase">Before</span>
                  </div>
                  <div className="relative">
                    <img src="https://images.unsplash.com/photo-1542013936693-884638332954?w=800&q=80" className="w-full h-full object-cover" alt="After" referrerPolicy="no-referrer" />
                    <span className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase">After</span>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-black mb-2 italic">Tree Root Intrusions - Scarborough</h4>
                <p className="text-gray-500 font-medium">Full sewer line restoration using hydro-jetting. Completed in 4 hours. Customer saved $4,200 vs. excavation quotes.</p>
              </div>
            </div>

            <div className="group bg-gray-50 rounded-[3rem] overflow-hidden p-4">
              <div className="relative rounded-[2.5rem] overflow-hidden">
                <div className="grid grid-cols-2 gap-1 h-[400px]">
                  <div className="relative">
                    <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80" className="w-full h-full object-cover grayscale" alt="Before" referrerPolicy="no-referrer" />
                    <span className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase">Old Tank</span>
                  </div>
                  <div className="relative">
                    <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80" className="w-full h-full object-cover" alt="After" referrerPolicy="no-referrer" />
                    <span className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase">New Tankless</span>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-black mb-2 italic">Tankless Conversion - Vaughan</h4>
                <p className="text-gray-500 font-medium">Replaced old 40-gal leaking tank with high-efficiency Navien unit. $0 down financing available — $89/mo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="text-left">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Homeowners ❤️ us.</h2>
              <p className="text-xl text-gray-600 max-w-xl">We don't need fancy awards. Our 240+ 5-star reviews on Google speak for themselves.</p>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-200">
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8" referrerPolicy="no-referrer" />
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-[#ffcc00] text-[#ffcc00]" />)}
                </div>
                <p className="text-[10px] font-black uppercase tracking-tighter text-gray-400 mt-1">4.9/5 RATING</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((r, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[3rem] shadow-sm relative"
              >
                <div className="flex gap-0.5 mb-6">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-[#ffcc00] text-[#ffcc00]" />)}
                </div>
                <p className="text-lg font-medium leading-relaxed mb-8 italic">"{r.comment}"</p>
                <div className="flex items-center gap-4 border-t border-gray-100 pt-8">
                  <div className="w-12 h-12 rounded-full bg-[#004aad]/10 flex items-center justify-center font-black text-[#004aad]">
                    {r.name[0]}
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900">{r.name}</h5>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#004aad]">{r.location}</p>
                  </div>
                </div>
                <div className="absolute top-10 right-10 opacity-10">
                  <Menu className="w-12 h-12 rotate-180" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-40 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-12">
            Don't let a leak ruin your weekend.
          </h2>
          <p className="text-2xl text-gray-600 mb-16 leading-relaxed">
            One call, zero dispatch fees, and a plumber at your door in 60 minutes.
          </p>
          <div className="flex flex-col items-center gap-8">
            <a 
              href="tel:4165550199" 
              className="bg-[#004aad] text-white px-12 py-8 rounded-3xl font-black text-3xl flex items-center gap-6 shadow-2xl hover:scale-105 transition-transform"
            >
              <Phone className="w-10 h-10" />
              416-555-0199
            </a>
            <div className="flex items-center gap-8 text-gray-400 font-black uppercase tracking-[0.2em] text-xs">
              <span>Verified Techs</span>
              <span>•</span>
              <span>Flat Rates</span>
              <span>•</span>
              <span>24/7 GTA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-4 gap-16 mb-20 border-b border-white/10 pb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-[#004aad] p-2 rounded-lg">
                <Wrench className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tighter">RAPIDPLUMBING</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-sm mb-8">
              Professional plumbing for GTA homeowners who value speed, honesty, and clean work. Licensed, insured, and 24/7.
            </p>
            <div className="flex gap-4">
              <div className="p-4 bg-white/5 rounded-2xl hover:bg-[#004aad] transition-colors cursor-pointer"><Users className="w-5 h-5" /></div>
              <div className="p-4 bg-white/5 rounded-2xl hover:bg-[#004aad] transition-colors cursor-pointer"><Star className="w-5 h-5" /></div>
              <div className="p-4 bg-white/5 rounded-2xl hover:bg-[#004aad] transition-colors cursor-pointer"><ShieldCheck className="w-5 h-5" /></div>
            </div>
          </div>
          
          <div>
            <h5 className="font-black uppercase tracking-widest text-xs mb-8 text-[#ffcc00]">Service Areas</h5>
            <ul className="grid grid-cols-2 gap-4 text-gray-400 font-bold text-sm">
              <li>Toronto</li>
              <li>Mississauga</li>
              <li>Etobicoke</li>
              <li>North York</li>
              <li>Scarborough</li>
              <li>Vaughan</li>
              <li>Markham</li>
              <li>Richmond Hill</li>
            </ul>
          </div>

          <div>
            <h5 className="font-black uppercase tracking-widest text-xs mb-8 text-[#ffcc00]">HQ Dispatch</h5>
            <div className="flex gap-4 text-gray-400 mb-6">
              <MapPin className="w-5 h-5 shrink-0 text-[#004aad]" />
              <p className="text-sm font-bold">123 Plumber Lane,<br />Toronto, ON M5V 2L1</p>
            </div>
            <div className="flex gap-4 text-gray-400">
              <Clock className="w-5 h-5 shrink-0 text-[#004aad]" />
              <p className="text-sm font-bold">Open 24/7/365<br />Including Holidays</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-gray-600">
          <p>© 2026 GTA Rapid Plumbing Inc. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Add these styles to index.css if needed, or here for simplicity
const styles = document.createElement('style');
styles.textContent = `
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
`;
document.head.appendChild(styles);
