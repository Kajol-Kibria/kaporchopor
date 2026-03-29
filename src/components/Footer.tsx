import { MapPin, Phone, Mail, Send, MessageCircle, Share2, PlayCircle, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Newsletter Section */}
      <div className="bg-yellow-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/2">
              <h3 className="text-3xl font-extrabold text-black mb-2 uppercase tracking-wide">
                নিউজলেটারে সাবস্ক্রাইব করুন
              </h3>
              <p className="text-gray-900 font-medium text-lg">
                নতুন কালেকশন এবং এক্সক্লুসিভ অফার সম্পর্কে সবার আগে জানতে ইমেইল দিয়ে যুক্ত থাকুন।
              </p>
            </div>
            <div className="md:w-1/2 w-full">
              <form className="flex mt-4 md:mt-0 shadow-lg rounded-md overflow-hidden">
                <input
                  type="email"
                  className="w-full px-5 py-4 text-black focus:outline-none focus:ring-2 focus:ring-red-600 bg-white placeholder-gray-500 font-medium"
                  placeholder="আপনার ইমেইল ঠিকানা দিন"
                  required
                />
                <button
                  type="submit"
                  className="bg-red-600 text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <Send size={20} /> যুক্ত হোন
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 border-b border-gray-800 pb-16">
          
          {/* Brand & About */}
          <div className="col-span-1 lg:col-span-1">
            <h1 className="text-4xl font-extrabold text-white tracking-tight mb-6 group">
              কাপড়<span className="text-yellow-400">.</span>চোপড়
            </h1>
            <p className="text-gray-400 font-medium leading-relaxed mb-6">
              বাংলাদেশের অন্যতম প্রিমিয়াম ফ্যাশন ব্র্যান্ড। ঐতিহ্য আর আধুনিকতার মেলবন্ধনে সেরা পোশাকের প্রতিশ্রুতি।
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-yellow-400 hover:text-black transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-yellow-400 hover:text-black transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-red-600 hover:text-white transition-colors">
                <PlayCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-600"></span> প্রয়োজনীয় লিংক
            </h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium flex items-center gap-2"><ArrowRight size={14} /> আমাদের সম্পর্কে</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium flex items-center gap-2"><ArrowRight size={14} /> প্রাইভেসি পলিসি</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium flex items-center gap-2"><ArrowRight size={14} /> রিটার্ন পলিসি</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors font-medium flex items-center gap-2"><ArrowRight size={14} /> ক্যারিয়ার</a></li>
            </ul>
          </div>

          {/* Store Location / Contact */}
          <div className="col-span-1 lg:col-span-2 bg-gray-900/50 p-6 rounded-xl border border-gray-800 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl"></div>
            
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2 relative z-10">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span> যোগাযোগ ও ঠিকানা
            </h3>
            <ul className="space-y-5 relative z-10">
              <li className="flex items-start gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 shrink-0 mt-1">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-bold text-white mb-1">প্রধান শোরুম</p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    লেভেল ৩, ব্লক-ডি, শপ#৪৪<br/>
                    বসুন্ধরা সিটি শপিং কমপ্লেক্স,<br/>
                    পান্থপথ, ঢাকা ১২১৫
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-yellow-400/20 flex items-center justify-center text-yellow-400 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">কাস্টমার কেয়ার</p>
                  <p className="font-bold text-white">০১৯১৬-৪৩৩৯৯৭</p>
                </div>
              </li>
              <li className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">ইমেইল সাপোর্ট</p>
                  <p className="font-bold text-white">nomanroman44@gmail.com</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500 font-medium">
          <p>&copy; {new Date().getFullYear()} কাপড় চোপড় (Kapor Chopor). সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-4">
            <span>ডিজাইন এবং ডেভেলপমেন্ট: Arena Web Dev</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
