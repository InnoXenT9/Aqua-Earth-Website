import { motion } from 'motion/react';
import { Package, Droplet, Snowflake, Info } from 'lucide-react';

export default function Products() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  const handleSelectPlan = (productName: string) => {
    window.dispatchEvent(new CustomEvent('selectProduct', { detail: { productName } }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
          >
           Our <span className="text-brand-600">Products</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ delay: 0.1 }}
             className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            Pure, refreshing water delivered right to your doorstep. Choose the plan that fits your needs.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {/* Bulk Water Card 1 */}
          <motion.div variants={itemVariants} className="group relative">
             <div className="absolute inset-0 bg-gradient-to-br from-brand-300 to-brand-100 rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
             <div className="relative h-full bg-white border border-slate-100 rounded-3xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] group-hover:shadow-[0_8px_32px_rgba(3,105,161,0.1)] transition-all duration-300 transform group-hover:-translate-y-1">
               <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 text-brand-600 group-hover:scale-110 transition-transform">
                 <Droplet size={32} />
               </div>
               <h3 className="text-2xl font-bold text-slate-900 mb-2">20 Litre PET Bottle</h3>
               <p className="text-slate-500 mb-6 min-h-[48px]">Standard bulk water for daily home use. Clean and safe.</p>
               
               <div className="space-y-4">
                 <div className="p-4 bg-brand-50 rounded-xl border border-brand-100">
                   <div className="flex justify-between items-center mb-1">
                     <span className="font-medium text-brand-900">Daily / Alternate Day</span>
                     <span className="text-2xl font-bold text-brand-600">₹30</span>
                   </div>
                   <span className="text-xs text-brand-700/70 font-medium">Special Pricing</span>
                 </div>
                 
                 <div className="p-4 border border-slate-100 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                     <span className="font-medium text-slate-600">Flexible Delivery</span>
                     <span className="text-xl font-bold text-slate-400">₹40</span>
                   </div>
                   <span className="text-xs text-slate-400 font-medium">(Gap exceeds 1 day)</span>
                 </div>
               </div>
               
               <button onClick={() => handleSelectPlan('20L PET Bottle')} className="w-full mt-6 bg-slate-900 hover:bg-brand-600 text-white font-bold py-3 text-sm rounded-full shadow-lg shadow-slate-200 transition-all">Select Plan</button>
             </div>
          </motion.div>

          {/* Bulk Water Card 2 */}
          <motion.div variants={itemVariants} className="group relative">
             <div className="absolute inset-0 bg-gradient-to-br from-sky-300 to-blue-100 rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
             <div className="relative h-full bg-white border border-slate-100 rounded-3xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] group-hover:shadow-[0_8px_32px_rgba(3,105,161,0.1)] transition-all duration-300 transform group-hover:-translate-y-1">
               <div className="absolute top-8 right-8 text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-1">
                  <Snowflake size={14} /> Chilled
               </div>
              <div className="w-16 h-16 bg-blue-500 border border-blue-400 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                 <Droplet size={32} />
               </div>
               <h3 className="text-2xl font-bold text-slate-900 mb-2">18 Litre Cold Jar</h3>
               <p className="text-slate-500 mb-6 min-h-[48px]">Chilled water jar perfect for offices and summer days.</p>
               
               <div className="space-y-4">
                 <div className="p-4 bg-brand-50 rounded-xl border border-brand-100">
                   <div className="flex justify-between items-center mb-1">
                     <span className="font-medium text-brand-900">Daily / Alternate Day</span>
                     <span className="text-2xl font-bold text-brand-600">₹40</span>
                   </div>
                   <span className="text-xs text-brand-700/70 font-medium">Special Pricing</span>
                 </div>
                 
                 <div className="p-4 border border-slate-100 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                     <span className="font-medium text-slate-600">Flexible Delivery</span>
                     <span className="text-xl font-bold text-slate-400">₹50</span>
                   </div>
                   <span className="text-xs text-slate-400 font-medium">(Gap exceeds 1 day)</span>
                 </div>
               </div>

                <button onClick={() => handleSelectPlan('18L Cold Jar')} className="w-full mt-6 bg-slate-900 hover:bg-brand-600 text-white font-bold py-3 text-sm rounded-full shadow-lg shadow-slate-200 transition-all">Select Plan</button>
             </div>
          </motion.div>
        </motion.div>

        {/* Note Section */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="glass bg-brand-50/50 rounded-2xl p-6 border border-brand-200/50 flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-16 shadow-lg shadow-brand-100/50 max-w-4xl mx-auto"
        >
          <div className="bg-brand-100 p-3 rounded-full text-brand-600 shrink-0">
            <Info size={24} />
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-brand-900 mb-1">Pricing Policy Note</h4>
            <p className="text-brand-800/80 text-sm md:text-base leading-relaxed">
              Special pricing is applicable for daily or alternate delivery. If delivery gap exceeds one day, standard pricing will apply. We ensure transparency in all our pricing models.
            </p>
          </div>
        </motion.div>

        {/* Other Products */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
           {/* Packaged Water */}
           <motion.button 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => handleSelectPlan('Packaged Water Box')}
              className="flex items-center text-left w-full gap-4 p-4 border border-slate-100 rounded-2xl hover:border-brand-200 hover:shadow-md transition-all group cursor-pointer bg-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Select Packaged Water Cartons plan"
           >
              <div className="w-12 h-12 bg-slate-50 group-hover:bg-brand-50 rounded-xl flex items-center justify-center text-slate-500 group-hover:text-brand-500 transition-colors shrink-0">
                <Package size={24} aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">Packaged Water Cartons</h4>
                <p className="text-sm text-slate-500">1L (12 pcs) • 500ml (24) • 250ml (48)</p>
              </div>
           </motion.button>

            {/* Cold Drinks */}
            <motion.button 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => handleSelectPlan('Cold Drinks')}
              className="flex items-center text-left w-full gap-4 p-4 border border-slate-100 rounded-2xl hover:border-brand-200 hover:shadow-md transition-all group cursor-pointer bg-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Select Cold Drinks and Beverages plan"
           >
              <div className="w-12 h-12 bg-slate-50 group-hover:bg-brand-50 rounded-xl flex items-center justify-center text-slate-500 group-hover:text-brand-500 transition-colors shrink-0">
                <Snowflake size={24} aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">Cold Drinks / Beverages</h4>
                <p className="text-sm text-slate-500">Available in 250ml, 500ml, and 1L sizes</p>
              </div>
           </motion.button>
        </div>

      </div>
    </section>
  );
}
