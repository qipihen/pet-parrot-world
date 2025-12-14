import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Product Details - Pet Parrot World',
    description: 'View product details',
};

export default function ProductDetailPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-heading mb-8">Product Details</h1>
                <p className="text-body">This page is under construction. Product detail pages coming soon.</p>
            </div>
        </div>
    );
}
