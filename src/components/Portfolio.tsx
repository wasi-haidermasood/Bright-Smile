import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Quote, Calendar } from "lucide-react";

const Portfolio = () => {
  const transformations = [
        {
      patient: "Sarah M.",
      age: "28",
      treatment: "Porcelain Veneers",
      duration: "2 Visits",
      description: "Sarah wanted to close gaps and brighten her smile for her wedding. We placed 8 minimal-prep veneers for a natural, radiant finish.",
      quote: "I can't stop smiling. The team made me feel so comfortable!",
      // Updated Image URL below:
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
      tags: ["Cosmetic", "Smile Makeover"]
    },
    {
      patient: "Michael T.",
      age: "35",
      treatment: "Invisalign® Treatment",
      duration: "12 Months",
      description: "Michael had crowding in his lower teeth. Using clear aligners, we corrected his bite and alignment without metal braces.",
      quote: "Nobody even noticed I was wearing them. The results are amazing.",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=800",
      tags: ["Orthodontics", "Clear Aligners"]
    },
    {
      patient: "Eleanor R.",
      age: "62",
      treatment: "Dental Implants",
      duration: "4 Months",
      description: "After losing a molar, Eleanor struggled with chewing. A single titanium implant restored full function and aesthetics.",
      quote: "It feels exactly like my natural tooth. I can eat steak again!",
      image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&q=80&w=800",
      tags: ["Restorative", "Implants"]
    },
    {
      patient: "David K.",
      age: "45",
      treatment: "Zoom! Whitening",
      duration: "1 Hour",
      description: "Years of coffee staining were erased in a single office visit, brightening David's smile by 6 shades.",
      quote: "Instant results. The best investment I've made for my confidence.",
      image: "https://images.unsplash.com/photo-1563351672-62b74891a28a?auto=format&fit=crop&q=80&w=800",
      tags: ["Whitening", "Hygiene"]
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header - Minimal & Centered */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-3 block">
            Real Results
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Smile Gallery
          </h2>
          <p className="text-lg text-slate-500 font-light leading-relaxed">
            Every smile tells a story. Explore how we’ve helped our patients 
            regain their confidence and oral health.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 mb-20">
          {transformations.map((item, index) => (
            <div 
              key={index}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row h-full">
                
                {/* Image Section (Left/Top) */}
                <div className="w-full md:w-2/5 relative overflow-hidden h-64 md:h-auto">
                   <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                   <img 
                    src={item.image} 
                    alt={`${item.treatment} result`}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                   />
                </div>

                {/* Content Section (Right/Bottom) */}
                <div className="w-full md:w-3/5 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-0 rounded-full px-3 py-1 font-medium">
                        {item.treatment}
                      </Badge>
                      <div className="flex items-center text-slate-400 text-xs font-medium">
                        <Calendar className="w-3 h-3 mr-1" />
                        {item.duration}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {item.patient}'s Transformation
                    </h3>
                    
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Quote Box */}
                  <div className="relative bg-slate-50 p-4 rounded-xl mt-auto border border-slate-100">
                    <Quote className="w-6 h-6 text-blue-200 absolute -top-3 -left-2 fill-current" />
                    <p className="text-slate-600 text-sm italic relative z-10">
                      "{item.quote}"
                    </p>
                    <div className="flex text-yellow-400 mt-2">
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal CTA */}
        <div className="flex flex-col items-center text-center bg-slate-50 rounded-3xl p-12 md:p-16 border border-slate-100">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600">
            <Star className="w-8 h-8 fill-current" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">
            Ready for your own transformation?
          </h3>
          <p className="text-slate-500 max-w-xl mb-8 leading-relaxed">
            Join the 2,500+ patients who have trusted Bright Smile with their dental care. 
            Book your consultation today.
          </p>
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-6 rounded-full shadow-lg hover:shadow-blue-200 transition-all duration-300"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;