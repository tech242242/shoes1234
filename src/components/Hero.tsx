import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#0a0a0a] text-white flex items-center justify-center">
      {/* Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h1 
          style={{ y, opacity, scale }}
          className="text-[25vw] font-black leading-none tracking-tighter text-[#1a1a1a] whitespace-nowrap"
        >
          AIR MAX
        </motion.h1>
      </div>

      {/* Floating Shoe Image */}
      <motion.div 
        initial={{ y: 100, opacity: 0, rotate: -10 }}
        animate={{ y: 0, opacity: 1, rotate: -15 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10 w-[80%] md:w-[50%] max-w-[800px]"
      >
        <img 
          src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2224&auto=format&fit=crop" 
          alt="Nike Air Max" 
          className="w-full h-auto object-contain drop-shadow-2xl filter brightness-110 contrast-125"
          style={{ transform: "scaleX(-1)" }} // Flip image to face right
        />
      </motion.div>

      {/* Floating UI Elements */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-12 left-6 md:left-12 max-w-xs"
      >
        <h3 className="text-xl font-bold mb-2">The Future of Air</h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          Engineered for the ones who dare to fly. Experience zero gravity comfort with the new Air Max Pulse.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-12 right-6 md:right-12"
      >
        <button className="group relative px-8 py-4 bg-white text-black font-bold tracking-wider uppercase overflow-hidden rounded-full">
          <span className="relative z-10 group-hover:text-white transition-colors duration-300">Shop Now</span>
          <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
        </button>
      </motion.div>
    </section>
  );
}
