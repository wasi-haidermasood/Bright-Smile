import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Sparkles, 
  Settings, // For implants/tech
  ScanFace, // For Ortho
  Activity, // General
  ShieldCheck, // Peds/Preventative
  Clock
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: "Cosmetic Dentistry",
      description: "Achieve the smile of your dreams with veneers, professional whitening, and aesthetic bonding.",
      link: "#cosmetic"
    },
    {
      icon: ScanFace, 
      title: "Orthodontics",
      description: "Straighten teeth discreetly with Invisalign® clear aligners or modern ceramic braces.",
      link: "#ortho"
    },
    {
      icon: Settings, 
      title: "Dental Implants",
      description: "The gold standard for tooth replacement. Permanent, natural-looking results that restore function.",
      link: "#implants"
    },
    {
      icon: Activity,
      title: "General Hygiene",
      description: "Preventative care, digital X-rays, and comprehensive exams to maintain long-term oral health.",
      link: "#general"
    },
    {
      icon: ShieldCheck,
      title: "Pediatric Care",
      description: "Gentle, specialized care for developing smiles in a fear-free, comfortable environment.",
      link: "#pediatric"
    },
    {
      icon: Clock,
      title: "Emergency Dental",
      description: "Immediate attention for dental trauma, severe pain, or broken teeth. Same-day visits available.",
      link: "#emergency"
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-28 bg-neutral-50">
      <div className="container mx-auto px-6">
        
        {/* Section Header - Clean & Centered */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="h-1 w-20 bg-blue-600 mb-6"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Clinical Excellence
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl leading-relaxed font-light">
            We utilize state-of-the-art technology and evidence-based procedures to deliver 
            precision care tailored to your unique anatomy.
          </p>
        </div>

        {/* Minimalist Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white p-10 border border-slate-100 transition-all duration-300 hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Subtle Blue Top Line on Hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

              {/* Icon - Thin & Elegant */}
              <div className="mb-8 inline-block p-4 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-slate-700 group-hover:text-blue-600 transition-colors duration-300 stroke-[1.5]" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-8">
                {service.description}
              </p>

              {/* Text Link */}
              <div className="flex items-center text-sm font-bold text-slate-900 uppercase tracking-widest group-hover:text-blue-600 transition-colors cursor-pointer">
                View Treatment 
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
              </div>
            </div>
          ))}
        </div>

        {/* Professional CTA Banner */}
        <div className="relative bg-slate-900 rounded-2xl overflow-hidden px-8 py-16 md:px-20 text-center md:text-left flex flex-col md:flex-row items-center justify-between">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <div className="relative z-10 mb-8 md:mb-0">
                <h3 className="text-3xl font-bold text-white mb-2">Accepting New Patients</h3>
                <p className="text-slate-400">Experience the difference of modern, compassionate dentistry.</p>
            </div>
            
            <div className="relative z-10">
                 <Button 
                  size="lg" 
                  onClick={scrollToContact}
                  className="bg-white text-slate-900 hover:bg-blue-50 hover:text-blue-700 border-none font-semibold px-8 py-6 text-md transition-all duration-300"
                >
                  Schedule Consultation
                </Button>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Services;