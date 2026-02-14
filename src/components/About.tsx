import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  ShieldCheck, 
  Sparkles, 
  Stethoscope 
} from "lucide-react";

const About = () => {
  // Custom CSS for the floating background animations
  const styles = `
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
      100% { transform: translateY(0px); }
    }
    @keyframes float-delayed {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-15px); }
      100% { transform: translateY(0px); }
    }
    .animate-float { animation: float 6s ease-in-out infinite; }
    .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite 2s; }
  `;

  const values = [
    {
      icon: Heart,
      title: "Anxiety-Free Care",
      description: "We specialize in gentle techniques and sedation options to ensure you feel calm, safe, and heard during every visit."
    },
    {
      icon: Sparkles,
      title: "Modern Technology",
      description: "Say goodbye to gooey impressions. We use 3D scanners, digital X-rays, and laser dentistry for precision and comfort."
    },
    {
      icon: ShieldCheck,
      title: "Transparent Pricing",
      description: "No surprises. We provide clear, upfront cost estimates and handle direct billing to your insurance provider."
    },
    {
      icon: Stethoscope,
      title: "Holistic Approach",
      description: "We don't just treat teeth; we treat people. We look at the connection between your oral health and overall well-being."
    }
  ];

  return (
    <section id="about" className="py-24 bg-blue-50/50 relative overflow-hidden">
      <style>{styles}</style>

      {/* --- Background Elements --- */}
      <div className="absolute top-20 -left-10 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-20 -right-10 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl animate-float-delayed pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Top Section: Split Layout */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          
          {/* Left: Text */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 font-bold text-xs uppercase tracking-widest rounded-full mb-6">
              Our Philosophy
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Dentistry done <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                differently.
              </span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-6">
              At Bright Smile, we believe a visit to the dentist should be the 
              highlight of your day, not a chore. We’ve reimagined the dental 
              experience to be warm, welcoming, and centered entirely around you.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              From our spa-like amenities to our advanced minimally invasive 
              treatments, every detail is designed to help you relax while we 
              perfect your smile.
            </p>
          </div>

          {/* Right: Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md animate-float-delayed">
              
              {/* ✅ FIXED IMAGE: A clean, 3D-style dental model from Unsplash */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Dental Care" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Decorative dots behind image */}
              <div className="absolute -z-10 -bottom-6 -right-6 w-24 h-24 opacity-20 bg-[radial-gradient(#3b82f6_2px,transparent_2px)] [background-size:12px_12px]"></div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card 
              key={index} 
              className="border-none shadow-sm hover:shadow-xl bg-white transition-all duration-300 hover:-translate-y-2 group rounded-3xl overflow-hidden"
            >
              <CardContent className="p-8 text-center h-full flex flex-col items-center">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <value.icon className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;