import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Clock, Smile, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const treatments = [
    { name: "Cosmetic Dentistry", href: "#services" },
    { name: "Dental Implants", href: "#services" },
    { name: "Invisalign & Braces", href: "#services" },
    { name: "General Hygiene", href: "#services" },
    { name: "Teeth Whitening", href: "#services" },
    { name: "Emergency Care", href: "#contact" }
  ];

  const patients = [
    { name: "New Patient Forms", href: "#patients" },
    { name: "Insurance & Billing", href: "#patients" },
    { name: "Financing Options", href: "#patients" },
    { name: "Smile Gallery", href: "#portfolio" },
    { name: "Meet the Doctors", href: "#about" },
    { name: "Privacy Policy", href: "#" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      
      {/* Top Section: Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                <Smile className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Bright<span className="text-blue-500">Smile</span>
              </span>
            </div>
            
            <p className="text-sm leading-relaxed text-slate-400">
              Providing compassionate, high-tech dental care for the whole family. 
              Your health and confidence are our top priority.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300" 
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Treatments */}
          <div>
            <h4 className="text-white font-semibold mb-6">Treatments</h4>
            <ul className="space-y-3">
              {treatments.map((item, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(item.href)} 
                    className="text-sm text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Patient Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Patient Center</h4>
            <ul className="space-y-3">
              {patients.map((item, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(item.href)} 
                    className="text-sm text-slate-400 hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours (Crucial for Dentists) */}
          <div>
            <h4 className="text-white font-semibold mb-6">Visit Us</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-blue-500 mt-0.5" />
                <span className="text-sm text-slate-400">
                  123 King Street West,<br />
                  Toronto, ON M5H 1A1
                </span>
              </div>
              
              <div className="flex items-center group cursor-pointer">
                <Phone className="h-5 w-5 mr-3 text-blue-500" />
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors">
                  (555) 123-4567
                </span>
              </div>

              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-blue-500" />
                <span className="text-sm text-slate-400">
                  care@brightsmile.com
                </span>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-900">
                <div className="flex items-start">
                   <Clock className="h-5 w-5 mr-3 text-blue-500 mt-0.5" />
                   <div className="text-sm text-slate-400">
                     <p>Mon - Fri: 9am - 6pm</p>
                     <p>Saturday: By Appt</p>
                     <p className="text-red-400 mt-1 text-xs">Emergency Care Available</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar: Copyright & Legal */}
      <div className="bg-slate-950 border-t border-slate-900">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            <div className="text-xs text-slate-500">
              © {new Date().getFullYear()} Bright Smile Dental. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <button onClick={scrollToTop} className="flex items-center text-xs font-bold text-blue-500 hover:text-white transition-colors uppercase tracking-wider">
                Back to Top
                <ArrowUp className="h-3 w-3 ml-2" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;