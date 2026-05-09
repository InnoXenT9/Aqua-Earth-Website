import { motion } from 'motion/react';
import { Wallet, ShieldCheck, CreditCard, Banknote, Ban } from 'lucide-react';

export default function Payment() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
          >
           Simple, Honest <span className="text-brand-600">Payments</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            We believe in trust. That's why we never ask for advance payments. Pay only for what you receive.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Rules Layout */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Rule 1 */}
            <motion.div variants={itemVariants} className="flex gap-4 p-6 rounded-2xl bg-brand-50 border border-brand-100">
              <div className="mt-1 bg-white p-2 rounded-full text-brand-600 shadow-sm">
                 <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-900 mb-2">Pay on Delivery Only</h4>
                <p className="text-brand-800/80">You pay when we deliver. Settle your bills daily or weekly depending on your convenience.</p>
              </div>
            </motion.div>

            {/* Rule 2 */}
            <motion.div variants={itemVariants} className="flex gap-4 p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="mt-1 bg-white p-2 rounded-full text-red-500 shadow-sm shrink-0">
                 <Ban size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-red-900 mb-2">No Prepaid or Subscriptions</h4>
                <p className="text-red-800/80">We don't tie you down with monthly subscriptions or ask for advance deposits.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Payment Methods */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="glass border border-slate-200 rounded-[2rem] p-8 md:p-10 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-100 rounded-full blur-[80px] -z-10" />
            
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Wallet className="text-brand-500" />
              Accepted Modes
            </h3>

            <div className="space-y-6">
              {/* Cash */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-colors">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <Banknote size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Cash on Delivery</h4>
                  <p className="text-sm text-slate-500">Pay directly to our delivery partner</p>
                </div>
              </div>

              {/* UPI */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/50 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <CreditCard size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">UPI Payments</h4>
                  <p className="text-sm text-slate-500">GPay, PhonePe, Paytm accepted</p>
                </div>
              </div>
            </div>

            {/* Trust Badge */}
            <motion.div 
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mt-10 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 bg-slate-50 py-3 rounded-xl border border-slate-100"
            >
               <ShieldCheck className="text-green-500" size={18} />
               100% Secure & Transparent
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
