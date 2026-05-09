import { motion } from 'motion/react';
import { ArrowRight, BadgeCheck, Droplets, Droplet } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    },
  };

  return (
    <section className="hero-bg relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
      {/* Animated Flowing Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="water-drop absolute -top-10 -left-10 w-64 h-64 opacity-40 blur-sm"
        />
        <motion.div 
          animate={{ 
            y: [20, -20, 20],
            x: [0, 30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="water-drop absolute top-40 right-20 w-32 h-32 opacity-20 blur-sm"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <motion.div variants={itemVariants} className="pill bg-brand-100 text-brand-600 mb-6 flex items-center gap-2">
              <BadgeCheck size={16} className="text-brand-500" />
              <span>Pune's Premium Water Delivery</span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-brand-950 leading-[1.1] mb-6"
            >
              Beat the Heat with <br className="hidden md:block" />
              <span className="text-brand-500 relative inline-block">
                Fresh Water
                <motion.span 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -right-8 -top-4 text-4xl"
                >💧</motion.span>
              </span> <br />
              Delivered Daily
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-brand-800/70 mb-8 max-w-2xl font-medium">
              Stay hydrated without the hassle. <span className="font-bold text-brand-900">No Advance Payment</span> • <span className="font-bold text-brand-900">Pay on Delivery</span> • <span className="font-bold text-brand-900">Daily & Alternate Delivery Available</span>
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-brand-500 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-brand-200 flex items-center justify-center gap-2 hover:bg-brand-600 transition-all text-lg"
              >
                Order Now
                <ArrowRight size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-white text-brand-700 border-2 border-brand-200 px-8 py-4 rounded-full font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-brand-50 hover:border-brand-300 transition-all text-lg"
              >
                Subscribe Now
              </motion.a>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div variants={itemVariants} className="mt-10 flex items-center gap-6 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <BadgeCheck size={20} />
                </div>
                <span>100% Pure</span>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Droplets size={20} />
                </div>
                <span>BPA Free</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="relative hidden lg:block h-[500px]"
          >
            {/* Abstract Water Bottle / Ripple Graphic */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Outer Glow */}
              <div className="absolute w-80 h-80 bg-brand-400/20 rounded-full blur-[60px]" />
              
              {/* Central Glass Element */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-64 h-96 glass-dark rounded-[2rem] border-white/40 shadow-2xl overflow-hidden flex items-end justify-center pb-8"
              >
                {/* Simulated water inside */}
                <motion.div 
                  className="absolute bottom-0 w-full bg-gradient-to-t from-brand-500 to-brand-300/80 rounded-b-[2rem]"
                  animate={{ 
                    height: ["60%", "65%", "60%"],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.div 
                    className="absolute -top-4 w-[200%] h-8 bg-white/30 rounded-[100%] blur-sm"
                    animate={{ x: ["-50%", "0%", "-50%"] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
                
                {/* Droplet icon overlay */}
                <div className="absolute top-12 text-white/50 flex flex-col items-center">
                   <Droplet size={64} className="mb-4 drop-shadow-md" />
                   <span className="font-sans font-bold tracking-widest text-xl drop-shadow-md">AQUA</span>
                </div>
              </motion.div>
              
              {/* Floating Bubbles/Drops */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [-20, -100 - (i*20)],
                    x: Math.sin(i) * 30,
                    opacity: [0, 0.8, 0],
                    scale: [0.5, 1.5, 0.8]
                  }}
                  transition={{ 
                    duration: 3 + i, 
                    repeat: Infinity, 
                    delay: i * 0.5,
                    ease: "easeOut"
                  }}
                  className="absolute bottom-20 w-4 h-4 rounded-full bg-white/60 blur-[1px] shadow-sm backdrop-blur-md border border-white/40"
                  style={{ left: `calc(50% + ${Math.cos(i * 10) * 80}px)` }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
