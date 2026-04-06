import React, { useLayoutEffect, useRef } from "react";
import { Search, FileCheck, Send, Trophy, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading Animation
      gsap.from(".section-title", {
        scrollTrigger: {
          trigger: ".section-title",
          start: "top 90%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Steps Animation (Staggered)
      gsap.from(".step-card", {
        scrollTrigger: {
          trigger: ".steps-grid",
          start: "top 80%",
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    {
      id: "01",
      title: "Free Assessment",
      desc: "Hum aapki profile analyze kar ke best visa category suggest krty hain.",
      icon: <Search className="w-8 h-8" />,
      color: "blue",
    },
    {
      id: "02",
      title: "Document Prep",
      desc: "Humaray experts har document ko check krty hain taaky koi galti na ho.",
      icon: <FileCheck className="w-8 h-8" />,
      color: "indigo",
    },
    {
      id: "03",
      title: "Application",
      desc: "Precision ke saath aapki application embassy mein submit ki jati hy.",
      icon: <Send className="w-8 h-8" />,
      color: "blue",
    },
    {
      id: "04",
      title: "Visa Approval",
      desc: "Mubarak ho! Aapka visa lag gaya. Ab flying ki tayari karein.",
      icon: <Trophy className="w-8 h-8" />,
      color: "emerald",
    },
  ];

  return (
    <section ref={containerRef} className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="section-title text-center mb-20">
          <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            Getting Your Visa in <span className="text-blue-600">4 Simple Steps</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-lg">
            Complex legal process ko humne aap ke liye intehai asaan bana diya hy.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="steps-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          
          {/* Desktop Connector Line */}
          <div className="hidden lg:block absolute top-24 left-0 w-full h-0.5 bg-slate-100 z-0">
            <div className="absolute top-0 left-0 h-full bg-blue-600 w-0 group-hover:w-full transition-all duration-1000"></div>
          </div>

          {steps.map((step, index) => (
            <div key={index} className="step-card group relative z-10 text-center">
              {/* Icon Circle */}
              <div className="relative mb-8 inline-block">
                <div className="w-20 h-20 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-xl group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-500 group-hover:-translate-y-2">
                  {step.icon}
                </div>
                {/* Step Number Badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 text-white rounded-full flex items-center justify-center text-xs font-bold border-4 border-white">
                  {step.id}
                </div>
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {step.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed px-4">
                {step.desc}
              </p>

              {/* Arrow for Mobile/Tablet (Optional Decor) */}
              {index !== steps.length - 1 && (
                <div className="lg:hidden mt-8 flex justify-center text-slate-200">
                  <ArrowRight size={32} className="rotate-90 md:rotate-0" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <button className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-200 transition-all active:scale-95">
            Start Your Free Assessment
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;