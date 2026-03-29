import { Truck, ShieldCheck, RefreshCcw, Headset } from 'lucide-react';

const features = [
  {
    name: 'দ্রুত ডেলিভারি',
    description: 'সারাদেশে ৩-৫ দিনের মধ্যে পণ্য পৌঁছে যায়।',
    icon: Truck,
  },
  {
    name: 'নিরাপদ পেমেন্ট',
    description: '১০০% নিরাপদ এবং এনক্রিপ্টেড পেমেন্ট গেটওয়ে।',
    icon: ShieldCheck,
  },
  {
    name: 'সহজ রিটার্ন পলিসি',
    description: 'পণ্য পছন্দ না হলে ৭ দিনের মধ্যে ফেরত দেওয়ার সুবিধা।',
    icon: RefreshCcw,
  },
  {
    name: 'সার্বক্ষণিক সাপোর্ট',
    description: 'আমাদের কাস্টমার কেয়ার টিম সব সময় আপনার সেবায় নিয়োজিত।',
    icon: Headset,
  },
];

export default function Features() {
  return (
    <div className="bg-white py-16 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {features.map((feature) => (
            <div key={feature.name} className="flex items-start bg-gray-50 p-6 rounded-xl hover:bg-yellow-50 hover:shadow-md transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100 text-red-600">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-bold text-gray-900">{feature.name}</h3>
                <p className="mt-2 text-sm text-gray-600 font-medium">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
