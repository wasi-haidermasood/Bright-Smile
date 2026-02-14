import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Check, Phone, Star } from "lucide-react";

const CtaBanner = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Custom Animations for Floating Effects */}
      <style>{`
        @keyframes float-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        @keyframes float-fast {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite 1s;
        }
      `}</style>

      {/* Background Decorative Blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* LEFT: Persuasive Text */}
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Accepting New Patients
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Your best smile is <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                closer than you think.
              </span>
            </h2>

            <p className="text-lg text-slate-500 mb-8 leading-relaxed max-w-lg">
              Don't let dental anxiety hold you back. Experience pain-free, 
              modern dentistry in a spa-like atmosphere. Book your 
              complimentary consultation today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-7 text-lg shadow-xl shadow-blue-200 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Book Online Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white border-2 border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 rounded-full px-10 py-7 text-lg transition-all duration-300"
              >
                <Phone className="mr-2 h-5 w-5" />
                (555) 123-4567
              </Button>
            </div>
            
            <p className="mt-6 text-sm text-slate-400 flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" /> No Insurance? Ask about our membership plan.
            </p>
          </div>

          {/* RIGHT: Animated Image Collage */}
          <div className="w-full lg:w-1/2 relative h-[500px] flex items-center justify-center">
            
            {/* 1. Main Image (Large Portrait) - Floats Slowly */}
            <div className="relative z-10 w-[320px] md:w-[380px] h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white animate-float-slow">
              <img 
                src="https://images.unsplash.com/photo-1571772996211-2f02c9727629?q=80&w=800&auto=format&fit=crop" 
                alt="Confident Patient" 
                className="w-full h-full object-cover"
              />
              {/* Gradient Overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* 2. Secondary Image (Circular Smile) - Floats Faster & Offset */}
            <div className="absolute top-10 right-4 md:right-12 z-20 w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-xl overflow-hidden animate-float-fast">
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=500&auto=format&fit=crop" 
                alt="Close up smile" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* 3. Floating UI Card (Appointment) - Floats Faster */}
            <div className="absolute bottom-20 left-0 md:left-8 z-30 bg-white/90 backdrop-blur-md p-4 pr-8 rounded-2xl shadow-xl border border-white animate-float-fast">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Status</p>
                  <p className="text-sm font-bold text-slate-900">Appointment Confirmed</p>
                </div>
              </div>
            </div>

            {/* 4. Decorative Dots */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 opacity-20" style={{backgroundImage: 'radial-gradient(circle, #3b82f6 2px, transparent 2.5px)', backgroundSize: '12px 12px'}}></div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;