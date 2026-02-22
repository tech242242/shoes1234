import { motion } from 'motion/react';

export default function TechnicalSpecs() {
  return (
    <section className="py-32 bg-white text-black overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
              Engineered<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">Perfection</span>
            </h2>
            <div className="space-y-8">
              <div className="border-l-2 border-black pl-6">
                <h3 className="text-xl font-bold uppercase mb-2">React Foam</h3>
                <p className="text-gray-600">Our most responsive foam yet. 13% more energy return than our previous generation.</p>
              </div>
              <div className="border-l-2 border-gray-200 pl-6">
                <h3 className="text-xl font-bold uppercase mb-2">Flyknit Upper</h3>
                <p className="text-gray-600">High-strength fibers create lightweight uppers with targeted areas of support, stretch and breathability.</p>
              </div>
              <div className="border-l-2 border-gray-200 pl-6">
                <h3 className="text-xl font-bold uppercase mb-2">Carbon Plate</h3>
                <p className="text-gray-600">Full-length carbon fiber flyplate delivers a propulsive sensation.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-transparent rounded-full filter blur-3xl opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=2264&auto=format&fit=crop" 
              alt="Technical Detail" 
              className="relative z-10 w-full h-auto object-cover rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
