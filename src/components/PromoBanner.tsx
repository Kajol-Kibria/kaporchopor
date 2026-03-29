import { ArrowRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <div className="relative bg-black py-20 overflow-hidden isolate">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1596455607563-ad6193f76b17?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-start justify-center h-full">
        <div className="max-w-xl">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-600 text-white text-sm font-bold tracking-widest uppercase mb-6 shadow-lg shadow-red-500/30">
            <span className="w-2 h-2 rounded-full bg-yellow-400 mr-2 animate-pulse"></span>
            ঈদ ধামাকা অফার
          </div>
          
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
            <span className="block text-yellow-400 mb-2">ফ্ল্যাট ৩০% ছাড়</span>
            <span className="block">সকল নতুন কালেকশনে</span>
          </h2>
          
          <p className="mt-4 text-xl text-gray-300 font-medium mb-10 max-w-lg">
            এই ঈদে আপনার পছন্দের সব পোশাক কিনুন অবিশ্বাস্য মূল্যে। স্টক সীমিত, তাই এখনই লুফে নিন সেরা ডিল।
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-md shadow-sm text-black bg-yellow-400 hover:bg-yellow-500 transition-colors duration-300">
              অফার দেখুন
              <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
            </a>
            <a href="#" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-bold rounded-md text-white hover:bg-white hover:text-black transition-colors duration-300">
              শর্তাবলী জানুন
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-20 hidden lg:block">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-96 h-96 transform translate-x-1/4 translate-y-1/4">
          <path fill="#FBBF24" d="M45.7,-76.3C58.9,-69.3,69.1,-55.3,77.5,-40.7C85.9,-26.1,92.5,-10.8,91.2,4.1C89.9,19,80.7,33.5,70.2,46.5C59.7,59.5,47.9,71,33.5,78C19.1,85,2.1,87.5,-14.2,84.9C-30.5,82.3,-46.1,74.6,-59.2,63.5C-72.3,52.4,-82.9,37.9,-87.6,22C-92.3,6.1,-91.1,-11.2,-83.4,-25.9C-75.7,-40.6,-61.5,-52.7,-46.5,-59.1C-31.5,-65.5,-15.7,-66.2,1.2,-67.8C18.1,-69.4,32.5,-83.3,45.7,-76.3Z" transform="translate(100 100)" />
        </svg>
      </div>
    </div>
  );
}
