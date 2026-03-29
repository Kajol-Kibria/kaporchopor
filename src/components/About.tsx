export default function About() {
  return (
    <div className="bg-gray-50 overflow-hidden py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative z-10 bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-gray-100 mb-12 lg:mb-0">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl md:text-5xl uppercase mb-6">
              আমাদের <span className="text-red-600">গল্প</span>
            </h2>
            <div className="w-20 h-1.5 bg-yellow-400 rounded-full mb-8"></div>
            
            <p className="mt-4 text-lg text-gray-600 font-medium leading-relaxed">
              <span className="font-bold text-black">কাপড় চোপড়</span> শুধু একটি ফ্যাশন ব্র্যান্ড নয়, এটি আমাদের ঐতিহ্য এবং আধুনিকতার এক অনবদ্য মেলবন্ধন। আমাদের লক্ষ্য আপনাকে এমন পোশাক উপহার দেওয়া যা আপনাকে আত্মবিশ্বাসী করে তুলবে।
            </p>
            <p className="mt-6 text-lg text-gray-600 font-medium leading-relaxed">
              বসুন্ধরা সিটির কেন্দ্রস্থল থেকে শুরু করে আমাদের পথচলা। আমরা বিশ্বাস করি প্রতিটি মানুষের নিজস্ব একটি স্টাইল আছে, আর সেই স্টাইলকে ফুটিয়ে তোলাই আমাদের একমাত্র কাজ। সেরা মানের কাপড় এবং নিপুণ কারুকার্যের মাধ্যমে আমরা তৈরি করি আপনার স্বপ্নের পোশাক।
            </p>
            
            <div className="mt-10 flex items-center gap-8 border-t border-gray-100 pt-8">
              <div className="text-center">
                <p className="text-4xl font-extrabold text-black">৫+</p>
                <p className="text-sm text-gray-500 font-bold uppercase mt-1">বছরের অভিজ্ঞতা</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-extrabold text-black">৫০k+</p>
                <p className="text-sm text-gray-500 font-bold uppercase mt-1">সন্তুষ্ট গ্রাহক</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-w-4 aspect-h-5 relative group rounded-2xl overflow-hidden shadow-2xl">
              <img
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                src="https://images.unsplash.com/photo-1596455607563-ad6193f76b17?auto=format&fit=crop&q=80&w=800"
                alt="Brand story image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl">
                <p className="text-2xl font-bold text-gray-900 font-['Noto_Serif_Bengali'] italic">
                  "সৌন্দর্য লুকিয়ে থাকে আপনার আত্মবিশ্বাসে"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
        <div className="w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
