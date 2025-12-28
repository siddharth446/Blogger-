import { ArrowRight, TrendingUp, DollarSign, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * Home Page
 * Design: Elegant Professional
 * Features: Hero section, featured articles, category cards, CTA sections
 */

export default function Home() {
  const featuredArticles = [
    {
      id: 1,
      title: '2026 में बेस्ट म्यूचुअल फंड्स - कंप्लीट गाइड',
      category: 'Mutual Funds',
      excerpt: 'जानिए कौन से म्यूचुअल फंड्स 2026 में सबसे अच्छा रिटर्न दे सकते हैं। विस्तृत विश्लेषण और तुलना।',
      image: '/images/mutual-funds-hero.jpg',
      readTime: '8 min read'
    },
    {
      id: 2,
      title: 'ऑनलाइन पैसे कैसे कमाएं - 25 तरीके',
      category: 'Online Earning',
      excerpt: 'फ्रीलांसिंग से लेकर एफिलिएट मार्केटिंग तक, सभी legitimate तरीके जानें।',
      image: '/images/online-earning-hero.jpg',
      readTime: '10 min read'
    },
    {
      id: 3,
      title: 'पर्सनल फाइनेंस 101 - शुरुआत करने वाले के लिए',
      category: 'Personal Finance',
      excerpt: '50-30-20 रूल से लेकर इमरजेंसी फंड तक, सब कुछ समझें आसान भाषा में।',
      image: '/images/hero-banner.jpg',
      readTime: '6 min read'
    }
  ];

  const categories = [
    {
      icon: TrendingUp,
      title: 'Mutual Funds',
      description: 'Best performing funds, investment strategies, and market analysis',
      count: '12 Articles'
    },
    {
      icon: DollarSign,
      title: 'Online Earning',
      description: 'Freelancing, affiliate marketing, and passive income methods',
      count: '15 Articles'
    },
    {
      icon: Briefcase,
      title: 'Personal Finance',
      description: 'Budgeting, saving, and wealth management tips',
      count: '10 Articles'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Hero Content */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  <span className="text-accent font-serif text-sm font-semibold">Your Financial Guide</span>
                </div>

                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-tight text-primary">
                  Build Your <span className="text-accent">Wealth</span> Today
                </h1>

                <p className="font-serif text-lg text-foreground/80 leading-relaxed max-w-lg">
                  Learn personal finance, investment strategies, and online earning methods tailored for the Indian audience. Start your journey to financial freedom.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button 
                    className="bg-accent hover:bg-accent/90 text-white font-serif text-base px-8 py-6 h-auto"
                  >
                    Explore Articles <ArrowRight className="ml-2" size={20} />
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/5 font-serif text-base px-8 py-6 h-auto"
                  >
                    Subscribe to Newsletter
                  </Button>
                </div>

                {/* Stats */}
                <div className="flex gap-8 pt-8 border-t border-border">
                  <div>
                    <div className="font-display text-3xl text-accent font-bold">50+</div>
                    <p className="font-serif text-sm text-foreground/70">Articles Published</p>
                  </div>
                  <div>
                    <div className="font-display text-3xl text-accent font-bold">10K+</div>
                    <p className="font-serif text-sm text-foreground/70">Active Readers</p>
                  </div>
                  <div>
                    <div className="font-display text-3xl text-accent font-bold">100%</div>
                    <p className="font-serif text-sm text-foreground/70">Accurate Info</p>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative h-96 md:h-full min-h-96">
                <img
                  src="/images/hero-banner.jpg"
                  alt="Financial Growth"
                  className="w-full h-full object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 md:py-24 bg-secondary-bg">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-primary mb-4">
                Explore Categories
              </h2>
              <p className="font-serif text-lg text-foreground/70 max-w-2xl mx-auto">
                Discover comprehensive guides on personal finance, investment strategies, and online earning methods
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 border border-border hover:border-accent"
                  >
                    <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                      <Icon size={28} className="text-accent" />
                    </div>
                    <h3 className="font-display text-2xl text-primary mb-3">{category.title}</h3>
                    <p className="font-serif text-foreground/70 mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-accent font-serif font-semibold text-sm">
                        {category.count}
                      </span>
                      <ArrowRight size={20} className="text-accent" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Articles Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-primary mb-4">
                Featured Articles
              </h2>
              <p className="font-serif text-lg text-foreground/70 max-w-2xl mx-auto">
                Latest insights and guides to help you make informed financial decisions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-accent group"
                >
                  {/* Article Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                  </div>

                  {/* Article Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-accent font-serif text-sm font-semibold">
                        {article.category}
                      </span>
                      <span className="text-foreground/60 font-serif text-xs">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-display text-xl text-primary mb-3 leading-tight group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>

                    <p className="font-serif text-foreground/70 text-sm mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-serif font-semibold"
                    >
                      Read More <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-white font-serif text-base px-8 py-6 h-auto"
              >
                View All Articles <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                Ready to Start Your Financial Journey?
              </h2>
              <p className="font-serif text-lg text-white/90 mb-8 leading-relaxed">
                Subscribe to our newsletter and get weekly tips on personal finance, investment strategies, and online earning methods delivered to your inbox.
              </p>

              <form className="flex gap-2 flex-col sm:flex-row max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-serif font-semibold"
                >
                  Subscribe
                </button>
              </form>

              <p className="font-serif text-sm text-white/70 mt-4">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
