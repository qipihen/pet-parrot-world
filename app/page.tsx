
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, ChevronRight, ChevronLeft, CheckCircle2, Leaf, ShieldCheck, Sprout } from 'lucide-react';
import { heroImage, categories, birdSpecies, products, careGuides, promoBanner } from '../lib/data';
import { TrustIcon_Organic, TrustIcon_Secure, TrustIcon_Vet } from '../components/BrandIcons';
import ProductCard from '../components/ProductCard';
import { useSEO } from '../lib/hooks';

export default function HomePage() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);

  useSEO({
    title: 'Home',
    description: 'Pet Parrot World: The #1 D2C brand for organic parrot food, safe toys, and vet-approved cages. Shop now for Macaws, Greys, and more.',
    url: '/'
  });
  
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProducts = products.slice(0, 8); // Expanded list for carousel
  const maxSlide = featuredProducts.length;

  // Handle Scroll for Parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simplified Carousel Logic
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlide); 
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlide) % maxSlide);
  };
  const translateX = currentSlide * 324; // 300px card + 24px gap

  return (
    <div className="flex flex-col min-h-screen font-sans overflow-x-hidden bg-paper">
      {/* High-Conversion Hero Section */}
      <section className="relative h-[600px] md:h-[800px] flex items-center overflow-hidden bg-navy">
        <div 
          className="absolute inset-0 z-0 will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }} // Subtle Parallax
        >
          <img 
            src={heroImage} 
            alt="Majestic Macaw in a natural habitat" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
          {/* Advanced Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12">
          <div className="max-w-3xl">
            
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-6 md:mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex -space-x-1">
                 {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-3 h-3 md:w-3.5 md:h-3.5 fill-olive text-olive" />
                 ))}
              </div>
              <span className="text-white text-[10px] md:text-xs font-semibold tracking-wide ml-2">Trusted by 12k+ Flocks</span>
            </div>

            {/* Benefit-Driven Headline (H1) for SEO & Conversion */}
            <h1 className="text-4xl md:text-h1 text-white mb-6 md:mb-8 leading-[1.1] opacity-0 animate-fade-in-up shadow-black drop-shadow-lg" style={{ animationDelay: '0.3s' }}>
              Nutrition that <br/>
              <span className="text-white">Adds Years.</span>
            </h1>
            
            {/* SEO-Rich Subheading */}
            <p className="text-base md:text-2xl text-white/90 mb-8 md:mb-10 max-w-xl leading-relaxed font-light opacity-0 animate-fade-in-up pr-4" style={{ animationDelay: '0.5s' }}>
              Shop the world's finest <strong>organic pellets</strong>, <strong>natural toys</strong>, and <strong>safe cages</strong>.
            </p>
            
            {/* High-Contrast CTA Buttons - FIXED: Side-by-side on mobile */}
            <div className="flex flex-row gap-3 md:gap-4 opacity-0 animate-fade-in-up w-full md:w-auto" style={{ animationDelay: '0.7s' }}>
              <button 
                onClick={() => navigate('/shop/all')}
                className="flex-1 md:flex-none bg-olive hover:bg-olive-dark text-white font-bold py-3.5 md:py-4 px-4 md:px-10 rounded-full transition-all shadow-xl shadow-olive/20 hover:shadow-olive/40 active:scale-95 flex items-center justify-center gap-2 text-sm md:text-lg whitespace-nowrap"
              >
                Shop Essentials <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button 
                 onClick={() => document.getElementById('shop-by-bird')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex-1 md:flex-none bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-bold py-3.5 md:py-4 px-4 md:px-10 rounded-full transition-all flex items-center justify-center active:scale-95 text-sm md:text-lg whitespace-nowrap"
              >
                Shop by Species
              </button>
            </div>

            {/* Trust Micro-Copy */}
            <div className="mt-8 flex items-center gap-4 md:gap-6 text-xs md:text-sm text-white/60 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
               <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-olive" /> Ships in 24h</span>
               <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-olive" /> 30-Day Returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-paper py-16 md:py-24 border-b border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-brand-light rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none opacity-50" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-row justify-between items-end mb-8 md:mb-12 gap-6">
             <div>
               <span className="text-olive font-bold tracking-widest uppercase text-[10px] md:text-xs mb-2 md:mb-3 block">Curated Selection</span>
               <h2 className="text-2xl md:text-h2 text-heading font-bold">Featured Favorites</h2>
             </div>
             
             {/* Hidden on mobile to avoid clutter, using grid vertical scroll instead */}
             <div className="hidden md:flex gap-2 md:gap-3">
               <button 
                onClick={prevSlide} 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-200 flex items-center justify-center text-body hover:bg-navy hover:text-white hover:border-navy transition-all duration-300"
                aria-label="Previous slide"
               >
                 <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
               </button>
               <button 
                onClick={nextSlide} 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-200 flex items-center justify-center text-body hover:bg-navy hover:text-white hover:border-navy transition-all duration-300"
                aria-label="Next slide"
               >
                 <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
               </button>
             </div>
          </div>
          
          <div className="relative w-full">
             {/* Desktop Carousel View */}
             <div className="hidden md:block overflow-hidden py-4 -my-4">
                <div 
                  className="flex gap-4 md:gap-6 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  style={{ transform: `translateX(-${translateX}px)` }}
                >
                  {featuredProducts.map((product) => (
                    <div key={product.id} className="min-w-[160px] md:min-w-[300px] max-w-[160px] md:max-w-[300px] flex-shrink-0">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
             </div>

             {/* Mobile Vertical Grid View (No Horizontal Scroll) */}
             <div className="grid grid-cols-2 gap-3 md:hidden">
                {featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-white border-b border-gray-100 relative z-20 mx-4 sm:mx-8 md:mx-auto max-w-7xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-12 -mt-10 md:-mt-16 mb-12 md:mb-20 transform">
        <div className="grid grid-cols-3 gap-2 md:gap-8 divide-x divide-gray-100">
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-gray-800 px-1 md:px-4 justify-center text-center md:text-left">
            <div className="bg-brand-light p-2.5 md:p-4 rounded-full text-brand shrink-0">
              <TrustIcon_Vet className="w-5 h-5 md:w-8 md:h-8" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[11px] md:text-base uppercase tracking-tight text-heading">Vet Approved</span>
              <span className="hidden md:inline text-sm text-body leading-snug">Expertly curated selection <br/>for safety.</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-gray-800 px-1 md:px-4 justify-center text-center md:text-left">
            <div className="bg-brand-light p-2.5 md:p-4 rounded-full text-brand shrink-0">
              <TrustIcon_Organic className="w-5 h-5 md:w-8 md:h-8" />
            </div>
             <div className="flex flex-col">
              <span className="font-bold text-[11px] md:text-base uppercase tracking-tight text-heading">100% Organic</span>
              <span className="hidden md:inline text-sm text-body leading-snug">No pesticides, GMOs,<br/> or fillers.</span>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-gray-800 px-1 md:px-4 justify-center text-center md:text-left">
            <div className="bg-brand-light p-2.5 md:p-4 rounded-full text-brand shrink-0">
              <TrustIcon_Secure className="w-5 h-5 md:w-8 md:h-8" />
            </div>
             <div className="flex flex-col">
              <span className="font-bold text-[11px] md:text-base uppercase tracking-tight text-heading">Safety First</span>
              <span className="hidden md:inline text-sm text-body leading-snug">Rigorous material testing<br/> standards.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category - Mosaic Grid */}
      <section className="py-12 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-8 md:mb-10">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold text-heading tracking-tight">Shop by Category</h2>
            <p className="text-body mt-2 text-sm md:text-base">Find exactly what your companion needs.</p>
          </div>
          <button onClick={() => navigate('/shop/all')} className="text-olive font-bold hover:text-olive-dark flex items-center group text-sm md:text-base">
            View All <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        {/* Modern Mosaic Grid - Adjusted for Mobile Density */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 auto-rows-[160px] md:auto-rows-[300px]">
           {/* Top Row: 2 Large Items (Food & Toys) */}
           {categories.slice(0, 2).map((cat) => (
             <div 
               key={cat.id}
               onClick={() => navigate(`/shop/${cat.slug}`)}
               className={`group cursor-pointer relative rounded-2xl md:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ${cat.id === 'food' ? 'col-span-2' : 'col-span-2 lg:col-span-1'}`}
             >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/80 to-transparent" />
                
                {/* Floating Glass Label */}
                <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6">
                   <div className="bg-white/95 backdrop-blur-md p-3 md:p-5 rounded-xl md:rounded-2xl flex justify-between items-center transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <div>
                        <h3 className="text-sm md:text-xl font-bold text-gray-900">{cat.name}</h3>
                        <p className="text-xs md:text-sm text-gray-500 hidden md:block">{cat.subcategories.length} Collections</p>
                      </div>
                      <div className="bg-brand-light p-1.5 md:p-2 rounded-full text-olive group-hover:bg-brand group-hover:text-white transition-colors">
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                      </div>
                   </div>
                </div>
             </div>
           ))}

           {/* Bottom Row: 3 Medium Items */}
           {categories.slice(2).map((cat) => (
             <div 
               key={cat.id}
               onClick={() => navigate(`/shop/${cat.slug}`)}
               className="group cursor-pointer relative rounded-2xl md:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
             >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/80 to-transparent" />
                
                {/* Simplified Label for Smaller Cards */}
                <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6">
                   <div className="bg-white/95 backdrop-blur-sm px-3 py-2 md:px-5 md:py-4 rounded-xl md:rounded-2xl flex justify-between items-center transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <h3 className="text-xs md:text-lg font-bold text-gray-900 truncate">{cat.name}</h3>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-olive group-hover:translate-x-1 transition-transform" />
                   </div>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Promo Feature Split: Stacked on Mobile, Grid on Desktop */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img src={promoBanner.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-navy/85 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
             <div className="max-w-3xl mb-10 pt-8 md:pt-12">
                <span className="text-olive font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Parrot Wellness</span>
                <h2 className="text-3xl md:text-5xl font-extrabold mb-4 md:mb-6">The Organic Difference</h2>
                <p className="text-base md:text-xl text-white/80 leading-relaxed mb-6 md:mb-8">
                   Why switching to cold-pressed, organic pellets adds years to their life. Our ingredients are sourced from sustainable farms that prioritize soil health and biodiversity.
                </p>
                <button 
                   onClick={() => navigate('/shop/parrot-food/pellets')}
                   className="bg-olive hover:bg-olive-dark text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1 flex items-center gap-2 w-max text-sm md:text-base"
                >
                   Shop Organic Formulas <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </button>
             </div>

             {/* FIXED: Vertical Stack on Mobile, Grid on Desktop (No Scrollbars) */}
             <div className="flex flex-col gap-4 md:grid md:grid-cols-3 pb-8 md:pb-0">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 md:p-6 rounded-2xl hover:bg-white/20 transition-colors">
                   <div className="flex items-center gap-3 mb-2 md:block md:mb-4">
                     <Leaf className="w-6 h-6 md:w-10 md:h-10 text-olive" />
                     <h3 className="font-bold text-lg md:text-xl">100% Organic</h3>
                   </div>
                   <p className="text-white/70 text-xs md:text-sm leading-relaxed">Certified organic ingredients free from pesticides and synthetic fertilizers.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 md:p-6 rounded-2xl hover:bg-white/20 transition-colors">
                   <div className="flex items-center gap-3 mb-2 md:block md:mb-4">
                     <ShieldCheck className="w-6 h-6 md:w-10 md:h-10 text-olive" />
                     <h3 className="font-bold text-lg md:text-xl">Cold-Pressed</h3>
                   </div>
                   <p className="text-white/70 text-xs md:text-sm leading-relaxed">Gentle processing retains vital nutrients often lost in high-heat extrusion.</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 md:p-6 rounded-2xl hover:bg-white/20 transition-colors">
                   <div className="flex items-center gap-3 mb-2 md:block md:mb-4">
                     <Sprout className="w-6 h-6 md:w-10 md:h-10 text-olive" />
                     <h3 className="font-bold text-lg md:text-xl">No Fillers</h3>
                   </div>
                   <p className="text-white/70 text-xs md:text-sm leading-relaxed">Zero corn, soy, or artificial preservatives. Just whole food goodness.</p>
                </div>
             </div>
        </div>
      </section>

      {/* Shop by Bird - Enhanced */}
      <section id="shop-by-bird" className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-heading mb-8 md:mb-12 text-center">Who are you shopping for?</h2>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-12">
            {birdSpecies.map((bird) => (
              <div 
                key={bird.id}
                onClick={() => navigate(`/by-bird/${bird.id}`)}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div className="relative w-24 h-24 md:w-36 md:h-36 mb-3 md:mb-4">
                  <div className="absolute inset-0 bg-brand-light rounded-full scale-0 group-hover:scale-110 transition-transform duration-300 ease-out" />
                  <img 
                    src={bird.image} 
                    alt={bird.name} 
                    className="w-full h-full rounded-full object-cover border-2 md:border-4 border-white shadow-lg relative z-10 group-hover:-translate-y-2 transition-transform duration-300" 
                  />
                </div>
                <h4 className="font-bold text-sm md:text-lg text-heading group-hover:text-olive transition-colors text-center">{bird.name}</h4>
                <span className="text-[10px] md:text-xs font-medium text-gray-400 uppercase tracking-wide mt-1 hidden md:block">{bird.size} Size</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Care Guides: Stacked Cards on Mobile */}
      <section className="py-16 md:py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8 md:mb-10">
            <div>
              <span className="text-olive font-bold tracking-wider uppercase text-xs md:text-sm mb-2 block">The Academy</span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-heading">Expert Care Guides</h2>
            </div>
            <button className="text-body font-medium hover:text-olive flex items-center group text-sm md:text-base">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* FIXED: Vertical Stack on Mobile, Grid on Desktop */}
          <div className="flex flex-col gap-6 md:grid md:grid-cols-3">
            {careGuides.map(guide => (
              <div key={guide.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col md:block">
                <div className="h-48 md:h-48 overflow-hidden relative shrink-0">
                   <img src={guide.image} alt={guide.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] md:text-xs font-bold text-heading shadow-sm">
                     {guide.date}
                   </div>
                </div>
                <div className="p-5 md:p-6 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-heading mb-2 md:mb-3 group-hover:text-olive transition-colors line-clamp-2">{guide.title}</h3>
                    <p className="text-body text-sm md:text-base mb-4 line-clamp-2">{guide.excerpt}</p>
                  </div>
                  <span className="text-olive font-bold text-xs md:text-sm flex items-center gap-1 group/btn mt-auto">
                    Read Article <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
