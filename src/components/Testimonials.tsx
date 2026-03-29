const testimonials = [
  {
    content: "তাদের শাড়ির কালেকশন সত্যিই অসাধারণ। আমি আমার বিয়ের অনুষ্ঠানের জন্য একটি জামদানি শাড়ি কিনেছিলাম, সবাই খুব প্রশংসা করেছে। কোয়ালিটি নিয়ে কোন সন্দেহ নেই।",
    author: 'নুসরাত জাহান',
    role: 'নিয়মিত গ্রাহক',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
  },
  {
    content: "পাঞ্জাবিগুলোর ফিটিং খুব সুন্দর আর কাপড়ের মানও ভালো। ডেলিভারি বেশ দ্রুত পেয়েছি। বসুন্ধরা সিটিতে তাদের শোরুমেও গিয়েছিলাম, পরিবেশ চমৎকার।",
    author: 'শফিকুর রহমান',
    role: 'ভেরিফায়েড বায়ার',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
  },
  {
    content: "কুর্তিগুলো খুবই স্টাইলিশ এবং কমফোর্টেবল। প্রাইস রেঞ্জ অনুযায়ী কোয়ালিটি অনেক ভালো। সবসময় নতুন কালেকশন পাওয়ার অপেক্ষায় থাকি।",
    author: 'তানজিলা মেহজাবিন',
    role: 'নিয়মিত গ্রাহক',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl uppercase mb-4">
            আমাদের গ্রাহকরা <span className="text-red-600">যা বলছেন</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 relative group">
              <div className="absolute top-0 right-8 -mt-6 opacity-20 text-yellow-400 group-hover:text-red-600 transition-colors">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
              </div>
              <div className="flex text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 relative z-10 font-medium leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center">
                <img className="h-12 w-12 rounded-full border-2 border-white shadow-sm object-cover" src={testimonial.image} alt={testimonial.author} />
                <div className="ml-4">
                  <p className="text-base font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm font-medium text-red-600 uppercase tracking-wide">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
