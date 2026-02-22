import { motion } from 'motion/react';
import { ShoppingBag, Menu, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 mix-blend-difference text-white"
    >
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
        <span className="text-sm font-medium tracking-widest uppercase hidden md:block">Menu</span>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <h1 className="text-2xl font-bold tracking-tighter uppercase font-display">KICKS<span className="text-red-500">.</span></h1>
      </div>

      <div className="flex items-center gap-6">
        <Search className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
        <div className="relative cursor-pointer hover:opacity-70 transition-opacity">
          <ShoppingBag className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-black"></span>
        </div>
      </div>
    </motion.nav>
  );
}
