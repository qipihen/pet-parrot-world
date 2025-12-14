
import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../lib/data';
import { ArrowRight, User, Calendar } from 'lucide-react';
import { useSEO } from '../../lib/hooks';

const BlogPage = () => {
  useSEO({
    title: 'Parrot Care Blog',
    description: 'Expert advice on parrot nutrition, behavior, training, and health from avian veterinarians.',
    url: '/blog'
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Blog Hero */}
      <div className="bg-emerald-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-3 block">The Parrot Perch</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-navy mb-6">Expert Advice for a Happy Flock</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            From nutrition hacks to behavioral training, explore our library of vet-approved guides.
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post) => (
            <Link 
              to={`/blog/${post.id}`} 
              key={post.id}
              className="group flex flex-col h-full"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-2xl mb-6 shadow-sm">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 uppercase tracking-wide font-bold">
                  <span className="text-emerald-600">{post.category}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                
                <h2 className="text-2xl font-bold text-navy mb-3 group-hover:text-emerald-700 transition-colors leading-tight">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed flex-grow">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center text-emerald-600 font-bold text-sm mt-auto group/btn">
                  Read Article <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
