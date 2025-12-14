import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Shop by Bird - Pet Parrot World',
    description: 'Products tailored for your bird species',
};

export default function BirdSpeciesPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-heading mb-8">Shop by Bird Species</h1>
                <p className="text-body">This page is under construction. Species-specific pages coming soon.</p>
            </div>
        </div>
    );
}
