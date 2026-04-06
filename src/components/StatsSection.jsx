import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, Award, Globe2, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const StatsSection = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const stats = gsap.utils.toArray(".stat-card");

      stats.forEach((stat) => {
        gsap.from(stat, {
          scrollTrigger: {
            trigger: stat,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const statsData = [
    {
      label: "Happy Clients",
      value: "12K+",
      icon: <Users />,
      color: "bg-blue-500",
    },
    {
      label: "Visa Success",
      value: "99%",
      icon: <ShieldCheck />,
      color: "bg-emerald-500",
    },
    {
      label: "Countries",
      value: "45+",
      icon: <Globe2 />,
      color: "bg-purple-500",
    },
    {
      label: "Years Exp",
      value: "10+",
      icon: <Award />,
      color: "bg-orange-500",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-slate-200 text-black overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="stat-card bg-white group text-center p-8 rounded-3xl  border
             border-white/10 backdrop-blur-sm hover:bg-white/90 hover:rotate-12 transition-all"
            >
              <div
                className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}
              >
                {React.cloneElement(stat.icon, {
                  size: 28,
                  className: "text-white",
                })}
              </div>
              <h3 className="text-4xl font-extrabold mb-1 tracking-tight">
                {stat.value}
              </h3>
              <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
