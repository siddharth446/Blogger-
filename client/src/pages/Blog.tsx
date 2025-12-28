import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

/**
 * Blog Page
 * Design: Elegant Professional
 * Features: Blog post listing, search, categories, pagination
 */

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '2026 में बेस्ट म्यूचुअल फंड्स - कंप्लीट गाइड',
    excerpt: 'भारतीय बाजार में 2026 के लिए सबसे अच्छे म्यूचुअल फंड्स की विस्तृत जानकारी। Parag Parikh, ICICI Prudential, और अन्य top performers के बारे में जानें।',
    category: 'Mutual Funds',
    author: 'PaisaKamaoGuide',
    date: 'Dec 27, 2025',
    readTime: '12 min',
    image: '/images/mutual-funds-hero.jpg'
  },
  {
    id: '2',
    title: 'ऑनलाइन पैसे कैसे कमाएं - 25 तरीके (2026 में)',
    excerpt: 'फ्रीलांसिंग से लेकर YouTube तक, 25 legitimate तरीके जिनसे आप 2026 में ऑनलाइन पैसे कमा सकते हैं। हर तरीके के लिए विस्तृत गाइड।',
    category: 'Online Earning',
    author: 'PaisaKamaoGuide',
    date: 'Dec 27, 2025',
    readTime: '15 min',
    image: '/images/online-earning-hero.jpg'
  },
  {
    id: '3',
    title: 'पर्सनल फाइनेंस 101 - शुरुआत करने वाले के लिए कंप्लीट गाइड',
    excerpt: 'बजट बनाना, इमरजेंसी फंड, निवेश, और टैक्स बचाने के तरीके। व्यक्तिगत वित्त की बुनियादी बातें जानें।',
    category: 'Personal Finance',
    author: 'PaisaKamaoGuide',
    date: 'Dec 27, 2025',
    readTime: '10 min',
    image: '/images/hero-banner.jpg'
  }
];

const categories = ['All', 'Mutual Funds', 'Online Earning', 'Personal Finance', 'Investing', 'Taxes'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="font-display text-5xl md:text-6xl mb-6">
                Blog
              </h1>
              <p className="font-serif text-xl text-white/90 leading-relaxed">
                पर्सनल फाइनेंस, निवेश, और ऑनलाइन कमाई पर विस्तृत गाइड्स और टिप्स।
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="py-12 md:py-16 bg-secondary-bg">
          <div className="container mx-auto px-4">
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-3.5 text-foreground/40" size={20} />
                <input
                  type="text"
                  placeholder="ब्लॉग पोस्ट्स को खोजें..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-serif font-semibold transition-all ${
                    selectedCategory === category
                      ? 'bg-accent text-white'
                      : 'bg-white text-foreground border border-border hover:border-accent'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-xl overflow-hidden border border-border hover:border-accent transition-all hover:shadow-lg group"
                  >
                    {/* Image */}
                    <div className="h-48 overflow-hidden bg-secondary-bg">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Category Badge */}
                      <div className="inline-block px-3 py-1 bg-accent/10 rounded-lg mb-4">
                        <span className="text-accent font-serif font-semibold text-sm">
                          {post.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display text-xl text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="font-serif text-foreground/70 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-foreground/60 text-sm font-serif mb-4 pb-4 border-b border-border">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Read More Link */}
                      <a
                        href={`/blog/${post.id}`}
                        className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-serif font-semibold transition-colors"
                      >
                        Read More
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-serif text-lg text-foreground/70">
                  कोई पोस्ट नहीं मिली। कृपया अपनी खोज को बदलने का प्रयास करें।
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 md:py-24 bg-secondary-bg">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto bg-white rounded-xl p-8 md:p-12 border border-border">
              <h2 className="font-display text-3xl text-primary mb-4 text-center">
                नई पोस्ट्स के लिए सब्सक्राइब करें
              </h2>
              <p className="font-serif text-foreground/70 text-center mb-6">
                हर हफ्ते नई ब्लॉग पोस्ट्स, टिप्स, और फाइनेंस गाइड्स सीधे आपके इनबॉक्स में पाएं।
              </p>
              <form className="flex gap-3 flex-col sm:flex-row">
                <input
                  type="email"
                  placeholder="आपका ईमेल"
                  className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                />
                <Button
                  className="bg-accent hover:bg-accent/90 text-white font-serif font-semibold px-8 py-3 h-auto"
                >
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
