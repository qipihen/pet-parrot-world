
import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { birdSpecies, products, categories } from '../../../lib/data';
import ProductCard from '../../../components/ProductCard';
import { Check, Filter, ChevronDown, BookOpen, Volume2, Brain, Utensils, PackageOpen, SlidersHorizontal } from 'lucide-react';
import { useSEO } from '../../../lib/hooks';
import { useLanguage } from '../../../lib/context';

const SpeciesPage = () => {
  const { species } = useParams();
  const currentBird = birdSpecies.find(b => b.id === species);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  
  const { t } = useLanguage();

  const [selectedL1, setSelectedL1] = useState<string | null>(null);
  const maxProductPrice = Math.ceil(Math.max(...products.map(p => p.price)));
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxProductPrice]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useSEO({
    title: currentBird ? `Shop for ${currentBird.name}s` : 'Species Shop',
    description: currentBird?.personality || `Curated supplies for ${currentBird?.name}.`,
    url: `/by-bird/${species}`
  });

  if (!currentBird) return <div>Bird not found</div>;

  const baseRecommendations = useMemo(() => {
    return products.filter(p => p.recommendedFor.includes(currentBird.id));
  }, [currentBird]);

  const hasProductsForCategory = useMemo(() => {
     if (!selectedL1) return baseRecommendations.length > 0;
     return baseRecommendations.some(p => p.categoryL1Id === selectedL1);
  }, [baseRecommendations, selectedL1]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    const relevantProducts = selectedL1 
        ? baseRecommendations.filter(p => p.categoryL1Id === selectedL1)
        : baseRecommendations;
        
    relevantProducts.forEach(p => p.tags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, [baseRecommendations, selectedL1]);

  const filteredProducts = useMemo(() => {
    return baseRecommendations.filter(p => {
        if (selectedL1 && p.categoryL1Id !== selectedL1) return false;
        if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
        if (selectedTags.length > 0) {
            const hasTag = p.tags.some(t => selectedTags.includes(t));
            if (!hasTag) return false;
        }
        return true;
    });
  }, [baseRecommendations, selectedL1, priceRange, selectedTags]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(Number(e.target.value), priceRange[1] - 1);
    setPriceRange([val, priceRange[1]]);
  };
  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(Number(e.target.value), priceRange[0] + 1);
    setPriceRange([priceRange[0], val]);
  };
  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };
  const minPercent = (priceRange[0] / maxProductPrice) * 100;
  const maxPercent = (priceRange[1] / maxProductPrice) * 100;


  return (
    <div className="min-h-screen bg-white">
      {/* Species Hero */}
      <div className="bg-brand text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-multiply">
            <img src={currentBird.image} alt="" className="w-full h-full object-cover blur-md scale-110" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="relative group">
             <div className="absolute inset-0 bg-olive rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity" />
             <img 
                src={currentBird.image} 
                alt={currentBird.name} 
                className="w-48 h-48 rounded-full border-4 border-olive/30 shadow-2xl object-cover relative z-10"
             />
          </div>
          <div className="text-center md:text-left">
            <span className="inline-block bg-white/10 text-olive-light text-sm font-bold px-4 py-1.5 rounded-full mb-4 border border-white/10 uppercase tracking-widest">
              {currentBird.size} Size Specialist
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-white tracking-tight">Curated for {currentBird.name}s</h1>
            <p className="text-brand-light/80 max-w-xl text-lg leading-relaxed">
              We've selected the perfect cage sizes, nutritional balance, and enrichment toys specifically designed for the unique needs of {currentBird.name}s.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* User-Initiated Species Guide (Expandable) */}
        {currentBird.personality && (
            <div className="mb-16">
                <button 
                  onClick={() => setIsGuideOpen(!isGuideOpen)}
                  className="w-full group bg-brand-light hover:bg-brand/5 border border-brand/10 rounded-2xl p-6 flex items-center justify-between transition-all"
                >
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-full transition-colors ${isGuideOpen ? 'bg-brand text-white' : 'bg-white text-brand'}`}>
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <h2 className="text-xl font-bold text-heading group-hover:text-brand transition-colors">Species Guide: {currentBird.name}</h2>
                            <p className="text-gray-500 text-sm">Learn about diet, behavior, and care tips.</p>
                        </div>
                    </div>
                    <div className={`w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center transition-transform duration-300 ${isGuideOpen ? 'rotate-180 bg-white shadow-sm' : 'bg-transparent'}`}>
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                    </div>
                </button>

                <div className={`grid grid-transition overflow-hidden transition-all duration-500 ease-in-out ${isGuideOpen ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                    <div className="min-h-0">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Stats Column */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                                <h3 className="font-bold text-olive uppercase text-xs tracking-wider mb-4 border-b border-gray-100 pb-2">Vital Stats</h3>
                                <div className="space-y-4">
                                    {currentBird.lifespan && (
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-sm">Lifespan</span>
                                            <span className="font-bold text-heading">{currentBird.lifespan}</span>
                                        </div>
                                    )}
                                    {currentBird.noiseLevel && (
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-sm flex items-center gap-1"><Volume2 className="w-3 h-3" /> Noise</span>
                                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${currentBird.noiseLevel === 'Very High' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                                                {currentBird.noiseLevel}
                                            </span>
                                        </div>
                                    )}
                                    {currentBird.trainability && (
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 text-sm flex items-center gap-1"><Brain className="w-3 h-3" /> Trainability</span>
                                            <span className="font-bold text-heading">{currentBird.trainability}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Diet & Personality */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm md:col-span-2 flex flex-col justify-center">
                                <div className="mb-6">
                                    <h3 className="font-bold text-olive uppercase text-xs tracking-wider mb-2 flex items-center gap-2"><Utensils className="w-3 h-3" /> Dietary Needs</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        {currentBird.dietInfo || "Requires a balanced diet of pellets, fresh vegetables, and low-sugar fruits. Limit seeds to treats only."}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-olive uppercase text-xs tracking-wider mb-2">Personality</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">{currentBird.personality}</p>
                                </div>
                            </div>

                            {/* Visual Gallery (if available) */}
                            {currentBird.gallery && currentBird.gallery.length > 0 && (
                                <div className="md:col-span-3">
                                    <h3 className="font-bold text-heading mb-4 text-sm">Gallery</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {currentBird.gallery.map((img, idx) => (
                                            <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-gray-50">
                                                <img src={img} alt={`${currentBird.name} ${idx}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Main Shop Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar Filter */}
            <div className={`lg:w-64 flex-shrink-0 ${mobileFiltersOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden lg:block'}`}>
                <div className="lg:hidden flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-heading">{t('filter')}</h2>
                    <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-500"><ChevronDown className="rotate-180" /></button>
                </div>
                
                <div className="space-y-8">
                    {/* Category Filter */}
                    <div>
                        <h3 className="font-bold text-heading mb-4 text-sm uppercase tracking-wider">{t('categories')}</h3>
                        <div className="space-y-1">
                            <button 
                                onClick={() => {setSelectedL1(null); setPriceRange([0, maxProductPrice]);}}
                                className={`block w-full text-left py-1.5 px-3 rounded-lg text-sm transition-colors ${selectedL1 === null ? 'bg-brand-light text-brand font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                All {currentBird.name} Items
                            </button>
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedL1(cat.id === selectedL1 ? null : cat.id)}
                                    className={`block w-full text-left py-1.5 px-3 rounded-lg text-sm transition-colors ${selectedL1 === cat.id ? 'bg-brand-light text-brand font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Filters - Only show if content exists to filter */}
                    {hasProductsForCategory && (
                    <>
                        {/* Price Slider */}
                        <div>
                            <h3 className="font-bold text-heading mb-4 text-sm uppercase tracking-wider">{t('priceRange')}</h3>
                            <div className="relative h-12 mb-4">
                            <div className="absolute top-1/2 left-0 w-full h-1.5 bg-gray-200 rounded-full -translate-y-1/2 overflow-hidden pointer-events-none">
                                <div className="h-full bg-brand absolute" style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}></div>
                            </div>
                            <input type="range" min="0" max={maxProductPrice} value={priceRange[0]} onChange={handleMinChange} className="absolute top-1/2 left-0 w-full -translate-y-1/2 appearance-none bg-transparent pointer-events-auto cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20" style={{ zIndex: priceRange[0] > maxProductPrice - 10 ? 20 : 10 }} />
                            <input type="range" min="0" max={maxProductPrice} value={priceRange[1]} onChange={handleMaxChange} className="absolute top-1/2 left-0 w-full -translate-y-1/2 appearance-none bg-transparent pointer-events-auto cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20" />
                            </div>
                            <div className="flex items-center justify-between text-sm">
                            <div className="border border-gray-200 rounded px-2 py-1 bg-white text-navy font-bold w-16 text-center">${priceRange[0]}</div>
                            <span className="text-gray-400">-</span>
                            <div className="border border-gray-200 rounded px-2 py-1 bg-white text-navy font-bold w-16 text-center">${priceRange[1]}</div>
                            </div>
                        </div>

                        {/* Tags Filter */}
                        {allTags.length > 0 && (
                            <div>
                                <h3 className="font-bold text-heading mb-4 text-sm uppercase tracking-wider">{t('features')}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {allTags.map(tag => (
                                        <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`text-xs px-2.5 py-1 rounded-full border transition-all ${selectedTags.includes(tag) ? 'bg-navy text-white border-navy' : 'bg-white text-gray-600 border-gray-200 hover:border-navy'}`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                    )}
                </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-heading">
                            {selectedL1 ? categories.find(c => c.id === selectedL1)?.name : t('allProducts')}
                        </h2>
                        {hasProductsForCategory && (
                           <p className="text-sm text-gray-500 mt-1">{t('showing')} {filteredProducts.length} {t('items')}</p>
                        )}
                    </div>
                    {hasProductsForCategory && (
                        <button 
                        className="lg:hidden flex items-center justify-center gap-2 text-sm font-bold text-navy bg-white border border-gray-200 px-4 py-2 rounded-xl shadow-sm hover:bg-gray-50"
                        onClick={() => setMobileFiltersOpen(true)}
                        >
                        <Filter className="w-4 h-4" /> {t('filter')}
                        </button>
                    )}
                </div>

                {!hasProductsForCategory ? (
                    /* --- EMPTY STATE: COMING SOON --- */
                    <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-dashed border-gray-200 animate-in fade-in duration-300">
                        <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mb-6">
                            <PackageOpen className="w-10 h-10 text-olive" />
                        </div>
                        <h2 className="text-2xl font-bold text-navy mb-2">{t('comingSoon')}</h2>
                        <p className="text-gray-500 max-w-md mx-auto mb-1">
                            {t('restockingMsg')}
                        </p>
                        <p className="text-sm font-medium text-olive mb-8">
                            {t('stayTuned')}
                        </p>
                        <button 
                            onClick={() => setSelectedL1(null)} 
                            className="text-brand font-bold hover:underline"
                        >
                            View All {currentBird.name} Items
                        </button>
                    </div>
                ) : filteredProducts.length > 0 ? (
                    // UPDATED: High density grid for mobile (grid-cols-2)
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 animate-in fade-in duration-500">
                      {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                ) : (
                    /* --- EMPTY STATE: NO MATCHES (Filters) --- */
                    <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className="inline-block p-4 bg-gray-50 rounded-full mb-4 text-gray-400">
                            <SlidersHorizontal className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-bold text-heading mb-2">{t('noMatches')}</h3>
                        <p className="text-gray-500 mb-6">{t('noMatchesSub')}</p>
                        <button onClick={() => {setPriceRange([0, maxProductPrice]); setSelectedTags([])}} className="text-brand font-bold hover:underline">{t('clearFilters')}</button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default SpeciesPage;
