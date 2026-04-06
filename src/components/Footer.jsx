import { ArrowRight, Globe, HdIcon, Mail, MapPin, Phone, Send } from 'lucide-react';
import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa6';
import { Link } from 'react-router-dom';


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: "Student Visa", path: "/student-visa" },
      { name: "Business Visa", path: "/business-visa" },
      { name: "Work Permit", path: "/work-permit" },
      { name: "Tourist Visa", path: "/tourist-visa" },
    ],
    company: [
      { name: "About Us", path: "/about" },
      { name: "Our Team", path: "/team" },
      { name: "Success Stories", path: "/stories" },
      { name: "Contact Us", path: "/contact" },
    ],
    support: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms & Conditions", path: "/terms" },
      { name: "FAQ's", path: "/faq" },
      { name: "Refund Policy", path: "/refund" },
    ]
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-6">
        
        {/* Top Section: Logo & Newsletter */}
        <div className="grid lg:grid-cols-3 gap-12 pb-16 border-b border-slate-800">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                <Globe size={24} />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Visa<span className="text-blue-600">Expert</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-sm">
              Your trusted partner for global immigration. We turn your international dreams into reality with professional guidance and 98% success rate.
            </p>
            <div className="flex gap-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center 
                justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-white font-bold mb-6">Our Services</h4>
              <ul className="space-y-4">
                {footerLinks.services.map((link, i) => (
                  <li key={i}>
                    <Link to={link.path} className="hover:text-blue-500 hover:translate-x-2 transition-all inline-block items-center gap-2 group">
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link, i) => (
                  <li key={i}>
                    <Link to={link.path} className="hover:text-blue-500 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Newsletter</h4>
              <p className="text-sm text-slate-400 mb-4">Subscribe to get latest visa updates and news.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-600 transition-colors"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white px-3 rounded-lg hover:bg-blue-700 transition-colors">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Contact Info Tiles */}
        <div className="grid md:grid-cols-3 gap-8 py-12 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600/10 text-blue-500 rounded-full flex items-center justify-center shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Call Us</p>
              <p className="text-white font-medium">+1 (234) 567 890</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-600/10 text-emerald-500 rounded-full flex items-center justify-center shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email Us</p>
              <p className="text-white font-medium">support@visaexpert.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600/10 text-purple-500 rounded-full flex items-center justify-center shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Office Address</p>
              <p className="text-white font-medium">123 Global Street, NY, USA</p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-10 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {currentYear} VisaExpert Consulting. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-sm">
            {footerLinks.support.map((link, i) => (
              <Link key={i} to={link.path} className="hover:text-white transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;