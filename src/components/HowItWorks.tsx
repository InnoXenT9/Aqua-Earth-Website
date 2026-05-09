import { motion } from 'motion/react';
import { MousePointerClick, Truck, Droplets } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <MousePointerClick size={40} className="text-brand-500" />,
      title: "Book via Web/WhatsApp",
      desc: "Choose your water jar type and schedule delivery in seconds."
    },
    {
      icon: <Truck size={40} className="text-brand-500" />,
      title: "Timely Dispatch",
      desc: "Our delivery agents reach your doorstep within the 8 AM - 3 PM window."
    },
    {
      icon: <Droplets size={40} className="text-brand-500" />,
      title: "Pure & Refreshing",
      desc: "Pay on delivery and enjoy crystal clear, refreshing water."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-brand-50 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="pill bg-brand-200 text-brand-700 mb-4 inline-block">Simple Process</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">How Aqua Earth Works</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass bg-white/80 p-8 text-center flex flex-col items-center hover:-translate-y-2 transition-transform"
            >
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-md border border-brand-100">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
