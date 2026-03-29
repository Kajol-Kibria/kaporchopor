import { ArrowRight, ShoppingBag } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-white overflow-hidden h-screen max-h-[850px] min-h-[600px]">
      <div className="max-w-7xl mx-auto h-full relative">
        <div className="absolute z-10 pb-8 bg-gradient-to-r from-white/90 via-white/70 to-transparent sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 h-full flex items-center pt-20">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <span className="inline-block py-1 px-3 rounded-full bg-yellow-400 text-black text-sm font-bold tracking-wider mb-4 border border-yellow-500 shadow-sm">
                নতুন উৎসব কালেকশন ২০২৬
              </span>
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl mb-6">
                <span className="block xl:inline">আভিজাত্য ও </span>
                <span className="block text-red-600 xl:inline leading-tight">পরম্পরার মিশেল</span>
              </h1>
              <p className="mt-3 text-base text-gray-700 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 font-medium">
                কাপড় চোপড় নিয়ে এলো এই সিজনের সেরা সব ট্রেন্ডি পোশাক। ঐতিহ্য আর আধুনিকতার ছোঁয়ায় নিজেকে সাজান নতুন রূপে। বসুন্ধরা সিটি থেকে সরাসরি আপনার ঠিকানায়।
              </p>
              <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                <div className="rounded-md shadow group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-yellow-500 rounded-md blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                  <a href="#" className="relative w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-md text-white bg-black hover:bg-gray-900 md:py-4 md:text-lg md:px-10 transition-all duration-300">
                    <ShoppingBag className="mr-2 h-5 w-5 text-yellow-400" />
                    এখনই কিনুন
                  </a>
                </div>
                <div className="mt-3 sm:mt-0 rounded-md">
                  <a href="#" className="w-full flex items-center justify-center px-8 py-4 border-2 border-gray-900 text-base font-bold rounded-md text-gray-900 bg-transparent hover:bg-gray-50 hover:border-red-600 hover:text-red-600 md:py-4 md:text-lg md:px-10 transition-all duration-300 group">
                    কালেকশন দেখুন
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
              <div className="mt-10 flex items-center gap-6 lg:justify-start sm:justify-center text-sm font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span>১০০% খাঁটি মানের নিশ্চয়তা</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <span>দ্রুত ডেলিভারি</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 w-full h-1/2 lg:h-full">
        <img
          className="h-full w-full object-cover object-top"
          src="/images/hero.jpg"
          alt="Bangladeshi woman wearing elegant saree"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent lg:hidden"></div>
      </div>
    </div>
  );
}
