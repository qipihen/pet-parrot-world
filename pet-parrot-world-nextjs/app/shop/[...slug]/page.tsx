import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Shop - Pet Parrot World',
    description: 'Browse our collection of premium parrot supplies',
};

export default function ShopAllPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-heading mb-8">Shop All Products</h1>
                <p className="text-body">This page is under construction. Dynamic shop pages coming soon.</p>
            </div>
        </div>
    );
}
