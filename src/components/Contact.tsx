import { motion } from 'motion/react';
import { Send, MessageCircle } from 'lucide-react';
import React, { useState, useEffect } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    product: '20L PET Bottle',
    delivery: 'Daily Delivery',
    payment: 'Pay Daily (Cash/UPI)'
  });
  
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    const handleProductSelected = (e: Event) => {
      const customEvent = e as CustomEvent<{ productName: string }>;
      setFormData(prev => ({ ...prev, product: customEvent.detail.productName }));
      setHighlight(true);
      setTimeout(() => setHighlight(false), 2000);
    };

    window.addEventListener('selectProduct', handleProductSelected);
    return () => window.removeEventListener('selectProduct', handleProductSelected);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Aqua Earth, I would like to place an order:%0A
*Name:* ${formData.name}%0A
*Phone:* ${formData.phone}%0A
*Address:* ${formData.address}%0A
*Product:* ${formData.product}%0A
*Delivery:* ${formData.delivery}%0A
*Payment:* ${formData.payment}`;
    
    window.open(`https://wa.me/917821069749?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50 transform skew-x-12 translate-x-1/4 -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Start Your <span className="text-brand-600">Hydration Journey</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              Fill out the form to set up your delivery schedule. No advance payment required. We will contact you to confirm details before your first delivery.
            </p>

            <motion.a
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               href="https://wa.me/917821069749?text=Hello%20Aqua%20Earth!%20%F0%9F%92%A7%20I%20would%20like%20to%20place%20a%20new%20water%20delivery%20order.%20Please%20let%20me%20know%20how%20to%20proceed!"
               target="_blank"
               rel="noopener noreferrer"
               className="inline-flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-full font-bold shadow-lg shadow-green-500/30 hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={24} />
              Quick Order via WhatsApp
            </motion.a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass bg-white/80 border border-slate-200 rounded-[2rem] p-8 shadow-xl"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="form-full-name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input required id="form-full-name" name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="form-phone-number" className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input required id="form-phone-number" name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors" placeholder="+91 00000 00000" />
                </div>
              </div>

              <div>
                <label htmlFor="form-complete-address" className="block text-sm font-semibold text-slate-700 mb-2">Complete Address</label>
                <textarea required id="form-complete-address" name="address" value={formData.address} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors resize-none" placeholder="House/Flat No., Building Name, Area, Pincode" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <motion.div animate={highlight ? { scale: [1, 1.05, 1], borderColor: ["#e2e8f0", "#0ea5e9", "#e2e8f0"] } : {}} transition={{ duration: 0.5 }}>
                  <label htmlFor="form-select-product" className="block text-sm font-semibold text-slate-700 mb-2">Select Product</label>
                  <select id="form-select-product" name="product" value={formData.product} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${highlight ? 'ring-2 ring-brand-500 border-brand-500' : 'border-slate-200 focus:ring-2 focus:ring-brand-500'} focus:outline-none bg-slate-50 focus:bg-white transition-all appearance-none`}>
                    <option>20L PET Bottle</option>
                    <option>18L Cold Jar</option>
                    <option>Packaged Water Box</option>
                    <option>Cold Drinks</option>
                  </select>
                </motion.div>
                <div>
                  <label htmlFor="form-delivery-type" className="block text-sm font-semibold text-slate-700 mb-2">Delivery Type</label>
                  <select id="form-delivery-type" name="delivery" value={formData.delivery} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors appearance-none">
                    <option>Daily Delivery</option>
                    <option>Alternate Day</option>
                    <option>Flexible (As needed)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="form-payment-preference" className="block text-sm font-semibold text-slate-700 mb-2">Payment Preference</label>
                <select id="form-payment-preference" name="payment" value={formData.payment} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors appearance-none">
                  <option>Pay Daily (Cash/UPI)</option>
                  <option>Pay Weekly (Cash/UPI)</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-full shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 transition-all hover:-translate-y-1">
                Submit Request
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
