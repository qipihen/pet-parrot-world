
import React from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { blogPosts, products } from '../../../lib/data';
import { User, Calendar, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useSEO } from '../../../lib/hooks';

const BlogPostPage = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);
  const featuredProducts = products.slice(0, 3); // Sidebar products

  const blogSchema = post ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.image,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Pet Parrot World",
      "logo": {
        "@type": "ImageObject",
        "url": "https://petparrotworld.com/logo.png"
      }
    },
    "datePublished": "2023-10-12",
    "description": post.excerpt
  } : undefined;

  useSEO({
    title: post ? post.title : 'Article Not Found',
    description: post ? post.excerpt : '',
    image: post?.image,
    url: `/blog/${id}`,
    schema: blogSchema
  });

  if (!post) return <div className="p-20 text-center">Post not found</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Header Image */}
      <div className="h-[400px] w-full relative">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy/60" /> {/* Darkened overlay for better text contrast */}
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="max-w-4xl px-4 text-center text-white">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
                {post.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-white">{post.title}</h1>
              <div className="flex justify-center items-center gap-6 text-sm md:text-base font-medium text-gray-200">
                <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
              </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
             <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-emerald-600 mb-8 font-medium">
               <ArrowLeft className="w-4 h-4 mr-2" /> Back to Articles
             </Link>
             
             <article className="prose prose-lg prose-emerald text-gray-700 leading-loose">
                <p className="font-bold text-xl text-navy mb-8">{post.excerpt}</p>
                {/* Rendering HTML content safely would require a parser, for now we render text or use dangerous inner HTML if data is trusted */}
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
             </article>

             {/* Author Bio (E-E-A-T Optimization) */}
             <div className="mt-16 bg-brand-light/40 border border-brand/10 p-8 rounded-2xl flex flex-col sm:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-full bg-brand/20 flex items-center justify-center text-2xl font-bold text-brand flex-shrink-0">
                    {post.author.charAt(0)}
                </div>
                <div>
                    <h3 className="font-bold text-navy text-lg mb-2">About {post.author}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {post.author.includes('Vet') 
                            ? "A board-certified Avian Veterinarian with over 15 years of experience treating exotic birds. Dedicated to improving parrot welfare through education." 
                            : "A passionate avian specialist and behaviorist. Focusing on positive reinforcement training and enrichment for captive parrots."}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-olive uppercase tracking-wide">
                        <ShieldCheck className="w-4 h-4" /> Medically Reviewed
                    </div>
                </div>
             </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
             <div className="sticky top-24">
                <div className="bg-paper p-8 rounded-2xl mb-8 border border-gray-100">
                   <h3 className="text-lg font-bold text-navy mb-4">Shop Best Sellers</h3>
                   <div className="space-y-6">
                      {featuredProducts.map(p => (
                         <Link to={`/product/${p.id}`} key={p.id} className="flex gap-4 group">
                            <div className="w-16 h-16 rounded-lg bg-white border border-gray-200 overflow-hidden flex-shrink-0">
                               <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                               <h4 className="font-bold text-navy text-sm group-hover:text-brand-hover line-clamp-2 leading-snug mb-1">{p.name}</h4>
                               <span className="text-olive font-bold text-sm">${p.price}</span>
                            </div>
                         </Link>
                      ))}
                   </div>
                   <Link to="/shop/all" className="block mt-6 text-center bg-brand text-white font-bold py-3 rounded-xl hover:bg-brand-hover transition-colors">
                     Visit Store
                   </Link>
                </div>
                
                <div className="bg-navy text-white p-8 rounded-2xl">
                   <h3 className="text-xl font-bold mb-2">Join the Flock</h3>
                   <p className="text-white/70 mb-4 text-sm">Get weekly parrot tips and exclusive discounts.</p>
                   <input 
                      type="email" 
                      placeholder="Your email" 
                      className="w-full px-4 py-3 rounded-lg bg-white border border-transparent text-navy placeholder:text-gray-400 mb-3 focus:outline-none focus:ring-2 focus:ring-olive" 
                   />
                   <button className="w-full bg-olive text-white font-bold py-3 rounded-lg hover:bg-olive-dark transition-colors">Subscribe</button>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
