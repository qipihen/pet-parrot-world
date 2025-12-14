
'use client';

import React from 'react';
import { ShieldCheck, Heart, Leaf, Users } from 'lucide-react';
import { heroImage } from '../../lib/data';
import { useSEO } from '../../lib/hooks';

const AboutPage = () => {
  useSEO({
    title: 'About Us',
    description: 'Learn about Pet Parrot World\'s mission to improve avian care standards through organic nutrition and safe toys.',
    url: '/about'
  });

  return (
    <div className="min-h-screen bg-white">
       {/* Hero with Improved Contrast */}
       <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
             <img src={heroImage} className="w-full h-full object-cover" alt="Background" />
             <div className="absolute inset-0 bg-navy/70 mix-blend-multiply"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
             <span className="text-olive font-bold tracking-widest uppercase text-sm mb-4 block animate-fade-in-up">Our Mission</span>
             <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-white drop-shadow-lg animate-fade-in-up" style={{animationDelay: '0.1s'}}>
               For the Love of Feathers
             </h1>
             <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                We are building the standard of care that every parrot deserves.
             </p>
          </div>
       </div>

       {/* Story Section */}
       <div className="max-w-3xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-heading text-center mb-8">Our Story</h2>
          <div className="prose prose-lg text-gray-600 mx-auto text-center leading-relaxed">
            <p className="mb-6">
              Pet Parrot World began when our founder, a lifelong avian enthusiast, couldn't find a toy that lasted more than 5 minutes for his Macaw. The market was flooded with cheap, unsafe plastics and pesticide-laden seeds.
            </p>
            <p>
              We decided to change that. Partnering with avian veterinarians and sustainable wood harvesters, we curated a collection where safety meets durability. Every product on our shelf is tested by our own flock before it reaches yours.
            </p>
          </div>
       </div>
       
       {/* Values Grid */}
       <div className="bg-brand-light/30 py-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="text-center px-4">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 text-olive">
                     <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-heading mb-3">Safety Obsessed</h3>
                  <p className="text-body">We test for heavy metals, dyes, and loose parts. If we wouldn't give it to our birds, we won't sell it to yours.</p>
               </div>
               <div className="text-center px-4">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 text-olive">
                     <Leaf className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-heading mb-3">Sustainability</h3>
                  <p className="text-body">Our toys are made from fast-growing softwoods and renewable resources to protect wild habitats.</p>
               </div>
               <div className="text-center px-4">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 text-olive">
                     <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-heading mb-3">Community First</h3>
                  <p className="text-body">We donate 5% of profits to parrot rescue organizations and conservation projects globally.</p>
               </div>
            </div>
         </div>
       </div>
    </div>
  );
};

export default AboutPage;
