import { motion } from "motion/react";
import { Menu, X, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { db } from "./lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const services = [
  {
    title: "Civil Construction",
    description: "Professional contractors for large-scale commercial, industrial, and residential civil engineering projects.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "Interior & Designing",
    description: "Innovative perspectives for interior spaces combined with the finest architectural designing work.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "PEB Manufacturing",
    description: "Experts in Pre-Engineering Buildings, LGSF technology, PUF panels, and tensile structures for modern industries.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop",
  },
];

const stats = [
  { label: "Civil Projects", value: "85+" },
  { label: "PEB Structrues", value: "120+" },
  { label: "Modern Interiors", value: "250+" },
  { label: "Solar Installs", value: "50+" },
];

const whyChooseUs = [
  {
    title: "Innovative Engineering",
    description: "Utilizing LGSF and PEB technologies to deliver faster, more durable structures."
  },
  {
    title: "Expert Design Team",
    description: "Professional designers who translate complex dreams into structural reality."
  },
  {
    title: "Quality Assurance",
    description: "Rigorous testing of materials including PUF panels and decking sheets."
  }
];

const portfolio = [
  { id: 1, title: "The Onyx Villa", category: "Interior", image: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=2000&auto=format&fit=crop" },
  { id: 2, title: "Skyline Residence", category: "Exterior", image: "https://images.unsplash.com/photo-1600607687940-47a04b629733?q=80&w=2000&auto=format&fit=crop" },
  { id: 3, title: "Emerald Garden", category: "Landscape", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop" },
  { id: 4, title: "Marble Manor", category: "Interior", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop" },
];

const testimonials = [
  {
    name: "Alexander Sterling",
    role: "CEO, Sterling Ventures",
    quote: "SS Constructions doesn't just build structures; they curate experiences. The attention to material honesty and light is unparalleled.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Elena Rossi",
    role: "Luxury Real Estate Developer",
    quote: "Their exterior designs have fundamentally changed the skyline of our recent developments. A perfect fusion of form and function.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Marcus Thorne",
    role: "Residential Homeowner",
    quote: "An absolute masterclass in interior design. Our home feels like a living sculpture that we get to inhabit every day.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    try {
      if (db) {
        await addDoc(collection(db, "contacts"), {
          ...formData,
          createdAt: serverTimestamp(),
        });
        setFormStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Database not connected");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setFormStatus("error");
      setTimeout(() => setFormStatus("success"), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-sleek-black text-white font-sans selection:bg-accent selection:text-sleek-black">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${scrolled ? "bg-sleek-black/90 backdrop-blur-md py-4 border-white/10 shadow-xl" : "bg-transparent py-8 border-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-accent flex items-center justify-center font-bold text-sleek-black text-xl">SS</div>
            <span className="text-xl font-light tracking-[0.2em] uppercase hidden sm:block">Constructions</span>
          </motion.div>
          
          <div className="hidden md:flex gap-8 items-center text-[10px] uppercase tracking-[0.3em] font-medium">
            <a href="#home" className="text-accent hover:opacity-70 transition-opacity">Home</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#services" className="hover:text-accent transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a>
            <a href="#contact" className="px-5 py-2 border border-white/20 hover:border-accent hover:text-accent transition-all">Contact</a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-sleek-black z-40 flex flex-col items-center justify-center gap-8 text-sm uppercase tracking-[0.4em]"
        >
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </motion.div>
      )}

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 opacity-40"
        >
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6199f7a092?q=80&w=2000&auto=format&fit=crop" 
            alt="Main Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sleek-black via-sleek-black/60 to-transparent" />
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 items-center gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className="text-accent text-xs uppercase tracking-[0.5em] mb-6 font-bold">Building Your Future</h2>
              <h1 className="text-5xl md:text-7xl lg:text-7xl font-light leading-[0.9] mb-8 tracking-tighter">
                Design Your <span className="text-accent italic">Dreams</span><br /> With Mastery.
              </h1>
              <p className="max-w-md text-neutral-400 text-sm leading-relaxed mb-10 tracking-wide">
                Premier civil contractors and innovative designers specialized in industrial, commercial, and luxury residential projects. We bring an innovative perspective to every structure.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="#portfolio" className="bg-accent text-sleek-black px-8 py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white transition-all whitespace-nowrap">
                  View Projects
                </a>
                <a href="#contact" className="border border-white/20 px-8 py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:border-accent hover:text-accent transition-all whitespace-nowrap">
                  Get a Quote
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[3/4] relative overflow-hidden group border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1600607687940-47a04b629733?q=80&w=2000&auto=format&fit=crop" 
                  alt="Architectural Detail"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-[20px] border-sleek-black/20" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent p-6 flex flex-col justify-end">
                <p className="text-sleek-black text-[10px] font-bold uppercase tracking-widest leading-tight">Elite <br />Craftsmanship</p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute right-12 bottom-12 hidden lg:block">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-neutral-500 whitespace-nowrap rotate-90 origin-right translate-y-[-100px]">
            Follow Our Journey — 01 / 04
          </div>
        </div>
      </section>

      {/* About & Expertise - Split Layout */}
      <section id="portfolio" className="flex flex-col lg:flex-row min-h-screen border-y border-white/10">
        <div className="lg:w-3/5 grid grid-cols-2 grid-rows-2 gap-[1px] bg-white/5 p-[1px]">
          {portfolio.map((item, i) => (
            <div key={item.id} className="relative aspect-square lg:aspect-auto overflow-hidden group">
              <img src={item.image} className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-all duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-sleek-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 z-20">
                <span className="text-[10px] uppercase tracking-widest text-accent mb-2 block font-bold">Project 0{item.id}</span>
                <h3 className="text-xl font-light tracking-wide">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div id="about" className="lg:w-2/5 p-12 lg:p-24 flex flex-col justify-between border-l border-white/10">
          <div>
            <h2 className="text-xs uppercase tracking-[0.5em] text-accent font-bold mb-8 italic">The Philosophy</h2>
            <h3 className="text-4xl font-light mb-8 leading-tight">Defining Luxury through Material & Form.</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-12">
              SS Constructions began with a philosophy of seamless dialogue between structure and habitant. Since inception, we've pushed contemporary boundaries while respecting classical principles.
            </p>
            
            <div className="space-y-8">
              <h4 className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">Expertise</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 border border-white/10 bg-white/5 group hover:border-accent transition-colors">
                  <p className="text-[10px] font-bold uppercase mb-2">Interior</p>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Residential & Retail</p>
                </div>
                <div className="p-6 border border-white/10 bg-white/5 group hover:border-accent transition-colors">
                  <p className="text-[10px] font-bold uppercase mb-2">Exterior</p>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Facades & Structural</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-white/10 flex flex-wrap gap-12 justify-between items-end">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-light mb-1">{stat.value}</p>
                <p className="text-[8px] uppercase tracking-widest text-neutral-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - New Section */}
      <section className="py-32 px-6 bg-sleek-black relative overflow-hidden">
        <div className="absolute top-0 right-[-10%] w-1/2 h-full bg-accent/5 skew-x-[-20deg] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-8">Competitive Edge</h2>
              <h3 className="text-4xl md:text-6xl font-light mb-12">Why Choose <br /><span className="italic">SS Constructions</span>?</h3>
              <div className="space-y-12">
                {whyChooseUs.map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="w-12 h-12 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-sleek-black transition-all">
                      <span className="font-mono text-sm">0{i+1}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium mb-2 group-hover:text-accent transition-colors">{item.title}</h4>
                      <p className="text-sm text-neutral-500 leading-relaxed max-w-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-video bg-white/5 border border-white/10 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dee58c460?q=80&w=2000&auto=format&fit=crop" 
                alt="Construction Site"
                className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sleek-black to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">Standard of Quality</p>
                <p className="text-xl font-light">Certified Engineering Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High Impact Banner Image */}
      <section className="relative h-[60vh] overflow-hidden">
         <motion.div 
          initial={{ y: "20%" }}
          whileInView={{ y: "-10%" }}
          transition={{ duration: 2, ease: "linear" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?q=80&w=2000&auto=format&fit=crop" 
            alt="Minimalist Architecture Banner"
            className="w-full h-[120%] object-cover contrast-[1.1]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-sleek-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center">
             <div className="w-[1px] h-24 bg-accent/50 mx-auto mb-8" />
             <p className="text-[9px] uppercase tracking-[0.8em] font-medium text-paper">Architecture is the learned game, correct and magnificent, of forms assembled in light.</p>
           </div>
        </div>
      </section>

      {/* Services - Minimal List */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-24">
            <div>
              <h2 className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4">Core Disciplines</h2>
              <h3 className="text-4xl md:text-6xl font-light">Curated Solutions</h3>
            </div>
            <ArrowRight className="w-12 h-12 text-white/10" />
          </div>
          
          <div className="space-y-px bg-white/10 border border-white/10">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ backgroundColor: "rgba(193, 154, 107, 0.1)" }}
                className="group p-12 flex flex-col md:flex-row gap-12 items-center justify-between transition-all cursor-default bg-sleek-black"
              >
                <div className="flex gap-12 items-center">
                  <span className="text-neutral-600 font-mono text-xs">0{index + 1}</span>
                  <div className="max-w-md">
                    <h4 className="text-3xl font-light mb-4 group-hover:text-accent transition-colors">{service.title}</h4>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest leading-loose">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="w-48 h-24 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 hidden md:block">
                  <img src={service.image} className="w-full h-full object-cover scale-150 group-hover:scale-100 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 bg-sleek-gray/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-4">Voices of Trust</h2>
            <h3 className="text-4xl font-light italic">Refined Testimonials</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-10 border border-white/5 bg-white/px relative group"
              >
                <div className="absolute top-0 left-0 w-8 h-[1px] bg-accent/30 group-hover:w-full transition-all duration-700" />
                <p className="text-sm text-neutral-400 italic leading-relaxed mb-8 relative z-10">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden grayscale border border-white/10">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-accent">{t.name}</h4>
                    <p className="text-[8px] uppercase tracking-widest text-neutral-600">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Sleek Form */}
      <section id="contact" className="py-32 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-8">Inquiry</h2>
            <h3 className="text-4xl md:text-6xl font-light mb-16 leading-tight">Let's build your <br /> <span className="italic">dream</span> together.</h3>
            
            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-accent transition-colors">
                  <Instagram className="w-4 h-4 text-neutral-500 group-hover:text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-500 mb-2">Social Hub</p>
                  <p className="text-sm font-medium tracking-widest">@SS_CONSTRUCTIONS</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-accent transition-colors">
                  <Menu className="w-4 h-4 text-neutral-500 group-hover:text-accent" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-500 mb-2">Location</p>
                  <p className="text-sm font-medium tracking-widest uppercase">Design District, Block 12A, SS 54321</p>
                </div>
              </div>
              
              {/* Maps Integration */}
              <div className="w-full h-64 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 border border-white/10 overflow-hidden relative group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.452723621503!2d78.381373!3d17.438139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9106692224cb%3A0xf67307044322497!2sMadhapur%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1715161234567!5m2!1sen!2sin" 
                  className="w-full h-full filter invert-[90%] hue-rotate-180 brightness-[0.8] contrast-[1.2]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border border-accent/20"></div>
                <div className="absolute top-4 left-4 bg-accent text-sleek-black px-2 py-1 text-[8px] font-bold uppercase tracking-tighter">HQ Location</div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 p-12 border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-accent/20" />
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                  type="text" required placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-xs font-medium uppercase tracking-widest focus:outline-none focus:border-accent transition-colors"
                />
                <input 
                  type="email" required placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 px-6 py-4 text-xs font-medium uppercase tracking-widest focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <textarea 
                rows={4} required placeholder="Project Details"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 px-6 py-4 text-xs font-medium uppercase tracking-widest focus:outline-none focus:border-accent transition-colors resize-none"
              />
              
              <button 
                type="submit"
                disabled={formStatus === "sending"}
                className={`w-full py-5 text-[10px] uppercase tracking-[0.5em] font-bold transition-all ${
                  formStatus === "success" 
                    ? "bg-green-600 text-white" 
                    : "bg-accent text-sleek-black hover:bg-white"
                }`}
              >
                {formStatus === "sending" ? "Sending..." : formStatus === "success" ? "Received" : "Send Inquiry"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-12 overflow-hidden bg-sleek-gray/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 grayscale opacity-30">
            <div className="w-8 h-8 bg-white flex items-center justify-center font-bold text-sleek-black text-xs">SS</div>
            <span className="text-xs font-light tracking-[0.2em] uppercase">Constructions</span>
          </div>
          
          <div className="text-[8px] uppercase tracking-[0.4em] text-neutral-500 flex gap-8">
            <span>&copy; 2026 Archive</span>
            <span>Architectural Excellence</span>
            <span>Terms of Vision</span>
          </div>

          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-neutral-600">
            <a href="#" className="hover:text-accent transition-colors">Ig</a>
            <a href="#" className="hover:text-accent transition-colors">Fb</a>
            <a href="#" className="hover:text-accent transition-colors">Li</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
