import React, { useLayoutEffect, useRef } from "react";
import { ShieldCheck, Zap, Globe, Scale, Award, Headphones } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WhyChooseUs = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Image Animation
      gsap.from(".feature-image", {
        scrollTrigger: {
          trigger: ".feature-image",
          start: "top 80%",
        },
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      // Features Stagger
      gsap.from(".feature-item", {
        scrollTrigger: {
          trigger: ".features-list",
          start: "top 80%",
        },
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Government Approved",
      desc: "Licensed consultancy providing 100% legal and verified visa services.",
      icon: <ShieldCheck size={28} />,
      bg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "98% Success Rate",
      desc: "Our precision in documentation leads to one of the highest approval rates.",
      icon: <Award size={28} />,
      bg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Fast-Track Processing",
      desc: "We value your time. Our internal systems ensure the quickest submissions.",
      icon: <Zap size={28} />,
      bg: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Global Network",
      desc: "Direct connections with top universities and employers across 50+ countries.",
      icon: <Globe size={28} />,
      bg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Image & Experience Badge */}
          <div className="feature-image relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" 
                alt="Expert Consultant" 
                className="w-full h-150 object-cover"
              />
              {/* Overlay for glass effect */}
              <div className="absolute inset-0 bg-blue-900/10"></div>
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl
             shadow-2xl border border-slate-100 hidden md:block animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center 
                justify-center text-white">
                  <Scale size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Trusted by</p>
                  <p className="text-2xl font-bold text-slate-900">25,000+ Clients</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Content & Features */}
          <div className="features-list">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">
              Why Choose VisaExpert
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6 leading-tight">
              We Make Your Dream of <span className="text-blue-600">Living Abroad</span> a Reality
            </h2>
            <p className="text-slate-600 text-lg mb-12">
              Humaray paas 10 saal ka tajurba aur hazaron kamyab stories hain. Hum sirf application submit nahi krty, balkay success ensure krty hain.
            </p>

            <div className="grid gap-8">
              {features.map((item, index) => (
                <div key={index} className="feature-item flex gap-6 p-4 rounded-2xl
                 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50  group">
                  <div className={`shrink-0 w-16 h-16 ${item.bg} ${item.iconColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-6">
               <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2">
                 Talk to an Expert <Headphones size={20} />
               </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;