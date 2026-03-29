import { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X, Heart } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm w-full transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-red-600 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center lg:justify-start flex-1 lg:flex-none">
            <a href="/" className="flex items-center group">
              <img
                src="/images/logo.jpg"
                alt="কাপড়.চোপড় Logo"
                className="h-10 md:h-12 object-contain transition-transform group-hover:scale-105"
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8 lg:flex-1 lg:justify-center">
            <a href="#" className="text-gray-900 hover:text-red-600 px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors">নতুন কালেকশন</a>
            <a href="#" className="text-gray-900 hover:text-red-600 px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors">শাড়ি</a>
            <a href="#" className="text-gray-900 hover:text-red-600 px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors">পাঞ্জাবি</a>
            <a href="#" className="text-gray-900 hover:text-red-600 px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors">কুর্তি ও সালোয়ার</a>
            <a href="#" className="text-red-600 hover:text-red-800 px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors">অফার</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <button className="text-gray-700 hover:text-yellow-500 transition-colors">
              <Search size={22} />
            </button>
            <button className="text-gray-700 hover:text-yellow-500 transition-colors hidden md:block">
              <User size={22} />
            </button>
            <button className="text-gray-700 hover:text-red-600 transition-colors hidden md:block">
              <Heart size={22} />
            </button>
            <button className="text-gray-700 hover:text-yellow-500 transition-colors relative group">
              <ShoppingBag size={22} />
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full group-hover:bg-black transition-colors">৩</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 z-40">
          <div className="flex flex-col space-y-4">
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600 hover:bg-gray-50 rounded-md">নতুন কালেকশন</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600 hover:bg-gray-50 rounded-md">শাড়ি</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600 hover:bg-gray-50 rounded-md">পাঞ্জাবি</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-red-600 hover:bg-gray-50 rounded-md">কুর্তি ও সালোয়ার</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-md">অফার</a>
            <div className="border-t border-gray-100 pt-4 flex space-x-6">
              <button className="flex items-center text-gray-600 hover:text-yellow-500">
                <User size={20} className="mr-2" /> <span>অ্যাকাউন্ট</span>
              </button>
              <button className="flex items-center text-gray-600 hover:text-red-600">
                <Heart size={20} className="mr-2" /> <span>উইশলিস্ট</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
