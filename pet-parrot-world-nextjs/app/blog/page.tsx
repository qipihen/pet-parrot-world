import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Blog - Pet Parrot World',
    description: 'Expert care guides and parrot care tips',
};

export default function BlogPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-heading mb-8">Expert Care Guides</h1>
                <p className="text-body">This page is under construction. Blog pages coming soon.</p>
            </div>
        </div>
    );
}
