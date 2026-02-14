import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Jennifer Wu",
      role: "Invisalign Patient",
      initials: "JW",
      text: "I was terrified of the dentist for years until I found Bright Smile. Dr. Smith is incredibly gentle. I finally fixed my teeth with Invisalign.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Mark Thompson",
      role: "Dental Implants",
      initials: "MT",
      text: "The technology here is unmatched. I had a dental implant placed and the recovery was completely painless. The results look perfectly natural.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Emma Richardson",
      role: "Family Care",
      initials: "ER",
      text: "We bring our whole family here. The pediatric team is amazing at making the children feel safe. Excellent cosmetic and family dentistry.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "David Al-Fayed",
      role: "Emergency Patient",
      initials: "DA",
      text: "I chipped a tooth on a Saturday and they fit me in immediately. No judgment, just quick, efficient relief. This is what healthcare should be.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Sophie L.",
      role: "Teeth Whitening",
      initials: "SL",
      text: "My wedding was in a week and I needed a fix. The Zoom whitening was instant! My photos looked incredible. Thank you Bright Smile!",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* 1. CSS for the marquee animation */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="container mx-auto px-6 mb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
          <Star className="w-3 h-3 fill-current" /> 5-Star Experience
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
          Stories from <span className="text-blue-600">Happy Patients</span>
        </h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          Join the community of 2,500+ patients who have found their confidence through our care.
        </p>
      </div>

      {/* 2. The Marquee Container */}
      <div className="relative w-full">
        
        {/* Gradient Fades (Left & Right) for seamless look */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        {/* The Scrolling Track */}
        <div className="flex w-max animate-scroll">
          {/* We render the list twice to create the infinite loop effect */}
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div 
              key={index} 
              className="w-[350px] md:w-[450px] mx-4 p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 cursor-default"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light relative">
                <span className="absolute -top-4 -left-2 text-4xl text-blue-100 font-serif">"</span>
                {testimonial.text}
              </p>

              {/* Profile */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="h-12 w-12 border-2 border-white shadow-md">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} className="object-cover" />
                    <AvatarFallback className="bg-blue-100 text-blue-600">{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-0.5 border-2 border-white">
                     <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-xs text-blue-600 font-medium uppercase tracking-wide">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Trust Logos (Static) */}
      <div className="container mx-auto mt-20 px-6">
          <p className="text-center text-xs font-bold text-slate-300 uppercase tracking-widest mb-8">
              Recognized For Excellence By
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simple text placeholders for professionalism */}
             <span className="text-xl font-black text-slate-800">DENTAL<span className="font-light">ASSOC</span></span>
             <span className="text-xl font-black text-slate-800">TOP<span className="font-light">DOCTORS</span></span>
             <span className="text-xl font-black text-slate-800">HEALTH<span className="font-light">GRADE</span></span>
             <span className="text-xl font-black text-slate-800">INVISALIGN<span className="font-light">PLATINUM</span></span>
          </div>
      </div>
    </section>
  );
};

export default Testimonials;