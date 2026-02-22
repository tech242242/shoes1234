import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ShoeProps {
  name: string;
  price: string;
  category: string;
  image: string;
  delay: number;
}

export default function ShoeCard({ name, price, category, image, delay }: ShoeProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="group relative flex flex-col gap-4 cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#141414]">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          src={image} 
          alt={name} 
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/20">
          {category}
        </div>
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
          <button className="bg-white text-black rounded-full p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-tight">{name}</h3>
          <p className="text-sm text-gray-500">{category}</p>
        </div>
        <span className="text-lg font-medium text-white">{price}</span>
      </div>
    </motion.div>
  );
}
