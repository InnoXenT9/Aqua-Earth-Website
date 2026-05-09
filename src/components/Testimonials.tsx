import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { name: "Rahul S.", area: "Undri", text: "Best water delivery in our area! Punctuality is commendable and the jars are always clean." },
    { name: "Priya M.", area: "NIBM", text: "Love the pay-on-delivery option. Super convenient and no need to worry about deposits." },
    { name: "Amit K.", area: "Wanowari", text: "The 18L chilled water jars are a lifesaver during summers. Highly recommend Aqua Earth!" }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3"
          >
            <span className="pill bg-brand-100 text-brand-600 mb-4 inline-block">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">What Our Customers Say</h2>
            <p className="text-slate-600 text-lg mb-8">
              We take pride in our service. Hear from households and offices across Pune who choose Aqua Earth daily.
            </p>
            <div className="flex gap-1 text-amber-500">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">4.9/5 from 500+ happy customers</p>
          </motion.div>

          <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`glass bg-slate-50 border-slate-200 p-8 ${idx === 2 ? 'sm:col-span-2 sm:w-1/2 sm:mx-auto' : ''}`}
              >
                <Quote size={32} className="text-brand-300 mb-4" />
                <p className="text-slate-700 font-medium italic mb-6">"{review.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{review.name}</p>
                  <p className="text-xs text-brand-600 uppercase font-semibold">{review.area}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
