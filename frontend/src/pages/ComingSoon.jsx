import React, { useState } from 'react';
import { Coffee, Heart, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useToast } from '../hooks/use-toast';
import { subscribeEmail } from '../mock';
import Footer from '../components/Footer';

const ComingSoon = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    try {
      await subscribeEmail(email);
      toast({
        title: "Welcome to the Journey!",
        description: "We'll notify you when Lovepresso launches."
      });
      setEmail('');
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-64 h-64 bg-warm-sage/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-soft-taupe/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-12 animate-fade-in">
            <img 
              src="https://customer-assets.emergentagent.com/job_5a03ef6e-4356-4fe2-9dcf-9f857a926e6f/artifacts/nb757n9r_RED.png"
              alt="Lovepresso"
              className="w-64 md:w-80 mx-auto mb-8 drop-shadow-2xl"
            />
          </div>

          {/* Coming Soon Badge */}
          <div className="inline-block mb-8 animate-fade-in-delay-1">
            <span className="px-6 py-2 bg-warm-sage/20 text-rich-chocolate text-sm font-montserrat-medium tracking-widest uppercase rounded-full border border-warm-sage/30">
              Coming Soon
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-seasons-light text-charcoal mb-6 leading-tight animate-fade-in-delay-2">
            Where Every Cup <br className="hidden md:block" />Is a Moment
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-warm-gray font-montserrat-light mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay-3">
            100% Pure Arabica. Small Batch Roasting. Big Love.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto animate-fade-in-delay-4">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-warm-gray w-5 h-5" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12 bg-white border-warm-sage/30 focus:border-warm-sage text-charcoal placeholder:text-warm-gray rounded-lg"
                />
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="h-12 px-8 bg-warm-sage hover:bg-warm-sage/90 text-cream-white font-montserrat-medium tracking-wide uppercase transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl"
              >
                {isLoading ? 'Joining...' : 'Notify Me'}
              </Button>
            </form>
            <p className="text-xs text-warm-gray mt-3 font-montserrat-light">
              Be the first to know when we launch
            </p>
          </div>

          {/* Order Now CTA */}
          <div className="mt-12 animate-fade-in-delay-5">
            <p className="text-warm-gray font-montserrat-light mb-4 text-sm">
              Or start your ritual today
            </p>
            <a
              href="https://lovepresso.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-rich-chocolate hover:bg-rich-chocolate/90 text-cream-white font-montserrat-medium tracking-wide uppercase transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Coffee className="w-5 h-5" />
              Begin Your Ritual
            </a>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-24 px-4 bg-soft-gray">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Heart className="w-12 h-12 text-warm-sage mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-seasons-light text-charcoal mb-6">
              Our Story
            </h2>
          </div>

          <div className="space-y-8 text-center max-w-2xl mx-auto">
            <p className="text-lg text-charcoal font-montserrat-regular leading-relaxed">
              7 AM. A walk to get a bun. A cup of coffee waiting at home.
            </p>
            <p className="text-lg text-charcoal font-montserrat-regular leading-relaxed">
              This is where Lovepresso was born.
            </p>
            <p className="text-lg text-warm-gray font-montserrat-light leading-relaxed">
              Not in a boardroom. Not from a business plan. But from a simple truth: <span className="text-charcoal font-montserrat-medium">coffee is emotion, not just a beverage.</span>
            </p>
            <p className="text-lg text-charcoal font-montserrat-regular leading-relaxed">
              Lovepresso exists because our founders grew up where every cup mattered. Where coffee wasn't background noise—it was the moment.
            </p>
            <div className="pt-8">
              <p className="text-xl text-rich-chocolate font-montserrat-medium">
                Lovepresso is for those who get it.
              </p>
              <p className="text-lg text-warm-gray font-montserrat-light mt-2">
                For coffee lovers and soon-to-be lovers.
              </p>
              <p className="text-lg text-warm-gray font-montserrat-light">
                For rituals that matter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ritual CTA Section */}
      <section className="py-32 px-4 bg-cream-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-warm-sage/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <Coffee className="w-16 h-16 text-rich-chocolate mx-auto mb-6 opacity-80" />
          </div>
          
          <h2 className="text-4xl md:text-6xl font-seasons-light text-charcoal mb-6 leading-tight">
            Ready to Make Coffee<br className="hidden md:block" /> Your Ritual?
          </h2>
          
          <p className="text-xl md:text-2xl text-warm-gray font-montserrat-light mb-4 max-w-2xl mx-auto">
            Your 7 AM moment awaits
          </p>
          
          <p className="text-base text-warm-gray font-montserrat-light mb-12">
            Order 100% Pure Arabica Coffee • Small Batch Roasted with Love
          </p>
          
          <a
            href="https://lovepresso.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-12 py-5 bg-rich-chocolate hover:bg-rich-chocolate/90 text-cream-white font-montserrat-medium text-lg tracking-wide uppercase transition-all duration-300 rounded-lg shadow-2xl hover:shadow-3xl hover:scale-105 group"
          >
            <Coffee className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
            Begin Your Ritual
          </a>
          
          <p className="text-sm text-warm-gray font-montserrat-light mt-8">
            Free shipping on orders over ₹500
          </p>
        </div>
      </section>

      {/* Product Highlights Section */}
      <section className="py-24 px-4 bg-cream-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Coffee className="w-12 h-12 text-warm-sage mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-seasons-light text-charcoal mb-4">
              Crafted With Love
            </h2>
            <p className="text-lg text-warm-gray font-montserrat-light">
              Small batches, big passion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Highlight 1 */}
            <div className="bg-white p-8 rounded-lg shadow-subtle hover:shadow-lg transition-all duration-300 text-center border border-warm-sage/10">
              <div className="w-16 h-16 bg-warm-sage/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Coffee className="w-8 h-8 text-rich-chocolate" />
              </div>
              <h3 className="text-xl font-seasons-light text-charcoal mb-3">
                100% Pure Arabica
              </h3>
              <p className="text-warm-gray font-montserrat-light leading-relaxed">
                Only the finest arabica beans, carefully selected for exceptional flavor and aroma.
              </p>
            </div>

            {/* Highlight 2 */}
            <div className="bg-white p-8 rounded-lg shadow-subtle hover:shadow-lg transition-all duration-300 text-center border border-warm-sage/10">
              <div className="w-16 h-16 bg-warm-sage/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-rich-chocolate" />
              </div>
              <h3 className="text-xl font-seasons-light text-charcoal mb-3">
                Small Batch Roasting
              </h3>
              <p className="text-warm-gray font-montserrat-light leading-relaxed">
                Every batch is roasted with care, 5-10kg at a time, ensuring perfect consistency and freshness.
              </p>
            </div>

            {/* Highlight 3 */}
            <div className="bg-white p-8 rounded-lg shadow-subtle hover:shadow-lg transition-all duration-300 text-center border border-warm-sage/10">
              <div className="w-16 h-16 bg-warm-sage/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Coffee className="w-8 h-8 text-rich-chocolate" />
              </div>
              <h3 className="text-xl font-seasons-light text-charcoal mb-3">
                Made for Rituals
              </h3>
              <p className="text-warm-gray font-montserrat-light leading-relaxed">
                Coffee that transforms moments into memories, one cup at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ComingSoon;