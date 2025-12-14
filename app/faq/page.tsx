
'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

const FAQPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">Frequently Asked Questions</h1>
        <p className="text-gray-500 text-center mb-12">Everything you need to know about shipping, products, and bird safety.</p>

        <div className="space-y-4">
          <FAQItem 
            question="Do you ship internationally?" 
            answer="Currently, we ship to the US and Canada. We are working on expanding our flock globally soon!" 
          />
          <FAQItem 
            question="What is your return policy on food items?" 
            answer="For safety reasons, we cannot accept returns on opened food packages. If the bag is unopened, you may return it within 30 days for a full refund." 
          />
          <FAQItem 
            question="Are your woods treated?" 
            answer="Absolutely not. All our wood toys and perches are heat-sterilized (kiln-dried) without the use of chemical pesticides or varnishes." 
          />
          <FAQItem 
            question="How do I transition my bird to pellets?" 
            answer="Patience is key! We recommend a slow transition over 4-8 weeks. Mix the pellets with their seeds, gradually increasing the pellet ratio. Check out our Blog for a full guide!" 
          />
          <FAQItem 
            question="My bird destroyed the toy in one day. Is this normal?" 
            answer="Yes! A destroyed toy is a loved toy. Toys are meant to be chewed and shredded to keep their beaks trim and minds active. If it lasted forever, it wouldn't be fun." 
          />
        </div>
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-bold text-gray-900">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div 
        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default FAQPage;
