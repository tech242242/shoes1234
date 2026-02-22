import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 px-6 md:px-12 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-bold uppercase tracking-tighter mb-6">KICKS.</h2>
          <p className="text-gray-500 max-w-sm">
            Redefining sneaker culture with cutting-edge design and unparalleled comfort. 
            Join the revolution.
          </p>
        </div>
        
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-400">Shop</h3>
          <ul className="space-y-4 text-gray-300">
            <li className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
            <li className="hover:text-white cursor-pointer transition-colors">Men</li>
            <li className="hover:text-white cursor-pointer transition-colors">Women</li>
            <li className="hover:text-white cursor-pointer transition-colors">Kids</li>
            <li className="hover:text-white cursor-pointer transition-colors">Sale</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-gray-400">Support</h3>
          <ul className="space-y-4 text-gray-300">
            <li className="hover:text-white cursor-pointer transition-colors">Order Status</li>
            <li className="hover:text-white cursor-pointer transition-colors">Shipping & Delivery</li>
            <li className="hover:text-white cursor-pointer transition-colors">Returns</li>
            <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
        <p className="text-xs text-gray-600 uppercase tracking-widest">
          © 2026 KICKS Inc. All rights reserved.
        </p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="text-xs text-gray-600 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Privacy</span>
          <span className="text-xs text-gray-600 uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Terms</span>
        </div>
      </div>
      
      {/* Big Footer Text */}
      <div className="mt-24 overflow-hidden">
        <motion.h1 
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[15vw] font-black leading-none text-[#111] text-center select-none"
        >
          JUST DO IT
        </motion.h1>
      </div>
    </footer>
  );
}
