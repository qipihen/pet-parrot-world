
import React, { useMemo, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { categories, products, birdSpecies } from '../../../lib/data';
import ProductCard from '../../../components/ProductCard';
import { Filter, ChevronRight, ChevronDown, Check, SlidersHorizontal, PackageOpen } from 'lucide-react';
import { useSEO } from '../../../lib/hooks';
import { useLanguage } from '../../../lib/context';

const ShopPage = () => {
  // Adapted for React Router params structure defined in App.tsx
  const { slug, subslug } = useParams();
  const [searchParams] = useSearchParams();
  const selectedL3 = searchParams.get('type');
  
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  // Parse Category from URL Params
  const activeL1 = categories.find(c => c.slug === slug);
  const activeL2 = activeL1 && subslug ? activeL1.subcategories.find(c => c.slug === subslug) : null;

  // SEO
  const pageTitle = activeL2 ? activeL2.name : activeL1 ? activeL1.name : 'Shop All Premium Parrot Supplies';
  const pageDesc = activeL1 
    ? `Shop the best ${activeL1.name} for your bird. Organic, safe, and vet-approved.`
    : "Browse our complete collection of organic food, safe toys, and durable cages for parrots of all sizes.";
  
  useSEO({
    title: pageTitle,
    description: pageDesc,
    url: `/shop/${slug || 'all'}`
  });

  // --- Filter States ---
  const [selectedSpecies, setSelectedSpecies] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortOption, setSortOption] = useState('featured'); 

  // --- Price Slider State ---
  const maxProductPrice = Math.ceil(Math.max(...products.map(p => p.price)) || 100);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxProductPrice]);

  // --- Data Logic ---
  
  const categoryProducts = useMemo(() => {
    return products.filter(p => {
      if (activeL1 && p.categoryL1Id !== activeL1.id) return false;
      if (activeL2 && p.categoryL2Id !== activeL2.id) return false;
      if (selectedL3 && p.categoryL3Id !== selectedL3) return false;
      return true;
    });
  }, [activeL1, activeL2, selectedL3]);

  const hasProductsByCategory = categoryProducts.length > 0;

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    categoryProducts.forEach(p => p.tags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    let result = categoryProducts.filter(p => {
      if (selectedSpecies.length > 0) {
        const hasMatch = p.recommendedFor.some(s => selectedSpecies.includes(s));
        if (!hasMatch) return false;
      }
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      if (selectedTags.length > 0) {
        const hasTag = p.tags.some(t => selectedTags.includes(t));
        if (!hasTag) return false;
      }
      return true;
    });

    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [categoryProducts, selectedSpecies, priceRange, selectedTags, sortOption]);

  const toggleSpecies = (id: string) => {
    setSelectedSpecies(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(Number(e.target.value), priceRange[1] - 1);
    setPriceRange([val, priceRange[1]]);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(Number(e.target.value), priceRange[0] + 1);
    setPriceRange([priceRange[0], val]);
  };

  const minPercent = (priceRange[0] / maxProductPrice) * 100;
  const maxPercent = (priceRange[1] / maxProductPrice) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-paper min-h-screen">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-emerald-600 transition-colors">{t('home')}</Link>
        <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
        <Link to="/shop/all" className={`hover:text-emerald-600 transition-colors ${!activeL1 ? 'text-navy font-bold' : ''}`}>{t('shop')}</Link>
        {activeL1 && (
          <>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <Link to={`/shop/${activeL1.slug}`} className={`hover:text-emerald-600 transition-colors ${!activeL2 ? 'text-navy font-bold' : ''}`}>{activeL1.name}</Link>
          </>
        )}
        {activeL2 && (
          <>
            <ChevronRight className="w-4 h-4 mx-2 flex-shrink-0" />
            <span className="font-bold text-navy">{activeL2.name}</span>
          </>
        )}
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className={`lg:w-64 flex-shrink-0 ${mobileFiltersOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden lg:block'}`}>
            <div className="lg:hidden flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-navy">{t('filter')}</h2>
                <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-500"><ChevronDown className="rotate-180" /></button>
            </div>

          <div className="space-y-8">
            
            {/* 1. Categories Navigation */}
            <div>
                <h3 className="font-bold text-emerald-900 mb-4 text-sm uppercase tracking-wider">{t('categories')}</h3>
                <div className="space-y-1">
                    <Link 
                        to="/shop/all" 
                        className={`block py-1.5 px-3 rounded-lg text-sm transition-colors ${!activeL1 ? 'bg-brand-light text-olive font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        {t('allProducts')}
                    </Link>
                    {categories.map(cat => (
                        <div key={cat.id}>
                            <Link 
                                to={`/shop/${cat.slug}`}
                                className={`flex items-center justify-between w-full text-left py-1.5 px-3 rounded-lg text-sm transition-colors ${activeL1?.id === cat.id ? 'bg-brand-light text-olive font-bold' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                {cat.name}
                            </Link>
                            {/* Expand L2s and L3s if active */}
                            {activeL1?.id === cat.id && (
                                <div className="ml-3 mt-1 space-y-1 border-l-2 border-brand-light pl-2">
                                    {cat.subcategories.map(sub => (
                                        <div key={sub.id}>
                                            <Link 
                                                to={`/shop/${cat.slug}/${sub.slug}`}
                                                className={`block py-1 text-xs transition-colors ${activeL2?.id === sub.id ? 'text-brand font-bold' : 'text-gray-500 hover:text-olive'}`}
                                            >
                                                {sub.name}
                                            </Link>
                                            
                                            {/* Render L3 Subcategories if they exist */}
                                            {activeL2?.id === sub.id && sub.subcategories.length > 0 && (
                                              <div className="ml-2 pl-2 border-l border-gray-200 mt-1 space-y-1">
                                                {sub.subcategories.map(l3 => (
                                                  <button
                                                    key={l3.id}
                                                    onClick={() => navigate(`?type=${l3.id}`)}
                                                    className={`block text-left w-full py-0.5 text-[11px] transition-colors ${selectedL3 === l3.id ? 'text-olive font-bold' : 'text-gray-400 hover:text-brand'}`}
                                                  >
                                                    {l3.name}
                                                  </button>
                                                ))}
                                              </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Only show filters if there are products to filter */}
            {hasProductsByCategory && (
                <>
                {/* 2. Price Range Slider */}
                <div>
                    <h3 className="font-bold text-emerald-900 mb-4 text-sm uppercase tracking-wider">{t('priceRange')}</h3>
                    <div className="relative h-12 mb-4">
                    {/* Track Background */}
                    <div className="absolute top-1/2 left-0 w-full h-1.5 bg-gray-200 rounded-full -translate-y-1/2 overflow-hidden pointer-events-none">
                        <div 
                            className="h-full bg-brand"
                            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%`, position: 'absolute' }}
                        ></div>
                    </div>

                    {/* Range Inputs */}
                    <input 
                        type="range"
                        min="0"
                        max={maxProductPrice}
                        value={priceRange[0]}
                        onChange={handleMinChange}
                        className="absolute top-1/2 left-0 w-full -translate-y-1/2 appearance-none bg-transparent pointer-events-auto cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-600 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
                        style={{ zIndex: priceRange[0] > maxProductPrice - 10 ? 20 : 10 }}
                    />
                    <input 
                        type="range"
                        min="0"
                        max={maxProductPrice}
                        value={priceRange[1]}
                        onChange={handleMaxChange}
                        className="absolute top-1/2 left-0 w-full -translate-y-1/2 appearance-none bg-transparent pointer-events-auto cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-600 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-20"
                    />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                    <div className="border border-gray-200 rounded px-2 py-1 bg-white text-navy font-bold w-16 text-center">
                        ${priceRange[0]}
                    </div>
                    <span className="text-gray-400">-</span>
                    <div className="border border-gray-200 rounded px-2 py-1 bg-white text-navy font-bold w-16 text-center">
                        ${priceRange[1]}
                    </div>
                    </div>
                </div>

                {/* 3. Species Filter */}
                <div>
                <h3 className="font-bold text-emerald-900 mb-4 text-sm uppercase tracking-wider">{t('birdSpecies')}</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                    {birdSpecies.map(bird => (
                    <label key={bird.id} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${selectedSpecies.includes(bird.id) ? 'bg-brand border-brand' : 'bg-white border-gray-300 group-hover:border-brand'}`}>
                        {selectedSpecies.includes(bird.id) && <Check className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={selectedSpecies.includes(bird.id)}
                        onChange={() => toggleSpecies(bird.id)}
                        />
                        <span className="text-gray-600 text-sm group-hover:text-navy transition-colors">{bird.name}</span>
                    </label>
                    ))}
                </div>
                </div>

                {/* 4. Tags Filter */}
                {allTags.length > 0 && (
                    <div>
                        <h3 className="font-bold text-emerald-900 mb-4 text-sm uppercase tracking-wider">{t('features')}</h3>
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

        {/* Main Content */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-navy">
                {activeL2 ? activeL2.name : activeL1 ? activeL1.name : t('allProducts')}
                </h1>
                {hasProductsByCategory && (
                    <p className="text-gray-500 text-sm mt-1">{t('showing')} {filteredProducts.length} {t('results')}</p>
                )}
            </div>
            
            {hasProductsByCategory && (
                <div className="flex gap-3 w-full sm:w-auto">
                    <button 
                    className="lg:hidden flex-1 flex items-center justify-center gap-2 text-sm font-bold text-navy bg-white border border-gray-200 px-4 py-3 rounded-xl shadow-sm hover:bg-gray-50"
                    onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                    >
                    <Filter className="w-4 h-4" /> {t('filter')}
                    </button>

                    {/* Sort Dropdown */}
                    <div className="relative flex-1 sm:w-48 group z-20">
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
                            <ChevronDown className="w-4 h-4" />
                        </div>
                        <select 
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="w-full appearance-none bg-white border border-gray-200 text-navy text-sm font-bold py-3 pl-4 pr-10 rounded-xl focus:outline-none focus:border-brand shadow-sm cursor-pointer hover:bg-gray-50"
                        >
                            <option value="featured">{t('sort')}: Featured</option>
                            <option value="price-asc">{t('sort')}: Price Low to High</option>
                            <option value="price-desc">{t('sort')}: Price High to Low</option>
                            <option value="rating">{t('sort')}: Top Rated</option>
                        </select>
                    </div>
                </div>
            )}
          </div>

          {!hasProductsByCategory ? (
              /* --- EMPTY STATE: COMING SOON --- */
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-dashed border-gray-200">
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
                    onClick={() => navigate('/shop/all')} 
                    className="bg-brand text-white px-8 py-3 rounded-full font-bold hover:bg-brand-hover transition-colors shadow-lg shadow-brand/20"
                >
                    {t('continueShopping')}
                </button>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 animate-in fade-in duration-500">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="inline-block p-4 bg-gray-50 rounded-full mb-4 text-gray-400">
                  <SlidersHorizontal className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-navy mb-2">{t('noMatches')}</h3>
              <p className="text-gray-500 mb-6">{t('noMatchesSub')}</p>
              <button 
                onClick={() => {setSelectedSpecies([]); setPriceRange([0, maxProductPrice]); setSelectedTags([])}} 
                className="text-brand font-bold hover:underline"
              >
                {t('clearFilters')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
