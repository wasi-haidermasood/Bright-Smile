import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button"; 
import { Menu, X, Phone, MapPin, Clock, Smile } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Treatments", href: "#services" },
    { name: "Smile Gallery", href: "#portfolio" },
    { name: "New Patients", href: "#patients" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* 1. Top Utility Bar 
          - Collapses on scroll 
          - Blue background for contrast
      */}
      <div className={`hidden lg:block bg-blue-600 text-white transition-all duration-500 ease-in-out z-50 relative ${scrolled ? 'h-0 overflow-hidden py-0 opacity-0' : 'h-10 py-2 opacity-100'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center text-xs font-medium tracking-wide h-full">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2 hover:text-blue-200 cursor-pointer transition-colors">
              <Phone className="w-3.5 h-3.5" /> (555) 123-4567
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" /> Toronto, ON
            </span>
          </div>
          <div className="flex items-center gap-2 opacity-90">
            <Clock className="w-3.5 h-3.5" /> Mon - Fri: 9am - 6pm
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Header */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ease-in-out border-b border-transparent ${
          scrolled
            ? "top-0 bg-white/90 backdrop-blur-md shadow-sm py-3 border-slate-100" // SCROLLED: Compact, Glassy
            : "top-0 lg:top-10 bg-transparent py-5" // TOP: Spacious, Transparent (sits over slate-50 hero)
        }`}
      >
        <nav className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            
            {/* --- LOGO --- */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => scrollToSection("#home")}
            >
              {/* Logo Icon: Always Blue bg to match medical theme */}
              <div className="bg-blue-600 text-white p-2 rounded-lg group-hover:bg-blue-700 transition-colors shadow-sm">
                <Smile className="h-6 w-6" />
              </div>
              
              {/* Text Color: Always Dark because Hero background is Light */}
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none tracking-tight text-slate-900 transition-colors">
                  Bright<span className="text-blue-600">Smile</span>
                </span>
                <span className="text-[10px] font-medium tracking-wider uppercase text-slate-500">
                  Dental Care
                </span>
              </div>
            </div>

            {/* --- DESKTOP LINKS --- */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="relative text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors duration-300 group"
                >
                  {item.name}
                  {/* Underline Animation */}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* --- CTA BUTTON --- */}
            <div className="hidden lg:block">
              <Button
                onClick={() => scrollToSection("#contact")}
                // Consistent Blue Button style
                className="rounded-full px-6 bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Book Appointment
              </Button>
            </div>

            {/* --- MOBILE TOGGLE --- */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
                // Always dark text for visibility
                className="text-slate-900 hover:bg-slate-100"
              >
                {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* 3. Mobile Navigation Menu (Full Screen Overlay) */}
      <div
        className={`fixed inset-0 z-30 bg-white transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) lg:hidden pt-28 px-6 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col space-y-6 h-full">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-2xl font-semibold text-slate-800 text-left hover:text-blue-600 transition-colors border-b border-slate-100 pb-4 flex justify-between items-center group"
            >
              {item.name}
              <span className="text-slate-300 group-hover:text-blue-600 transition-colors">→</span>
            </button>
          ))}
          
          <Button 
            className="w-full rounded-full py-6 text-lg bg-blue-600 hover:bg-blue-700 shadow-xl mt-4 text-white"
            onClick={() => scrollToSection("#contact")}
          >
            Book Appointment Now
          </Button>
          
          <div className="mt-auto mb-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 mb-4">Clinic Info</h4>
            <div className="flex flex-col gap-4 text-slate-600">
               <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-blue-600"/> (555) 123-4567</p>
               <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-blue-600"/> Toronto, ON</p>
               <p className="flex items-center gap-3"><Clock className="w-5 h-5 text-blue-600"/> Mon-Fri: 9am-6pm</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;