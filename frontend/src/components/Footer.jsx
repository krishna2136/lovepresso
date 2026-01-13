import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <img 
            src="https://customer-assets.emergentagent.com/job_5a03ef6e-4356-4fe2-9dcf-9f857a926e6f/artifacts/hvy2wvcn_White.png"
            alt="Lovepresso"
            className="w-40 mx-auto mb-6 opacity-90"
          />
          <p className="text-warm-gray font-montserrat-light text-sm mb-8">
            Welcome. The journey begins now.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-8">
          <a 
            href="#" 
            className="w-12 h-12 bg-warm-sage/20 rounded-full flex items-center justify-center hover:bg-warm-sage transition-all duration-300 group"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5 text-warm-sage group-hover:text-cream-white transition-colors duration-300" />
          </a>
          <a 
            href="#" 
            className="w-12 h-12 bg-warm-sage/20 rounded-full flex items-center justify-center hover:bg-warm-sage transition-all duration-300 group"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5 text-warm-sage group-hover:text-cream-white transition-colors duration-300" />
          </a>
          <a 
            href="#" 
            className="w-12 h-12 bg-warm-sage/20 rounded-full flex items-center justify-center hover:bg-warm-sage transition-all duration-300 group"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5 text-warm-sage group-hover:text-cream-white transition-colors duration-300" />
          </a>
          <a 
            href="#" 
            className="w-12 h-12 bg-warm-sage/20 rounded-full flex items-center justify-center hover:bg-warm-sage transition-all duration-300 group"
            aria-label="Email"
          >
            <Mail className="w-5 h-5 text-warm-sage group-hover:text-cream-white transition-colors duration-300" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-warm-gray text-sm font-montserrat-light">
          <p>&copy; 2025 Lovepresso. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;