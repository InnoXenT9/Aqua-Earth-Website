import { motion } from 'motion/react';

export default function Pricing() {
  const plans = [
    { name: '20L Bottle', regular: '₹30', flexible: '₹40' },
    { name: '18L Cold Jar', regular: '₹40', flexible: '₹50' },
  ];

  return (
    <section id="pricing" className="py-24 bg-brand-50 relative">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-slate-900 mb-4"
          >
            Transparent <span className="text-brand-600">Pricing</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
             Clear pricing based on your delivery frequency.
          </motion.p>
        </div>

        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-6 font-semibold text-slate-500 uppercase text-sm tracking-wider">Product</th>
                  <th className="p-6 font-bold text-brand-700 bg-brand-50 border-x border-white">
                    <span className="block text-sm uppercase tracking-widest mb-1 text-brand-500">Regular Plan</span>
                    Daily / Alternate
                  </th>
                  <th className="p-6 font-semibold text-slate-500 uppercase text-sm tracking-wider">
                     <span className="block text-sm mb-1 opacity-0">Flex</span>
                     Flexible Delivery
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {plans.map((plan, index) => (
                  <motion.tr 
                    key={plan.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="p-6 font-bold text-slate-900 text-lg">{plan.name}</td>
                    <td className="p-6 font-bold text-2xl text-brand-600 bg-brand-50/50 group-hover:bg-brand-100/50 border-x border-white relative transition-colors">
                      {plan.regular}
                    </td>
                    <td className="p-6 font-medium text-xl text-slate-500">{plan.flexible}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
