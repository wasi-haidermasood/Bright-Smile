import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  CalendarCheck,
  Stethoscope
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reason: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Request Received",
        description: "Our front desk will contact you shortly to confirm your appointment time.",
        duration: 5000,
      });
      
      setFormData({
        name: "",
        email: "",
        phone: "",
        reason: "",
        message: ""
      });
      
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      content: "(555) 123-4567",
      sub: "Emergency? Call anytime."
    },
    {
      icon: Mail,
      title: "Email",
      content: "care@brightsmile.com",
      sub: "We reply within 24 hours."
    },
    {
      icon: MapPin,
      title: "Location",
      content: "123 King St W, Toronto",
      sub: "Free parking available."
    },
    {
      icon: Clock,
      title: "Hours",
      content: "Mon-Fri: 9am - 6pm",
      sub: "Sat: By appointment only"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Book Your Appointment
          </h2>
          <p className="text-lg text-slate-500 font-light leading-relaxed">
            Ready for a brighter smile? Fill out the form below or give us a call. 
            New patients and emergencies are always welcome.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column: Form */}
          <Card className="border border-slate-100 shadow-xl shadow-blue-50/50 rounded-3xl overflow-hidden bg-white">
            <CardContent className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-8 pb-8 border-b border-slate-100">
                <div className="bg-blue-50 p-3 rounded-full">
                  <CalendarCheck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Request a Visit</h3>
                  <p className="text-sm text-slate-500">We will confirm your time via phone/email.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-600 font-medium">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 h-11"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-600 font-medium">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 h-11"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-600 font-medium">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 h-11"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason" className="text-slate-600 font-medium">Reason for Visit</Label>
                  <select
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    className="flex h-11 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20 focus-visible:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Select an option</option>
                    <option value="new-patient">New Patient Exam</option>
                    <option value="cleaning">Routine Cleaning</option>
                    <option value="emergency">Emergency / Pain</option>
                    <option value="whitening">Teeth Whitening</option>
                    <option value="ortho">Invisalign / Braces</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-slate-600 font-medium">Additional Details (Optional)</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 min-h-[120px]"
                    placeholder="Tell us about any specific concerns or preferred appointment times..."
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-blue-200"
                >
                  {isSubmitting ? "Sending..." : "Submit Request"}
                  {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Right Column: Info & Map */}
          <div className="space-y-8">
            
            {/* Info Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-300 group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-4 text-blue-600 shadow-sm group-hover:scale-110 transition-transform">
                    <info.icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{info.title}</h4>
                  <p className="text-slate-600 font-medium text-sm">{info.content}</p>
                  <p className="text-slate-400 text-xs mt-1">{info.sub}</p>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-[300px] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 relative group">
              {/* This iframe is a placeholder for a real Google Map */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.436488948616!2d-79.38705358450198!3d43.64735297912166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb2c4b694b29%3A0x261d763806253c54!2sCN%20Tower!5e0!3m2!1sen!2sca!4v1626372543501!5m2!1sen!2sca" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy"
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              ></iframe>
              
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                 <span className="text-xs font-bold text-slate-700">Open Now</span>
              </div>
            </div>

            {/* Emergency Banner */}
            <div className="bg-slate-900 rounded-2xl p-6 flex items-center gap-4 text-white shadow-xl">
               <div className="bg-white/10 p-3 rounded-full">
                 <Stethoscope className="w-6 h-6 text-blue-300" />
               </div>
               <div>
                 <h4 className="font-bold text-lg">Dental Emergency?</h4>
                 <p className="text-slate-400 text-sm">We keep slots open for urgent care.</p>
               </div>
               <div className="ml-auto">
                 <Button variant="outline" className="border-slate-700 text-slate-900 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors">
                    Call Now
                 </Button>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;