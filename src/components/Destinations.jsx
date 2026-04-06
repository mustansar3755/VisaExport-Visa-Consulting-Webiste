import { MapPin, ArrowRight } from "lucide-react";

const Destinations = () => {
  const countries = [
    { name: "Canada", img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=500", type: "Study & PR" },
    { name: "United Kingdom", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=500", type: "Work & Visit" },
    { name: "Australia", img: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=500", type: "Skilled Migration" },
    { name: "USA", img: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=500", type: "Business & Education" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-slate-900">Popular Destinations</h2>
            <p className="text-slate-500 mt-2">Explore the best countries for your next big move.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
            View All <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((item, idx) => (
            <div key={idx} className="group relative h-100 rounded-3xl overflow-hidden cursor-pointer shadow-lg">
              {/* Background Image */}
              <img 
                src={item.img} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt={item.name} 
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900 to-transparent opacity-80"></div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center gap-2 text-white mb-2">
                  <MapPin size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">{item.type}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.name}</h3>
                <button className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-white hover:text-slate-900 font-semibold">
                  Explore More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;