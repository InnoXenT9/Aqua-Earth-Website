import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const faqs = [
    { q: "Do I need to pay an advance deposit?", a: "No, we don't charge any advance or deposit. You only pay for what you consume on delivery." },
    { q: "What are your delivery timings?", a: "We deliver between 8 AM and 3 PM from Monday to Saturday. We do not deliver on Sundays." },
    { q: "Can I pause my delivery if I'm traveling?", a: "Yes, absolutely! Just drop us a WhatsApp message a day before, and we will pause your delivery." },
    { q: "What are the payment methods?", a: "We accept Cash and UPI payments upon delivery. You can choose to pay daily or weekly." },
    { q: "Which areas do you deliver to?", a: "Currently, we serve Undri, Handewadi, NIBM, and Wanowari areas in Pune." }
  ];

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-brand-50 relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 pill bg-brand-200 text-brand-700">
            <HelpCircle size={16} />
            Got Questions?
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass border border-slate-200 rounded-2xl overflow-hidden bg-white/80"
            >
              <button 
                onClick={() => setOpen(open === idx ? null : idx)}
                aria-expanded={open === idx}
                aria-controls={`faq-answer-${idx}`}
                id={`faq-btn-${idx}`}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-slate-900 pr-4">{faq.q}</span>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${open === idx ? 'bg-brand-500 text-white' : 'bg-brand-100 text-brand-600'}`}>
                  {open === idx ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                </span>
              </button>
              <AnimatePresence>
                {open === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                  >
                    <div className="px-6 pb-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 mt-2 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
