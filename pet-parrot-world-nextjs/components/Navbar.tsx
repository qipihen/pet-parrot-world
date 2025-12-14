'use client'

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, Search, ShoppingCart, User, ChevronDown, X, Truck, ShieldCheck, Instagram, Globe } from 'lucide-react';
import { categories, birdSpecies } from '../lib/data';
import { useLanguage } from '../lib/context';

const TikTokIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const Navbar = () => {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
    const [mobileSpeciesOpen, setMobileSpeciesOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const { language, setLanguage, t } = useLanguage();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSpeciesClick = (speciesId: string) => {
        setActiveMenu(null);
        setIsMobileMenuOpen(false);
        router.push(`/by-bird/${speciesId}`);
    };

    const handleCategoryClick = (slug: string) => {
        setActiveMenu(null);
        setIsMobileMenuOpen(false);
        router.push(`/shop/${slug}`);
    };

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'zh' : 'en');
    };

    return (
        <div className="w-full z-50 font-sans">
            {/* Top Bar - Brand Green */}
            <div className="bg-brand text-brand-text/90 text-[11px] font-medium py-2 px-4 tracking-wide border-b border-brand-hover">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
                    <div className="flex items-center gap-4 text-center sm:text-left">
                        <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5 text-olive" /> Free Shipping over $59</span>
                        <span className="hidden sm:inline text-white/20">|</span>
                        <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-olive" /> 100% Vet-Approved</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-4 text-white/80">
                            <Link href="/blog" className="hover:text-olive transition-colors">Blog</Link>
                            <Link href="/faq" className="hover:text-olive transition-colors">FAQ</Link>
                            <Link href="/about" className="hover:text-olive transition-colors">About Us</Link>
                        </div>
                        <div className="hidden md:block w-px h-3 bg-white/20"></div>

                        {/* Language Switcher */}
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-1 text-white hover:text-olive transition-colors"
                        >
                            <Globe className="w-3.5 h-3.5" />
                            <span>{language === 'en' ? 'EN' : '中文'}</span>
                        </button>

                        <div className="hidden md:block w-px h-3 bg-white/20"></div>
                        <div className="flex items-center gap-3">
                            <a href="#" className="hover:text-olive transition-colors" aria-label="TikTok">
                                <TikTokIcon className="w-3.5 h-3.5" />
                            </a>
                            <a href="#" className="hover:text-olive transition-colors" aria-label="Instagram">
                                <Instagram className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <nav
                className={`sticky top-0 w-full z-40 transition-all duration-300 border-b ${isScrolled
                        ? 'bg-white/95 backdrop-blur-xl border-gray-100 shadow-sm py-2'
                        : 'bg-white border-transparent py-4'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">

                        <div className="flex items-center gap-4 lg:gap-8">
                            <button
                                className="p-2 -ml-2 text-heading hover:bg-gray-100 rounded-full lg:hidden transition-colors"
                                onClick={() => setIsMobileMenuOpen(true)}
                            >
                                <Menu className="h-6 w-6" />
                            </button>

                            <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setActiveMenu(null)}>
                                <img
                                    src="https://petparrotworld.com/wp-content/uploads/2025/12/cropped-cropped-pet-parrot-world-site-logo.png"
                                    alt="Pet Parrot World Logo"
                                    className="h-12 w-auto object-contain"
                                />
                            </Link>
                        </div>

                        <div className="hidden lg:flex items-center flex-1 ml-8 mr-8 gap-6">
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <div
                                    className="relative group"
                                    onMouseEnter={() => setActiveMenu('category')}
                                    onMouseLeave={() => setActiveMenu(null)}
                                >
                                    <button className={`flex items-center px-4 py-2 text-sm font-bold rounded-full transition-all ${activeMenu === 'category' ? 'bg-brand-light text-brand' : 'text-body hover:text-brand hover:bg-brand-light/50'}`}>
                                        Shop by Category <ChevronDown className={`ml-1.5 h-3.5 w-3.5 transition-transform duration-200 ${activeMenu === 'category' ? 'rotate-180' : ''}`} />
                                    </button>

                                    {activeMenu === 'category' && (
                                        <div className="absolute top-full -left-4 pt-4 w-[900px] animate-in fade-in slide-in-from-top-1 duration-200 z-50">
                                            <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl overflow-hidden grid grid-cols-12">
                                                <div className="col-span-3 bg-brand-light p-8 flex flex-col justify-between border-r border-gray-100">
                                                    <div>
                                                        <h3 className="font-bold text-heading text-lg mb-2">New Arrivals</h3>
                                                        <p className="text-body text-sm mb-6 leading-relaxed">Discover the latest in vet-approved foraging tech.</p>
                                                    </div>
                                                    <button onClick={() => handleCategoryClick('all')} className="text-sm font-bold text-brand hover:text-brand-hover flex items-center gap-1">
                                                        View All <span aria-hidden="true">&rarr;</span>
                                                    </button>
                                                </div>
                                                <div className="col-span-9 p-8 grid grid-cols-3 gap-y-8 gap-x-6">
                                                    {categories.map((cat) => (
                                                        <div key={cat.id} className="space-y-3">
                                                            <div
                                                                onClick={() => handleCategoryClick(cat.slug)}
                                                                className="font-bold text-heading hover:text-brand cursor-pointer flex items-center gap-3 group/item"
                                                            >
                                                                <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 group-hover/item:border-brand transition-colors">
                                                                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                                                                </div>
                                                                <span className="text-sm">{cat.name}</span>
                                                            </div>
                                                            <ul className="space-y-1.5 pl-11">
                                                                {cat.subcategories.map(sub => (
                                                                    <li key={sub.id}>
                                                                        <button
                                                                            onClick={() => handleCategoryClick(`${cat.slug}/${sub.slug}`)}
                                                                            className="text-xs font-medium text-body hover:text-brand hover:translate-x-1 transition-all block w-full text-left"
                                                                        >
                                                                            {sub.name}
                                                                        </button>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div
                                    className="relative group"
                                    onMouseEnter={() => setActiveMenu('bird')}
                                    onMouseLeave={() => setActiveMenu(null)}
                                >
                                    <button className={`flex items-center px-4 py-2 text-sm font-bold rounded-full transition-all ${activeMenu === 'bird' ? 'bg-brand-light text-brand' : 'text-body hover:text-brand hover:bg-brand-light/50'}`}>
                                        Shop by Bird <ChevronDown className={`ml-1.5 h-3.5 w-3.5 transition-transform duration-200 ${activeMenu === 'bird' ? 'rotate-180' : ''}`} />
                                    </button>

                                    {activeMenu === 'bird' && (
                                        <div className="absolute top-full -left-12 pt-4 w-[700px] animate-in fade-in slide-in-from-top-1 duration-200 z-50">
                                            <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl overflow-hidden p-8 grid grid-cols-3 gap-8">
                                                {(['Large', 'Medium', 'Small'] as const).map(size => (
                                                    <div key={size} className="space-y-4">
                                                        <h3 className="font-bold text-heading border-b border-gray-100 pb-2 text-sm uppercase tracking-wider">{size} Parrots</h3>
                                                        <ul className="space-y-2">
                                                            {birdSpecies.filter(b => b.size === size).map(bird => (
                                                                <li key={bird.id}>
                                                                    <button
                                                                        onClick={() => handleSpeciesClick(bird.id)}
                                                                        className="flex items-center gap-3 text-sm text-body hover:text-brand w-full p-2 rounded-lg hover:bg-brand-light transition-colors group"
                                                                    >
                                                                        <img src={bird.image} alt={bird.name} className="w-8 h-8 rounded-full object-cover border border-gray-100 group-hover:border-brand shadow-sm" />
                                                                        <span className="font-medium">{bird.name}</span>
                                                                    </button>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex-1 max-w-md relative group ml-auto">
                                <input
                                    type="text"
                                    placeholder={t('searchPlaceholder')}
                                    className="w-full bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand focus:ring-4 focus:ring-brand-light rounded-full py-2.5 pl-11 pr-4 text-sm transition-all duration-300 placeholder:text-gray-400 font-medium"
                                />
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brand transition-colors" />
                            </div>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4">
                            <button className="lg:hidden text-body hover:bg-gray-100 p-2 rounded-full transition-colors">
                                <Search className="w-5 h-5" />
                            </button>

                            <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-bold text-body hover:bg-brand-light rounded-full transition-colors">
                                <User className="w-4 h-4" />
                                <span>{t('account')}</span>
                            </button>

                            <button className="relative flex items-center gap-2 px-3 py-2 text-sm font-bold text-olive bg-olive-light hover:bg-olive hover:text-white rounded-full transition-colors group">
                                <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                <span className="hidden sm:inline">{t('cart')}</span>
                                <span className="absolute -top-1 -right-1 sm:top-0.5 sm:right-0.5 sm:relative sm:bg-olive sm:text-white sm:text-[10px] sm:w-5 sm:h-5 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] w-4 h-4 border-2 border-white sm:border-none">
                                    2
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] flex lg:hidden">
                    <div
                        className="fixed inset-0 bg-brand/50 backdrop-blur-sm animate-in fade-in duration-300"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    <div className="relative bg-white w-[85%] max-w-xs h-full shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
                        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white">
                            <div className="flex items-center gap-2">
                                <img
                                    src="https://petparrotworld.com/wp-content/uploads/2025/12/cropped-cropped-pet-parrot-world-site-logo.png"
                                    alt="Pet Parrot World Logo"
                                    className="h-10 w-auto object-contain"
                                />
                            </div>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-400 hover:text-heading transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-6">
                            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                                <span className="font-bold text-heading">Language</span>
                                <button
                                    onClick={toggleLanguage}
                                    className="flex items-center gap-2 text-sm font-bold text-brand bg-brand-light px-3 py-1.5 rounded-full"
                                >
                                    <Globe className="w-4 h-4" />
                                    <span>{language === 'en' ? 'English' : '中文'}</span>
                                </button>
                            </div>

                            <Link href="/" className="block font-bold text-heading text-h4 pb-2 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
                                Home
                            </Link>

                            <div>
                                <button
                                    onClick={() => setMobileCategoryOpen(!mobileCategoryOpen)}
                                    className="flex justify-between items-center w-full font-bold text-heading text-h4 pb-2 border-b border-gray-100"
                                >
                                    Shop by Category
                                    <ChevronDown className={`w-5 h-5 transition-transform ${mobileCategoryOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {mobileCategoryOpen && (
                                    <div className="pl-4 mt-3 space-y-6 animate-in slide-in-from-top-2">
                                        {categories.map(cat => (
                                            <div key={cat.id}>
                                                <div className="font-bold text-olive text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
                                                    {cat.name}
                                                </div>
                                                <ul className="pl-3 space-y-3 border-l-2 border-gray-100">
                                                    {cat.subcategories.map(sub => (
                                                        <li key={sub.id}>
                                                            <button
                                                                onClick={() => handleCategoryClick(`${cat.slug}/${sub.slug}`)}
                                                                className="text-sm font-medium text-body block"
                                                            >
                                                                {sub.name}
                                                            </button>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div>
                                <button
                                    onClick={() => setMobileSpeciesOpen(!mobileSpeciesOpen)}
                                    className="flex justify-between items-center w-full font-bold text-heading text-h4 pb-2 border-b border-gray-100"
                                >
                                    Shop by Bird
                                    <ChevronDown className={`w-5 h-5 transition-transform ${mobileSpeciesOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {mobileSpeciesOpen && (
                                    <div className="pl-4 mt-3 space-y-4 animate-in slide-in-from-top-2">
                                        {(['Large', 'Medium', 'Small'] as const).map(size => (
                                            <div key={size}>
                                                <div className="font-semibold text-gray-400 mb-2 text-xs uppercase tracking-wider">{size}</div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {birdSpecies.filter(b => b.size === size).map(bird => (
                                                        <button
                                                            key={bird.id}
                                                            onClick={() => handleSpeciesClick(bird.id)}
                                                            className="text-sm font-medium text-body bg-white p-2.5 rounded-lg text-center border border-gray-100 hover:border-brand hover:text-brand active:scale-95 transition-all shadow-sm"
                                                        >
                                                            {bird.name}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="pt-4 space-y-4 border-t border-gray-100">
                                <Link href="/blog" className="block text-body font-medium" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
                                <Link href="/faq" className="block text-body font-medium" onClick={() => setIsMobileMenuOpen(false)}>FAQ</Link>
                                <Link href="/about" className="block text-body font-medium" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
                                <div className="flex gap-4 pt-2">
                                    <TikTokIcon className="w-5 h-5 text-gray-400" />
                                    <Instagram className="w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t bg-gray-50">
                            <button className="w-full bg-brand hover:bg-brand-hover text-white font-bold py-3 rounded-xl shadow-lg shadow-brand/20 transition-colors">
                                Sign In / Register
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
