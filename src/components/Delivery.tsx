import { motion } from 'motion/react';
import { Calendar, Clock, RefreshCcw, CalendarDays, Zap } from 'lucide-react';

export default function Delivery() {
  const steps = [
    {
      icon: <RefreshCcw size={24} />,
      title: "Daily Delivery",
      description: "Scheduled daily delivery to keep you hydrated without interruption.",
      highlight: true
    },
    {
      icon: <CalendarDays size={24} />,
      title: "Alternate Day",
      description: "Opt for delivery every other day based on your consumption.",
      highlight: true
    },
    {
      icon: <Zap size={24} />,
      title: "Flexible Delivery",
      description: "Order when you need. (Standard pricing applies for >1 day gap).",
      highlight: false
    }
  ];

  return (
    <section id="delivery" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Seamless <span className="text-gradient">Delivery System</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              We've optimized our delivery routes to ensure you get your water exactly when you expect it. Choose the schedule that works best for you.
            </p>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className={`flex gap-5 p-5 rounded-2xl border transition-all hover:-translate-y-1 ${
                    step.highlight 
                      ? 'bg-white border-brand-100 shadow-[0_4px_20px_rgba(3,105,161,0.06)]' 
                      : 'bg-transparent border-slate-200'
                  }`}
                >
                  <div className={`mt-1 shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                    step.highlight ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
                       {step.title}
                       {step.highlight && <span className="text-[10px] uppercase font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Top Choice</span>}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Timetable */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, type: "spring" }}
             className="relative"
          >
            {/* Background decorative blob */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-100/50 rounded-full blur-[80px] -z-10" />
            
            <div className="glass-dark bg-slate-900/90 text-white rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
               {/* Shine effect */}
               <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[45deg] animate-[shine_4s_ease-in-out_infinite]" />

               <div className="flex items-center gap-4 mb-10">
                 <div className="w-16 h-16 bg-brand-500/20 rounded-2xl flex items-center justify-center text-brand-400">
                   <Clock size={32} />
                 </div>
                 <div>
                   <h3 className="text-2xl font-bold mb-1">Operating Hours</h3>
                   <p className="text-slate-400">We deliver on time, every time.</p>
                 </div>
               </div>

               <div className="space-y-6">
                 <div className="flex items-center justify-between pb-6 border-b border-white/10">
                   <div className="flex items-center gap-3">
                     <Calendar className="text-brand-400" size={20} />
                     <span className="font-medium text-lg">Monday – Saturday</span>
                   </div>
                   <div className="text-right">
                     <span className="block font-bold text-brand-300">8:00 AM – 3:00 PM</span>
                   </div>
                 </div>
                 
                 <div className="flex items-center justify-between opacity-50">
                   <div className="flex items-center gap-3">
                     <Calendar size={20} />
                     <span className="font-medium text-lg">Sunday</span>
                   </div>
                   <div className="text-right">
                     <span className="block font-bold text-red-400 bg-red-400/10 px-3 py-1 rounded-full text-sm">Closed</span>
                   </div>
                 </div>
               </div>

               <div className="mt-10 p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
                 <div className="w-2 h-2 rounded-full bg-green-400 mt-2 shrink-0 animate-pulse" />
                 <p className="text-sm text-slate-300 leading-relaxed">
                   Routes are planned daily at 7:00 AM. Please place any modifications to your schedule before then.
                 </p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
