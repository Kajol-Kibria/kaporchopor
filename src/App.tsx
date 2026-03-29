import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCategories from './components/FeaturedCategories';
import ProductGrid, { Product } from './components/ProductGrid';
import PromoBanner from './components/PromoBanner';
import Features from './components/Features';
import About from './components/About';
import Testimonials from './components/Testimonials';
import SocialGallery from './components/SocialGallery';
import Footer from './components/Footer';

const newArrivals: Product[] = [
  {
    id: 1,
    name: 'প্রিমিয়াম পাঞ্জাবি',
    price: 3200,
    originalPrice: 4200,
    image: '/images/hero.jpg',
    category: 'পাঞ্জাবি',
    badge: 'নতুন কালেকশন',
    rating: 4.9,
  },
  {
    id: 2,
    name: 'স্টাইলিশ শার্ট',
    price: 1800,
    image: '/images/shirt1.jpg',
    category: 'শার্ট',
    badge: 'স্পেশাল',
    rating: 4.6,
  },
  {
    id: 3,
    name: 'ক্যাজুয়াল টি-শার্ট',
    price: 600,
    originalPrice: 750,
    image: '/images/tshirt1.jpg',
    category: 'টি-শার্ট',
    rating: 4.4,
  },
  {
    id: 4,
    name: 'ডেনিম ও জিন্স',
    price: 2450,
    image: '/images/pant1.jpg',
    category: 'জিন্স',
    badge: 'হট',
    rating: 4.7,
  },
];

const bestSellers: Product[] = [
  {
    id: 5,
    name: 'সিল্ক বেনারসি শাড়ি',
    price: 12500,
    originalPrice: 15000,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600',
    category: 'শাড়ি',
    badge: 'বেস্ট সেলার',
    rating: 5,
  },
  {
    id: 6,
    name: 'লিনেন ফরমাল শার্ট',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?auto=format&fit=crop&q=80&w=600',
    category: 'শার্ট',
    rating: 4.2,
  },
  {
    id: 7,
    name: 'ফ্লোরাল প্রিন্ট লেহেঙ্গা',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1627341203590-b1481d1ba078?auto=format&fit=crop&q=80&w=600',
    category: 'লেহেঙ্গা',
    badge: 'লিমিটেড',
    rating: 4.9,
  },
  {
    id: 8,
    name: 'ক্যাজুয়াল টি-শার্ট কম্বো',
    price: 999,
    originalPrice: 1200,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
    category: 'টি-শার্ট',
    rating: 4.5,
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white font-['Hind_Siliguri',sans-serif]">
      <TopBar />
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <FeaturedCategories />
        <ProductGrid 
          title="নতুন কালেকশন" 
          subtitle="এই সিজনের লেটেস্ট ট্রেন্ড এবং এক্সক্লুসিভ ডিজাইন" 
          products={newArrivals} 
        />
        <PromoBanner />
        <ProductGrid 
          title="বেস্ট সেলার" 
          subtitle="আমাদের গ্রাহকদের সবচেয়ে পছন্দের প্রোডাক্ট" 
          products={newArrivals} 
          bgColor="bg-gray-50"
        />
        <About />
        <Testimonials />
        <SocialGallery />
      </main>

      <Footer />
    </div>
  );
}

export default App;
