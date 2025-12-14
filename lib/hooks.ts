
import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  url?: string;
  image?: string;
  schema?: object; // Added support for JSON-LD schema
}

export const useSEO = ({ title, description, url, image, schema }: SEOProps) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | Pet Parrot World`;

    // Helper to update meta tags
    const updateMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    
    // Helper to update OG tags
    const updateOG = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Update Description
    updateMeta('description', description);
    updateOG('og:title', title);
    updateOG('og:description', description);
    
    if (url) {
      updateOG('og:url', `https://petparrotworld.com${url}`);
      let link = document.querySelector(`link[rel="canonical"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', `https://petparrotworld.com${url}`);
    }

    if (image) {
      updateOG('og:image', image);
    }

    // Inject JSON-LD Schema
    if (schema) {
      let script = document.querySelector('#dynamic-schema');
      if (!script) {
        script = document.createElement('script');
        script.id = 'dynamic-schema';
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    }

    // Cleanup function to remove schema when unmounting (optional, but good for SPA)
    return () => {
      const script = document.querySelector('#dynamic-schema');
      if (script) {
        script.textContent = '';
      }
    };

  }, [title, description, url, image, schema]);
};
