import { ArrowRight, Globe, Plane, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesSection = () => {
  const services = [
    {
      title: "Student Visa",
      icon: <Globe />,
      desc: "Complete guidance for top universities worldwide.",
    },
    {
      title: "Work Permit",
      icon: <Shield />,
      desc: "Professional assistance for skilled worker visas.",
    },
    {
      title: "Business Migration",
      icon: <Plane />,
      desc: "Invest and settle in world-class economies.",
    },
  ];

  return (
    <section className="py-24 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          Our Premium Services
        </h2>
        <p className="text-slate-500 mb-16 max-w-2xl mx-auto">
          We offer tailor-made solutions for all your immigration and travel
          needs.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 border bg-white shadow border-slate-200 rounded-2xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-left group"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6">{service.desc}</p>
              <Link
                to="/"
                className="text-blue-600 font-medium flex items-center gap-2"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
