import { motion, useScroll, useTransform } from 'motion/react';
import { Building2, ArrowRight } from 'lucide-react';
import { useRef } from 'react';

export default function BulkOrders() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="bulk" ref={ref} className="relative py-32 overflow-hidden bg-brand-900">
      {/* Animated/Parallax Background Pattern */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 opacity-10 pointer-events-none"
      >
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </motion.div>

      {/* Decorative Glare */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-500/30 rounded-full blur-[120px] pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-700/40 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="glass-dark rounded-[3rem] p-8 md:p-16 border-white/20 text-center relative overflow-hidden backdrop-blur-xl shadow-2xl">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-20 h-20 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-brand-400/30 text-brand-300"
          >
            <Building2 size={40} />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight"
          >
            Bulk Orders Available for <br className="hidden md:block"/>
            Events, Offices & Shops
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-brand-100 max-w-2xl mx-auto mb-10"
          >
            Special rates for high-volume requirements. We supply all water sizes including 20L bottles, 250ml/500ml/1L cartons, and cold drinks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
              <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center gap-2 bg-white text-brand-900 font-bold text-lg px-8 py-4 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-shadow"
            >
              Request Bulk Order
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
