import { ShoppingCart, Heart, Eye } from 'lucide-react';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  rating: number;
}

interface ProductGridProps {
  title: string;
  subtitle: string;
  products: Product[];
  bgColor?: string;
}

export default function ProductGrid({ title, subtitle, products, bgColor = "bg-white" }: ProductGridProps) {
  return (
    <div className={`${bgColor} py-16 sm:py-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl uppercase tracking-wider">
              {title}
            </h2>
            <div className="w-16 h-1 bg-yellow-400 mt-4 rounded-full"></div>
            <p className="mt-4 text-lg text-gray-600 font-medium max-w-2xl">
              {subtitle}
            </p>
          </div>
          <a href="#" className="mt-4 sm:mt-0 text-red-600 hover:text-red-800 font-bold text-sm tracking-wider uppercase inline-flex items-center group transition-colors">
            সব দেখুন 
            <span className="ml-2 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-colors">
              &rarr;
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
              <div className="relative aspect-w-1 aspect-h-1 overflow-hidden bg-gray-100 h-80">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                
                {product.badge && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-sm shadow-md uppercase tracking-wide">
                    {product.badge}
                  </div>
                )}
                
                {/* Overlay actions */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-3">
                  <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition-colors shadow-sm">
                    <Heart size={20} />
                  </button>
                  <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition-colors shadow-sm">
                    <ShoppingCart size={20} />
                  </button>
                  <button className="bg-white text-gray-900 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition-colors shadow-sm">
                    <Eye size={20} />
                  </button>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    {product.category}
                  </p>
                  <div className="flex text-yellow-400 text-sm">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mt-1 hover:text-red-600 transition-colors cursor-pointer line-clamp-1">
                  {product.name}
                </h3>
                
                <div className="mt-3 flex items-center space-x-3">
                  <p className="text-xl font-extrabold text-black">
                    ৳{product.price.toLocaleString('bn-BD')}
                  </p>
                  {product.originalPrice && (
                    <p className="text-sm font-medium text-gray-400 line-through">
                      ৳{product.originalPrice.toLocaleString('bn-BD')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
