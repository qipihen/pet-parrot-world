'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'zh';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations = {
    en: {
        comingSoon: 'Coming Soon',
        restocking: 'Restocking',
        stayTuned: 'Stocking up, please stay tuned.',
        restockingMsg: 'We are currently restocking our collection.',
        noMatches: 'No products match your filters',
        noMatchesSub: 'Try adjusting your price range or clearing some filters.',
        clearFilters: 'Clear All Filters',
        filter: 'Filter',
        sort: 'Sort',
        shop: 'Shop',
        home: 'Home',
        viewDetails: 'View Details',
        sold: 'sold',
        showing: 'Showing',
        results: 'results',
        items: 'items',
        allProducts: 'All Products',
        categories: 'Categories',
        priceRange: 'Price Range',
        features: 'Features',
        birdSpecies: 'Bird Species',
        continueShopping: 'Continue Shopping',
        account: 'Account',
        cart: 'Cart',
        searchPlaceholder: 'Search for pellets, toys...'
    },
    zh: {
        comingSoon: '即将上架',
        restocking: '补货中',
        stayTuned: '上架中，敬请期待',
        restockingMsg: '我们正在为您准备该系列产品，敬请期待。',
        noMatches: '没有找到匹配的产品',
        noMatchesSub: '尝试调整价格范围或清除筛选条件。',
        clearFilters: '清除所有筛选',
        filter: '筛选',
        sort: '排序',
        shop: '商店',
        home: '首页',
        viewDetails: '查看详情',
        sold: '已售',
        showing: '显示',
        results: '个结果',
        items: '件商品',
        allProducts: '所有产品',
        categories: '分类',
        priceRange: '价格范围',
        features: '产品特性',
        birdSpecies: '鸟类品种',
        continueShopping: '继续购物',
        account: '账户',
        cart: '购物车',
        searchPlaceholder: '搜索鹦鹉主粮、玩具...'
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children?: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('en');

    const t = (key: string) => {
        // @ts-ignore
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
    return context;
};
