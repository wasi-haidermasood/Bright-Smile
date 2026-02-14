import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Star, CheckCircle2 } from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";
import { motion, Variants } from "framer-motion";

const Hero = () => {
  const { count: patientCount, ref: patientRef } = useCountUp({ end: 2500 });
  const { count: yearsCount, ref: yearsRef } = useCountUp({ end: 15 });

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section 
      id="home"
      className="relative flex w-full flex-col md:flex-row min-h-[90vh] md:min-h-[95vh] overflow-hidden bg-slate-50"
    >
      {/* ---------------- LEFT SIDE: CONTENT ---------------- */}
      <motion.div 
        // 👇 CHANGE IS HERE:
        // Changed 'py-12' to 'pt-32 pb-12'
        // 'pt-32' adds 128px of space at the top on mobile so the navbar doesn't cover text.
        className="flex w-full flex-col justify-center px-6 pt-32 pb-12 md:w-1/2 md:p-12 lg:w-3/5 lg:p-20 md:pt-20 z-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        
        {/* 1. Trust Badge */}
        <motion.div variants={itemVariants} className="mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm">
            <div className="flex text-yellow-400">
              <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" />
              <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" />
              <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" />
              <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" />
              <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-current" />
            </div>
            <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">#1 Rated Clinic</span>
          </div>
        </motion.div>

        {/* 2. Headlines */}
        <motion.h1 
          variants={itemVariants} 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-4 md:mb-6 tracking-tight"
        >
          A Better Life Starts <br />
          With A <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
            Beautiful Smile
          </span>
        </motion.h1>

        <motion.div variants={itemVariants} className="h-1.5 w-24 bg-blue-600 mb-6 md:mb-8 rounded-full" />

        {/* 3. Subtext & Checkmarks */}
        <motion.div variants={itemVariants} className="mb-8 md:mb-10 max-w-xl">
          <p className="text-base md:text-lg text-slate-500 mb-6 leading-relaxed">
            Advanced cosmetic and family dentistry in a calm, modern environment. 
            Experience the difference of patient-centered care.
          </p>
          <div className="flex flex-col gap-3 text-slate-700 font-medium text-sm md:text-base">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-teal-500 w-5 h-5 flex-shrink-0"/> <span>Pain-Free Laser Dentistry</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-teal-500 w-5 h-5 flex-shrink-0"/> <span>0% Interest Financing Plans</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-teal-500 w-5 h-5 flex-shrink-0"/> <span>Same-Day Emergency Appointments</span>
            </div>
          </div>
        </motion.div>

        {/* 4. CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-10 md:mb-16">
          <Button
            size="lg"
            onClick={() => scrollToSection("#contact")}
            className="w-full sm:w-auto h-12 md:h-14 px-8 text-base md:text-lg rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all duration-300"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book Your Visit
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#services")}
            className="w-full sm:w-auto h-12 md:h-14 px-8 text-base md:text-lg rounded-full border-2 border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 bg-transparent transition-all duration-300"
          >
            View Services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>

        {/* 5. Footer Stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-slate-200 pt-8">
            <div ref={patientRef}>
              <div className="text-3xl md:text-4xl font-bold text-slate-900">
                {patientCount}+
              </div>
              <div className="text-xs md:text-sm text-slate-500 font-medium uppercase tracking-wide mt-1">Smiles Transformed</div>
            </div>

            <div ref={yearsRef}>
              <div className="text-3xl md:text-4xl font-bold text-slate-900">
                {yearsCount}+
              </div>
              <div className="text-xs md:text-sm text-slate-500 font-medium uppercase tracking-wide mt-1">Years Experience</div>
            </div>

            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                 <div className="bg-green-500 w-2.5 h-2.5 rounded-full animate-pulse"></div>
                 <span className="text-slate-900 font-bold text-xl">Open</span>
              </div>
              <div className="text-xs md:text-sm text-slate-500 font-medium uppercase tracking-wide mt-1">Until 8:00 PM</div>
            </div>
        </motion.div>
      </motion.div>

      {/* ---------------- RIGHT SIDE: ANIMATED IMAGE ---------------- */}
      <motion.div 
        className="hidden md:block w-full min-h-[400px] md:min-h-full md:w-1/2 lg:w-2/5 bg-cover bg-center bg-no-repeat relative"
        style={{ 
          backgroundImage: `url("https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop")`,
        }}
        initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
        animate={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} 
      >
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
      </motion.div>

    </section>
  );
};

export default Hero;