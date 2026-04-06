import React, { useLayoutEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Plane, Globe, Shield, ArrowRight, CheckCircle, Navigation } from 'lucide-react';
import { gsap } from 'gsap';

const HeroSection = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animations
      gsap.from(".animate-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
      });
      
      gsap.from(".hero-image", {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "elastic.out(1, 0.75)"
      });
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[90vh] flex items-center bg-slate-50 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 -skew-x-12 transform origin-top"></div>
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <div className="animate-text inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
            <Navigation size={16} /> <span>Your Trusted Immigration Partner</span>
          </div>
          <h1 className="animate-text text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-6">
            Navigate Your <span className="text-blue-600">Global Journey</span> With Confidence
          </h1>
          <p className="animate-text text-lg text-slate-600 mb-8 max-w-lg">
            Expert visa consultancy for students, professionals, and families. We simplify the complex process of immigration so you can focus on your future.
          </p>
          <div className="animate-text flex flex-wrap gap-4">
            <button className="px-8 py-4 cursor-pointer active:scale-95 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 group">
              Start Assessment <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 cursor-pointer active:scale-95 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
              Our Services
            </button>
          </div>
        </div>

        <div className="hero-image relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
             {/* Replace with high-quality travel/consulting image */}
            <img 
              src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=800" 
              alt="Visa Consulting" 
              className="w-full h-125 object-cover"
            />
          </div>
          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 animate-bounce-slow">
            <div className="bg-green-100 p-3 rounded-full text-green-600">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">98%</p>
              <p className="text-sm text-slate-500">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection