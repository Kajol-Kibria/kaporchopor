import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'প্রিমিয়াম পাঞ্জাবি',
    image: '/images/hero.jpg',
    count: '৮৫+ ডিজাইন',
  },
  {
    id: 2,
    name: 'স্টাইলিশ শার্ট',
    image: '/images/shirt1.jpg',
    count: '৯০+ কালেকশন',
  },
  {
    id: 3,
    name: 'ক্যাজুয়াল টি-শার্ট',
    image: '/images/tshirt1.jpg',
    count: '১২০+ নতুন স্টাইল',
  },
  {
    id: 4,
    name: 'ডেনিম ও জিন্স',
    image: '/images/pant1.jpg',
    count: '৭০+ কালেকশন',
  },
];

export default function FeaturedCategories() {
  return (
    <div className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl uppercase tracking-wider">
            আমাদের ক্যাটাগরি সমূহ
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-lg text-gray-600 font-medium max-w-2xl mx-auto">
            আপনার পছন্দের সব ট্রেন্ডি পোশাক বেছে নিন আমাদের বিশেষ কালেকশন থেকে।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-w-3 aspect-h-4 bg-gray-200">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-[350px] object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
                <p className="text-yellow-400 text-sm font-bold mb-1 tracking-wider">{category.count}</p>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {category.name}
                </h3>
                <a
                  href="#"
                  className="inline-flex items-center text-white text-sm font-semibold hover:text-red-400 transition-colors w-max group/btn"
                >
                  শপ নাউ 
                  <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
