import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  ShieldCheck, 
  Activity, 
  Star, 
  Phone, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Clock,
  Menu,
  X
} from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-neutral-950 rounded flex items-center justify-center shadow-sm">
            <Wrench className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-neutral-950 uppercase">
            Browning <span className="text-neutral-500 font-medium hidden sm:inline">Auto Repairs</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <a href="#" className="hover:text-neutral-950 transition-colors">Services</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">About Us</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">Reviews</a>
          <a href="#" className="hover:text-neutral-950 transition-colors">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="tel:0800000000" className="flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-950 transition-colors">
            <Phone className="w-4 h-4" />
            <span>0800 BROWNING</span>
          </a>
          <button className="bg-neutral-950 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-neutral-800 transition-all flex items-center gap-2 shadow-sm">
            Book Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button 
          className="md:hidden p-2 text-neutral-600 hover:text-neutral-950"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-6 py-4 flex flex-col gap-4 shadow-lg absolute w-full">
          <a href="#" className="text-neutral-600 font-medium py-2">Services</a>
          <a href="#" className="text-neutral-600 font-medium py-2">About Us</a>
          <a href="#" className="text-neutral-600 font-medium py-2">Reviews</a>
          <a href="#" className="text-neutral-600 font-medium py-2">Contact</a>
          <div className="h-px bg-neutral-100 my-2"></div>
          <button className="bg-neutral-950 text-white px-5 py-3 rounded-md text-sm font-medium w-full flex justify-center items-center gap-2">
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-neutral-950 text-white min-h-[90vh] flex items-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=80" 
          alt="Premium dark sports car" 
          className="object-cover w-full h-full opacity-40"
          referrerPolicy="no-referrer"
        />
        {/* Gradient overlays for text readability and blending */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-neutral-700/20 blur-[120px] mix-blend-screen animate-slow-pan"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-neutral-600/10 blur-[100px] mix-blend-screen animate-slow-pan" style={{ animationDelay: '-5s' }}></div>
        <div className="absolute inset-0 bg-grid-white opacity-[0.03] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-300 mb-8 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Accepting new bookings for this week
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] mb-6">
              Premium Auto Care. <br className="hidden md:block" />
              <span className="text-neutral-400">Honest Local Service.</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-300 mb-10 max-w-xl leading-relaxed">
              Auckland's trusted mechanics for servicing, diagnostics, and expert repairs. We treat your vehicle with the precision it deserves, ensuring safety and performance on every drive.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button className="h-12 px-6 rounded-md bg-white text-neutral-950 font-medium hover:bg-neutral-200 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center group">
                <Calendar className="w-5 h-5 text-neutral-700 group-hover:text-neutral-950 transition-colors" />
                Book an Appointment
              </button>
              <button className="h-12 px-6 rounded-md bg-neutral-900/50 backdrop-blur-md border border-neutral-700 text-white font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
                <Phone className="w-5 h-5 text-neutral-400" />
                Call 0800 BROWNING
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-16 pt-8 border-t border-white/10">
              <p className="text-sm font-medium text-neutral-500 uppercase tracking-widest mb-6">
                Certified & Assured Quality
              </p>
              <div className="flex flex-wrap items-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="flex items-center gap-2 font-bold text-lg text-blue-400">
                  <ShieldCheck className="w-6 h-6" />
                  <span className="tracking-tight">MTA Assured</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-lg text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="tracking-tight">VTNZ Certified</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-lg text-neutral-300">
                  <span className="tracking-tight">NZ Transport Agency</span>
                </div>
                <div className="flex items-center gap-2 font-bold text-lg text-red-500">
                  <span className="tracking-tight italic">PENRITE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Badge */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="hidden lg:flex absolute bottom-12 right-12 z-20 bg-neutral-900/80 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl items-center gap-4"
      >
        <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center border border-white/5">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <p className="text-white font-medium text-sm">Certified Experts</p>
          <p className="text-neutral-400 text-xs">100% Quality Guarantee</p>
        </div>
      </motion.div>
    </section>
  );
}

