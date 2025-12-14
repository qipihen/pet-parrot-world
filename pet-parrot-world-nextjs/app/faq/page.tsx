import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FAQ - Pet Parrot World',
    description: 'Frequently asked questions',
};

export default function FAQPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-heading mb-8">Frequently Asked Questions</h1>
                <p className="text-body">This page is under construction.</p>
            </div>
        </div>
    );
}
