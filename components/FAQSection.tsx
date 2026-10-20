import React from 'react';
import type { Faq } from '../faqs';

interface FAQSectionProps {
  faqs: Faq[];
}

// Same markup and styling as the original About page FAQ.
const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
  return (
    <section className="py-24 bg-white border-t border-navy-100">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-serif text-navy-900 mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-8">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-navy-50 pb-6">
              <h3 className="text-xl font-bold text-navy-900 mb-3">{faq.q}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
