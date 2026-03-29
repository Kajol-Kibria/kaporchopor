import { Camera } from 'lucide-react';

const socialImages = [
  '/images/hero.jpg',
  '/images/shirt1.jpg',
  '/images/tshirt1.jpg',
  '/images/pant1.jpg',
];

export default function SocialGallery() {
  return (
    <div className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <h2 className="text-2xl font-extrabold text-gray-900 uppercase tracking-widest flex justify-center items-center gap-3">
          <Camera className="text-red-600 w-8 h-8" /> <span>আমাদের সোশ্যাল গ্যালারি</span>
        </h2>
        <p className="mt-2 text-gray-500 font-medium">@kapor_chopor_bd ট্যাগ করে আপনার ছবি শেয়ার করুন</p>
      </div>
      
      <div className="flex overflow-hidden group">
        <div className="flex animate-scroll hover:pause">
          {[...socialImages, ...socialImages].map((img, idx) => (
            <div key={idx} className="relative flex-none w-64 h-64 mx-2 overflow-hidden rounded-xl">
              <img
                src={img}
                alt={`Social ${idx}`}
                className="w-full h-full object-cover group-hover:opacity-75 transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer">
                <Camera className="text-white w-8 h-8" />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-256px * 6 - 16px * 6)); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
