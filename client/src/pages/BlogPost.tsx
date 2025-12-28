import { ArrowLeft, Calendar, User, Clock, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * Blog Post Page
 * Design: Elegant Professional
 * Features: Article content, sidebar, related posts, comments
 */

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-primary text-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <a href="/" className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors mb-6 font-serif">
              <ArrowLeft size={20} /> Back to Home
            </a>

            <div className="max-w-4xl">
              <div className="inline-block px-4 py-2 bg-accent/20 rounded-lg mb-6">
                <span className="text-accent font-serif font-semibold text-sm">Mutual Funds</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
                2026 में बेस्ट म्यूचुअल फंड्स - कंप्लीट गाइड
              </h1>

              <div className="flex flex-wrap gap-6 text-white/80 font-serif">
                <div className="flex items-center gap-2">
                  <User size={18} />
                  <span>By PaisaKamaoGuide</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>December 27, 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span>12 min read</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Featured Image */}
                <img
                  src="/images/mutual-funds-hero.jpg"
                  alt="Best Mutual Funds"
                  className="w-full h-96 object-cover rounded-xl mb-12 shadow-lg"
                />

                {/* Article Body */}
                <article className="prose prose-lg max-w-none font-serif text-foreground/90 space-y-8">
                  <p className="text-xl leading-relaxed text-foreground/80">
                    2026 में म्यूचुअल फंड्स में निवेश करना एक स्मार्ट फाइनेंशियल डिसिजन हो सकता है। भारतीय बाजार की लंबी अवधि की ग्रोथ स्टोरी मजबूत है, और सही फंड चुनने से आप अपनी संपत्ति को बढ़ा सकते हैं।
                  </p>

                  <h2 className="font-display text-3xl text-primary mt-12 mb-6">
                    म्यूचुअल फंड्स क्यों महत्वपूर्ण हैं?
                  </h2>

                  <p>
                    म्यूचुअल फंड्स आपको कई फायदे देते हैं:
                  </p>

                  <ul className="space-y-3 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span><strong>प्रोफेशनल मैनेजमेंट:</strong> अनुभवी फंड मैनेजर आपके पैसे को संभालते हैं</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span><strong>डाइवर्सिफिकेशन:</strong> एक ही फंड में कई स्टॉक्स होते हैं, जिससे रिस्क कम होता है</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span><strong>कम निवेश:</strong> आप कम पैसे से शुरुआत कर सकते हैं</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span><strong>नियामक निरीक्षण:</strong> SEBI द्वारा सभी फंड्स को मॉनिटर किया जाता है</span>
                    </li>
                  </ul>

                  <h2 className="font-display text-3xl text-primary mt-12 mb-6">
                    बेस्ट म्यूचुअल फंड्स 2026
                  </h2>

                  <h3 className="font-display text-2xl text-primary/80 mt-8 mb-4">
                    1. Parag Parikh Flexi Cap Fund
                  </h3>

                  <p>
                    यह फंड 2026 में सबसे अच्छा परफॉर्मर रहा है। इसके 3-साल के रिटर्न 20.64% और 5-साल के रिटर्न 20.76% हैं। Flexi Cap फंड्स बाजार के अलग-अलग सेगमेंट्स में निवेश करते हैं, जिससे बेहतर रिस्क-एडजस्टेड रिटर्न मिलते हैं।
                  </p>

                  <h3 className="font-display text-2xl text-primary/80 mt-8 mb-4">
                    2. ICICI Prudential Large Cap Fund
                  </h3>

                  <p>
                    कंजरवेटिव निवेशकों के लिए यह एक अच्छा विकल्प है। इसके 3-साल के रिटर्न 17.94% और 5-साल के रिटर्न 20.33% हैं। Large Cap फंड्स भारत की सबसे बड़ी और सबसे स्थिर कंपनियों में निवेश करते हैं।
                  </p>

                  <h3 className="font-display text-2xl text-primary/80 mt-8 mb-4">
                    3. Bandhan Small Cap Fund
                  </h3>

                  <p>
                    अगर आप ज्यादा रिस्क ले सकते हैं, तो यह फंड 31.41% (3-साल) और 29.69% (5-साल) के रिटर्न दे सकता है। Small Cap फंड्स छोटी लेकिन तेजी से बढ़ने वाली कंपनियों में निवेश करते हैं।
                  </p>

                  <h2 className="font-display text-3xl text-primary mt-12 mb-6">
                    सही फंड कैसे चुनें?
                  </h2>

                  <ol className="space-y-4 text-foreground/80">
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">1.</span>
                      <span><strong>अपना लक्ष्य तय करें:</strong> आप कितने समय के लिए निवेश करना चाहते हैं?</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">2.</span>
                      <span><strong>सही कैटेगरी चुनें:</strong> Long-term के लिए Equity, Short-term के लिए Debt</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">3.</span>
                      <span><strong>परफॉर्मेंस देखें:</strong> 3 और 5 साल के रिटर्न्स चेक करें</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">4.</span>
                      <span><strong>Expense Ratio:</strong> कम Expense Ratio वाले फंड्स को प्राथमिकता दें</span>
                    </li>
                  </ol>

                  <div className="bg-accent/10 border-l-4 border-accent p-6 my-8 rounded">
                    <p className="font-serif text-foreground/80">
                      <strong className="text-accent">💡 महत्वपूर्ण:</strong> म्यूचुअल फंड्स में निवेश करने से पहले अपने फाइनेंशियल गोल्स, रिस्क टॉलरेंस, और निवेश की अवधि को समझें। जरूरत पड़ने पर किसी सर्टिफाइड फाइनेंशियल एडवाइजर से सलाह लें।
                    </p>
                  </div>

                  <h2 className="font-display text-3xl text-primary mt-12 mb-6">
                    निष्कर्ष
                  </h2>

                  <p>
                    2026 में म्यूचुअल फंड्स में निवेश करना एक अच्छा निर्णय हो सकता है, लेकिन सही फंड चुनना महत्वपूर्ण है। अपने लक्ष्य, रिस्क प्रोफाइल, और निवेश की अवधि के अनुसार फंड चुनें। नियमित रूप से अपने पोर्टफोलियो की समीक्षा करें और जरूरत पड़ने पर समायोजन करें।
                  </p>
                </article>

                {/* Share Section */}
                <div className="mt-12 pt-8 border-t border-border">
                  <div className="flex items-center gap-4">
                    <span className="font-serif font-semibold text-foreground/70">Share this article:</span>
                    <div className="flex gap-3">
                      <button className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors">
                        <Share2 size={20} className="text-primary" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Newsletter CTA */}
                <div className="bg-accent/10 border border-accent/20 rounded-xl p-8 mb-8 sticky top-24">
                  <h3 className="font-display text-2xl text-primary mb-4">
                    Get Updates
                  </h3>
                  <p className="font-serif text-foreground/70 text-sm mb-6">
                    Subscribe to get latest articles on personal finance and investing.
                  </p>
                  <form className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent font-serif"
                    />
                    <button
                      type="submit"
                      className="w-full px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-serif font-semibold"
                    >
                      Subscribe
                    </button>
                  </form>
                </div>

                {/* Related Articles */}
                <div className="bg-secondary-bg rounded-xl p-8">
                  <h3 className="font-display text-2xl text-primary mb-6">
                    Related Articles
                  </h3>
                  <div className="space-y-6">
                    <a href="#" className="block group">
                      <h4 className="font-display text-lg text-primary group-hover:text-accent transition-colors mb-2">
                        SIP vs Lump Sum: कौन बेहतर है?
                      </h4>
                      <p className="font-serif text-sm text-foreground/70">
                        SIP और Lump Sum निवेश के बीच अंतर समझें।
                      </p>
                    </a>
                    <hr className="border-border" />
                    <a href="#" className="block group">
                      <h4 className="font-display text-lg text-primary group-hover:text-accent transition-colors mb-2">
                        टैक्स सेविंग म्यूचुअल फंड्स
                      </h4>
                      <p className="font-serif text-sm text-foreground/70">
                        ELSS फंड्स के माध्यम से टैक्स कैसे बचाएं।
                      </p>
                    </a>
                    <hr className="border-border" />
                    <a href="#" className="block group">
                      <h4 className="font-display text-lg text-primary group-hover:text-accent transition-colors mb-2">
                        बैलेंस्ड फंड्स क्या हैं?
                      </h4>
                      <p className="font-serif text-sm text-foreground/70">
                        हाइब्रिड फंड्स के फायदे और नुकसान।
                      </p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-4xl md:text-5xl mb-6">
                और भी सीखें
              </h2>
              <p className="font-serif text-lg text-white/90 mb-8 leading-relaxed">
                हमारे ब्लॉग पर और भी आर्टिकल्स पढ़ें और अपने फाइनेंशियल जर्नी को शुरू करें।
              </p>
              <Button
                className="bg-accent hover:bg-accent/90 text-white font-serif text-base px-8 py-6 h-auto"
              >
                Explore All Articles
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
