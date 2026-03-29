import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-black text-white text-xs py-2 px-4 w-full z-50 relative hidden md:block">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex space-x-6">
          <div className="flex items-center space-x-2">
            <Phone size={14} className="text-yellow-400" />
            <span>০১৯১৬-৪৩৩৯৯৭</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={14} className="text-yellow-400" />
            <span>nomanroman44@gmail.com</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <MapPin size={14} className="text-yellow-400" />
            <span>বসুন্ধরা সিটি, লেভেল ৩, শপ#৪৪</span>
          </div>
          <div className="flex items-center space-x-2 border-l border-gray-600 pl-4">
            <Clock size={14} className="text-yellow-400" />
            <span>সকাল ১০টা - রাত ৮টা</span>
          </div>
        </div>
      </div>
    </div>
  );
}