function ValueProps() {
  const pillars = [
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Expert Diagnostics",
      description: "State-of-the-art diagnostic tools to identify issues accurately the first time, saving you time and money on unnecessary repairs."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Honest & Transparent",
      description: "No hidden fees or surprise bills. We communicate clearly, explain the problem, and get your approval before any major work begins."
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Master Technicians",
      description: "Decades of combined experience across all makes and models. Your vehicle is in the hands of highly trained, passionate professionals."
    }
  ];

  return (
    <section className="py-24 bg-white relative border-b border-neutral-200">
      <div className="absolute inset-0 bg-dotted-black opacity-[0.15] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950 mb-4">
            The standard for automotive excellence.
          </h2>
          <p className="text-lg text-neutral-600">
            We combine dealership-level technology with the care and pricing of an independent local workshop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-neutral-200">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 md:p-12 border-r border-b border-neutral-200 bg-white/80 backdrop-blur-sm hover:bg-neutral-50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-950 mb-6 group-hover:scale-110 group-hover:bg-neutral-950 group-hover:text-white transition-all duration-300 shadow-sm">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-950 mb-3">{pillar.title}</h3>
                <p className="text-neutral-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesList() {
  const services = [
    "Logbook Servicing", "WOF Inspections", "Brake & Clutch", 
    "Engine Diagnostics", "Suspension & Steering", "Battery Replacement",
    "Tyres & Alignment", "Transmission Repair"
  ];

  return (
    <section className="py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-1/3">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 mb-4">
              Comprehensive Auto Care
            </h2>
            <p className="text-neutral-600 mb-6">
              From routine maintenance to complex engine diagnostics, our workshop is equipped to handle all your automotive needs.
            </p>
            <button className="text-neutral-950 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              View all services <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div key={index} className="flex items-center gap-3 p-4 rounded-lg border border-neutral-100 bg-neutral-50 hover:border-neutral-300 hover:bg-white transition-colors cursor-default">
                <CheckCircle2 className="w-5 h-5 text-neutral-400" />
                <span className="font-medium text-neutral-800">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  const testimonials = [
    {
      name: "Sarah T.",
      role: "Audi Q5 Owner",
      text: "Absolutely fantastic service. They found the issue with my suspension that two other mechanics missed. Highly recommend their diagnostic skills.",
      rating: 5
    },
    {
      name: "Mark D.",
      role: "Local Business Owner",
      text: "Honest, reliable, and fast. I've been bringing my fleet vehicles here for years and they never disappoint. Minimal downtime for my business.",
      rating: 5
    },
    {
      name: "Emma W.",
      role: "Toyota Corolla Owner",
      text: "Great communication throughout the whole process. They explained exactly what needed fixing and why. The car runs like new.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-neutral-50 relative overflow-hidden border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-neutral-200/50 text-sm font-medium text-neutral-700 mb-6">
            Our trusted clients
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950 mb-4">
            Don't just take our word for it.
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Our reputation is built on thousands of successful repairs and satisfied customers across Auckland.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className="bg-white p-8 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-neutral-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-neutral-950 text-neutral-950" />
                ))}
              </div>
              <p className="text-neutral-700 mb-8 leading-relaxed flex-grow">
                "{testimonial.text}"
              </p>
              <div className="pt-6 border-t border-neutral-100">
                <p className="font-semibold text-neutral-950">{testimonial.name}</p>
                <p className="text-sm text-neutral-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-neutral-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white opacity-[0.03] [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-neutral-800/40 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to get your vehicle sorted?
          </h2>
          <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
            Book your service online in minutes, or give our friendly team a call to discuss your vehicle's needs.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="h-14 px-8 rounded-md bg-white text-neutral-950 font-medium text-lg hover:bg-neutral-200 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center group">
              <Calendar className="w-5 h-5 text-neutral-700 group-hover:text-neutral-950 transition-colors" />
              Book an Appointment
            </button>
            <button className="h-14 px-8 rounded-md bg-transparent border border-neutral-700 text-white font-medium text-lg hover:bg-neutral-800 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
              <Phone className="w-5 h-5 text-neutral-400" />
              0800 BROWNING
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
              <Wrench className="w-3 h-3 text-neutral-950" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white uppercase">
              Browning <span className="text-neutral-500 font-medium">Auto Repairs</span>
            </span>
          </div>
          <p className="text-sm max-w-sm mb-6">
            Premium automotive servicing, diagnostics, and repairs. MTA Assured and VTNZ Certified for your peace of mind.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Auckland, NZ</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Mon-Fri: 7:30am - 5:00pm</span>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Vehicle Servicing</a></li>
            <li><a href="#" className="hover:text-white transition-colors">WOF Inspections</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Diagnostics</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Brakes & Suspension</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Book Online</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-neutral-900 text-sm flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Browning Auto Repairs. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed for performance.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-950 selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <ServicesList />
        <TrustSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
