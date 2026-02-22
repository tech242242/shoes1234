import ShoeCard from './ShoeCard';

const SHOES = [
  {
    id: 1,
    name: "Air Jordan 1 Low",
    category: "Men's Shoes",
    price: "$140",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2340&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Nike Dunk Low Retro",
    category: "Lifestyle",
    price: "$115",
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=2250&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Air Max 90",
    category: "Running",
    price: "$130",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2340&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Nike Blazer Mid '77",
    category: "Vintage",
    price: "$105",
    image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?q=80&w=2187&auto=format&fit=crop"
  }
];

export default function FeaturedSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#0a0a0a] text-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4">New Arrivals</h2>
          <p className="text-gray-400 max-w-md">
            The latest heat from our collection. Designed for performance, styled for the streets.
          </p>
        </div>
        <button className="text-sm font-bold uppercase tracking-widest border-b border-white pb-1 hover:text-red-500 hover:border-red-500 transition-colors">
          View All Products
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {SHOES.map((shoe, index) => (
          <ShoeCard 
            key={shoe.id}
            name={shoe.name}
            price={shoe.price}
            category={shoe.category}
            image={shoe.image}
            delay={index} 
          />
        ))}
      </div>
    </section>
  );
}
