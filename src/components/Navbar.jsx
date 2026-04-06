import React, { useState, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Globe,
  Phone,
  ChevronDown,
  GraduationCap,
  Briefcase,
  Plane,
  Users,
} from "lucide-react";
import { gsap } from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navRef = useRef(null);
  const dropdownRef = useRef(null);

  // Initial Navbar Animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-item", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  // Dropdown Animation
  useLayoutEffect(() => {
    if (isServicesOpen) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, y: 10, display: "none" },
        {
          opacity: 1,
          y: 0,
          display: "block",
          duration: 0.3,
          ease: "power2.out",
        },
      );
    }
  }, [isServicesOpen]);

  const serviceList = [
    {
      name: "Student Visa",
      icon: <GraduationCap size={18} />,
      path: "/student-visa",
    },
    {
      name: "Work Permit",
      icon: <Briefcase size={18} />,
      path: "/work-permit",
    },
    { name: "Tourist Visa", icon: <Plane size={18} />, path: "/tourist-visa" },
    {
      name: "Family Migration",
      icon: <Users size={18} />,
      path: "/family-migration",
    },
  ];

  return (
    <nav ref={navRef} className="sticky top-6 rounded-full w-[95%] z-50 ">
      <div className="container mx-auto px-6 h-20 rounded-full flex bg-black/10 backdrop-blur-xl border-b border-white/20 shadow-sm items-center justify-between">
        {/* Logo */}
        <div className="nav-item flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-blue-200">
            <Globe size={24} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">
            Visa<span className="text-blue-600">Expert</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="nav-item text-slate-600 hover:text-blue-600 font-medium transition-colors"
          >
            Home
          </Link>

          {/* Services Dropdown Trigger */}
          <div
            className="relative nav-item"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1 group py-7">
              Services
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Sub-pages List (Dropdown) */}
            {isServicesOpen && (
              <div
                ref={dropdownRef}
                className="absolute top-full -left-4 w-64 bg-white/90 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-2xl p-2 overflow-hidden"
              >
                {serviceList.map((service, idx) => (
                  <Link
                    key={idx}
                    to={service.path}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-blue-600 hover:text-white text-slate-700 transition-all duration-200 group/item"
                  >
                    <span className="text-blue-600 group-hover/item:text-white transition-colors">
                      {service.icon}
                    </span>
                    <span className="font-medium text-sm">{service.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/destinations"
            className="nav-item text-slate-600 hover:text-blue-600 font-medium transition-colors"
          >
            Destinations
          </Link>
          <Link
            to="/about-us"
            className="nav-item text-slate-600 hover:text-blue-600 font-medium transition-colors"
          >
            About Us
          </Link>
        </div>

        {/* Call to Action */}
        <div className="nav-item hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-slate-600 font-medium">
            <Phone size={18} className="text-blue-600" />
            <span className="text-sm">+1 234 567 890</span>
          </div>
          <button className="px-6 py-2.5 cursor-pointer active:scale-95 bg-slate-900 text-white rounded-full font-semibold hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
            Book Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-100 p-6 md:hidden shadow-xl flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <Link
            to="/"
            className="text-lg font-medium text-slate-800 border-b pb-2"
          >
            Home
          </Link>
          <div className="flex flex-col gap-2">
            <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">
              Our Services
            </span>
            {serviceList.map((s, i) => (
              <Link key={i} to={s.path} className="text-slate-700 py-1 pl-2">
                {s.name}
              </Link>
            ))}
          </div>
          <Link
            to="/about-us"
            className="text-lg font-medium text-slate-800 border-b pb-2"
          >
            About Us
          </Link>
          <button className="w-full cursor-pointer active:scale-95 py-4 bg-blue-600 text-white rounded-xl font-bold mt-4">
            Contact Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
