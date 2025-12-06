import React, { useState } from 'react';
import { Menu, X, Phone, CheckCircle, ArrowRight, Instagram } from 'lucide-react';
import { Analytics } from "@vercel/analytics/next"

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-sans text-gray-800 bg-white">
      <Analytics/>
      {/* 1. NAVBAR */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="shrink-0 flex items-center gap-2">
              {/* Logo Placeholder */}
              <div className="w-8 h-8 bg-yellow-500 clip-triangle" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
              <span className="font-bold text-xl tracking-tight">COLOUR TRIANGLE</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="hover:text-yellow-600 transition">Services</a>
              <a href="#portfolio" className="hover:text-yellow-600 transition">Portfolio</a>
              <a href="#process" className="hover:text-yellow-600 transition">Our Process</a>
              <button className="bg-gray-900 text-white px-5 py-2 rounded-full font-medium hover:bg-gray-800 transition flex items-center gap-2">
                <Phone size={18} /> Get Estimate
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            We Turn <span className="text-yellow-600">Houses</span> Into <br />
            Modern <span className="text-yellow-600">Homes</span>.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Complete home renovation services. From civil work to interior styling. 
            Best prices, strictly modern designs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-yellow-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-600 transition shadow-lg">
              Calculate Renovation Cost
            </button>
            <button className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
              <Instagram size={20} /> View Gallery
            </button>
          </div>
        </div>
      </section>

      {/* 3. TRUST METRICS (Social Proof) */}
      <section className="py-10 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-around text-center gap-8">
          <div>
            <p className="text-3xl font-bold text-gray-900">50+</p>
            <p className="text-gray-500 uppercase text-sm tracking-wider">Homes Renovated</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">100%</p>
            <p className="text-gray-500 uppercase text-sm tracking-wider">On-Time Delivery</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-gray-900">Best Price</p>
            <p className="text-gray-500 uppercase text-sm tracking-wider">Guarantee</p>
          </div>
        </div>
      </section>

      {/* 4. SERVICES GRID */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything Under One Roof</h2>
            <p className="text-gray-600">Stop coordinating between 5 different vendors.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Civil Contractor", desc: "Flooring, wall breaking, plastering, and structural changes." },
              { title: "Interior Design", desc: "Space planning, furniture selection, and modern aesthetics." },
              { title: "End-to-End Execution", desc: "We manage the labor, materials, and timeline." }
            ].map((service, index) => (
              <div key={index} className="p-8 border border-gray-100 rounded-2xl hover:shadow-xl transition duration-300">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-6 text-yellow-700">
                  <CheckCircle size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEFORE & AFTER (The Hook) */}
      <section id="portfolio" className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Our Transformation Work</h2>
              <p className="text-gray-400">See the difference a modern touch makes.</p>
            </div>
            <a href="#" className="text-yellow-400 flex items-center gap-2 hover:underline mt-4 md:mt-0">
              See All Projects <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-xl aspect-video bg-gray-800">
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-gray-500">Add Before/After Image Here</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/80 to-transparent">
                <h3 className="font-bold text-lg">2BHK in Andheri</h3>
                <p className="text-sm text-gray-300">Full Civil + Interior Renovation</p>
              </div>
            </div>
             {/* Card 2 */}
             <div className="group relative overflow-hidden rounded-xl aspect-video bg-gray-800">
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-gray-500">Add Before/After Image Here</span>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/80 to-transparent">
                <h3 className="font-bold text-lg">Kitchen Remodel</h3>
                <p className="text-sm text-gray-300">Modular setup with breakdown</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-6">Ready to renovate?</h2>
          <p className="mb-8 text-gray-600">Book a free site visit today.</p>
          <button className="bg-green-500 text-white px-8 py-3 rounded-full font-bold hover:bg-green-600 transition flex items-center justify-center gap-2 mx-auto">
             Chat on WhatsApp
          </button>
          <div className="mt-16 text-sm text-gray-400">
            © 2024 Colour Triangle. Built by Harshit Maurya.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;