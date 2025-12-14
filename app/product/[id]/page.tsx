
import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { products } from '../../../lib/data';
import { Star, Truck, ShieldCheck, Heart, Minus, Plus, ChevronDown, Tag, ChevronRight, CheckCircle2, AlertCircle, Leaf } from 'lucide-react';
import ProductCard from '../../../components/ProductCard';
import { useSEO } from '../../../lib/hooks';

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'shipping'>('description');

  const productSchema = product ? {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "Pet Parrot World"
    },
    "sku": product.id,
    "offers": {
      "@type": "Offer",
      "url": `https://petparrotworld.com/product/${product.id}`,
      "priceCurrency": "USD",
      "price": product.price,
      "availability": product.stock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviews
    }
  } : undefined;

  useSEO({
    title: product ? product.name : 'Product Not Found',
    description: product ? product.description || `Buy ${product.name} at Pet Parrot World.` : '',
    image: product?.image,
    url: `/product/${id}`,
    schema: productSchema // Inject JSON-LD
  });

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(p => p.id !== product.id) 
      .map(p => {
        let score = 0;
        if (p.categoryL2Id === product.categoryL2Id) score += 10;
        else if (p.categoryL1Id === product.categoryL1Id) score += 5;
        
        const commonSpecies = p.recommendedFor.filter(s => product.recommendedFor.includes(s));
        score += commonSpecies.length * 2;

        const priceDiff = Math.abs(p.price - product.price);
        if (priceDiff < product.price * 0.5) score += 3;

        return { ...p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4); 
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-paper">
        <h2 className="text-3xl font-bold text-navy mb-4">Product Not Found</h2>
        <Link to="/shop/all" className="bg-brand text-navy font-bold px-6 py-3 rounded-full hover:bg-brand-hover transition-colors">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-paper min-h-screen">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8 flex flex-wrap items-center gap-2">
        <Link to="/" className="hover:text-brand transition-colors">Home</Link> / 
        <Link to="/shop/all" className="hover:text-brand transition-colors">Shop</Link> / 
        <Link to={`/shop/${product.categoryL1Id}`} className="hover:text-brand transition-colors capitalize">{product.categoryL1Id.replace('-', ' ')}</Link> /
        <span className="text-navy font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Left: Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm relative group">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            
            {/* Value Prop Overlay */}
            <div className="absolute bottom-6 left-6 flex gap-2">
                {product.tags.includes('Organic') && (
                    <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold text-olive border border-olive/20 shadow-sm flex items-center gap-1">
                        <Leaf className="w-3.5 h-3.5" /> Certified Organic
                    </div>
                )}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
             {/* Mock thumbnails */}
             {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square bg-white rounded-xl overflow-hidden border border-gray-100 cursor-pointer hover:border-brand opacity-70 hover:opacity-100 transition-all">
                   <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
             ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
               {product.tags.map(tag => (
                 <span key={tag} className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 bg-brand-light text-olive rounded-full border border-brand/20">
                    <Tag className="w-3 h-3" /> {tag}
                 </span>
               ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-navy mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4">
               <div className="flex text-brand">
                 {[1,2,3,4,5].map(i => <Star key={i} className={`w-5 h-5 ${i <= Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />)}
               </div>
               <a href="#reviews" className="text-sm text-gray-500 font-medium underline decoration-gray-300 underline-offset-4 hover:text-brand">{product.reviews} verified reviews</a>
            </div>
          </div>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed font-light">
            {product.description || "Premium quality avian supplies designed for the health and happiness of your parrot."}
          </p>

          <div className="flex items-baseline gap-4 mb-8">
             <span className="text-4xl font-extrabold text-navy">${product.price}</span>
             {product.stock ? (
                 <span className="text-sm bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                 </span>
             ) : (
                 <span className="text-sm bg-red-100 text-red-800 px-3 py-1 rounded-full font-bold">Out of Stock</span>
             )}
          </div>

          {/* Safety & Quality Assurance Block (High Trust Factor) */}
          <div className="bg-brand-light/30 border border-brand/10 rounded-xl p-5 mb-8">
            <h4 className="font-bold text-navy text-sm mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-olive" /> Avian Safety Guarantee
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
                <li className="text-xs text-gray-600 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand/60" /> Heavy Metal Tested
                </li>
                <li className="text-xs text-gray-600 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand/60" /> Bird-Safe Dyes
                </li>
                <li className="text-xs text-gray-600 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand/60" /> No Zinc/Lead
                </li>
                 <li className="text-xs text-gray-600 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand/60" /> Vet Approved Design
                </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
             <div className="flex items-center border-2 border-gray-100 rounded-full w-max bg-white">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 text-gray-400 hover:text-navy transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-navy">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 text-gray-400 hover:text-navy transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
             </div>
             <button className="flex-1 bg-navy hover:bg-navy-light text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-navy/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
               Add to Cart
             </button>
             <button className="p-4 border-2 border-gray-100 rounded-full hover:bg-red-50 hover:border-red-100 hover:text-red-500 text-gray-400 transition-all">
               <Heart className="w-6 h-6" />
             </button>
          </div>

          {/* Accordion Tabs */}
          <div className="border-t border-gray-200">
             <div className="border-b border-gray-200">
                <button 
                  onClick={() => setActiveTab(activeTab === 'description' ? 'description' : 'description')} 
                  className="w-full py-5 flex justify-between items-center font-bold text-navy text-lg hover:text-brand transition-colors"
                >
                  Details & Description
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeTab === 'description' ? 'rotate-180' : ''}`} />
                </button>
                {activeTab === 'description' && (
                  <div className="pb-6 text-gray-600 leading-relaxed animate-in slide-in-from-top-2">
                    {product.details || product.description}
                  </div>
                )}
             </div>
             <div className="border-b border-gray-200">
                <button 
                  onClick={() => setActiveTab(activeTab === 'ingredients' ? 'description' : 'ingredients')} 
                  className="w-full py-5 flex justify-between items-center font-bold text-navy text-lg hover:text-brand transition-colors"
                >
                  Ingredients / Materials
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeTab === 'ingredients' ? 'rotate-180' : ''}`} />
                </button>
                {activeTab === 'ingredients' && (
                  <div className="pb-6 text-gray-600 leading-relaxed animate-in slide-in-from-top-2">
                    {product.ingredients || "N/A"}
                  </div>
                )}
             </div>
             <div className="border-b border-gray-200">
                <button 
                  onClick={() => setActiveTab(activeTab === 'shipping' ? 'description' : 'shipping')} 
                  className="w-full py-5 flex justify-between items-center font-bold text-navy text-lg hover:text-brand transition-colors"
                >
                  Shipping & Returns
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeTab === 'shipping' ? 'rotate-180' : ''}`} />
                </button>
                {activeTab === 'shipping' && (
                  <div className="pb-6 text-gray-600 leading-relaxed animate-in slide-in-from-top-2">
                    <p>We ship all orders within 24 hours. Returns are accepted within 30 days of delivery for unopened items.</p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
      
      {/* Real Reviews Mockup (Social Proof) */}
      <div id="reviews" className="mb-20 bg-white rounded-2xl border border-gray-100 p-8 sm:p-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div>
                <h3 className="text-2xl font-extrabold text-navy">Customer Reviews</h3>
                <div className="flex items-center gap-2 mt-2">
                     <div className="flex text-brand">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                    </div>
                    <span className="font-bold text-navy">{product.rating} out of 5</span>
                    <span className="text-gray-400">({product.reviews} ratings)</span>
                </div>
            </div>
            <button className="bg-white border border-gray-200 text-navy font-bold px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Write a Review
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-brand/20 text-brand font-bold flex items-center justify-center">S</div>
                    <div>
                        <div className="font-bold text-navy">Sarah M.</div>
                        <div className="text-xs text-gray-500">Verified Buyer • Macaw Owner</div>
                    </div>
                     <div className="flex text-brand ml-auto">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">"My Blue & Gold usually destroys toys in minutes. This one has lasted 3 weeks! The wood is clearly high quality and I love knowing it's safe."</p>
            </div>
             <div className="bg-gray-50 p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-brand/20 text-brand font-bold flex items-center justify-center">J</div>
                    <div>
                        <div className="font-bold text-navy">James P.</div>
                        <div className="text-xs text-gray-500">Verified Buyer • African Grey Owner</div>
                    </div>
                     <div className="flex text-brand ml-auto">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">"Excellent quality. The shipping was fast and the packaging was eco-friendly. My Grey loves figuring out the puzzle."</p>
            </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-gray-200 pt-16">
           <div className="flex justify-between items-end mb-8">
              <div>
                  <h2 className="text-3xl font-extrabold text-navy">Similar Products</h2>
                  <p className="text-gray-500 mt-2">Based on species, category, and price.</p>
              </div>
              <Link to={`/shop/${product.categoryL1Id}`} className="text-brand font-bold hover:underline flex items-center">View More <ChevronRight className="w-4 h-4" /></Link>
           </div>
           <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map(p => (
                 <ProductCard key={p.id} product={p} />
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
