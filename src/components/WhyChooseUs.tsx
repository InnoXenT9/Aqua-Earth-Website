import { motion } from 'motion/react';
import { IndianRupee, Sparkles, Zap, ShieldCheck, Droplet } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <IndianRupee size={32} />,
      title: "No Advance Payment",
      desc: "Pay only for what you consume. Zero deposit and no hidden charges ever."
    },
    {
      icon: <Sparkles size={32} />,
      title: "Daily Freshness Guarantee",
      desc: "Freshly treated and packed water delivered to ensure maximum purity and taste."
    },
    {
      icon: <Zap size={32} />,
      title: "Fast & Reliable Delivery",
      desc: "Punctual delivery within our 8 AM - 3 PM window, six days a week."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Premium Quality Water",
      desc: "Multi-stage RO purification process guarantees the highest safety standards."
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="bg-brand-500 text-white p-2.5 rounded-xl shadow-lg shadow-brand-500/30">
              <Droplet size={28} className="fill-white/20" />
            </div>
            <span className="text-3xl md:text-4xl font-black tracking-tight text-slate-900">
              Aqua<span className="text-brand-500">Earth</span>
            </span>
          </div>
          <span className="pill bg-brand-100 text-brand-600 mb-4 inline-block">The Aqua Earth Advantage</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Why Choose Us?</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 border border-slate-200 bg-slate-50 relative group overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <motion.div 
                className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-500 mb-6 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300"
              >
                {reason.icon}
              </motion.div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{reason.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm relative z-10">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
