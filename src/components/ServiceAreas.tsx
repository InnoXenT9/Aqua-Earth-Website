import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export default function ServiceAreas() {
  const areas = ["Undri", "Handewadi", "NIBM", "Wanowari"];

  return (
    <section id="service-areas" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-8 justify-between glass-dark bg-brand-900/90 text-white rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/20 rounded-full blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-400/20 rounded-full blur-[60px] -z-10" />

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-100 text-sm font-semibold mb-4">
              <MapPin size={16} className="text-brand-400" />
              <span>Coverage</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-brand-400">Service</span> Areas
            </h2>
            <p className="text-brand-100/80 leading-relaxed max-w-sm">
              We are rapidly expanding across Pune. Currently, we offer fast and reliable delivery to the following neighborhoods.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
          >
            {areas.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/20 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-500/20"
              >
                <MapPin size={32} className="text-brand-400 mb-3" />
                <h4 className="font-bold text-lg">{area}</h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
